export interface Service {
  readonly name: string
  readonly description: string
  readonly price: string
  readonly category: string
}

export interface Testimonial {
  readonly quote: string
  readonly name: string
  readonly service: string
}

export interface BusinessInfo {
  readonly name: string
  readonly tagline: string
  readonly address: string
  readonly city: string
  readonly phone: string
  readonly phoneHref: string
  readonly sms: string
  readonly smsHref: string
  readonly email: string
  readonly hours: {
    readonly weekday: string
    readonly weekend: string
  }
  readonly instagram: string
  readonly mapEmbedUrl: string
}

export const businessInfo: BusinessInfo = {
  name: "TipTop Nails",
  tagline: "Your beauty best friend in Sheepshead Bay.",
  address: "3051 Avenue U (between Coyle St & Avenue U)",
  city: "Brooklyn, NY 11229",
  phone: "(718) 615-4018",
  phoneHref: "tel:+17186154018",
  sms: "(646) 707-8082",
  smsHref: "sms:+16467078082",
  email: "tiptopnails3051@gmail.com",
  hours: {
    weekday: "Mon-Sun: 9:00 AM – 7:30 PM",
    weekend: "Open 7 days a week",
  },
  instagram: "https://www.instagram.com/TIPTOPNAIL2025",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=3051+Avenue+U,+Brooklyn,+NY+11229&t=&z=15&ie=UTF8&iwloc=&output=embed",
}

export const services: readonly Service[] = [
  // Pedicures
  { name: "Normal Pedicure", description: "Classic pedicure with nail shaping and polish", price: "23.00", category: "Pedicures" },
  { name: "Color Gel Pedicure", description: "Long-lasting gel color application", price: "40.00", category: "Pedicures" },
  { name: "Gel French Pedicure", description: "Durable gel French manicure for feet", price: "50.00", category: "Pedicures" },
  { name: "Cucumber Spa", description: "<span style='color: red;'>10 min Massage + paraffin + hot stone</span><br/> Cucumber pedicure provides rich vitamins A, B & C. It contains ascorbic acid which helps ease fluid retention.", price: "42.00", category: "Pedicures" },
  { name: "Green Tea Detox", description: "<span style='color: red;'>10 min Massage + paraffin + hot stone</span><br/> Green tea relaxes stress out of skin, containsantioxidants healing. benefits it boosts your skin'simmunity, detoxify and protect your skin.", price: "42.00", category: "Pedicures" },
  { name: "Lavender Relieve", description: "<span style='color: red;'>10 min Massage + paraffin + hot stone</span><br/> Eliminate nervous tension, relieve pain, disinfect thescalp and skin, enhance blood circulation and treat respiratory problems.", price: "42.00", category: "Pedicures" },
  { name: "Callus Treatment",description:'',price:'10.00',category:"Pedicures"},
  // Manicures
  { name: "Normal Manicure", description: "Classic manicure with nail care and polish", price: "13.00", category: "Manicures" },
  { name: "Color Gel Manicure", description: "Chip-resistant gel color that lasts", price: "30.00", category: "Manicures" },
  { name: "Color Gel French Manicure", description: "Long-lasting gel French manicure", price: "40.00", category: "Manicures" },
  { name: "Powder Gel Color", description: "Durable and vibrant color with the strength of gel powder", price: "42.00", category: "Manicures" },
  { name: "Powder Gel French", description: "A classic, long-lasting French manicure using gel powder", price: "55.00", category: "Manicures" },
  { name: "Rubber Gel Manicue", description: "Rubber gel base a thick, flexible,soak-off gel polish used as a foundation  to Strenthen, natural nails", price: "38.00", category: "Manicures" },
  // New Sets
  { name: "Tip with Acrylic", description: "Natural looking nail extensions with acrylic", price: "44.99", category: "New Sets" },
  { name: "Powder extensions", description: "Dip powder with extensions combined plastic tip to lengthen natural nail", price: "54.99", category: "New Sets" },
   { name: "TipTop Gel-X", description: "Premium gel-x nail extension system", price: "64.99", category: "New Sets" },
  { name: "Complete UV Gel", description: "Full set UV gel application", price: "69.99", category: "New Sets" },
  { name: "Nail Removal", description: "Safe removal of existing nail enhancements", price: "9.99", category: "New Sets" },
  { name: "Nail Repairs", description: "Fix broken or damaged nails", price: "4.99", category: "New Sets" },

  // Fill In
  { name: "Acrylic Filling", description: "Maintenance for acrylic nail extensions", price: "34.99", category: "Fill In" },
  { name: "UV Gel Filling", description: "Touch-up service for UV gel nails", price: "54.99", category: "Fill In" },
  { name: "Tip Top Giel-X filling", description: " Apres Gel-X extensions adds builder gel to the  cuticle regrowth area typically 2-3 weeks after application ", price: "54.99", category: "Fill In" },
  // Waxing
  { name: "Eyebrow", description: "Professional eyebrow shaping and waxing", price: "8.00", category: "Waxing" },
  { name: "Lip", description: "Upper lip hair removal", price: "7.00", category: "Waxing" },
  { name: "Chin", description: "Smooth chin waxing service", price: "10.00", category: "Waxing" },
  { name: "Under Arm", description: "Complete underarm waxing", price: "15.00", category: "Waxing" },
  { name: "Half Arm", description: "Lower or upper arm waxing", price: "25.00", category: "Waxing" },
  { name: "Full Arm", description: "Complete arm hair removal", price: "40.00", category: "Waxing" },
  { name: "Half Leg", description: "Lower or upper leg waxing", price: "30.00", category: "Waxing" },
  { name: "Full Leg", description: "Complete leg hair removal", price: "45.00", category: "Waxing" },
  { name:"Bikini",description:"",price:"25.00",category: "Waxing"},
  { name:"Brazilian",description:"",price:"45.00",category: "Waxing"},
]

export const categories: readonly string[] = [
  "All Services",
  "Pedicures",
  "Manicures",
  "New Sets",
  "Fill In",
  "Waxing",
]

export const popularServices: readonly Service[] = [
  services.find((s) => s.name === "Powder Gel Color")!,
  services.find((s) => s.name === "Tip with Acrylic")!,
  services.find((s) => s.name === "Complete UV Gel")!,
  services.find((s) => s.name === "TipTop Gel-X")!,
]

export const testimonials: readonly Testimonial[] = [
  {
    quote: "Best nail salon On U! The attention to detail is incredible and the salon is always spotless. Highly recommend!",
    name: "HIba  Massis",
    service: "Gel X extension",
  },
  {
    quote: "I've been coming here for over a year and the quality is always consistent. Love the gel manicures!",
    name: "Sarah M.",
    service: "Gel Manicure",
  },
  {
    quote: "The spa pedicure is absolutely divine. Such a relaxing experience with amazing results every time.",
    name: "Maria K.",
    service: "Spa Pedicure",
  },
  {
    quote: "Friendly staff, beautiful work, and fair prices. What more could you ask for? My go-to nail salon!",
    name: "Amanda R.",
    service: "French Manicure",
  },
  {
    quote: "The nail art designs here are stunning. They can create anything you show them. True artists!",
    name: "Lisa T.",
    service: "Nail Art",
  },
]

export const galleryImages: readonly { src: string; alt: string }[] = [
  { src: "/images/gallery/nail-01.jpg", alt: "Beautiful nail art design" },
  { src: "/images/gallery/nail-02.jpg", alt: "Elegant nail design" },
  { src: "/images/gallery/nail-03.jpg", alt: "Stylish nail art" },
  { src: "/images/gallery/nail-04.jpg", alt: "Creative nail design" },
]

export const heroImage = "/images/store.jpg"