import Link from "next/link"
import { popularServices } from "@/lib/data"

export default function PopularServices() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-brown-light">
          Our Services
        </p>
        <h2 className="mb-2 text-3xl font-bold text-brown-dark">
          Popular Treatments
        </h2>
        <p className="mb-10 text-brown-dark/60">
          Discover our most loved services, crafted with professionalism and care.
        </p>

        <div className="mx-auto max-w-xl space-y-4">
          {popularServices.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm"
            >
              <div className="text-left">
                <h3 className="font-semibold text-brown-dark">{service.name}</h3>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-brown">
                  ${service.price}
                </span>
                <span className="block text-xs text-brown-light">starting at</span>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-8 inline-block rounded-full bg-brown-light px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brown"
        >
          View All Services
        </Link>
      </div>
    </section>
  )
}
