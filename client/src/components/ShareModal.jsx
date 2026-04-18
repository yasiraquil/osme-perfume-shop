import { useEffect, useRef, useState } from 'react'
import './ShareModal.css'

export default function ShareModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const url  = window.location.href
  const name = product?.name ?? 'Osmé Fragrance'

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const focusable = el.querySelectorAll('button, a, input, [tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last  = focusable[focusable.length - 1]
    first?.focus()

    const trap = e => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', trap)
    return () => document.removeEventListener('keydown', trap)
  }, [onClose])

  const copyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const destinations = [
    {
      label: copied ? 'Copied!' : 'Copy link',
      icon: '🔗',
      action: copyLink,
    },
    {
      label: 'Email',
      icon: '✉️',
      action: () => window.open(`mailto:?subject=Osmé — ${name}&body=${encodeURIComponent(url)}`, '_blank'),
    },
    {
      label: 'X / Twitter',
      icon: '𝕏',
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${name} by Osmé`)}&url=${encodeURIComponent(url)}`, '_blank'),
    },
    {
      label: 'Facebook',
      icon: 'f',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank'),
    },
    {
      label: 'Pinterest',
      icon: 'P',
      action: () => window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(name)}`, '_blank'),
    },
    {
      label: 'WhatsApp',
      icon: 'W',
      action: () => window.open(`https://wa.me/?text=${encodeURIComponent(`${name} — ${url}`)}`, '_blank'),
    },
  ]

  return (
    <div className="share-overlay" onClick={onClose} aria-hidden="true">
      <div
        ref={dialogRef}
        className="share-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-title"
        onClick={e => e.stopPropagation()}
      >
        <div className="share-modal__header">
          <h2 id="share-title" className="share-modal__title">Share this fragrance</h2>
          <button className="share-modal__close" aria-label="Close share dialog" onClick={onClose}>✕</button>
        </div>
        <p className="share-modal__product">{name}</p>
        <div className="share-modal__grid">
          {destinations.map(d => (
            <button key={d.label} className="share-modal__btn" onClick={d.action}>
              <span className="share-modal__icon">{d.icon}</span>
              <span>{d.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
