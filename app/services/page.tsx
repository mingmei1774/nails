"use client"

import { useState } from "react"
import { services, categories, businessInfo } from "@/lib/data"

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All Services")

  const filteredServices =
    activeCategory === "All Services"
      ? services
      : services.filter((s) => s.category === activeCategory)

  const groupedServices = filteredServices.reduce<Record<string, typeof services>>((acc, service) => {
    const group = acc[service.category] ?? []
    return { ...acc, [service.category]: [...group, service] }
  }, {})

  return (
    <div className="bg-peach">
      {/* Header */}
      <div className="bg-gradient-to-b from-brown-dark to-brown py-16 text-center text-white">
        <div className="mb-2 text-3xl">&#128133;</div>
        <h1 className="mb-4 text-4xl font-bold">Our Services &amp; Pricing</h1>
        <p className="mx-auto max-w-xl text-white/80">
          Experience luxury nail care with our comprehensive range of
          professional services. All prices are starting points and may vary.
        </p>
      </div>

      {/* Category filters */}
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-brown-light text-white"
                  : "bg-white text-brown-dark/70 hover:bg-peach-dark"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Service lists */}
      <div className="mx-auto max-w-3xl px-6 py-10">
        {Object.entries(groupedServices).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h2 className="mb-4 text-center text-sm font-bold uppercase tracking-widest text-brown-light">
              {category}
            </h2>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="divide-y divide-peach-dark/30">
                {items.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
                  >
                    <div>
                      <h3 className="font-semibold text-brown-dark">
                        {service.name}
                      </h3>
                      <p className="text-sm text-brown-dark/50" dangerouslySetInnerHTML={{ __html: service.description }} />

                    </div>
                    <div className="ml-4 text-right">
                      <span className="text-lg font-bold text-brown">
                        ${service.price}
                      </span>
                      <span className="block text-xs text-brown-light">
                        starting at
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-b from-peach to-peach-dark py-16 text-center">
        <h3 className="mb-3 text-2xl font-bold text-brown-dark">
          Ready to Book Your Appointment?
        </h3>
        <p className="mb-6 text-brown-dark/60">
          Call us today to schedule your perfect nail care experience.
        </p>
        <a
          href={businessInfo.phoneHref}
          className="inline-block rounded-full bg-brown-light px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brown"
        >
          Call Us
        </a>
      </div>
    </div>
  )
}