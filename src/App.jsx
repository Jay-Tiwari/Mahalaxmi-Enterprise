import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import SplashScreen from './components/SplashScreen.jsx'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import TrustBar from './components/TrustBar.jsx'
import SolutionsSection from './components/SolutionsSection.jsx'
import WhyChooseUsSection from './components/WhyChooseUsSection.jsx'
import FaqSection from './components/FaqSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'
import FloatingContact from './components/FloatingContact.jsx'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [selectedService, setSelectedService] = useState('')

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false)
  }, [])

  const handleEnquire = useCallback((serviceCategory) => {
    setSelectedService(serviceCategory)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#334155]">
        <AnimatePresence>
          {showSplash && <SplashScreen key="splash" onComplete={handleSplashComplete} />}
        </AnimatePresence>

        <Navbar />

        <main>
          <HeroSection />
          <TrustBar />
          <SolutionsSection onEnquire={handleEnquire} />
          <WhyChooseUsSection />
          <FaqSection />
          <ContactSection selectedService={selectedService} />
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </MotionConfig>
  )
}
