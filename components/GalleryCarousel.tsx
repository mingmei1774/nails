import Image from "next/image"
import { galleryImages } from "@/lib/data"

export default function GalleryCarousel() {
  const images = galleryImages.slice(0, 6)

  return (
    <section className="overflow-hidden bg-cream py-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-brown-light">
          Our Creations
        </p>
        <h2 className="mb-10 text-3xl font-bold text-brown-dark">
          A Glimpse of Our Work
        </h2>
      </div>

      {/* Scrolling strip */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-scroll-left flex w-max gap-4">
          {[...images, ...images, ...images].map((img, i) => (
            <div
              key={i}
              className="relative h-56 w-56 flex-shrink-0 overflow-hidden rounded-xl md:h-64 md:w-64"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 hover:scale-110"
                sizes="256px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
