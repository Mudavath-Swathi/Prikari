import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import StorySection from './components/StorySection'
import CollectionSection from './components/CollectionSection'
import WhyKalamkari from './components/WhyKalamkari'
import CraftTimeline from './components/CraftTimeline'
import Testimonials from './components/Testimonials'
import InstagramGallery from './components/InstagramGallery'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <StorySection />
      <CollectionSection />
      <WhyKalamkari />
      <CraftTimeline />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
      <Footer />
    </main>
  )
}