import { useEffect } from 'react'
import Lenis from 'lenis'
import { Navigation } from './components/layout/Navigation'
import { Hero } from './components/sections/Hero'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { LifestyleStorytelling } from './components/sections/LifestyleStorytelling'
import { ProductJourney } from './components/sections/ProductJourney'
import { IngredientStory } from './components/sections/IngredientStory'
import { BeforeAfter } from './components/sections/BeforeAfter'
import { TrendingStats } from './components/sections/TrendingStats'
import { WhyChoose } from './components/sections/WhyChoose'
import { SocialProof } from './components/sections/SocialProof'
import { Footer } from './components/sections/Footer'

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-background selection:bg-primary-coral selection:text-white relative">
      {/* Navigation Layer */}
      <Navigation />
      
      {/* Page Sections */}
      <main>
        <Hero />
        <ProductShowcase />
        <LifestyleStorytelling />
        <ProductJourney />
        <IngredientStory />
        <BeforeAfter />
        <TrendingStats />
        <WhyChoose />
        <SocialProof />
      </main>

      {/* Footer Layer */}
      <Footer />
    </div>
  )
}

export default App
