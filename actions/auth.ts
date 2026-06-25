'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { clearAuthCookies, createServerClient } from '@insforge/sdk/ssr'

export async function initiateOAuth(provider: string) {
  const client = createServerClient()
  const { data, error } = await client.auth.signInWithOAuth(provider, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
    skipBrowserRedirect: true,
  })

  if (error || !data.url || !data.codeVerifier) {
    throw new Error(error?.message ?? 'OAuth init failed')
  }

  const cookieStore = await cookies()
  cookieStore.set('insforge_code_verifier', data.codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  })

  redirect(data.url)
}

export async function signOut() {
  const cookieStore = await cookies()
  const client = createServerClient({ cookies: cookieStore })
  await client.auth.signOut()
  clearAuthCookies(cookieStore)
  redirect('/login')
}
