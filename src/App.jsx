import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandStory from './components/BrandStory'
import SignatureCreations from './components/SignatureCreations'
import DigitalMenu from './components/DigitalMenu'
import CravingSelector from './components/CravingSelector'
import Gallery from './components/Gallery'
import Offers from './components/Offers'
import OrderSection from './components/OrderSection'
import InstagramSection from './components/InstagramSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Cursor from './components/Cursor'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [category, setCategory] = useState('Waffles')
  const onDone = useCallback(() => setLoaded(true), [])

  const exploreMenu = useCallback((cat) => {
    setCategory(cat)
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen loaded={loaded} onDone={onDone} />
      <Cursor />
      <Navbar ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <BrandStory />
        <SignatureCreations />
        <DigitalMenu category={category} setCategory={setCategory} />
        <CravingSelector onExplore={exploreMenu} />
        <Gallery />
        <Offers />
        <OrderSection />
        <InstagramSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  )
}
