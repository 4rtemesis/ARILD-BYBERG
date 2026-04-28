import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Trust from '@/components/Trust'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Info from '@/components/Info'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Contact />
        <Info />
      </main>
      <Footer />
    </>
  )
}
