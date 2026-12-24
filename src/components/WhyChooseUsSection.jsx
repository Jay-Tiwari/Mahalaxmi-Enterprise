import { motion } from 'framer-motion'
import { CheckCircle2, MapPin, Phone, UserCheck } from 'lucide-react'
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/business.js'

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="border-y border-[#E2E8F0] bg-[#F4F7FA] py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Column: Commitment Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C82333] ring-1 ring-[#E2E8F0]">
            Why Businesses Choose Us
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1A2B5F] sm:text-4xl">
            Honest Advice, Neat Work &amp; Dependable Local Support
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            Running a shop, office, or housing society is demanding enough—you shouldn&apos;t have
            to chase multiple vendors when a printer jams, a billing counter slows down, or a CCTV
            camera needs attention.
          </p>

          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1A2B5F] text-white">
                <UserCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00A8C6]">
                  Owner &amp; Point of Contact
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-[#1A2B5F]">
                  {BUSINESS_INFO.owner}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  &ldquo;Our goal is simple: deliver genuine products at fair prices, install them
                  cleanly, and stand by every customer long after the sale.&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#F1F5F9] pt-4 text-xs font-medium text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C82333]" />
                Near Vijay Park, Mira Road (E)
              </span>
              <a
                href={BUSINESS_INFO.phones[0].href}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1A2B5F] hover:text-[#C82333]"
              >
                <Phone className="h-3.5 w-3.5 text-[#00A8C6]" />
                {BUSINESS_INFO.phones[0].display}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 4 Key Reasons Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {WHY_CHOOSE_US.map(({ title, description }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7FA] text-[#00A8C6]">
                <CheckCircle2 className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="text-base font-bold text-[#1A2B5F]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
