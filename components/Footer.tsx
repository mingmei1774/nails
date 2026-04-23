import Link from "next/link"
import { businessInfo } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="bg-salmon text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="mb-3 text-lg font-bold">{businessInfo.name}</h3>
          <p className="text-sm text-white/80">{businessInfo.tagline}</p>
          <a
            href={businessInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block"
            aria-label="Instagram"
          >
            <svg className="h-5 w-5 fill-white/80 hover:fill-white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link href="/" className="text-sm text-white/80 hover:text-white">Home</Link>
            <Link href="/services" className="text-sm text-white/80 hover:text-white">Services</Link>
            <Link href="/gallery" className="text-sm text-white/80 hover:text-white">Gallery</Link>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide">Contact Info</h4>
          <div className="flex flex-col gap-2 text-sm text-white/80">
            <p>{businessInfo.address}, {businessInfo.city}</p>
            <a href={businessInfo.phoneHref} className="hover:text-white">
              Phone: {businessInfo.phone}
            </a>
            <a href={businessInfo.smsHref} className="hover:text-white">
              SMS: {businessInfo.sms}
            </a>
            <a href={`mailto:${businessInfo.email}`} className="hover:text-white">
              {businessInfo.email}
            </a>
            <p>{businessInfo.hours.weekday}</p>
            <p>{businessInfo.hours.weekend}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 py-4 text-center text-sm text-white/60">
        &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
      </div>
    </footer>
  )
}
