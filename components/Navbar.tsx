"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { businessInfo } from "@/lib/data"
import PromoBanner from "@/components/PromoBanner"  // 导入横幅组件

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/gallery", label: "Gallery" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      {/* 促销横幅 */}
      <PromoBanner />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* 原有导航内容保持不变 */}
        <Link href="/" className="text-xl font-bold text-brown">
          {businessInfo.name}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brown ${
                pathname === link.href
                  ? "text-brown underline underline-offset-8 decoration-2"
                  : "text-brown-dark/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={businessInfo.phoneHref}
            className="rounded-full bg-brown-light px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brown"
          >
            Call Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-brown-dark transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-brown-dark transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-brown-dark transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-peach-dark bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-medium ${
                  pathname === link.href ? "text-brown" : "text-brown-dark/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={businessInfo.phoneHref}
              className="inline-block rounded-full bg-brown-light px-5 py-2 text-center text-sm font-semibold text-white"
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </header>
  )
}