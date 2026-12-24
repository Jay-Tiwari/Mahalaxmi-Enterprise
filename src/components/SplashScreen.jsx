import { useEffect } from 'react'
import { motion } from 'framer-motion'
import MELogo from './MELogo.jsx'

export default function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 1800)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0.92 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
      aria-label="Loading Mahalaxmi Enterprises"
    >
      {/* Subtle top cyan-red accent line */}
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#1A2B5F] via-[#00A8C6] to-[#C82333]" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-5 flex items-center justify-center rounded-full p-2 shadow-[0_12px_36px_rgba(26,43,95,0.08)]"
      >
        <MELogo size={92} animated />
      </motion.div>

      <div className="overflow-hidden text-center">
        <motion.h1
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl font-extrabold tracking-[0.06em] text-[#1A2B5F] sm:text-4xl"
        >
          MAHALAXMI
        </motion.h1>
      </div>

      <div className="mt-1 overflow-hidden text-center">
        <motion.p
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm font-bold tracking-[0.38em] text-[#C82333] sm:text-base"
        >
          ENTERPRISES
        </motion.p>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 h-[2px] w-32 origin-center rounded-full bg-gradient-to-r from-[#00A8C6] to-[#1A2B5F]"
      />
    </motion.div>
  )
}
