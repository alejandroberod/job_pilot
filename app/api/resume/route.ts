import { NextResponse } from 'next/server'
import { createInsforgeServer } from '@/lib/insforge-server'

export async function GET() {
  const insforge = await createInsforgeServer()
  const { data: authData } = await insforge.auth.getCurrentUser()

  if (!authData?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const key = `${authData.user.id}/resume.pdf`

  const { data, error } = await insforge.storage.from('resumes').download(key)

  if (error || !data) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
  }

  const buffer = Buffer.from(await data.arrayBuffer())

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="resume.pdf"',
    },
  })
}
