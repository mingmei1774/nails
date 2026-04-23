import Image from "next/image"
import { galleryImages } from "@/lib/data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery | Luxe Nails Spa",
  description: "Browse our gallery of beautiful nail designs and art.",
}

export default function GalleryPage() {
  return (
    <div className="bg-peach">
      {/* Header */}
      <div className="bg-gradient-to-b from-brown-dark to-brown py-16 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold">Our Gallery</h1>
        <p className="mx-auto max-w-xl text-white/80">
          Browse our collection of beautiful nail designs created by our talented
          artists.
        </p>
      </div>

      {/* Image grid */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-xl shadow-sm"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-brown-dark/0 transition-colors duration-300 group-hover:bg-brown-dark/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
