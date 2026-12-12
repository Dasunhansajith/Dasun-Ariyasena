export const CONTACT_INFO = {
  name: 'Dasun Ariyasena',
  email: 'dasunhansajith@gmail.com',
  phone: '+94 76 641 4622',
  phoneHref: 'tel:+94766414622',
  location: 'Kurunegala, Sri Lanka',
  linkedinUrl: 'https://linkedin.com/in/dasun-ariyasena-520443317',
  githubUrl: 'https://github.com/Dasunhansajith',
} as const

export function buildMailtoUrl(params: {
  name: string
  email: string
  subject?: string
  message: string
}) {
  const subject =
    params.subject?.trim() || `Portfolio Inquiry from ${params.name}`
  const body = `Name: ${params.name}\nEmail: ${params.email}\n\n${params.message}`
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
