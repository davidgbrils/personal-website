'use client'

import { Heart, Terminal } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-neon-cyan/20">
      <div className="absolute inset-0 grid-bg opacity-5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-neon-cyan" />
            <span className="text-xl font-bold font-mono">
              <span className="text-neon-cyan">DG</span>
              <span className="text-white">Sembiring</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-gray-400 text-center max-w-md">
            Exploring the boundaries between human creativity and artificial intelligence
          </p>

          {/* Credits */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Designed by David Gabriel Sembiring</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Powered by AI <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </span>
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-600">
            © {new Date().getFullYear()} David Gabriel Sembiring. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
