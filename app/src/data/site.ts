/**
 * All the page content lives here as plain data, so the components below stay
 * about layout and behaviour. Add a project or a skill by adding one object.
 */

export type NavLink = { href: string; label: string }

export const navLinks: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export const heroStats = [
  { value: '6', label: 'Live projects' },
  { value: '3', label: 'Paid clients' },
  { value: '4', label: 'Certificates' },
]

export const typedRoles = ['Front-End Developer', 'React Developer', 'Web Developer']

export type Skill = { id: string; title: string; description: string; used: string }

export const skills: Skill[] = [
  {
    id: '01',
    title: 'React',
    description: 'Component-based interfaces built from reusable components.',
    used: 'Used in Marbix and Miora',
  },
  {
    id: '02',
    title: 'Tailwind CSS',
    description: 'Mobile-first, responsive styling with Tailwind v4.',
    used: 'Used in Marbix and Miora',
  },
  {
    id: '03',
    title: 'JavaScript',
    description: 'Interactive UI and dynamic browser experiences.',
    used: 'Used in Property, Storefront and Marbix',
  },
  {
    id: '04',
    title: 'HTML5',
    description: 'Semantic, accessible and well-structured markup.',
    used: 'Used in all six projects',
  },
  {
    id: '05',
    title: 'CSS3',
    description: 'Responsive layouts, animations and modern styling.',
    used: 'Used in all six projects',
  },
  {
    id: '06',
    title: 'Vite',
    description: 'Fast development builds and production bundles.',
    used: 'Used in Marbix and Miora',
  },
  {
    id: '07',
    title: 'Framer Motion',
    description: 'Scroll and entrance animations in React.',
    used: 'Used in Marbix and Miora',
  },
  {
    id: '08',
    title: 'Bootstrap',
    description: 'Fast, responsive interfaces with reusable components.',
    used: 'Used in the four static sites',
  },
]

export type Service = { id: string; icon: string; title: string; description: string }

export const services: Service[] = [
  {
    id: '01',
    icon: '◈',
    title: 'React Interfaces',
    description:
      'Multi-page React sites with routing, reusable components and motion, built with Vite and Tailwind CSS.',
  },
  {
    id: '02',
    icon: '⟳',
    title: 'Website Redesign',
    description:
      'Upgrading outdated layouts and giving them a more modern, responsive and user-friendly look.',
  },
  {
    id: '03',
    icon: '✦',
    title: 'Responsive Web Design',
    description:
      'Creating websites that look great and work smoothly on all devices including mobile, tablet and desktop.',
  },
  {
    id: '04',
    icon: '⌘',
    title: 'Multilingual Sites',
    description:
      'Arabic and English interfaces, including right-to-left layouts and a language switcher driven by one translations file.',
  },
]

export type Experience = {
  id: string
  date: string
  title: string
  organisation: string
  description: string
  tags: string[]
  certificate: string
}

export const experience: Experience[] = [
  {
    id: '01',
    date: 'March — 2026',
    title: 'Web Designer Training',
    organisation: 'NTI — National Telecommunication Institute, final score 92%',
    description:
      'Practical training program focused on Front-End Web Development at NTI, covering core technologies like HTML, CSS, JavaScript and Bootstrap, alongside freelancing foundations and essential technical skills.',
    tags: ['HTML', 'CSS', 'JS', 'Bootstrap', 'Training', 'Freelancing'],
    certificate: 'certificate/Mahmoud%20Elsayed%20-NTI.pdf',
  },
  {
    id: '02',
    date: 'Jan — 2026',
    title: 'AI Training',
    organisation: 'British University Collaboration',
    description:
      'Intensive training program covering core AI concepts, Machine Learning fundamentals, Python applications, and data handling techniques under academic supervision at the British University in Egypt.',
    tags: ['AI', 'Machine Learning', 'Python', 'BUE Training'],
    certificate: 'certificate/BRITISH-UNIVERSITY.pdf',
  },
  {
    id: '03',
    date: 'Nov — 2025',
    title: 'Front-End Training',
    organisation: 'Mahara-Tech Platform',
    description:
      'Basic online training focused on web design fundamentals, learning how to build and style responsive web pages using HTML and CSS.',
    tags: ['HTML5', 'CSS3', 'Mahara-Tech', 'Self-Learning'],
    certificate: 'certificate/Certificate_Mahara-Teck.pdf',
  },
  {
    id: '04',
    date: '2025',
    title: 'Soft Skills Course',
    organisation: 'Takenda Courses',
    description:
      'Intensive soft skills program focused on key professional interpersonal abilities, including interviewing techniques, leadership, time management, active communication and problem-solving skills.',
    tags: ['Leadership', 'Communication', 'Time Management'],
    certificate: 'certificate/Mahmoud%20Elsayed%20Ali%20-soft%20skills.pdf',
  },
]

export type ProjectCategory = 'business' | 'ecommerce' | 'ui'

export type Project = {
  id: string
  category: ProjectCategory
  index: string
  title: string
  description: string
  sub?: string
  points?: string[]
  tags: string[]
  note: string
  links: { label: string; href: string }[]
  image: { src: string; alt: string; width: number; height: number }
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'marbix',
    category: 'business',
    featured: true,
    index: '01 · FEATURED · PAID CLIENT WORK',
    title: 'Marbix Group',
    sub: 'Corporate website for a marble and granite manufacturer, October 2026. I built the front end with one teammate and the contact form behind it, then deployed the production build to the company’s own hosting.',
    description: '',
    points: [
      'Four languages, English, Arabic, Portuguese and Romanian, driven by a single translations file, so one edit updates every version.',
      'Entrance and scroll animation with Framer Motion, kept quiet enough to read through.',
      'PHP contact form wired to the company inbox.',
      'Production build deployed to their cPanel hosting.',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS v4', 'React Router', 'Framer Motion', 'PHP', 'cPanel'],
    note: 'Live client site',
    links: [{ label: 'View project ↗', href: 'https://marbixgroup.com/' }],
    image: {
      src: 'work-marbix.webp',
      alt: 'Marbix Group marble and granite website',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'miora',
    category: 'ui',
    index: '02 · TEAM PROJECT · NOV–DEC 2026',
    title: 'Miora',
    description:
      'An Arabic mental-wellness platform with an AI assistant, mood check-ins, journaling and self-assessments. I built the register and login pages, the addiction and awareness content pages, and the footer, and replaced the article cover images with SVG artwork.',
    tags: ['React 19', 'Vite', 'Tailwind CSS v4', 'React Router', 'Framer Motion'],
    note: 'Arabic interface, RTL',
    links: [{ label: 'View project ↗', href: 'https://miora-smoky.vercel.app' }],
    image: {
      src: 'work-miora.webp',
      alt: 'Miora mental wellness platform home page',
      width: 1100,
      height: 688,
    },
  },
  {
    id: 'property',
    category: 'business',
    index: '03 · MARCH 2026',
    title: 'Property Website',
    description:
      'A three-page real estate site with an auto-fading hero carousel, a property search bar, carousels for properties, agents and team members, and a contact form with client-side validation, loading and success states.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5', 'AOS'],
    note: 'Three pages',
    links: [
      { label: 'Live ↗', href: 'https://mahmoud51321.github.io/property-website/' },
      { label: 'Code ↗', href: 'https://github.com/mahmoud51321/property-website' },
    ],
    image: {
      src: 'work-property.webp',
      alt: 'Property website home page with a search bar',
      width: 1100,
      height: 688,
    },
  },
  {
    id: 'gym',
    category: 'ui',
    index: '04 · FEBRUARY 2026',
    title: 'Fitness Club',
    description:
      'A single-page gym site with a full-screen hero, smooth anchor navigation, a collapsible mobile navbar and an eight-card services grid. I cut the image weight by 71%, from 311 KB of JPEG to 90 KB of WebP, with lazy loading and deferred scripts.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5', 'AOS'],
    note: '71% lighter images',
    links: [
      { label: 'Live ↗', href: 'https://mahmoud51321.github.io/gym-website/' },
      { label: 'Code ↗', href: 'https://github.com/mahmoud51321/gym-website' },
    ],
    image: { src: 'work-gym.webp', alt: 'Fitness club landing page', width: 1100, height: 688 },
  },
  {
    id: 'storefront',
    category: 'ecommerce',
    index: '05 · 2026',
    title: 'Storefront',
    description:
      'A product grid with pricing, category filters and a cart counter, built to practise state and filtering with plain JavaScript before moving to React.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    note: 'E-commerce UI',
    links: [
      { label: 'Live ↗', href: 'https://mahmoud51321.github.io/E-Commerce-Website/' },
      { label: 'Code ↗', href: 'https://github.com/mahmoud51321/E-Commerce-Website' },
    ],
    image: {
      src: 'work-ecom.webp',
      alt: 'E-commerce storefront with a product grid',
      width: 1100,
      height: 688,
    },
  },
  {
    id: 'restaurant',
    category: 'business',
    index: '06 · 2026',
    title: 'Alakl Albayte Restaurant',
    description:
      'A right-to-left landing page for a home-cooked food restaurant, with menu highlights, opening hours and a table reservation page.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'RTL'],
    note: 'Arabic, RTL',
    links: [
      { label: 'Live ↗', href: 'https://mahmoud51321.github.io/Restaurant/' },
      { label: 'Code ↗', href: 'https://github.com/mahmoud51321/Restaurant' },
    ],
    image: {
      src: 'work-restaurant.webp',
      alt: 'Arabic restaurant landing page',
      width: 1100,
      height: 688,
    },
  },
]

export const projectFilters = [
  { value: 'all', label: 'All' },
  { value: 'business', label: 'Business' },
  { value: 'ecommerce', label: 'E-Commerce' },
  { value: 'ui', label: 'UI' },
] as const

export const clientWork = [
  {
    title: 'Integrated services company',
    note: 'Four-section landing page',
    href: 'https://nafezly.com/portfolio/205506',
  },
  {
    title: 'Company profile',
    note: 'Dark theme one-page site',
    href: 'https://nafezly.com/portfolio/205510',
  },
  {
    title: 'Portfolio website',
    note: 'Six sections, Bootstrap 5',
    href: 'https://nafezly.com/portfolio/205500',
  },
]

export const contactLinks = [
  { label: 'EMAIL', value: 'mahmoud.elsayed.frontend@gmail.com ↗', href: 'mailto:mahmoud.elsayed.frontend@gmail.com' },
  { label: 'PHONE', value: '+20 103 222 4681 ↗', href: 'tel:+201032224681' },
  { label: 'WHATSAPP', value: 'wa.me/201032224681 ↗', href: 'https://wa.me/201032224681' },
  {
    label: 'LINKEDIN',
    value: 'in/mahmoud-elsayed-frontend ↗',
    href: 'https://www.linkedin.com/in/mahmoud-elsayed-frontend',
  },
  { label: 'GITHUB', value: 'github.com/mahmoud51321 ↗', href: 'https://github.com/mahmoud51321' },
  { label: 'CV', value: 'Download PDF ↗', href: 'Mahmoud-Elsayed-CV.pdf' },
]
