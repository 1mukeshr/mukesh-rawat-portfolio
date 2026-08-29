export const siteConfig = {
  name: 'Mukesh Rawat',
  role: 'Senior Frontend UI Developer',
  availability: 'Available for opportunities',
  photo: '/about/mukesh-rawat.jpg',
  email: 'mukesh19rawat96@gmail.com',
  phone: '+91 96904 21423',
  resumeUrl: '/resume',
  resumeFile: '/resume/mukesh-rawat.pdf',
  resumeFileName: 'Mukesh-Rawat-Resume.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/mukesh-rawat-59a677176',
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
    resumeLabel: 'Resume',
    topLabel: 'Back to top',
  },
}

export function hasRealUrl(url) {
  return Boolean(url) && !url.includes('your-profile') && !url.includes('example.com')
}
