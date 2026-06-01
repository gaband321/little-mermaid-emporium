'use client'
import { useState, useEffect } from 'react'

const links = [
  { name: 'Home',     href: '#home'     },
  { name: 'About',    href: '#about'    },
  { name: 'Menu',     href: '#menu'     },
  { name: 'Gallery',  href: '#gallery'  },
  { name: 'Location', href: '#location' },
  { name: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-xl shadow-sm shadow-lme-ocean/10 border-b border-lme-border/60'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            {/* Shell icon */}
            <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
              scrolled ? 'bg-lme-ocean/10' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <svg className="w-5 h-5 text-lme-ocean" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C9 2 6.5 4 5.5 7 4.5 9.5 5 12 6.5 14c1 1.5 2.5 2.5 3.5 4 .5.8.5 1.5.5 2h3c0-.5 0-1.2.5-2 1-1.5 2.5-2.5 3.5-4C19 12 19.5 9.5 18.5 7 17.5 4 15 2 12 2zm0 2c2 0 4 1.5 4.7 3.5.6 1.8.2 3.8-1 5.3-.8 1.2-2 2.2-2.9 3.5-.2.3-.5.7-.8 1.2-.3-.5-.6-.9-.8-1.2-.9-1.3-2.1-2.3-2.9-3.5-1.2-1.5-1.6-3.5-1-5.3C8 5.5 10 4 12 4z"/>
              </svg>
            </div>
            <div>
              <div className={`font-display font-semibold text-lg leading-none transition-colors duration-300 ${
                scrolled ? 'text-lme-ocean-dark' : 'text-white'
              }`}>
                Little Mermaid
              </div>
              <div className={`text-[10px] font-sans tracking-[0.22em] uppercase transition-colors duration-300 ${
                scrolled ? 'text-lme-text-soft' : 'text-white/60'
              }`}>
                Emporium · Bangkok
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {links.map(l => (
              <a key={l.name} href={l.href}
                className={`text-xs font-sans font-semibold tracking-[0.15em] uppercase transition-colors duration-200 hover:text-lme-ocean ${
                  scrolled ? 'text-lme-text-mid' : 'text-white/80'
                }`}>
                {l.name}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
              aria-label="Facebook"
              className={`transition-colors hover:text-[#1877F2] ${scrolled ? 'text-lme-text-soft' : 'text-white/60'}`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#menu"
              className="text-xs font-sans font-bold tracking-[0.15em] uppercase bg-lme-ocean text-white px-5 py-2.5 rounded-full hover:bg-lme-ocean-dark transition-all duration-200 shadow-md shadow-lme-ocean/25">
              Order Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu"
            className={`lg:hidden p-1.5 rounded-lg transition-colors ${scrolled ? 'text-lme-text hover:bg-lme-ocean-pale' : 'text-white hover:bg-white/10'}`}>
            {open
              ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
              : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="bg-white/97 backdrop-blur-xl border-t border-lme-border/40 px-5 py-4 space-y-0.5">
          {links.map(l => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)}
              className="flex items-center py-3 px-3 rounded-xl text-lme-text-mid text-sm font-sans font-medium hover:bg-lme-ocean-pale hover:text-lme-ocean transition-colors">
              {l.name}
            </a>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-2">
            <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 border border-lme-border text-lme-text-mid text-sm font-sans py-2.5 rounded-full hover:text-[#1877F2] hover:border-[#1877F2]/30 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </a>
            <a href="#menu" onClick={() => setOpen(false)}
              className="flex items-center justify-center bg-lme-ocean text-white text-sm font-sans font-bold py-2.5 rounded-full hover:bg-lme-ocean-dark transition-colors">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
