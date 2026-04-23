import Link from "next/link"
import { businessInfo, heroImage } from "@/lib/data"

export default function Hero() {
  return (
    
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-brown-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: `url('${heroImage}')`,
        }}
      />


      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
          Luxury Nails.
          <br />
          Unmatched Wellness.
        </h1>
        <p className="mb-8 text-lg   text-white/90 md:text-xl">
          TipTop Nail 2025 Inc in Sheepshead Bay, your beauty best friend.
          Specializes in top-notch nail care and wellness treatments.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/services"
            className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-brown-dark transition-colors hover:bg-peach"
          >
            View Services
          </Link>
          <a
            href={businessInfo.phoneHref}
            className="rounded-full border-2 border-white px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brown-dark"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
