'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShowBanner(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
      <div className="container-custom">
        <div className="bg-secondary-900 text-white rounded-2xl p-4 md:p-6 shadow-2xl border border-secondary-800">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Cookies</h3>
              <p className="text-secondary-300 text-sm md:text-base">
                Wij gebruiken cookies om uw ervaring te verbeteren.{' '}
                <Link href="/privacy" className="text-primary-400 hover:text-primary-300 underline">
                  Lees meer
                </Link>
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={declineCookies}
                className="px-4 py-2 text-sm font-medium text-secondary-300 hover:text-white transition-colors"
              >
                Weigeren
              </button>
              <button
                onClick={acceptCookies}
                className="px-5 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-full transition-all hover:scale-105"
              >
                Accepteren
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
