export default function Footer() {
  return (
    <footer className="bg-lme-cream-warm border-t border-lme-border-warm/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-lme-ocean/10 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-lme-ocean" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C9 2 6.5 4 5.5 7 4.5 9.5 5 12 6.5 14c1 1.5 2.5 2.5 3.5 4 .5.8.5 1.5.5 2h3c0-.5 0-1.2.5-2 1-1.5 2.5-2.5 3.5-4C19 12 19.5 9.5 18.5 7 17.5 4 15 2 12 2zm0 2c2 0 4 1.5 4.7 3.5.6 1.8.2 3.8-1 5.3-.8 1.2-2 2.2-2.9 3.5-.2.3-.5.7-.8 1.2-.3-.5-.6-.9-.8-1.2-.9-1.3-2.1-2.3-2.9-3.5-1.2-1.5-1.6-3.5-1-5.3C8 5.5 10 4 12 4z"/>
                </svg>
              </div>
              <div>
                <div className="font-display font-semibold text-lg text-lme-text leading-none">Little Mermaid</div>
                <div className="font-sans text-[10px] text-lme-text-soft uppercase tracking-widest">Emporium</div>
              </div>
            </div>
            <p className="font-sans text-lme-text-mid text-sm leading-relaxed max-w-xs mb-5">
              Ocean-inspired artisan bakery & café in Bangkok. Baked fresh every morning, loved every day.
            </p>
            <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-sans text-lme-text-mid hover:text-[#1877F2] transition-colors">
              <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              facebook.com/littlemermaid.th
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans font-bold text-xs tracking-[0.22em] uppercase text-lme-text-soft mb-5">Explore</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home',          href: '#home'     },
                { label: 'Our Story',     href: '#about'    },
                { label: 'Menu & Prices', href: '#menu'     },
                { label: 'Daily Specials',href: '#specials' },
                { label: 'Gallery',       href: '#gallery'  },
                { label: 'Find Us',       href: '#location' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="font-sans text-sm text-lme-text-mid hover:text-lme-ocean transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-sans font-bold text-xs tracking-[0.22em] uppercase text-lme-text-soft mb-5">Visit Us</h4>
            <address className="not-italic font-sans text-sm text-lme-text-mid space-y-3">
              <p className="leading-relaxed">Sukhumvit Rd, Khlong Tan Nuea<br/>Watthana, Bangkok 10110</p>
              <div>
                <p className="font-semibold text-lme-text">Opening Hours</p>
                <p>Monday – Sunday</p>
                <p className="font-bold text-lme-ocean">10:00 – 20:00</p>
              </div>
              <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
                className="block hover:text-lme-ocean transition-colors">
                Follow us on Facebook
              </a>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-lme-border-warm/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-lme-text-soft">&copy; {new Date().getFullYear()} Little Mermaid Emporium. All rights reserved.</p>
          <p className="font-sans text-xs text-lme-text-soft/60">Artisan Bakery & Café · Bangkok, Thailand</p>
        </div>
      </div>
    </footer>
  )
}
