export function prettyUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export const projects = [
  {
    id: 'pahadlink-harvest',
    name: 'PahadLink Harvest',
    category: 'E-Commerce',
    image: '/projects/pahadlink-harvest.png',
    url: 'https://pahadlink-harvest.vercel.app',
    displayUrl: 'https://pahadlink-harvest.vercel.app',
    github: 'https://github.com/1mukeshr/pahadlink-harvest',
    description:
      'A Himalayan goods storefront for hill produce — honey, grains and regional foods — with catalog, offers and checkout-ready product flows.',
    features: [
      'Product catalog',
      'Categories',
      'Search and discovery',
      'Add to bag',
      'Offers and pricing',
      'Responsive storefront',
    ],
    tech: ['React.js', 'JavaScript', 'Vercel'],
  },
  {
    id: 'tejas-mui',
    name: 'Tejas MUI',
    category: 'Web Application',
    image: '/projects/tejas-mui.png',
    url: 'https://tejas-mui.vercel.app',
    displayUrl: 'https://tejas-mui.vercel.app',
    github: 'https://github.com/1mukeshr/tejas-mui',
    description:
      'A React + Material UI operations console with authentication, role-based access, dashboards and a command palette.',
    features: [
      'Authentication',
      'RBAC',
      'Dashboards',
      'Command palette',
      'Material UI system',
      'Responsive admin UI',
    ],
    tech: ['React.js', 'JavaScript', 'Material UI', 'Vercel'],
  },
]
