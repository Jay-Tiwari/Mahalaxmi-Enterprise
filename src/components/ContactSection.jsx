import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { BUSINESS_INFO, SERVICES } from '../data/business.js'

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.category),
  'General Inquiry / Bulk Order',
]

export default function ContactSection({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [activeLocation, setActiveLocation] = useState('office')

  const currentMap =
    activeLocation === 'office'
      ? {
          label: 'Office',
          heading: 'Gaurav Galaxy, Phase-1, Mira Road (E)',
          line1: 'Shop No. 2, Gaurav Galaxy, Phase-1, Opp. Amber Plaza Party Hall',
          line2: 'Near Vijay Park, Mira Road (E), Thane - 401107',
          embedSrc: BUSINESS_INFO.mapEmbedSrc,
          directionsHref: BUSINESS_INFO.directionsHref,
          iframeTitle: 'Mahalaxmi Enterprises Office Location Map',
        }
      : {
          label: 'Godown',
          heading: 'Penkar Pada, Opp. Shrushti Gate, Mira Road (E)',
          line1: 'Gala No. 1, Ankush Bungalow, Bhalchandra Patil Chawl, Vartak Galli',
          line2: 'Penkar Pada, Opp. Shrushti Gate, Mira Road (E), Thane - 401107',
          embedSrc: BUSINESS_INFO.godownMapEmbedSrc,
          directionsHref: BUSINESS_INFO.godownDirectionsHref,
          iframeTitle: 'Mahalaxmi Enterprises Godown Location Map',
        }

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }))
      setSubmitted(false)
    }
  }, [selectedService])

  const buildInquiryMessage = () => {
    const name = formData.name.trim()
    const phone = formData.phone.trim()
    const service = formData.service
    const extra = formData.message.trim()
    const base = `Hello Mahalaxmi Enterprises, I am ${name} (${phone}) and I needed service for ${service}.`
    return extra ? `${base} ${extra}` : base
  }

  const whatsappInquiryHref = `https://wa.me/919757236691?text=${encodeURIComponent(
    buildInquiryMessage(),
  )}`
  const mailtoInquiryHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Service Inquiry: ${formData.service} - ${formData.name.trim()}`,
  )}&body=${encodeURIComponent(buildInquiryMessage())}`

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      service: SERVICE_OPTIONS[0],
      message: '',
    })
    setSubmitted(false)
  }

  return (
    <section id="contact" className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E6F7FA] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#00A8C6]">
            Contact &amp; Quick Inquiry
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1A2B5F] sm:text-4xl">
            Let&apos;s Discuss Your Requirement
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Call us directly, visit our shop near Vijay Park, or send your requirement on WhatsApp
            or email for a prompt response.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Business Contact Card */}
          <Reveal className="flex flex-col justify-between rounded-2xl bg-[#1A2B5F] p-7 text-white shadow-[0_20px_45px_rgba(26,43,95,0.18)] sm:p-9 lg:col-span-5">
            <div>
              <div className="mb-6 flex items-center gap-3 border-b border-white/15 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7DDCEB]">
                    Contact Person
                  </p>
                  <p className="text-lg font-bold text-white">{BUSINESS_INFO.owner}</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-bold">
                      <a
                        href={BUSINESS_INFO.phones[0].href}
                        className="text-white transition-colors hover:text-[#7DDCEB]"
                      >
                        {BUSINESS_INFO.phones[0].display}
                      </a>
                      <span className="text-white/40">|</span>
                      <a
                        href={BUSINESS_INFO.phones[1].href}
                        className="text-white transition-colors hover:text-[#7DDCEB]"
                      >
                        {BUSINESS_INFO.phones[1].display}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-[#7DDCEB] sm:text-base"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Website
                    </p>
                    <a
                      href={BUSINESS_INFO.websiteHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#7DDCEB] sm:text-base"
                    >
                      {BUSINESS_INFO.website}
                      <ExternalLink className="h-3.5 w-3.5 text-[#00A8C6]" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Office Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Godown Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">
                      {BUSINESS_INFO.godownAddress}
                    </p>
                    <a
                      href={BUSINESS_INFO.godownDirectionsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7DDCEB] hover:text-white"
                    >
                      Get Godown Directions
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#00A8C6]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-300">
                      Office Timings &amp; Service Areas
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {BUSINESS_INFO.timings.weekdays}
                    </p>
                    <p className="text-xs text-slate-200">{BUSINESS_INFO.timings.sunday}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {BUSINESS_INFO.serviceAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.7rem] font-medium text-[#E6F7FA]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <a
                href={BUSINESS_INFO.directionsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C82333] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#A71D2A] active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" />
                Get Directions on Google Maps
              </a>
            </div>
          </Reveal>

          {/* Right Column: Request a Callback Form */}
          <Reveal
            delay={80}
            className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 shadow-sm sm:p-9 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F7FA] text-[#00A8C6]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#1A2B5F]">
                  Ready to Send, {formData.name || 'Friend'}!
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
                  Choose WhatsApp or Email below to send your pre-filled inquiry for{' '}
                  <span className="font-semibold text-[#1A2B5F]">{formData.service}</span> directly
                  to Mahalaxmi Enterprises.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappInquiryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1FB857]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={mailtoInquiryHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A2B5F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#132048]"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#1A2B5F] transition-colors hover:bg-[#F4F7FA]"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-[#1A2B5F]">Request a Callback</h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Fill in your details below and send directly via WhatsApp or email—or call us on{' '}
                  <a
                    href={BUSINESS_INFO.phones[0].href}
                    className="font-semibold text-[#1A2B5F] underline decoration-[#00A8C6] underline-offset-2 hover:text-[#C82333]"
                  >
                    {BUSINESS_INFO.phones[0].display}
                  </a>
                  .
                </p>

                <form onSubmit={handleSubmit} className="mt-7 flex flex-1 flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-[#1A2B5F]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g., Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition-all focus:border-[#00A8C6] focus:ring-3 focus:ring-[#00A8C6]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#1A2B5F]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="e.g., 98XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition-all focus:border-[#00A8C6] focus:ring-3 focus:ring-[#00A8C6]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-sm font-semibold text-[#1A2B5F]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition-all focus:border-[#00A8C6] focus:ring-3 focus:ring-[#00A8C6]/15"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-1 flex-col">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-[#1A2B5F]"
                    >
                      Brief Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell us about your shop/office requirement (number of cameras, computers, printer model, AMC, etc.)"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="min-h-[140px] w-full flex-1 resize-none rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition-all focus:border-[#00A8C6] focus:ring-3 focus:ring-[#00A8C6]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C82333] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(200,35,51,0.2)] transition-all duration-200 hover:bg-[#A71D2A] hover:shadow-[0_10px_22px_rgba(200,35,51,0.28)] active:scale-[0.99]"
                  >
                    <Send className="h-4 w-4" />
                    Continue to Send Inquiry
                  </button>
                </form>

                {/* Balanced Footer Strip Inside Form Card */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-3">
                  <div className="rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-[#E2E8F0]">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#00A8C6]">
                      Step 1
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1A2B5F]">
                      Fill your details
                    </p>
                  </div>
                  <div className="rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-[#E2E8F0]">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#00A8C6]">
                      Step 2
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1A2B5F]">
                      Send via WhatsApp / Email
                    </p>
                  </div>
                  <div className="rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-[#E2E8F0]">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#00A8C6]">
                      Step 3
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1A2B5F]">
                      Get prompt callback &amp; quote
                    </p>
                  </div>
                </div>
              </>
            )}
          </Reveal>
        </div>

        {/* Click-to-Load Google Map Facade with Office | Godown Toggle */}
        <Reveal className="mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full bg-[#E2E8F0]/70 p-1" role="tablist" aria-label="Choose location">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLocation === 'office'}
                  onClick={() => setActiveLocation('office')}
                  className={`cursor-pointer rounded-full px-4 py-1 text-xs font-bold transition-colors ${
                    activeLocation === 'office'
                      ? 'bg-[#1A2B5F] text-white shadow-sm'
                      : 'text-[#334155] hover:text-[#1A2B5F]'
                  }`}
                >
                  Office
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLocation === 'godown'}
                  onClick={() => setActiveLocation('godown')}
                  className={`cursor-pointer rounded-full px-4 py-1 text-xs font-bold transition-colors ${
                    activeLocation === 'godown'
                      ? 'bg-[#1A2B5F] text-white shadow-sm'
                      : 'text-[#334155] hover:text-[#1A2B5F]'
                  }`}
                >
                  Godown
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-sm font-bold text-[#1A2B5F]">
                <MapPin className="h-4 w-4 shrink-0 text-[#C82333]" />
                <span>{currentMap.heading}</span>
              </div>
            </div>

            <a
              href={currentMap.directionsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A8C6] hover:text-[#1A2B5F]"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {mapLoaded ? (
            <iframe
              key={activeLocation}
              title={currentMap.iframeTitle}
              src={currentMap.embedSrc}
              className="h-64 w-full border-0 sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-56 flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#E6F7FA_0%,#F4F7FA_70%)] px-6 text-center sm:h-64">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#C82333] shadow-sm ring-1 ring-[#E2E8F0]">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="max-w-lg text-sm font-semibold text-[#1A2B5F]">
                {currentMap.line1}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">{currentMap.line2}</p>
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A2B5F] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#132048]"
              >
                Load {currentMap.label} Map
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
