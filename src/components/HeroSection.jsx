import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import heroOffice from '../assets/hero-office.jpg'
import heroCctv from '../assets/hero-cctv.jpg'
import heroPos from '../assets/hero-pos.jpg'

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* Subtle diagonal Cyan-to-Navy geometric background accent (right side on desktop) */}
      <div
        className="hero-diagonal-bg pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block"
        aria-hidden="true"
      />
      <div
        className="hero-diagonal-accent pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block"
        aria-hidden="true"
      />

      {/* Soft mobile top-right geometric wash */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00A8C6]/10 blur-3xl lg:hidden"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
        {/* Left Column: Business Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 sm:space-y-5 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00A8C6]/30 bg-[#E6F7FA] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#1A2B5F]">
            <MapPin className="h-3.5 w-3.5 text-[#00A8C6]" />
            Mira Road (E) &amp; Thane&apos;s Trusted Partner
          </div>

          <h1 className="text-[2.1rem] font-extrabold leading-[1.15] tracking-tight text-[#1A2B5F] sm:text-5xl lg:text-[2.95rem]">
            Complete IT, Billing &amp; Security Solutions for Your{' '}
            <span className="text-[#C82333]">Growing Business</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
            From office desktops, printers, and retail POS billing counters to HD CCTV security
            and Annual Maintenance Contracts—dependable products backed by fast local support in
            Mira Road &amp; Thane.
          </p>

          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C82333] px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_8px_20px_rgba(200,35,51,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A71D2A] hover:shadow-[0_12px_24px_rgba(200,35,51,0.28)] active:scale-[0.98]"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1A2B5F] bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-[#1A2B5F] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F4F7FA] active:scale-[0.98]"
            >
              Explore Services
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean Framed Card Collage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 lg:pl-6"
        >
          <div className="relative mx-auto max-w-lg lg:ml-auto lg:mr-0">
            {/* Primary Framed Card: Office Hardware */}
            <div className="animate-float-slow overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_20px_50px_rgba(26,43,95,0.16)]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F4F7FA]">
                <img
                  src={heroOffice}
                  alt="Modern office desktop, laptop, and wireless printer setup"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <div>
                  <p className="text-sm font-bold text-[#1A2B5F]">Computers, Laptops &amp; Printers</p>
                  <p className="text-xs text-[#64748B]">Sales, Setup &amp; Repair Support</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#00A8C6]" />
              </div>
            </div>

            {/* Secondary Two-Card Row Below */}
            <div className="mt-3.5 grid grid-cols-2 gap-3.5">
              {/* CCTV Security Card */}
              <div className="animate-float-delayed overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_14px_34px_rgba(26,43,95,0.14)]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA]">
                  <img
                    src={heroCctv}
                    alt="Commercial CCTV dome and bullet security cameras"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3.5 py-2">
                  <p className="text-xs font-bold text-[#1A2B5F] sm:text-sm">CCTV &amp; Security</p>
                  <p className="text-[0.7rem] text-[#64748B]">HD / IP &amp; Access Control</p>
                </div>
              </div>

              {/* Retail POS Billing Card */}
              <div className="animate-float-slow overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_14px_34px_rgba(26,43,95,0.14)]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA]">
                  <img
                    src={heroPos}
                    alt="Modern retail shop POS billing terminal and barcode scanner"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3.5 py-2">
                  <p className="text-xs font-bold text-[#1A2B5F] sm:text-sm">POS &amp; Billing</p>
                  <p className="text-[0.7rem] text-[#64748B]">Scanners &amp; Label Printers</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
