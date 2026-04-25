import { WA_NUMBER } from './constants'
import { WhatsAppIcon } from './icons'

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="float-wa"
      title="WhatsApp"
    >
      <div className="float-wa-pulse" />
      <WhatsAppIcon size={28} fill="white" />
    </a>
  )
}
