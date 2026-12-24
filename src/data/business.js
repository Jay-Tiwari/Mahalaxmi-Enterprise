import {
  Clock,
  Headphones,
  Monitor,
  ScanBarcode,
  ShieldCheck,
  Store,
  Wrench,
  Award,
} from 'lucide-react'

export const BUSINESS_INFO = {
  name: 'MAHALAXMI ENTERPRISES',
  displayName: 'Mahalaxmi Enterprises',
  owner: 'Vivekanand Tiwari',
  phones: [
    { display: '9757236691', href: 'tel:9757236691' },
    { display: '9223517188', href: 'tel:9223517188' },
  ],
  whatsappHref:
    'https://wa.me/919757236691?text=Hello%20Mahalaxmi%20Enterprises%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.',
  email: 'bdm.mahalaxmi@gmail.com',
  website: 'www.zenexsecurity.com',
  websiteHref: 'https://www.zenexsecurity.com',
  address:
    'Shop No. 2, Gaurav Galaxy, Phase-1, Opp. Amber Plaza Party Hall, Near Vijay Park, Mira Road (E), Thane - 401107.',
  godownAddress:
    'Gala No. 1, Ankush Bungalow, Bhalchandra Patil Chawl, Vartak Galli, Penkar Pada, Opp. Shrushti Gate, Mira Road (E), Thane - 401107.',
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=Gaurav+Galaxy+Phase+1+Opp+Amber+Plaza+Party+Hall+Near+Vijay+Park+Mira+Road+East+Thane+401107',
  godownDirectionsHref:
    'https://www.google.com/maps/search/?api=1&query=Ankush+Bungalow+Bhalchandra+Patil+Chawl+Vartak+Galli+Penkar+Pada+Opp+Shrushti+Gate+Mira+Road+East+Thane+401107',
  mapEmbedSrc:
    'https://maps.google.com/maps?q=Gaurav+Galaxy+Phase+1+Opp+Amber+Plaza+Party+Hall+Mira+Road+East+Thane+401107&t=&z=16&ie=UTF8&iwloc=&output=embed',
  godownMapEmbedSrc:
    'https://maps.google.com/maps?q=Ankush+Bungalow+Bhalchandra+Patil+Chawl+Vartak+Galli+Penkar+Pada+Opp+Shrushti+Gate+Mira+Road+East+Thane+401107&t=&z=16&ie=UTF8&iwloc=&output=embed',
  timings: {
    weekdays: 'Mon – Sat: 10:00 AM – 8:00 PM',
    sunday: 'Sunday: 12:00 PM – 6:00 PM',
  },
  serviceAreas: ['Mira Road', 'Bhayandar', 'Dahisar', 'Kashimira', 'Thane'],
}

export const FAQS = [
  {
    question: 'Do you provide on-site repair and installation support?',
    answer:
      'Yes. We offer doorstep inspection, installation, and troubleshooting for computers, laptops, printers, POS systems, and CCTV cameras across Mira Road, Bhayandar, Dahisar, Kashimira, and Thane.',
  },
  {
    question: 'What is covered under an Annual Maintenance Contract (AMC)?',
    answer:
      'Our AMC plans are tailored for shops, offices, and societies—covering preventive checkups, software/hardware troubleshooting, printer upkeep, CCTV health checks, and priority local support to minimize downtime.',
  },
  {
    question: 'Can you set up CCTV for housing societies and retail shops?',
    answer:
      'Absolutely. We handle HD & IP camera installations, DVR/NVR recording, remote mobile viewing setup, biometric access control, and video door phones with neat, reliable cabling.',
  },
  {
    question: 'Do you help configure POS billing systems and barcode printers?',
    answer:
      'Yes. We supply touch POS systems, wired/wireless barcode scanners, and thermal/label printers—and assist with initial setup and a simple staff walkthrough so your billing counter runs smoothly from day one.',
  },
]

export const TRUST_BADGES = [
  {
    Icon: Award,
    title: 'Genuine Products',
    subtitle: 'Authorized hardware & warranty',
  },
  {
    Icon: Clock,
    title: 'Same-Day Local Support',
    subtitle: 'Quick doorstep assistance',
  },
  {
    Icon: Headphones,
    title: 'Annual Maintenance (AMC)',
    subtitle: 'Worry-free office upkeep',
  },
  {
    Icon: Store,
    title: 'Trusted in Mira Road & Thane',
    subtitle: 'Serving shops, offices & homes',
  },
]

export const SERVICES = [
  {
    id: 'computers-hardware',
    category: 'Computers & Office Hardware',
    Icon: Monitor,
    accentColor: '#1A2B5F',
    description:
      'Reliable desktop, laptop, and printing setups tailored for offices, shops, and home users.',
    points: [
      'Desktops & Business Laptops',
      'All Types of Printers (Laser, Inkjet & Thermal)',
      'Monitors, UPS & Keyboards / Mice',
      'Original Accessories & IT Peripherals',
    ],
  },
  {
    id: 'billing-automation',
    category: 'Billing & Retail Automation',
    Icon: ScanBarcode,
    accentColor: '#00A8C6',
    description:
      'Fast, accurate billing counters that streamline daily checkout and inventory tracking.',
    points: [
      'Billing & P.O.S. Touch Systems',
      'Barcode Scanners (Wired & Wireless)',
      'Barcode Label & Thermal Receipt Printers',
      'Setup & Staff Walkthrough Support',
    ],
  },
  {
    id: 'cctv-security',
    category: 'CCTV & Security Systems',
    Icon: ShieldCheck,
    accentColor: '#C82333',
    description:
      'Clear, dependable surveillance and entry security to protect your premises 24×7.',
    points: [
      'HD & IP C.C.T.V. Camera Installations',
      'DVR / NVR Recording & Mobile Viewing',
      'Biometric & Access Control Systems',
      'Video Door Phones & All Security Systems',
    ],
  },
  {
    id: 'repairs-amc',
    category: 'Repairs, Maintenance & AMC',
    Icon: Wrench,
    accentColor: '#1A2B5F',
    description:
      'Keep your computers, printers, and security cameras running smoothly with zero downtime.',
    points: [
      'Quick Computer, Laptop & Printer Repairing',
      'On-Site Troubleshooting & Maintenance',
      'Flexible Annual Maintenance Contracts (AMC)',
      'Upgrades, Formatting & Preventive Care',
    ],
  },
]

export const WHY_CHOOSE_US = [
  {
    title: 'One-Stop Business Convenience',
    description:
      'Source your desktops, printers, POS billing hardware, CCTV cameras, and ongoing repairs from a single dependable partner.',
  },
  {
    title: 'Transparent & Fair Pricing',
    description:
      'Clear quotations before any work begins—no hidden charges, no unnecessary part replacements, and genuine warranties.',
  },
  {
    title: 'Fast Doorstep Support Near Vijay Park',
    description:
      'Located right at Gaurav Galaxy, Phase-1, Mira Road (E), we reach local shops, offices, and societies quickly when you need us.',
  },
  {
    title: 'Personally Backed by Vivekanand Tiwari',
    description:
      'Direct accountability and long-term relationships built on honest advice, neat installations, and reliable after-sales care.',
  },
]
