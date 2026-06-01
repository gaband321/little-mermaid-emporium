export default function Location() {
  return (
    <section id="location" className="bg-lme-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="reveal inline-flex items-center gap-2 bg-lme-ocean-pale border border-lme-border text-lme-ocean text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-5">
            📍 Find Us
          </div>
          <h2 className="reveal font-display text-4xl sm:text-5xl font-semibold text-lme-text d1">
            Come <span className="italic text-lme-ocean">Say Hello</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8 reveal-left">
            <div className="bg-white rounded-3xl border border-lme-border/60 p-7 shadow-sm">
              <h3 className="font-display font-semibold text-2xl text-lme-text mb-5">Little Mermaid Emporium</h3>

              {/* Address */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-9 h-9 bg-lme-ocean-pale rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-lme-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div className="font-sans text-lme-text-mid text-sm leading-relaxed">
                  <p className="font-semibold text-lme-text">Near The EmQuartier</p>
                  <p>Sukhumvit Rd, Khlong Tan Nuea</p>
                  <p>Watthana, Bangkok 10110</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-9 h-9 bg-lme-yellow-pale rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-lme-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div className="font-sans text-sm">
                  <p className="font-semibold text-lme-text mb-1">Opening Hours</p>
                  <p className="text-lme-text-mid">Monday – Sunday</p>
                  <p className="font-semibold text-lme-ocean text-base">10:00 – 20:00</p>
                  <p className="text-lme-text-soft text-xs mt-0.5">Open every day · No holidays</p>
                </div>
              </div>

              {/* Facebook */}
              <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 group">
                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>
                <div className="font-sans text-sm">
                  <div className="text-lme-text-soft text-xs">Facebook</div>
                  <div className="text-lme-text-mid font-semibold group-hover:text-[#1877F2] transition-colors">Little Mermaid Emporium</div>
                </div>
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <a href="https://www.google.com/maps/place/Little+Mermaid+Emporium/@13.729783,100.5687026,19z"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-lme-ocean text-white font-sans font-bold text-sm px-6 py-3.5 rounded-full hover:bg-lme-ocean-dark transition-all duration-200 shadow-md shadow-lme-ocean/20">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
                </svg>
                Get Directions
              </a>
              <a href="#contact"
                className="flex items-center justify-center gap-2 border border-lme-border bg-white text-lme-text-mid font-sans font-semibold text-sm px-6 py-3.5 rounded-full hover:border-lme-ocean/30 hover:text-lme-ocean transition-all duration-200">
                Visit Us
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 reveal-right">
            <div className="rounded-3xl overflow-hidden shadow-xl shadow-lme-ocean/10 h-[440px] border border-lme-border/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d200!2d100.5687026!3d13.729783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29f03d158b8c7%3A0x55ac0ccba0be4379!2sLittle+Mermaid+Emporium!5e0!3m2!1sen!2sth!4v1748700000000!5m2!1sen!2sth"
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Little Mermaid Emporium Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
