import MELogo from './MELogo.jsx'

export default function SplashScreen() {
  return (
    <div
      className="splash-screen fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
      aria-hidden="true"
    >
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#1A2B5F] via-[#00A8C6] to-[#C82333]" />

      <div className="splash-emblem-in mb-5 flex items-center justify-center rounded-full p-2">
        <MELogo size={92} animated />
      </div>

      <div className="overflow-hidden text-center">
        <p className="splash-word-1 text-3xl font-extrabold tracking-[0.06em] text-[#1A2B5F] sm:text-4xl">
          MAHALAXMI
        </p>
      </div>

      <div className="mt-1 overflow-hidden text-center">
        <p className="splash-word-2 text-sm font-bold tracking-[0.38em] text-[#C82333] sm:text-base">
          ENTERPRISES
        </p>
      </div>

      <div className="splash-line mt-6 h-[2px] w-32 rounded-full bg-gradient-to-r from-[#00A8C6] to-[#1A2B5F]" />
    </div>
  )
}
