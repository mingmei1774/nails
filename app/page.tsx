import Hero from "@/components/Hero"
import GalleryCarousel from "@/components/GalleryCarousel"
import Testimonials from "@/components/Testimonials"
import PopularServices from "@/components/PopularServices"
import ContactSection from "@/components/ContactSection"

export default function Home() {
  return (
    <>
      <Hero />
      <GalleryCarousel />
      <Testimonials />
      <PopularServices />
      <ContactSection />
    </>
  )
}
