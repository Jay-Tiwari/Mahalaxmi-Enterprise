import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { SERVICES } from '../data/business.js'

export default function SolutionsSection({ onEnquire }) {
  return (
    <section id="solutions" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="inline-block rounded-full bg-[#E6F7FA] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#00A8C6]">
            Our Business Solutions
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1A2B5F] sm:text-4xl">
            Everything Your Shop or Office Needs Under One Roof
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Clear, dependable products and services backed by experienced technicians in Mira Road
            &amp; Thane.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map(({ id, category, Icon, accentColor, description, points }, idx) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CBD5E1] hover:shadow-[0_18px_40px_rgba(26,43,95,0.09)] sm:p-8"
            >
              {/* Top color bar revealed on hover */}
              <div
                className="absolute left-0 right-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl transition-colors duration-300"
                  style={{ backgroundColor: `${accentColor}12`, color: accentColor }}
                >
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <span className="text-xs font-bold tracking-[0.14em] text-[#94A3B8]">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#1A2B5F]">{category}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <span
                      className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${accentColor}18`, color: accentColor }}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.75} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-[#F1F5F9] pt-4">
                <button
                  type="button"
                  onClick={() => onEnquire(category)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#1A2B5F] transition-colors hover:text-[#C82333]"
                >
                  Enquire
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
