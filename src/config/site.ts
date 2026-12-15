export const siteConfig = {
  name: 'OHO TECH',
  legalName: 'COGNISOFTO TECHNOLOGIES PRIVATE LIMITED',
  tagline: 'Software, Digital Platforms & Business Growth',
  description:
    'OHO TECH, operated by COGNISOFTO TECHNOLOGIES PRIVATE LIMITED, designs and develops custom software applications, web platforms, mobile apps, ERP systems, and data-driven digital growth strategies for businesses.',
  url: 'https://ohotechn.com',

  contact: {
    email: 'cognisoftoho@gmail.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 7077705885',
    phoneHref: (process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 7077705885').replace(/\s+/g, ''),
    address: 'Bhubaneswar, Odisha, India',
    hours: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
  },

  social: {
    linkedin: 'https://linkedin.com/company/ohotech',
    twitter: 'https://twitter.com/ohotech',
    instagram: 'https://instagram.com/ohotech',
    facebook: 'https://facebook.com/ohotech',
    youtube: 'https://youtube.com/@ohotech',
  },

  ctas: {
    bookDemo: { label: 'Book a Demo', href: '/book-demo' },
    getQuote: { label: 'Get a Quote', href: '/get-quote' },
    talkToExpert: { label: 'Talk to an Expert', href: '/contact' },
    exploreSolutions: { label: 'Explore Solutions', href: '/solutions' },
    becomePartner: { label: 'Become a Partner', href: '/partner' },
  },
} as const;
