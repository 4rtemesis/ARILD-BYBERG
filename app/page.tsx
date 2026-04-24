import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Trust from '@/components/Trust'
import Services from '@/components/Services'
import BathroomFeature from '@/components/BathroomFeature'
import Emergency from '@/components/Emergency'
import Process from '@/components/Process'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import MobileCallButton from '@/components/MobileCallButton'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <BathroomFeature />
        <Emergency />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileCallButton />
    </>
  )
}
