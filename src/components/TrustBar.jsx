import { motion } from 'framer-motion'
import { TRUST_BADGES } from '../data/business.js'

export default function TrustBar() {
  return (
    <section
      aria-label="Key business assurances"
      className="border-y border-[#E2E8F0] bg-[#F4F7FA]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
        {TRUST_BADGES.map(({ Icon, title, subtitle }, idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3.5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1A2B5F] shadow-sm ring-1 ring-[#E2E8F0]">
              <Icon className="h-5 w-5 text-[#00A8C6]" strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A2B5F]">{title}</p>
              <p className="text-xs text-[#64748B]">{subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
