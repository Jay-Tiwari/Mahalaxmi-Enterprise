import { useEffect, useRef, useState } from 'react'

let sharedObserver = null
const callbacks = new WeakMap()

function getObserver() {
  if (sharedObserver) return sharedObserver
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = callbacks.get(entry.target)
          if (cb) cb()
          sharedObserver.unobserve(entry.target)
          callbacks.delete(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
  )
  return sharedObserver
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = getObserver()
    callbacks.set(el, () => setVisible(true))
    observer.observe(el)
    return () => {
      observer.unobserve(el)
      callbacks.delete(el)
    }
  }, [])

  const hiddenClass =
    direction === 'left'
      ? 'translate-y-0 -translate-x-4 opacity-0'
      : 'translate-y-4 opacity-0'

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-500 ease-out ${
        visible ? 'translate-x-0 translate-y-0 opacity-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  )
}
