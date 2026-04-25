import { useEffect } from 'react'

type Props = {
  src: string | null
  onClose: () => void
}

export default function Lightbox({ src, onClose }: Props) {
  const open = src !== null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      className={`lightbox${open ? ' open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <button className="lightbox-close" onClick={onClose} aria-label="Cerrar">×</button>
      {src && <img className="lightbox-img" src={src} alt="" />}
    </div>
  )
}
