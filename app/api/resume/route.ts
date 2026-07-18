import { NextResponse } from 'next/server'
import { createInsforgeServer } from '@/lib/insforge-server'

export async function GET() {
  const insforge = await createInsforgeServer()
  const { data: authData } = await insforge.auth.getCurrentUser()

  if (!authData?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile, error: profileError } = await insforge.database
    .from('profiles')
    .select('resume_pdf_url')
    .eq('id', authData.user.id)
    .single()

  if (profileError || !profile?.resume_pdf_url) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
  }

  // New uploads store the storage path directly.
  // Old records stored the full public URL — extract the key from it.
  const stored = profile.resume_pdf_url as string
  let key: string
  if (stored.startsWith('http')) {
    try {
      const parts = new URL(stored).pathname.split('/resumes/')
      key = parts.length > 1 ? parts[parts.length - 1] : `${authData.user.id}/resume.pdf`
    } catch {
      key = `${authData.user.id}/resume.pdf`
    }
  } else {
    key = stored
  }

  const { data, error } = await insforge.storage.from('resumes').download(key)

  if (error || !data) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
  }

  const buffer = Buffer.from(await data.arrayBuffer())

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="resume.pdf"',
      'Cache-Control': 'no-store',
    },
  })
}
