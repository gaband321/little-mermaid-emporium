export default function Contact() {
  return (
    <section id="contact" className="bg-lme-ocean py-24 relative overflow-hidden">
      {/* Wave top */}
      <div className="absolute top-0 inset-x-0 overflow-hidden leading-none rotate-180" style={{ height: 72 }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block w-full h-full">
          <path d="M0,40 C240,72 480,8 720,40 C960,72 1200,8 1440,40 L1440,72 L0,72 Z" fill="#FBF8F2"/>
        </svg>
      </div>

      {/* Bubble decorations */}
      <div className="absolute top-20 left-10 w-24 h-24 rounded-full bg-white/5 hidden lg:block"/>
      <div className="absolute bottom-16 right-20 w-40 h-40 rounded-full bg-white/5 hidden lg:block"/>
      <div className="absolute top-32 right-1/4 w-12 h-12 rounded-full bg-white/8 hidden lg:block"/>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-sans font-bold tracking-[0.2em] uppercase px-5 py-2 rounded-full mb-7">
          🐚 Come Visit Us
        </div>

        <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-5 d1">
          Your New Favourite
          <br/>
          <span className="italic font-light">Morning Spot</span>
        </h2>

        <p className="reveal text-white/70 font-sans text-lg leading-relaxed max-w-xl mx-auto mb-12 d2">
          No reservations needed — just walk in, grab a table by the window, and let us take care of the rest.
          Open every day, 10:00 – 20:00.
        </p>

        {/* CTA row */}
        <div className="reveal flex flex-col sm:flex-row gap-4 justify-center mb-16 d3">
          <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-white text-lme-ocean-dark font-sans font-bold text-sm px-9 py-4 rounded-full hover:bg-lme-yellow transition-all duration-300 shadow-xl shadow-black/10">
            <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Message Us on Facebook
          </a>
          <a href="#location"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-sans font-semibold text-sm px-9 py-4 rounded-full hover:bg-white/15 hover:border-white/70 transition-all duration-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            </svg>
            Visit Us
          </a>
        </div>

        {/* Info chips */}
        <div className="reveal flex flex-wrap justify-center gap-3 d4">
          {[
            { icon: '🕙', label: 'Open daily 10:00 – 20:00' },
            { icon: '📍', label: 'Sukhumvit, Bangkok' },
            { icon: '🐚', label: 'facebook.com/littlemermaid.th' },
          ].map(c => (
            <div key={c.label} className="flex items-center gap-2 bg-white/12 border border-white/20 text-white/80 font-sans text-sm px-5 py-2.5 rounded-full">
              <span>{c.icon}</span>
              {c.label}
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path d="M0,32 C360,64 720,0 1080,32 C1260,48 1380,16 1440,32 L1440,72 L0,72 Z" fill="#FBF8F2"/>
        </svg>
      </div>
    </section>
  )
}
