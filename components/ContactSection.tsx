import { businessInfo } from "@/lib/data"

export default function ContactSection() {
  return (
    <section className="bg-peach py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-bold text-brown-dark">
            Visit Our Salon
          </h2>
          <p className="text-brown-dark/60">
            Located in the heart of Brooklyn, we&apos;re here to pamper you with the finest nail care experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Info cards */}
          <div className="space-y-6">
            {/* Address */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-2 font-bold text-brown-dark">Address</h3>
              <p className="text-sm text-brown-dark/70">
                {businessInfo.address}
                <br />
                {businessInfo.city}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  businessInfo.address + ", " + businessInfo.city
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-brown-light hover:text-brown"
              >
                Open in Google Maps &rarr;
              </a>
            </div>

            {/* Contact */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-2 font-bold text-brown-dark">Contact</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-brown-dark/50">Phone: </span>
                  <a href={businessInfo.phoneHref} className="font-medium text-brown-light hover:text-brown">
                    {businessInfo.phone}
                  </a>
                </div>
                <div>
                  <span className="text-brown-dark/50">SMS: </span>
                  <a href={businessInfo.smsHref} className="font-medium text-brown-light hover:text-brown">
                    {businessInfo.sms}
                  </a>
                </div>
                <div>
                  <span className="text-brown-dark/50">Email: </span>
                  <a href={`mailto:${businessInfo.email}`} className="font-medium text-brown-light hover:text-brown">
                    {businessInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-2 font-bold text-brown-dark">Hours</h3>
              <div className="text-sm text-brown-dark/70">
                <p>Monday - Sunday: 9:00 AM - 7:30 PM</p>
                <p className="mt-1 font-medium text-brown-light">Open 7 days a week</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-xl shadow-sm">
            <iframe
              src={businessInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salon location on Google Maps"
            />
          </div>
        </div>

        {/* Amenities */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-brown-dark/60">
          <span>Parking available</span>
          <span>Wheelchair accessible</span>
          <span>All payment methods accepted</span>
        </div>
      </div>
    </section>
  )
}
