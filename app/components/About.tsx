export default function About() {
  return (
    <section id="about" className="bg-lme-cream py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <div className="reveal-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-lme-ocean-pale border border-lme-border text-lme-ocean text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
              </svg>
              Our Story
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-lme-text leading-tight mb-6">
              A Little Bakery with a{' '}
              <span className="italic text-lme-ocean">Big Heart</span>
            </h2>

            <div className="space-y-4 text-lme-text-mid text-base leading-relaxed font-sans mb-8">
              <p>
                Little Mermaid Emporium started as a dream — to bring the charm of a Parisian-style
                bakery to Bangkok, infused with the playful spirit of the ocean. Every detail, from our
                teal-hued display cases to the scent of fresh croissants at dawn, is intentional.
              </p>
              <p>
                We source our flour from small Thai mills, our butter from premium dairy cooperatives,
                and our seasonal fruits from local markets. Every product is made in-house, in small
                batches, with the care that a small family bakery gives its community.
              </p>
              <p>
                We&rsquo;re more than a café — we&rsquo;re your morning ritual, your celebration venue,
                and your quiet corner in a busy city.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { val: '50+',  label: 'Items baked daily' },
                { val: '4.9★', label: 'Google rating'     },
                { val: '100%', label: 'Made in-house'     },
              ].map(s => (
                <div key={s.label} className="text-center bg-white rounded-2xl border border-lme-border px-6 py-4 shadow-sm">
                  <div className="font-display text-2xl font-bold text-lme-ocean">{s.val}</div>
                  <div className="font-sans text-xs text-lme-text-soft uppercase tracking-wide mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#menu"
                className="inline-flex items-center gap-2 bg-lme-ocean text-white font-sans font-bold text-sm px-7 py-3.5 rounded-full hover:bg-lme-ocean-dark transition-all duration-200 shadow-md shadow-lme-ocean/25">
                See Our Menu
              </a>
              <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-lme-border bg-white text-lme-text-mid font-sans font-semibold text-sm px-7 py-3.5 rounded-full hover:text-[#1877F2] hover:border-[#1877F2]/30 transition-all duration-200">
                <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Follow on Facebook
              </a>
            </div>
          </div>

          {/* Image grid */}
          <div className="reveal-right order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-64 col-span-2">
                <img src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80"
                  alt="Café interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
              </div>
              <div className="rounded-3xl overflow-hidden h-44">
                <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80"
                  alt="Fresh croissants" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
              </div>
              <div className="rounded-3xl overflow-hidden h-44">
                <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
                  alt="Coffee art" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
