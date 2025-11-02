'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabase'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) throw error

      setSuccess('Account created! Please check your email to verify your account, then login.')
      setTimeout(() => router.push('/login'), 3000)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      })

      if (error) throw error
    } catch (error: any) {
      setError(error.message)
    }
  }

  return (
    <>
      <Navbar />
      <section className="min-h-[80vh] flex items-center py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <div className="max-w-md mx-auto lg:mx-0">
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
              <p className="text-text-gray text-center mb-8">Start generating Excel formulas with AI</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none"
                    placeholder="Create a password (min. 6 characters)"
                    required
                    minLength={6}
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none"
                    placeholder="Confirm your password"
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-green-400 text-sm">
                    {success}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border-gray"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card-bg text-text-gray">OR</span>
                </div>
              </div>

              <button
                onClick={handleGoogleSignUp}
                className="w-full px-6 py-3 rounded-lg bg-dark-bg border border-border-gray hover:border-primary-blue transition flex items-center justify-center gap-3"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M19.6 10.227c0-.709-.064-1.39-.182-2.045H10v3.868h5.382a4.6 4.6 0 01-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35z" fill="#4285F4"/>
                  <path d="M10 20c2.7 0 4.964-.895 6.618-2.423l-3.232-2.509c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.595-4.123H1.064v2.59A9.996 9.996 0 0010 20z" fill="#34A853"/>
                  <path d="M4.405 11.9c-.2-.6-.314-1.24-.314-1.9 0-.66.114-1.3.314-1.9V5.51H1.064A9.996 9.996 0 000 10c0 1.614.386 3.14 1.064 4.49l3.34-2.59z" fill="#FBBC04"/>
                  <path d="M10 3.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C14.959.99 12.695 0 10 0 6.09 0 2.71 2.24 1.064 5.51l3.34 2.59C5.19 5.736 7.395 3.977 10 3.977z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </button>

              <p className="text-center mt-6 text-text-gray text-sm">
                Already have an account?{' '}
                <Link href="/login" className="text-primary-blue hover:underline">
                  Login
                </Link>
              </p>

              <p className="text-center mt-4 text-text-gray text-xs">
                By signing up, you agree to our{' '}
                <Link href="/terms-of-use" className="text-primary-blue hover:underline">
                  Terms of Use
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy" className="text-primary-blue hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
            </div>
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <img 
                src="/images/ai-assistant-icon.png" 
                alt="AI Excel Bot" 
                className="w-64 h-auto mx-auto lg:mx-0 mb-8"
              />
              <h2 className="text-4xl font-bold mb-4">Join Thousands of Users</h2>
              <p className="text-text-gray text-lg mb-6">
                Transform your Excel workflow with AI-powered formulas, VBA automation, and intelligent task assistance.
              </p>
              <div className="space-y-3 text-text-gray">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-blue rounded-full"></div>
                  <span>Generate Excel formulas instantly</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-blue rounded-full"></div>
                  <span>Automate tasks with VBA code</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-blue rounded-full"></div>
                  <span>Get AI-powered task suggestions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
