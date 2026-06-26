import { initiateOAuth } from '@/actions/auth'
import Image from 'next/image'
import Link from 'next/link'

type SearchParams = Promise<{ error?: string }>

const ERROR_MESSAGES: Record<string, string> = {
  oauth_failed: 'Sign-in failed. Please try again.',
  missing_verifier: 'Something went wrong. Please try again.',
  exchange_failed: 'Could not complete sign-in. Please try again.',
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
      <path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M9 0C4.025 0 0 4.025 0 9c0 3.98 2.579 7.352 6.156 8.544.45.083.615-.195.615-.434 0-.214-.008-.78-.012-1.531-2.503.544-3.031-1.206-3.031-1.206-.409-1.039-1-1.316-1-1.316-.817-.559.062-.548.062-.548.903.064 1.378.928 1.378.928.803 1.375 2.107.978 2.62.748.082-.581.314-.978.572-1.203-1.998-.227-4.099-1-4.099-4.45 0-.982.351-1.786.928-2.416-.093-.228-.402-1.143.088-2.382 0 0 .756-.242 2.477.923A8.63 8.63 0 0 1 9 4.106a8.63 8.63 0 0 1 2.257.303c1.72-1.165 2.475-.923 2.475-.923.491 1.24.182 2.154.089 2.382.578.63.927 1.434.927 2.416 0 3.459-2.104 4.22-4.108 4.443.323.278.61.827.61 1.666 0 1.203-.011 2.173-.011 2.469 0 .241.162.521.619.433C15.423 16.35 18 12.978 18 9c0-4.975-4.025-9-9-9z" fill="currentColor"/>
    </svg>
  )
}

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const { error } = await searchParams

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Image src="/logo.png" alt="JobPilot" width={36} height={36} />
          <span className="text-[19px] font-bold text-text-darkest">jobpilot</span>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-8 shadow-sm">
          <h1 className="text-2xl font-semibold text-text-primary text-center mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-text-secondary text-center mb-8">
            Sign in to continue your job search
          </p>

          {error && (
            <div className="mb-6 px-4 py-3 bg-error/10 border border-error/20 rounded-md text-sm text-error text-center">
              {ERROR_MESSAGES[error] ?? 'Something went wrong. Please try again.'}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <form action={initiateOAuth.bind(null, 'google')}>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-surface border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                <GoogleIcon />
                Continue with Google
              </button>
            </form>

            <form action={initiateOAuth.bind(null, 'github')}>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-surface border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                <GitHubIcon />
                Continue with GitHub
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-text-muted mt-6">
          <Link href="/" className="hover:text-text-primary transition-colors">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
