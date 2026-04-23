"use client"

import { useState } from "react"
import { testimonials } from "@/lib/data"

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  return (
    <section className="bg-peach py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="mb-2 text-3xl font-bold text-brown-dark">
          What Our Clients Say
        </h2>
        <p className="mb-10 text-brown-dark/60">
          Don&apos;t just take our word for it - hear from our satisfied customers.
        </p>

        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-4 text-4xl text-brown-light">&ldquo;</div>
          <p className="mb-6 text-lg leading-relaxed text-brown-dark/80">
            {testimonials[current].quote}
          </p>
          <div className="mb-1 font-semibold text-brown-dark">
            {testimonials[current].name}
          </div>
          <div className="text-sm text-brown-light">
            {testimonials[current].service}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                i === current ? "bg-brown" : "bg-brown/30"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
