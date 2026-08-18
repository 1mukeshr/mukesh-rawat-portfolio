import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { hasRealUrl, siteConfig } from './config'

export const contactLinks = [
  { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: FaEnvelope, tone: 'tone-email' },
  { label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, '')}`, icon: FaPhoneAlt, tone: 'tone-phone' },
  { label: 'LinkedIn', value: 'LinkedIn', href: siteConfig.social.linkedin, icon: FaLinkedin, tone: 'tone-linkedin' },
  { label: 'GitHub', value: 'github.com/1mukeshr', href: siteConfig.social.github, icon: FaGithub, tone: 'tone-github' },
  { label: 'WhatsApp', value: 'WhatsApp', href: siteConfig.social.whatsapp, icon: FaWhatsapp, tone: 'tone-whatsapp' },
].filter((item) => hasRealUrl(item.href))

export const socialLinks = contactLinks.filter((item) => item.label !== 'Phone')
