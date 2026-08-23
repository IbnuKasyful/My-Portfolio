export const profile = {
  name: 'Ibnu Kasyful Haq',

  // Repositioning: dari "WordPress Developer" -> full-stack, sesuai bukti di GitHub.
  title: 'Full-Stack Web Developer',
  subtitle: 'Next.js / TypeScript & WordPress / PHP',

  headline:
    'I build production web applications and revenue-generating websites, from a TypeScript monorepo serving a prop-trading platform to headless WordPress front-ends on Next.js and custom WooCommerce plugins.',

  location: 'Depok, Indonesia',

  portrait: {
    src: '/img/portrait.webp',
    width: 900,
    height: 1205,
    alt: 'Portrait of Ibnu Kasyful Haq',
  },
  yearsExperience: '3+',

  email: 'ibnukasyfulhaq@gmail.com',
  // NOTE: CV pakai +62 851-6288-4278, PDF portfolio pakai 0877-3069-3055.
  // Saya pakai nomor CV (paling baru) — konfirmasi kalau salah.
  phone: '+62 851-6288-4278',
  github: 'https://github.com/IbnuKasyful',
  linkedin: 'https://www.linkedin.com/in/ibnukasyfulhaq',
  cvUrl: '/cv/Ibnu-Kasyful-Haq-CV.pdf', // TODO: copy PDF CV ke public/cv/

  about: [
    'Web developer with a background in Informatics Engineering and 3+ years of experience turning business requirements into digital products that generate revenue.',
    'My work sits on both sides of a divide most developers pick one of: contributing frontend features to a large-scale TypeScript monorepo in production fintech, and building WordPress systems deep enough to need custom PHP plugins. Lately I have been joining the two: Next.js front-ends on Cloudflare Workers reading from headless WordPress, so editors keep the CMS they know while users get a static-fast site.',
    'I care about the parts users never see: type safety, component reuse, graceful degradation when an API is down, and pages that stay fast on a mid-range phone.',
  ],

  experience: [
    {
      role: 'Frontend Developer',
      company: 'QuantTechnology Group',
      period: 'Jan 2026 to Present',
      points: [
        'One of four developers on PropTradingDash v2, a production TypeScript monorepo (3 apps, 4 shared packages) for a prop-trading platform.',
        'One of two developers on the YourPropFirm WordPress plugin: WooCommerce integration, custom order management, program registration checkout, and the payment layer integrating multiple international providers from card processing to cryptocurrency.',
        'Work inside an automated quality gate: ESLint (airbnb-typescript), type checks, Cypress E2E, and pre-commit hooks on every change.',
      ],
    },
    {
      role: 'Website Developer, Freelance',
      company: 'Independent',
      period: 'Jan 2023 to Present',
      points: [
        'Delivered 15+ client websites across corporate, e-commerce, education, events, and legal services.',
        'Built WooCommerce stores with Indonesian payment (Tripay) and shipping (RajaOngkir) integrations for end-to-end order automation.',
        'Developed custom themes and plugins; ran performance audits, technical SEO, and security hardening.',
        'Managed hosting via cPanel with zero-downtime launches.',
        'Clients across Indonesia, the UAE, and the Netherlands.',
      ],
    },
    {
      role: 'Business Development Lead',
      company: 'CV. Haksama Multi Versa',
      period: 'Nov 2021 to Sept 2025',
      points: [
        'Acted as the bridge between technical execution and business objectives, aligning digital infrastructure with sales targets.',
        'This is where my product-first approach came from: I saw directly which sites converted and which merely existed.',
      ],
    },
  ],

  education: {
    degree: 'B.Sc. Informatics Engineering',
    school: 'Telkom University',
    period: 'Aug 2018 to Jul 2022',
    detail: 'GPA 3.65',
    highlights: [
      'Finalist, National GEMASTIK Competition (Data Mining track)',
      'Thesis: Arabic Phoneme Mispronunciation Detection using MFCC & VGG-16',
    ],
  },

  certifications: [
    'Junior Web Developer, BNSP (2021)',
    'Introduction to Artificial Intelligence, Dicoding Academy',
    'Basic Web Programming, Dicoding Academy',
    'Basic JavaScript Programming, Dicoding Academy',
    'Front-End Web Development for Beginners, Dicoding Academy',
  ],

  languages: [
    { name: 'Bahasa Indonesia', level: 'Native' },
    { name: 'English', level: 'Advanced' },
  ],

  // Dikelompokkan, tanpa progress bar persentase.
  skills: {
    Frontend: [
      'TypeScript',
      'React',
      'Next.js (App Router)',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'JavaScript',
      'GSAP',
      'Storybook',
    ],
    'Backend & CMS': [
      'PHP',
      'WordPress',
      'Headless WordPress (REST API, WPGraphQL)',
      'WooCommerce',
      'Custom theme & plugin development',
      'REST API',
      'Webhooks',
      'Carbon Fields',
      'Composer',
      'Zod',
    ],
    'Infrastructure & Tooling': [
      'Cloudflare Workers (OpenNext, Wrangler)',
      'Bun',
      'Monorepo workspaces',
      'Cypress',
      'ESLint',
      'Prettier',
      'Husky',
      'Git',
      'cPanel',
    ],
    'Performance & SEO': [
      'Core Web Vitals',
      'Caching & compression',
      'Lazy loading',
      'Technical SEO',
      'Yoast SEO',
      'LiteSpeed Cache',
    ],
    Other: [
      'Figma',
      'Payment gateway integration',
      'Cryptocurrency payments',
      'Shipping API integration',
      'SMTP / transactional email',
      'i18n',
      'Security hardening',
    ],
  },
} as const;
