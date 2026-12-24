import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { BUSINESS_INFO } from '../data/business.js'

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-13 sm:w-13"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
      <a
        href={BUSINESS_INFO.phones[0].href}
        aria-label="Call Mahalaxmi Enterprises"
        title={`Call ${BUSINESS_INFO.phones[0].display}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C82333] text-white shadow-[0_8px_20px_rgba(200,35,51,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-13 sm:w-13"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  )
}
