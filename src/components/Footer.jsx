import MELogo from './MELogo.jsx'
import { BUSINESS_INFO } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#00A8C6] bg-[#1A2B5F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white p-0.5 shadow-sm">
                <MELogo size={42} />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs font-medium tracking-[0.12em] text-[#7DDCEB]">
                  IT, Billing &amp; Security Solutions
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Your trusted local partner for computers, laptops, printers, POS billing systems,
              CCTV security, repairing, and AMC across Mira Road (E) &amp; Thane.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#home" className="transition-colors hover:text-[#7DDCEB]">
                  Home
                </a>
              </li>
              <li>
                <a href="#solutions" className="transition-colors hover:text-[#7DDCEB]">
                  Our Solutions
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-[#7DDCEB]">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#7DDCEB]">
                  Contact &amp; Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-white">
              Reach Us
            </h4>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p className="font-semibold text-white">{BUSINESS_INFO.owner}</p>
              <p>
                <a href={BUSINESS_INFO.phones[0].href} className="hover:text-[#7DDCEB]">
                  {BUSINESS_INFO.phones[0].display}
                </a>{' '}
                |{' '}
                <a href={BUSINESS_INFO.phones[1].href} className="hover:text-[#7DDCEB]">
                  {BUSINESS_INFO.phones[1].display}
                </a>
              </p>
              <p>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-[#7DDCEB]">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.websiteHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#7DDCEB]"
                >
                  {BUSINESS_INFO.website}
                </a>
              </p>
              <p className="pt-1 text-xs text-slate-300">
                {BUSINESS_INFO.timings.weekdays} · {BUSINESS_INFO.timings.sunday}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-slate-300 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} Mahalaxmi Enterprises. All rights reserved.</p>
          <p>
            Office: Gaurav Galaxy, Phase-1 &nbsp;|&nbsp; Godown: Penkar Pada, Mira Road (E), Thane
            - 401107
          </p>
        </div>
      </div>
    </footer>
  )
}
