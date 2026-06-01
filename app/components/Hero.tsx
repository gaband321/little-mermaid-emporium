export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1920&q=85')" }}/>

      {/* Soft gradient overlays — lighter than restaurant sites */}
      <div className="absolute inset-0 bg-gradient-to-b from-lme-ocean-dark/70 via-lme-ocean/40 to-lme-ocean-dark/60"/>
      <div className="absolute inset-0 bg-gradient-to-r from-lme-ocean-dark/30 via-transparent to-lme-ocean-dark/30"/>

      {/* Floating bubble decorations */}
      <div className="absolute top-32 right-20 w-40 h-40 rounded-full border border-white/10 hidden lg:block"/>
      <div className="absolute top-48 right-32 w-20 h-20 rounded-full border border-white/8 hidden lg:block"/>
      <div className="absolute bottom-40 left-16 w-28 h-28 rounded-full border border-white/8 hidden lg:block"/>

      {/* Content — centred */}
      <div className="relative z-10 w-full text-center px-4 sm:px-6 pt-24 pb-32">

        {/* Tag */}
        <div className="hero-tag inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-sans font-semibold tracking-[0.22em] uppercase px-5 py-2 rounded-full mb-8">
          <svg className="w-3.5 h-3.5 text-lme-yellow" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
          Artisan Bakery &amp; Café · Bangkok
        </div>

        {/* Headline */}
        <h1 className="hero-title font-display text-white leading-tight mb-6">
          <span className="block font-light italic text-4xl sm:text-5xl lg:text-6xl mb-2">
            Where Every Morning
          </span>
          <span className="block font-bold text-5xl sm:text-6xl lg:text-8xl">
            Begins with
            <span className="relative inline-block ml-4">
              <span className="relative z-10">Magic</span>
              <svg className="absolute -bottom-2 left-0 right-0 w-full" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                <path d="M0 8 Q50 0 100 8 Q150 16 200 8" stroke="#F7E05C" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </span>
        </h1>

        {/* Subline */}
        <p className="hero-sub font-sans text-white/75 text-lg sm:text-xl leading-relaxed mb-12 max-w-xl mx-auto font-light">
          Ocean-inspired pastries, handcrafted breads, and specialty coffee
          — freshly made every single morning in Bangkok.
        </p>

        {/* CTAs */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#menu"
            className="group inline-flex items-center gap-2.5 bg-white text-lme-ocean-dark font-sans font-bold text-sm tracking-wide px-8 py-4 rounded-full hover:bg-lme-yellow transition-all duration-300 shadow-xl shadow-black/20 hover:-translate-y-0.5">
            Order Now
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
          <a href="#location"
            className="inline-flex items-center gap-2.5 border-2 border-white/40 text-white font-sans font-semibold text-sm tracking-wide px-8 py-4 rounded-full hover:bg-white/15 hover:border-white/70 transition-all duration-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            </svg>
            Visit Us
          </a>
        </div>

        {/* Social proof */}
        <div className="hero-cta mt-14 flex items-center justify-center gap-6">
          <div className="flex -space-x-2">
            {['#F5C1D0','#78C4E0','#F7E05C','#4DBFBF'].map((c,i)=>(
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white/30 text-[10px] font-bold text-white flex items-center justify-center"
                style={{ backgroundColor: c }}>
                {['S','A','N','P'][i]}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex gap-0.5 mb-0.5">
              {[...Array(5)].map((_,i)=>(
                <svg key={i} className="w-3.5 h-3.5 text-lme-yellow fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-white/60 text-xs font-sans"><span className="text-white font-semibold">4.9</span> · loved by Bangkok</p>
          </div>
        </div>
      </div>

      {/* Wave transition to cream */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C240,72 480,8 720,40 C960,72 1200,8 1440,40 L1440,72 L0,72 Z" fill="#FBF8F2"/>
        </svg>
      </div>
    </section>
  )
}
