export const siteConfig = {
  name: 'Mukesh Rawat',
  shortName: 'MR',
  role: 'Senior Frontend UI Developer',
  title: 'Mukesh Rawat | Senior Frontend UI Developer',
  description:
    'Portfolio of Mukesh Rawat, a Senior Frontend UI Developer and AI and Cursor expert with 5+ years of experience building modern, responsive web applications.',
  availability: 'Available for opportunities',
  photo: '/about/mukesh-rawat.jpg',
  email: 'mukesh19rawat96@gmail.com',
  phone: '+91 96904 21423',
  resumeUrl: '/resume',
  social: {
    linkedin: '',
    github: 'https://github.com/1mukeshr',
    whatsapp: 'https://wa.me/919690421423',
  },
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  footer: {
    blurb: 'Frontend UI, AI-assisted Cursor workflows and production-ready interfaces.',
    exploreTitle: 'Explore',
    contactTitle: 'Contact',
    ctaLabel: 'Get in touch',
    resumeLabel: 'Resume',
    topLabel: 'Back to top',
  },
}

export function hasRealUrl(url) {
  return Boolean(url) && !url.includes('your-profile') && !url.includes('example.com')
}
