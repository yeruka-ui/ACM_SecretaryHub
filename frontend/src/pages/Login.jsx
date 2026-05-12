import Button from '../components/ui/Button'

export default function Login() {
  function handleGoogleLogin() {
    // TODO: supabase.auth.signInWithOAuth({ provider: 'google' })
  }

  return (
    <div className="min-h-screen bg-acm-dark flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-sm text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-acm-blue mb-1">AUF-ACM Chapter</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">SecretaryHub</h1>
        <p className="text-sm text-gray-500 mb-8">Internal secretary management system</p>

        <Button onClick={handleGoogleLogin}>
          Sign in with Google
        </Button>

        <p className="text-xs text-gray-400 mt-6">
          Access restricted to AUF-ACM officers.
        </p>
      </div>
    </div>
  )
}
