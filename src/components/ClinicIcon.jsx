import {
  Award,
  Flower2,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react'

const ICON_MAP = {
  sparkles: Sparkles,
  zap: Zap,
  flower: Flower2,
  'heart-handshake': HeartHandshake,
  stethoscope: Stethoscope,
  'shield-check': ShieldCheck,
  award: Award,
  'hand-heart': HandHeart,
  'heart-pulse': HeartPulse,
}

export function ClinicIcon({ name, className = 'size-5' }) {
  const IconComponent = ICON_MAP[name] || Sparkles
  return <IconComponent className={className} aria-hidden="true" />
}
