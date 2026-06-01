import ScrollAnimator from './components/ScrollAnimator'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Features  from './components/Features'
import About     from './components/About'
import Menu      from './components/Menu'
import Specials  from './components/Specials'
import Gallery   from './components/Gallery'
import Reviews   from './components/Reviews'
import Location  from './components/Location'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

export default function Home() {
  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Menu />
        <Specials />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
