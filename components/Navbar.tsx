'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Get initial user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const isAuthPage = pathname === '/login' || pathname === '/signup'

  return (
    <nav className="bg-dark-bg/95 backdrop-blur-sm border-b border-border-gray sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center gap-3">
            <img 
              src="/images/formula-icon.png" 
              alt="AI Excel Bot Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-2xl font-bold text-primary-blue">
              AI Excel Bot
            </span>
          </Link>

          {!isAuthPage && !user && (
            <ul className="hidden md:flex gap-8 items-center">
              <li>
                <Link href="/formulas" className="text-text-gray hover:text-white transition">
                  Formulas
                </Link>
              </li>
              <li>
                <a href="/#features" className="text-text-gray hover:text-white transition">
                  Features
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-text-gray hover:text-white transition">
                  Pricing
                </a>
              </li>
            </ul>
          )}

          <div className="flex gap-4 items-center">
            {user ? (
              <>
                <span className="text-text-gray text-sm">{user.email}</span>
                <button
                  onClick={handleSignOut}
                  className="px-6 py-2 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                {!isAuthPage && (
                  <>
                    <Link
                      href="/login"
                      className="px-6 py-2 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="px-6 py-2 rounded-lg bg-primary-blue hover:bg-blue-600 transition"
                    >
                      Get Started Free
                    </Link>
                  </>
                )}
                {isAuthPage && pathname === '/login' && (
                  <Link
                    href="/signup"
                    className="px-6 py-2 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
                  >
                    Sign Up
                  </Link>
                )}
                {isAuthPage && pathname === '/signup' && (
                  <Link
                    href="/login"
                    className="px-6 py-2 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
                  >
                    Login
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
