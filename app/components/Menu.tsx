'use client'
import { useState } from 'react'

const items = [
  {
    name: 'Mermaid Cheesecake',
    category: 'cakes',
    desc: 'Teal-glazed Japanese cotton cheesecake with a salted butter biscuit base. Velvety, light, and unmistakably us.',
    price: 180,
    tag: 'Signature',
    tagColor: 'bg-lme-ocean text-white',
    img: 'photo-1578985545062-69928b1d9587',
  },
  {
    name: 'Butter Croissant',
    category: 'pastries',
    desc: 'Laminated with French AOP butter, baked until the layers shatter and the inside is honeyed and warm.',
    price: 90,
    tag: 'Bestseller',
    tagColor: 'bg-lme-yellow text-lme-text',
    img: 'photo-1555507036-ab1f4038808a',
  },
  {
    name: 'Pearl Egg Tart',
    category: 'pastries',
    desc: 'Silky custard filling in a crispy shortcrust shell, finished with a touch of sea salt and vanilla.',
    price: 75,
    tag: 'Daily Fresh',
    tagColor: 'bg-lme-pink text-lme-text',
    img: 'photo-1464349095431-e9a21285b5f3',
  },
  {
    name: 'Ocean Latte',
    category: 'drinks',
    desc: 'Butterfly-pea flower milk tea layered with espresso. A colour-shifting morning ritual in a glass.',
    price: 140,
    tag: 'Instagram Fav',
    tagColor: 'bg-lme-teal text-white',
    img: 'photo-1495474472287-4d71bcdd2085',
  },
  {
    name: 'Coral Danish',
    category: 'pastries',
    desc: 'Seasonal fruit danish with almond cream and a glossy fruit glaze. Rotating toppings — always a surprise.',
    price: 120,
    tag: 'Seasonal',
    tagColor: 'bg-lme-coral/20 text-lme-coral',
    img: 'photo-1490645935967-10de6ba17061',
  },
  {
    name: 'Little Mermaid Layer Cake',
    category: 'cakes',
    desc: 'Six layers of vanilla chiffon, ocean-blue cream, and fresh seasonal berries. Perfect for celebrations.',
    price: 320,
    tag: 'Pre-Order',
    tagColor: 'bg-lme-ocean-pale text-lme-ocean-dark border border-lme-border',
    img: 'photo-1559620192-032c4bc4674e',
  },
]

const tabs = ['All', 'Pastries', 'Cakes', 'Drinks']

export default function Menu() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter(i => i.category === active.toLowerCase())

  return (
    <section id="menu" className="bg-lme-ocean-pale py-24 relative">
      {/* Top wave from cream */}
      <div className="absolute top-0 inset-x-0 overflow-hidden leading-none" style={{ transform: 'rotate(180deg)', height: 72 }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block w-full h-full">
          <path d="M0,40 C240,72 480,8 720,40 C960,72 1200,8 1440,40 L1440,72 L0,72 Z" fill="#FBF8F2"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="reveal inline-flex items-center gap-2 bg-lme-ocean/10 border border-lme-ocean/20 text-lme-ocean text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-5">
            ✦ Menu Highlights
          </div>
          <h2 className="reveal font-display text-4xl sm:text-5xl font-semibold text-lme-text mb-3 d1">
            Today&rsquo;s <span className="italic text-lme-ocean">Favourites</span>
          </h2>
          <p className="reveal text-lme-text-mid font-sans text-lg max-w-md mx-auto leading-relaxed d2">
            Everything baked this morning. Everything worth the wait.
          </p>

          {/* Tabs */}
          <div className="reveal flex flex-wrap justify-center gap-2 mt-8 d3">
            {tabs.map(t => (
              <button key={t} onClick={() => setActive(t)}
                className={`px-6 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-200 ${
                  active === t
                    ? 'bg-lme-ocean text-white shadow-md shadow-lme-ocean/20'
                    : 'bg-white text-lme-text-mid border border-lme-border hover:border-lme-ocean/30 hover:text-lme-ocean'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div key={`${active}-${item.name}`}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-lme-ocean/10 hover:-translate-y-1.5 transition-all duration-300 group border border-lme-border/40"
              style={{ animation: `cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) ${i*60}ms both` }}>

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img src={`https://images.unsplash.com/${item.img}?auto=format&fit=crop&w=600&q=80`}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy" decoding="async"/>
                <span className={`absolute top-3 left-3 text-xs font-sans font-bold px-3 py-1 rounded-full ${item.tagColor}`}>
                  {item.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-semibold text-xl text-lme-text group-hover:text-lme-ocean transition-colors duration-200">
                    {item.name}
                  </h3>
                  <span className="font-display text-xl font-bold text-lme-ocean shrink-0">฿{item.price}</span>
                </div>
                <p className="font-sans text-lme-text-mid text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white border border-lme-border text-lme-text-mid font-sans font-semibold text-sm px-8 py-3.5 rounded-full hover:text-lme-ocean hover:border-lme-ocean/30 transition-all duration-200 shadow-sm">
            See Full Menu on Facebook →
          </a>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path d="M0,32 C360,64 720,0 1080,32 C1260,48 1380,16 1440,32 L1440,72 L0,72 Z" fill="#FBF8F2"/>
        </svg>
      </div>
    </section>
  )
}
