import type { Project } from './types';

// ============================================================
// FEATURED (7) — tampil di homepage, punya halaman case study
// ============================================================

export const featuredProjects: Project[] = [
  {
    slug: 'prop-trading-dashboard-v2',
    title: 'PropTradingDash v2',
    tagline:
      'Production TypeScript monorepo powering the dashboard, checkout, and gateway of a prop-trading platform.',
    category: 'webapp',
    context: 'Team project, QuantTechnology Group',
    featured: true,
    year: 2025,
    industry: 'Fintech / Prop Trading',
    role: 'Frontend developer, one of four developers on the dashboard and checkout apps',
    teamNote:
      'One of four developers on the platform. Contributed 139 commits to a ~20MB TypeScript codebase.',
    screensWithheld:
      'Screens withheld: proprietary internal product.',
    repoPrivate: true,

    problem:
      'A prop-trading firm needed a single frontend platform to serve traders, handle program purchases, and route requests. The previous version had grown into a codebase where UI, checkout, and routing concerns were tangled and hard to ship independently.',
    solution:
      'A Bun-workspaces monorepo splitting the product into three deployable apps (dashboard, checkout, gateway) on top of four shared packages (ui, checkout-shared, checkout-widgets, locales), so a change to the design system or the checkout flow propagates once instead of being reimplemented per surface.',
    highlights: [
      'Three apps + four shared packages in a single Bun workspaces monorepo',
      'Shared component library documented in Storybook',
      'End-to-end coverage with Cypress, plus a dedicated E2E test repository',
      'Strict quality gate: ESLint (airbnb-typescript), Prettier, jsx-a11y, Husky pre-commit hooks',
      'Automated release pipeline with git-cliff changelog generation and semantic versioning',
      'Internationalization through a shared locales package',
      'Figma-to-implementation pixel diff tooling to catch visual drift',
    ],
    challenges: [
      {
        title: 'Keeping three apps visually and behaviourally consistent',
        detail:
          'Dashboard, checkout, and gateway ship separately but must feel like one product. Shared UI and checkout logic live in workspace packages rather than being duplicated, so a fix lands once. The tradeoff is stricter API discipline at the package boundary.',
      },
      {
        title: 'Working inside a large codebase with a small team',
        detail:
          'Four developers maintaining a codebase this size means everyone works across surfaces they did not write: reading unfamiliar code, matching established conventions, and passing an automated lint, type, and test gate on every commit. Ownership is wide by necessity.',
      },
      {
        title: 'Design fidelity at scale',
        detail:
          'With many screens and multiple contributors, visual drift from the Figma source is inevitable. The repo carries a pixel-diff tool comparing implementation against Figma frames, turning "does this match the design?" into a checkable step rather than an opinion.',
      },
    ],
    metrics: [], // TODO: angka yang boleh dipublikasi (build time, bundle size, dsb.)

    stack: [
      'TypeScript',
      'React',
      'Bun',
      'Monorepo (workspaces)',
      'Tailwind CSS',
      'Storybook',
      'Cypress',
      'ESLint',
      'git-cliff',
    ],
    images: [], // TODO: screenshot — sensor data akun & angka trading
  },

  {
    slug: 'yourpropfirm-woocommerce-plugin',
    title: 'YourPropFirm Custom WooCommerce Plugin',
    tagline:
      'A WordPress plugin that turns WooCommerce into a registration, payment, and order engine for trading programs.',
    category: 'plugin',
    context: 'Team project, QuantTechnology Group',
    featured: true,
    year: 2025,
    industry: 'Fintech / Prop Trading',
    role: 'PHP developer, one of two developers on the plugin',
    teamNote:
      'A two-developer plugin. Contributed 53 commits to a ~10MB PHP codebase.',
    // Checkout adalah satu-satunya permukaan plugin yang memang publik;
    // sisanya (admin, order management, konfigurasi payment) tidak dipublikasikan.
    screensWithheld:
      "One screen shown: the storefront checkout of a live store running the plugin, with the client's branding masked. Admin, order management, and payment configuration screens withheld: proprietary internal product.",
    repoPrivate: true,

    problem:
      'Selling prop-trading programs is not selling a normal product: each purchase provisions a trading account with its own parameters, and the stock WooCommerce product and order model has no concept of that.',
    solution:
      'A purpose-built plugin that synchronizes WooCommerce products with trading programs, extends order management with the fields the business actually operates on, and replaces the default checkout with one tailored to program registration. On top of that sits the payment layer: multiple international payment service providers normalized behind a single checkout, covering debit and credit card processing through to cryptocurrency, plus transactional email over SMTP and security hardening across the plugin surface.',
    highlights: [
      'Product ↔ trading program synchronization',
      'Custom order management extending the WooCommerce order model',
      'Tailored checkout flow for program registration',
      'Integrated multiple international payment service providers, from debit and credit card processing to cryptocurrency payments',
      'Transactional email delivery over SMTP, so order and registration mail does not depend on shared server mail',
      'Security hardening across the plugin surface: input sanitization, capability checks, and verified payment callbacks',
      'Admin configuration UI built with Carbon Fields',
      'AJAX-driven interactions across admin and storefront',
      'Elementor widget integration for flexible page composition',
      'Composer dependencies, PHPCS-enforced WordPress coding standards, i18n-ready',
    ],
    challenges: [
      {
        title: 'Extending WooCommerce without forking it',
        detail:
          'Every behaviour change rides on WordPress hooks and filters rather than core modifications, so the store survives WooCommerce and WordPress updates. This is the difference between a plugin that lives for years and one that breaks at the next release.',
      },
      {
        title: 'Two sources of truth for one product',
        detail:
          'A trading program exists in the trading platform; a product exists in WooCommerce. Keeping the two in sync, and deciding which side wins on conflict, is the core problem the plugin solves.',
      },
      {
        title: 'One checkout, many payment providers',
        detail:
          'Every payment service provider brings its own API shape, redirect and callback model, supported currencies, and failure modes. Cryptocurrency adds two more: confirmation latency measured in minutes, and an amount that can arrive slightly off. Rather than branching the checkout per provider, each one is wrapped behind a common interface, so adding a provider is a new adapter instead of a rewrite of the purchase flow.',
      },
      {
        title: 'Payment callbacks are untrusted input',
        detail:
          'A callback that says "paid" arrives from the public internet, and provisioning a funded trading account on a forged one is not a recoverable mistake. Callbacks are verified before anything is provisioned, and the same discipline runs through the rest of the plugin: sanitized input, capability checks on every admin action, and no secrets exposed to the browser.',
      },
      {
        title: 'A checkout that cannot afford to be generic',
        detail:
          'Program registration needs fields, validation, and post-purchase actions the default checkout does not provide, while still remaining a WooCommerce checkout so payment gateways and order reporting keep working.',
      },
    ],
    metrics: [],

    stack: [
      'PHP',
      'WordPress',
      'WooCommerce',
      'Payment gateway APIs',
      'Cryptocurrency payments',
      'SMTP',
      'Carbon Fields',
      'AJAX',
      'Tailwind CSS',
      'Composer',
      'PHPCS',
      'Elementor API',
    ],
    cover: {
      src: '/img/yourpropfirm-woocommerce-plugin-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Checkout page of a live prop-firm storefront running the plugin',
    },
    fullShot: {
      src: '/img/yourpropfirm-woocommerce-plugin-full.webp',
      width: 1100,
      height: 1137,
      alt: 'Program registration checkout: evaluation and account selection, add-ons, billing details, and an order summary with coupon and payment method',
    },
    thumb: '/img/yourpropfirm-woocommerce-plugin-thumb.webp',
    images: [],
  },

  {
    slug: 'icwm-main-web',
    title: 'Islamic Center Wadi Mubarak',
    tagline:
      'Next.js front-end on Cloudflare Workers reading from headless WordPress. 22 routes, built to a written PRD.',
    category: 'webapp',
    context: 'Client project, freelance',
    featured: true,
    year: 2026,
    client: 'Islamic Center Wadi Mubarak',
    industry: 'Non-profit / Islamic Education',
    role: 'Solo build: architecture, front-end development, deployment',
    status: 'in-development',
    liveUrl: '', // target: wadimubarak.com — belum diluncurkan (menunggu migrasi konten)
    repoUrl: 'https://github.com/IbnuKasyful/ICWM-Main-Web',

    problem:
      'A foundation running programs, donations, and public reporting needed a site its non-technical staff could maintain. A plugin-stacked WordPress theme could not deliver the speed and transparency pages the organization wanted, and content migration would block delivery for months.',
    solution:
      'A decoupled build: Next.js App Router deployed to Cloudflare Workers via OpenNext, reading content from WordPress through WPGraphQL. Editors keep the CMS they already know; visitors get a static-fast site. The front-end was built against typed sample data so all 22 routes could ship before the CMS side existed. CMS integration is now one isolated swap.',
    highlights: [
      'All 22 routes from the PRD implemented: programs, donations, transparency, impact, agenda, gallery, search, compliance pages',
      'Next.js App Router with strict TypeScript (tsc --noEmit) and Zod-validated content schemas',
      'Deployed to Cloudflare Workers with OpenNext and Wrangler',
      'Designed for a single-point CMS swap: sample data today, WPGraphQL tomorrow, no rewrite',
      'Built to a written PRD, with the PRD as the tie-breaker on any ambiguity',
    ],
    challenges: [
      {
        title: 'Shipping a front-end while the CMS was still a blocker',
        detail:
          'The WordPress setup (taxonomies, custom post types, ACF, WPGraphQL) was a hard dependency for every later phase. Rather than idle, I built the entire front-end against typed sample data and isolated all CMS reads behind one boundary, so the integration became a contained change instead of a rewrite. The delay stopped being a schedule risk.',
      },
      {
        title: 'Type safety across a CMS boundary you do not control',
        detail:
          'CMS content is untrusted input: an editor can leave a field empty or paste the wrong shape. Zod schemas validate content at the boundary, so a bad field surfaces as a handled case rather than a runtime crash in production.',
      },
      {
        title: 'Transparency pages for a donation-driven organization',
        detail:
          'Donation and financial-transparency pages carry a different bar than marketing pages. The information architecture has to make reporting legible and verifiable, because trust is the actual product.',
      },
    ],
    metrics: [],

    stack: [
      'Next.js (App Router)',
      'TypeScript',
      'Zod',
      'Tailwind CSS',
      'Headless WordPress (WPGraphQL)',
      'Cloudflare Workers',
      'OpenNext',
      'Wrangler',
    ],
    cover: {
      src: '/img/icwm-main-web-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Islamic Center Wadi Mubarak home page',
    },
    fullShot: {
      src: '/img/icwm-main-web-full.webp',
      width: 1100,
      height: 5934,
      alt: 'Islamic Center Wadi Mubarak home page, full page',
    },
    thumb: '/img/icwm-main-web-thumb.webp',
    images: [],
  },

  {
    slug: 'smk-cbm-web',
    title: 'SMK Citra Bangsa Mandiri',
    tagline:
      'Headless WordPress school site on Next.js 15, with an editorial redesign and a front-end that survives a CMS outage.',
    category: 'webapp',
    context: 'Client project, freelance',
    featured: true,
    year: 2026,
    client: 'SMK Citra Bangsa Mandiri Purwokerto',
    industry: 'Education',
    role: 'Solo build: architecture, redesign, front-end development, deployment',
    status: 'in-development',
    liveUrl: '', // TODO: isi kalau sudah live
    repoUrl: 'https://github.com/IbnuKasyful/smk-cbm-web',

    problem:
      'A vocational school needed a site that looked credible to prospective parents and stayed editable by staff with no technical background, while remaining reliable on school infrastructure where the CMS is not guaranteed to be up.',
    solution:
      'Next.js 15 (App Router) with SSR/ISR reading the WordPress REST API for posts, programs, events, and facilities, plus a server-side proxy for form submissions. Every CMS read falls back to verified local data, so the site renders correctly even when WordPress is unreachable.',
    highlights: [
      'Oxford-inspired editorial redesign, deliberately not a school-template look',
      'Headless WordPress via REST API with custom post types (posts, programs, events, facilities)',
      'Graceful degradation: all CMS reads fall back to local data if WordPress is down or unconfigured',
      'Server-side contact form proxy to Contact Form 7 or WPForms, with no credentials in the browser',
      'GSAP-driven motion',
      'Deployed to Cloudflare Workers via OpenNext',
    ],
    challenges: [
      {
        title: 'A front-end that must not go down with the CMS',
        detail:
          'Every CMS read goes through one module that tries WordPress first and falls back to verified local content. A CMS outage degrades freshness, not availability. The site never shows an error page because a plugin update went wrong.',
      },
      {
        title: 'Placeholder content that does not lie',
        detail:
          'Fallback data holds only verified facts (real address, real accreditation, the six real program keahlian) and no invented statistics. Placeholder content has a habit of surviving to production; making it factual means the worst case is stale, not false.',
      },
      {
        title: 'Keeping form submissions server-side',
        detail:
          'The contact route proxies to WordPress from the server rather than posting from the browser, so CMS endpoints and credentials are never exposed to the client.',
      },
    ],
    metrics: [],

    stack: [
      'Next.js 15 (App Router)',
      'React',
      'JavaScript',
      'Tailwind CSS',
      'GSAP',
      'Headless WordPress (REST API)',
      'Cloudflare Workers',
      'OpenNext',
    ],
    cover: {
      src: '/img/smk-cbm-web-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'SMK Citra Bangsa Mandiri home page',
    },
    fullShot: {
      src: '/img/smk-cbm-web-full.webp',
      width: 1100,
      height: 5875,
      alt: 'SMK Citra Bangsa Mandiri home page, full page',
    },
    thumb: '/img/smk-cbm-web-thumb.webp',
    images: [],
  },

  {
    slug: 'clearfield-website',
    title: 'Clearfield',
    tagline:
      'Marketing site for a digital growth partner, built as a modern React SPA, with no CMS and no page builder.',
    category: 'website',
    context: 'Client project, freelance',
    featured: true,
    year: 2026,
    industry: 'Marketing / Agency',
    role: 'Solo build: design implementation, frontend development, deployment',
    status: 'preview',
    liveUrl: 'https://preview.clearfield-website.pages.dev/', // URL sementara
    repoUrl: 'https://github.com/IbnuKasyful/clearfield-website',

    problem:
      'A growth agency needed a marketing site whose own performance and polish would be part of the pitch. A slow, template-looking site would undercut the service being sold.',
    solution:
      'A hand-built React + Vite site instead of a WordPress theme: full control over markup, bundle, and animation, with no plugin weight and nothing to keep patched.',
    highlights: [
      'Hand-coded components, no page builder, no theme framework',
      'Vite build for a minimal production bundle',
      'Fully responsive, mobile-first layout',
      'TODO: fitur khas yang paling menonjol (animasi / form / integrasi)',
    ],
    challenges: [
      {
        title: 'TODO: tantangan teknis paling nyata dari project ini',
        detail:
          'Contoh yang layak ditulis: bagaimana menangani animasi tanpa merusak CLS, atau alasan memilih React SPA dibanding static site.',
      },
    ],
    metrics: [], // TODO: PageSpeed

    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    cover: {
      src: '/img/clearfield-website-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Clearfield marketing site',
    },
    fullShot: {
      src: '/img/clearfield-website-full.webp',
      width: 1100,
      height: 5513,
      alt: 'Clearfield marketing site, full page',
    },
    thumb: '/img/clearfield-website-thumb.webp',
    images: [],
  },

  {
    slug: 'bakul-kurma',
    title: 'Bakul Kurma',
    tagline:
      'WooCommerce store for dates, herbal products, and Hajj souvenirs, with Indonesian payment and shipping rails wired in.',
    category: 'ecommerce',
    context: 'Client project, freelance',
    featured: true,
    year: 2025,
    client: 'Bakul Kurma',
    industry: 'Retail / F&B',
    role: 'Solo build: store setup, integrations, custom styling',
    liveUrl: 'https://bakulkurma.shop',

    problem:
      'The seller needed to move from manual chat-based ordering to a real storefront where customers could browse a full catalog, pay through the methods Indonesians actually use, and see accurate shipping costs before checkout.',
    solution:
      'A WooCommerce store integrated with Tripay (bank transfer, e-wallet, QRIS) and RajaOngkir for automatic courier rate calculation, so the entire order flow completes without the owner intervening.',
    highlights: [
      'Full product catalog with photos and descriptions',
      'Tripay payment gateway: bank transfer, e-wallet, and QRIS',
      'RajaOngkir integration for automatic shipping cost calculation',
      'Streamlined mobile-first cart and checkout',
      'Pre-launch performance tuning: caching, compression, and lazy loading',
      'Responsive across desktop and mobile',
    ],
    challenges: [
      {
        title: 'Payment methods that match local behaviour',
        detail:
          'QRIS and e-wallets are the default in Indonesia, not credit cards. Getting the gateway integration right, including asynchronous payment confirmation, is what makes the store usable rather than merely present.',
      },
      {
        title: 'Shipping cost accuracy',
        detail:
          'Manual shipping quotes cause abandoned carts and disputes. RajaOngkir integration calculates courier rates by destination and weight at checkout time.',
      },
    ],
    metrics: [],

    stack: [
      'WordPress',
      'WooCommerce',
      'Elementor',
      'ShopLentor',
      'Tripay',
      'RajaOngkir',
      'Custom CSS',
    ],
    cover: {
      src: '/img/bakul-kurma-hero.webp',
      width: 1600,
      height: 1046,
      alt: 'Bakul Kurma storefront',
    },
    fullShot: {
      src: '/img/bakul-kurma-full.webp',
      width: 1100,
      height: 3318,
      alt: 'Bakul Kurma storefront, full page',
    },
    thumb: '/img/bakul-kurma-thumb.webp',
    images: [],
  },

  {
    slug: 'dubai-ongefilterd',
    title: 'Dubai Ongefilterd',
    tagline:
      'Dutch-language media and event platform with multi-tier ticketing and a direct path to checkout.',
    category: 'ecommerce',
    context: 'Client project, freelance',
    featured: true,
    year: 2026,
    industry: 'Media / Events',
    role: 'Solo build: design implementation, registration flow, payment funnel',
    liveUrl: 'https://dubaiongefilterd.nl',

    problem:
      'The client publishes relocation insights about Dubai for a Dutch audience and monetizes through paid events, but readers had no frictionless route from reading an article to holding a ticket.',
    solution:
      'A one-click modal registration system layered onto the content site: multi-tier ticket pricing, a short intake form, and a direct hand-off to the payment gateway, so the funnel never leaves the page.',
    highlights: [
      'On-click modal registration, no page navigation mid-funnel',
      'Multi-tier event pricing',
      'Streamlined event intake form',
      'Direct payment gateway funnel for premium ticket sales',
      'Dutch-language content site',
    ],
    challenges: [
      {
        title: 'Shortening the distance between interest and purchase',
        detail:
          'Every navigation step between "I want to attend" and "I paid" leaks conversions. Putting registration in a modal keeps the reader in context and cuts the funnel to a single screen.',
      },
    ],
    metrics: [],

    stack: [
      'WordPress',
      'Elementor Pro',
      'PHP',
      'JavaScript',
      'Contact Form 7',
      'Yoast SEO',
      'LiteSpeed Cache',
    ],
    cover: {
      src: '/img/dubai-ongefilterd-hero.webp',
      width: 1600,
      height: 1046,
      alt: 'Dubai Ongefilterd home page',
    },
    fullShot: {
      src: '/img/dubai-ongefilterd-full.webp',
      width: 1100,
      height: 5365,
      alt: 'Dubai Ongefilterd home page, full page',
    },
    thumb: '/img/dubai-ongefilterd-thumb.webp',
    images: [],
  },

];

// ============================================================
// ARCHIVE (9) — kartu ringkas di /projects, tanpa case study.
// Semua WordPress + Elementor dan secara teknis serupa, jadi
// case study penuh untuk masing-masing justru menenggelamkan
// enam project di atas.
// ============================================================

export const archiveProjects: Project[] = [
  {
    slug: 'northvale-accounting',
    title: 'Northvale Accounting',
    tagline:
      'B2B corporate site for a UAE accounting and tax compliance firm, built around consultation booking.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2026,
    client: 'Northvale',
    industry: 'Accounting / Professional Services (UAE)',
    role: 'Solo build',
    liveUrl: 'https://northvale-accounting.ae',
    highlights: [
      'Advanced lead capture engine with booking and scheduling integration',
      'Interactive service tabs for a structured financial service catalog',
      'Trust and credibility indicators aimed at a B2B audience',
      'Conversion-oriented layout',
    ],
    stack: [
      'WordPress',
      'Elementor Pro',
      'Fluent Forms',
      'Booking Integration',
      'Yoast SEO',
      'LiteSpeed Cache',
    ],
    cover: {
      src: '/img/northvale-accounting-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Northvale Accounting home page',
    },
    fullShot: {
      src: '/img/northvale-accounting-full.webp',
      width: 1100,
      height: 6302,
      alt: 'Northvale Accounting home page, full page',
    },
    thumb: '/img/northvale-accounting-thumb.webp',
    images: [],
  },
  {
    slug: 'fit-by-fina',
    title: 'Fit by Fina',
    tagline:
      'Hand-coded landing page for a women fitness coaching program, with lead capture into Google Sheets.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2026,
    industry: 'Health & Fitness Coaching',
    role: 'Solo build',
    liveUrl: '', // TODO: isi URL live
    repoUrl: 'https://github.com/IbnuKasyful/fit-by-fina', // TODO: pastikan repo sudah public
    highlights: [
      'Vanilla HTML, CSS, and JavaScript, with no framework and no build step',
      'Google Apps Script backend for lead capture without running a server',
      'Before/after testimonial section and lead-magnet delivery (7-day plan)',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Google Apps Script'],
    cover: {
      src: '/img/fit-by-fina-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Fit by Fina landing page',
    },
    fullShot: {
      src: '/img/fit-by-fina-full.webp',
      width: 1100,
      height: 6944,
      alt: 'Fit by Fina landing page, full page',
    },
    thumb: '/img/fit-by-fina-thumb.webp',
    images: [],
  },
  {
    slug: 'formarack',
    title: 'Formarack',
    tagline:
      'B2B site for retail stockroom and industrial storage solutions, with blueprint consultation booking.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2025,
    industry: 'Industrial / Storage',
    role: 'Solo build',
    liveUrl: 'https://formarack.com',
    highlights: [
      'Industry-specific solutions showcase',
      'Interactive project workflow',
      'Metrics and case studies gallery',
      'Technical resource library with gated downloads',
    ],
    stack: [
      'WordPress',
      'Elementor Pro',
      'Download Monitor',
      'Fluent Forms',
      'Yoast SEO',
      'LiteSpeed Cache',
    ],
    cover: {
      src: '/img/formarack-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Formarack B2B site',
    },
    fullShot: {
      src: '/img/formarack-full.webp',
      width: 1100,
      height: 6461,
      alt: 'Formarack B2B site, full page',
    },
    thumb: '/img/formarack-thumb.webp',
    images: [],
  },
  {
    slug: 'atty-partners',
    title: 'Atty & Partners LLC',
    tagline:
      'Corporate site for a business consultancy, with a full service catalog and secure inquiry system.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2025,
    industry: 'Business Consultancy (UAE)',
    role: 'Solo build',
    liveUrl: 'https://atty.ae',
    highlights: [
      'Professional service catalog',
      'Conversion-oriented lead generation forms',
      'Fully responsive layout',
    ],
    stack: ['WordPress', 'Elementor Pro', 'Contact Form 7', 'Yoast SEO', 'LiteSpeed Cache'],
    cover: {
      src: '/img/atty-partners-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Atty & Partners corporate site',
    },
    fullShot: {
      src: '/img/atty-partners-full.webp',
      width: 1100,
      height: 5656,
      alt: 'Atty & Partners corporate site, full page',
    },
    thumb: '/img/atty-partners-thumb.webp',
    images: [],
  },
  {
    slug: 'cassapos',
    title: 'CassaPOS',
    tagline:
      'SaaS marketing site for a smart POS product, with subscription checkout and registration flow.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2025,
    industry: 'SaaS / POS',
    role: 'Solo build',
    liveUrl: 'https://cassapos.com',
    highlights: [
      'Flexible subscription and checkout system',
      'Comprehensive product catalog',
      'Streamlined registration workflow',
    ],
    stack: ['WordPress', 'Elementor Pro', 'Contact Form 7', 'Yoast SEO', 'LiteSpeed Cache'],
    cover: {
      src: '/img/cassapos-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'CassaPOS product site',
    },
    fullShot: {
      src: '/img/cassapos-full.webp',
      width: 1100,
      height: 5557,
      alt: 'CassaPOS product site, full page',
    },
    thumb: '/img/cassapos-thumb.webp',
    images: [],
  },
  {
    slug: 'reni-assist',
    title: 'Reni Assist',
    tagline:
      'Service site for a virtual assistant business, with pricing packages and automated booking.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2025,
    industry: 'Virtual Assistant Services',
    role: 'Solo build',
    liveUrl: 'https://reniassist.com',
    highlights: [
      'Service breakdown and pricing packages',
      'Automated appointment booking',
      'Seamless client onboarding',
    ],
    stack: [
      'WordPress',
      'Elementor Pro',
      'Fluent Forms',
      'Booking Integration',
      'Yoast SEO',
      'LiteSpeed Cache',
    ],
    cover: {
      src: '/img/reni-assist-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Reni Assist service site',
    },
    fullShot: {
      src: '/img/reni-assist-full.webp',
      width: 1100,
      height: 5718,
      alt: 'Reni Assist service site, full page',
    },
    thumb: '/img/reni-assist-thumb.webp',
    images: [],
  },
  {
    slug: 'haksama-multiversa',
    title: 'CV. Haksama Multiversa',
    tagline: 'Corporate profile for a pharmaceutical distribution and logistics company.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2024,
    industry: 'Pharmaceutical Distribution / Logistics',
    role: 'Solo build',
    liveUrl: 'https://haksmamultiversa.my.id',
    highlights: [
      'End-to-end integrated services listing',
      'Detailed market segmentation',
      'Partnership and credibility documentation',
    ],
    stack: ['WordPress', 'Elementor', 'Royal Elementor Addon', 'Yoast SEO'],
    images: [],
  },
  {
    slug: 'notaris-nissa-sabrina',
    title: 'Notaris & PPAT Nissa Sabrina',
    tagline: 'Personal brand site for a notary practice in Garut, with legal education content.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2024,
    industry: 'Legal Services',
    role: 'Solo build',
    liveUrl: 'https://notarisnissasabrina.com',
    highlights: [
      'Comprehensive professional profile',
      'Specialist service catalog',
      'Legal educational content',
      'Lead generation channels',
    ],
    stack: ['WordPress', 'Elementor', 'Yoast SEO'],
    cover: {
      src: '/img/notaris-nissa-sabrina-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Notaris & PPAT Nissa Sabrina site',
    },
    fullShot: {
      src: '/img/notaris-nissa-sabrina-full.webp',
      width: 1100,
      height: 4068,
      alt: 'Notaris & PPAT Nissa Sabrina site, full page',
    },
    thumb: '/img/notaris-nissa-sabrina-thumb.webp',
    images: [],
  },
  {
    slug: 'miftahul-jannah-akbar',
    title: 'Pondok Pesantren Miftahul Jannah Akbar',
    tagline: 'Institutional site with an online new-student admission portal.',
    category: 'website',
    context: 'Client project, freelance',
    featured: false,
    year: 2024,
    industry: 'Education',
    role: 'Solo build',
    // Situs live sudah dibangun ulang oleh pihak lain, jadi tautannya
    // dilepas: menautkannya berarti mengklaim karya orang lain.
    note: 'Screenshot shows my original build. The live site has since been rebuilt by another developer.',
    highlights: [
      'Online new student registration portal',
      'Curriculum and educational philosophy pages',
      'Media documentation and social media integration',
    ],
    stack: ['WordPress', 'Elementor', 'Royal Elementor Addon', 'Yoast SEO'],
    cover: {
      src: '/img/miftahul-jannah-akbar-hero.webp',
      width: 1600,
      height: 1000,
      alt: 'Pondok Pesantren Miftahul Jannah Akbar site',
    },
    fullShot: {
      src: '/img/miftahul-jannah-akbar-full.webp',
      width: 1100,
      height: 6167,
      alt: 'Pondok Pesantren Miftahul Jannah Akbar site, full page',
    },
    thumb: '/img/miftahul-jannah-akbar-thumb.webp',
    images: [],
  },
];

export const allProjects: Project[] = [...featuredProjects, ...archiveProjects];
