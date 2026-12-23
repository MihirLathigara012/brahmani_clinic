/**
 * ============================================================================
 * CENTRALIZED CLINIC CONFIGURATION
 * ============================================================================
 * All clinic contact details, address, timings, and map links derive from
 * this configuration object.
 * ============================================================================
 */
const CLINIC_COORDS = '21.226833,72.824417'

export const CLINIC_CONFIG = {
  clinicName: 'Brahmani Skin & Gynec Care Clinic',

  doctor: {
    name: 'Dr. Jayshree P. Kakadiya',
    qualifications: 'B.H.M.S., C.G.O.',
    experienceYears: 10,
  },

  location: {
    area: 'Katargam, Surat',
    cityState: 'Katargam, Surat, Gujarat',
    fullAddress: '4, Gita Complex, Singanpor, Katargam, Surat, Gujarat – India.',
  },

  maps: {
    googleMapsHref: `https://www.google.com/maps/search/?api=1&query=${CLINIC_COORDS}`,
    appleMapsHref: `https://maps.apple.com/?ll=${CLINIC_COORDS}&q=${encodeURIComponent('Brahmani Skin & Gynec Care Clinic')}`,
  },

  contact: {
    phoneDigits: '919033212158',
    phoneDisplay: '+91 90332 12158',
    phoneShort: '9033212158',
    whatsappDigits: '919033212158',
  },

  timings: {
    morning: '10:00 AM – 1:00 PM',
    evening: '5:00 PM – 8:00 PM',
  },

  // OPTIONAL: Add clinic social profile URLs here when available, e.g.:
  // { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/...' }
  socialLinks: [],

  languages: [
    { code: 'en', shortLabel: 'EN', nativeLabel: 'English', englishName: 'English' },
    { code: 'gu', shortLabel: 'ગુજ', nativeLabel: 'ગુજરાતી', englishName: 'Gujarati' },
    { code: 'hi', shortLabel: 'हिं', nativeLabel: 'हिंदी', englishName: 'Hindi' },
  ],

  sectionIds: {
    home: 'home',
    welcome: 'welcome',
    specialties: 'specialties',
    doctor: 'doctor',
    values: 'values',
    appointmentBanner: 'book-cta',
    contact: 'contact',
  },
}

/**
 * Returns the tel: URI built from the configured phone digits.
 */
export function getPhoneHref() {
  const digits = CLINIC_CONFIG.contact.phoneDigits.replace(/[^\d+]/g, '')
  return `tel:+${digits}`
}

/**
 * Builds a WhatsApp chat URI targeting the clinic number with the given message.
 * @param {string} message
 */
export function buildWhatsAppUrl(message) {
  const digits = CLINIC_CONFIG.contact.whatsappDigits.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/**
 * Returns a pre-filled WhatsApp chat URI built from the active language copy.
 * @param {object} [copy] Active language translation object.
 * @param {string} [serviceTitle] Optional service context chosen by the visitor.
 */
export function getWhatsAppHref(copy, serviceTitle) {
  const msgConfig = copy?.whatsappMessages
  let baseMessage
  if (serviceTitle) {
    baseMessage = msgConfig?.forServiceTemplate
      ? msgConfig.forServiceTemplate.replace('{service}', serviceTitle)
      : `Hello ${CLINIC_CONFIG.clinicName}, I would like to enquire about an appointment for ${serviceTitle}.`
  } else {
    baseMessage =
      msgConfig?.general ||
      `Hello ${CLINIC_CONFIG.clinicName}, I would like to enquire about an appointment.`
  }
  return buildWhatsAppUrl(baseMessage)
}
