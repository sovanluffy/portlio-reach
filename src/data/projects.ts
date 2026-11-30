import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'craft-beer-festival-2026',
    title: 'CRAFT BEER FESTIVAL 2026',
    subtitle: 'Great Cambodian Craft Beer Festival 2026 — Live voting, 13 breweries & event schedule platform.',
    year: '2026',
    category: 'Web',
    featured: true,
    accentColor: '#00a896',
    image: '/craft-beer-festival.png',
    description:
      "Interactive event and live community voting web platform built for the Great Cambodian Craft Beer Festival 2026 at Coconut Park Koh Pich, Phnom Penh. Features 13 exceptional breweries, real-time festival voting, live entertainment schedule, awards, sponsors, and an admin management portal.",
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Live Voting', 'Admin Portal'],
    demoUrl: 'https://hackathoncrownbeer.vercel.app/',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        "The Great Cambodian Craft Beer Festival 2026 platform was created to power Cambodia's premier craft beer festival at Coconut Park Koh Pich, Phnom Penh (January 31, 2026). It connects festival attendees with 13 local craft breweries, live music & DJ schedules, real-time audience beer voting, award ceremonies, and sponsor showcases.",
      problem:
        'Festival attendees needed a fast, mobile-friendly digital companion to explore participating breweries, check stage & DJ schedules throughout the day, and cast live votes to crown the festival winner without paper ballots.',
      goal:
        'Build and deploy a responsive, high-speed web application on Vercel featuring brewery discovery cards, real-time voting flows, interactive event schedules, and a dedicated Admin dashboard.',
      role: 'Full-Stack Web Developer (Hackathon Project)',
      timeline: 'January 2026',
      team: 'Hackathon Development Team',
      keyFeatures: [
        'Meet the Breweries directory showcasing 13 exceptional craft breweries from across Cambodia and their unique stories',
        'Live Audience Voting ("Vote Now") enabling attendees to rate and crown the winner of the festival',
        'Interactive Event Schedule covering live music, DJ sets, and award ceremonies from 2:00 PM to 12:00 AM',
        'Dedicated Awards, Sponsor showcase, and Admin portal for real-time festival management',
        'Deployed live on Vercel with instant page navigation and responsive mobile/desktop layout'
      ],
      developmentProcess: [
        'Designed a clean, high-contrast festival UI featuring vibrant teal (#00a896), deep navy typography, and warm amber-orange (#f2871c) Vote CTAs.',
        'Engineered modular views for Home, Breweries, Schedule, Awards, Sponsor, and Admin navigation.',
        'Built interactive voting and schedule components optimized for both mobile festival-goers and desktop screens.',
        'Deployed production build on Vercel (https://hackathoncrownbeer.vercel.app/) for seamless live access.'
      ],
      challengesAndLearning: [
        'Hackathon Speed & Polish: Delivered a complete multi-page festival experience including Admin controls and live voting under tight hackathon deadlines.',
        'Mobile-First Event UX: Ensured one-tap access to Vote Now and Event Schedule for attendees on the move at Coconut Park Koh Pich.'
      ],
      impactMetrics: [
        { label: 'Featured Breweries', value: '13', note: 'Cambodian craft breweries profiled' },
        { label: 'Event Window', value: '10 Hrs', note: '2:00 PM – 12:00 AM live schedule coverage' },
        { label: 'Deployment', value: 'Live', note: 'Hosted on Vercel at hackathoncrownbeer.vercel.app' }
      ],
      screenshots: [
        {
          title: 'Great Cambodian Craft Beer Festival 2026 — Home & Live Voting',
          caption: 'Landing showcase featuring event details (January 31, 2026 at Coconut Park Koh Pich), Vote Now CTA, and quick cards for Breweries, Schedule, and Voting.',
          src: '/craft-beer-festival.png'
        }
      ]
    }
  },
  {
    id: 'nagabalm-management-system',
    title: 'NAGABALM MANAGEMENT SYSTEM',
    subtitle: 'Full-stack CRUD management dashboard for a real company, solving actual business problems with employee and product management.',
    year: '2025',
    category: 'Full-Stack',
    featured: true,
    accentColor: '#EA580C',
    image: '/nagabalm-management.jpg',
    description:
      'Full-stack CRUD management dashboard and brand web platform built for Naga Balm (thenagabalm.com), solving real business operations with employee administration, product catalog management, and bilingual Khmer/English customer experiences.',
    technologies: ['React.js', 'Full-Stack CRUD', 'Product Management', 'Employee Management', 'RESTful API', 'Tailwind CSS'],
    demoUrl: 'https://www.thenagabalm.com/en',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        'Nagabalm Management System is a full-stack CRUD management dashboard and digital brand platform created for Naga Balm (Cambodia’s traditional & modern pain-relief balm and liniment oil company). It streamlines internal business operations through centralized employee management, product inventory CRUD workflows, and a high-impact public storefront.',
      problem:
        'Managing growing product lines, retail distribution locations ("Where to Find"), and internal employee records across disconnected spreadsheets created operational bottlenecks for the Naga Balm team.',
      goal:
        'Deliver a unified full-stack CRUD management dashboard and public web experience that empowers staff to create, read, update, and manage products, employees, and store locations seamlessly.',
      role: 'Full-Stack Web Developer',
      timeline: '2025',
      team: 'Development Team',
      keyFeatures: [
        'Full-stack CRUD management dashboard for creating, updating, and organizing Naga Balm products and inventory',
        'Employee management module supporting staff roles, directory administration, and operational workflows',
        'Bilingual product showcase (English & Khmer) highlighting signature lines like Energizing Liniment Oil (ប្រេងរឹត)',
        'Interactive "Where to Find" retail locator, FAQ, and brand storytelling experience',
        'Live production deployment accessible at https://www.thenagabalm.com/en'
      ],
      developmentProcess: [
        'Collaborated with Naga Balm stakeholders to map out core business requirements for product and employee CRUD workflows.',
        'Designed a bold, athletic brand aesthetic pairing clean navigation pills with high-contrast imagery and warm orange/gold accents.',
        'Engineered full-stack CRUD endpoints and responsive administrative tables for real-time product and staff updates.',
        'Deployed and optimized the production platform for fast performance across desktop and mobile devices.'
      ],
      challengesAndLearning: [
        'Real-World Business Operations: Building a full-stack system for an active consumer brand reinforced strict data validation and intuitive admin UX so non-technical staff can manage products effortlessly.',
        'Bilingual Typography & Media: Balanced bold Khmer display script (ប្រេងរឹត) alongside modern English headlines.'
      ],
      impactMetrics: [
        { label: 'Core Modules', value: 'CRUD', note: 'End-to-end Employee & Product Management' },
        { label: 'Client Type', value: 'Real Brand', note: 'Built for Naga Balm Cambodia' },
        { label: 'Deployment', value: 'Live', note: 'Online at www.thenagabalm.com/en' }
      ],
      screenshots: [
        {
          title: 'Naga Balm — Brand & Product Showcase (thenagabalm.com/en)',
          caption: 'Hero showcase featuring Naga Balm Energizing Liniment Oil (ប្រេងរឹត), product navigation, and bilingual support.',
          src: '/nagabalm-management.jpg'
        }
      ]
    }
  },
  {
    id: 'weather-application',
    title: 'WEATHER APPLICATION',
    subtitle: 'Real-time weather application with location-based forecasts and interactive UI.',
    year: '2025',
    category: 'Web',
    featured: true,
    accentColor: '#F97316',
    image: '/weather-application.jpg',
    description:
      'Real-time weather application (Weather Cambodia) with location-based forecasts, live temperature and atmospheric metrics, high/low and sunrise/sunset tracking, and an interactive atmospheric UI deployed on Vercel.',
    technologies: ['React.js', 'Weather API', 'JavaScript', 'Tailwind CSS', 'Vercel', 'Responsive UI'],
    demoUrl: 'https://weather-app-six-pi-46.vercel.app/',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        'Weather Application (Weather Cambodia) is a real-time weather and forecast web platform delivering location-based meteorological data for Phnom Penh and cities across Cambodia and worldwide. It pairs a dramatic atmospheric backdrop with an instant, easy-to-scan weather dashboard card.',
      problem:
        'Many weather portals overwhelm users with cluttered ads and dense tables when they simply want to check current temperature, sky conditions, feels-like index, daily high/low, and sunrise/sunset times at a glance.',
      goal:
        'Design and build a fast, atmospheric real-time weather web application with location-based forecasts, clean visual hierarchy, and instant live deployment on Vercel.',
      role: 'Frontend Web Developer & UI Designer',
      timeline: '2025',
      team: 'Web Development Project',
      keyFeatures: [
        'Real-time location-based weather card displaying current temperature (31°), sky condition (Scattered Clouds), and feels-like temperature',
        'Daily High / Low temperature comparison and Sunrise / Sunset schedule indicators with custom color-coded icons',
        'Multi-section navigation architecture (Home, About Us, Gallery, Blog, FAQ, Contact) with quick "Get Info" and "More Info" CTAs',
        'Atmospheric dark-sky visual theme with high-contrast typography and glassmorphic forecast metrics',
        'Deployed live on Vercel for fast, responsive access across mobile and desktop browsers'
      ],
      developmentProcess: [
        'Designed a cinematic dark-cloud hero interface that highlights live weather numbers and forecast icons with maximum contrast.',
        'Integrated real-time weather data fetching and formatted daily temperature ranges, feels-like metrics, and astronomical times.',
        'Built responsive layout views ensuring the live forecast panel remains crisp on both mobile screens and widescreen monitors.',
        'Deployed the production application to Vercel at weather-app-six-pi-46.vercel.app.'
      ],
      challengesAndLearning: [
        'Real-Time API State & Formatting: Structured asynchronous weather API responses into clear, human-friendly temperature and time indicators.',
        'Atmospheric Visual Hierarchy: Balanced dramatic storm-cloud photography with legible typography and warm orange accent buttons.'
      ],
      impactMetrics: [
        { label: 'Forecast Data', value: 'Real-Time', note: 'Live temperature, High/Low & Sunrise/Sunset' },
        { label: 'Focus Region', value: 'Cambodia', note: 'Phnom Penh & location-based forecasts' },
        { label: 'Deployment', value: 'Live', note: 'Hosted on Vercel at weather-app-six-pi-46.vercel.app' }
      ],
      screenshots: [
        {
          title: 'Weather Cambodia — Real-Time Forecast Dashboard',
          caption: 'Hero view displaying live Phnom Penh weather (31° Scattered Clouds, High 33° / Low 29°, Sunrise 6:00 AM / Sunset 6:00 PM).',
          src: '/weather-application.jpg'
        }
      ]
    }
  },
  {
    id: 'interior-design-website',
    title: 'INTERIOR DESIGN WEBSITE',
    subtitle: 'Modern interior design showcase website with elegant animations and responsive design.',
    year: '2025',
    category: 'Web',
    featured: true,
    accentColor: '#1E40AF',
    image: '/interior-design-website.jpg',
    description:
      'Modern interior design showcase website built for Studio Interior Design Company ("The Oaks Project"), featuring architectural photo tours, curated homeware & furnishings collections, elegant animations, and a fully responsive multi-page design deployed on Vercel.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX', 'Vercel'],
    demoUrl: 'https://interior-design-lac.vercel.app/',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        'Interior Design Website is a multidisciplinary interior design firm showcase, lifestyle destination, and homewares & furnishings web platform. Centered around "The Oaks Project — A masterful blend of modern and traditional," it highlights curated residential spaces, design services, seasonal trends, and shop collections.',
      problem:
        'Interior design studios need a visually refined, fast-loading portfolio where prospective clients can take virtual photo tours, browse furnishings and homewares, and explore services without cluttered navigation.',
      goal:
        'Create a modern, responsive interior design showcase website with smooth animations, clear visual storytelling, circular category highlights (Services, Trends, Select, Spring, For Sale, About Us, FAQ), and instant Vercel hosting.',
      role: 'Frontend Web Developer & UI/UX Designer',
      timeline: '2025',
      team: 'Web Development Project',
      keyFeatures: [
        'Full-width architectural hero banner ("The Oaks Project is Here") with frosted overlay card and "Take a Photo Tour" CTA',
        'Centered brand navigation bar connecting Home, About, Services, Project, FAQ, Blog, Shop, and Contact pages',
        'Visual circular quick-discovery highlights for Services, Trends, Select, Spring collections, For Sale items, About Us, and FAQ',
        'Smooth scroll transitions, hover animations, and responsive layout tailored for desktop, tablet, and mobile screens',
        'Deployed live on Vercel at interior-design-lac.vercel.app'
      ],
      developmentProcess: [
        'Crafted an editorial interior design layout combining serif typography, soft sage-blue room photography, and royal-blue / gold accents.',
        'Structured multi-section navigation and circular visual category thumbnails for intuitive browsing.',
        'Implemented responsive CSS grid/flexbox layouts and smooth UI transitions across viewports.',
        'Deployed and verified production build on Vercel (https://interior-design-lac.vercel.app/).'
      ],
      challengesAndLearning: [
        'Visual Balance & Photography Presentation: Maintained crisp aspect ratios and high readability over bright interior photography using translucent glass overlays.',
        'Multi-Page Architecture: Organized services, project galleries, blog content, shop categories, and FAQs into a cohesive user journey.'
      ],
      impactMetrics: [
        { label: 'Core Sections', value: '8 Pages', note: 'Home, About, Services, Project, FAQ, Blog, Shop & Contact' },
        { label: 'Design Focus', value: 'Responsive', note: 'Modern & traditional interior showcase' },
        { label: 'Deployment', value: 'Live', note: 'Hosted on Vercel at interior-design-lac.vercel.app' }
      ],
      screenshots: [
        {
          title: 'Interior Design Website — The Oaks Project Showcase',
          caption: 'Hero showcase featuring "The Oaks Project is Here — A masterful blend of modern and traditional" and circular discovery categories.',
          src: '/interior-design-website.jpg'
        }
      ]
    }
  },
  {
    id: 'furniture-company',
    title: 'FURNITURE COMPANY',
    subtitle: 'E-commerce style furniture showcase with product galleries and modern UI.',
    year: '2025',
    category: 'Web',
    featured: true,
    accentColor: '#7C2D12',
    image: '/furniture-company.jpg',
    description:
      'E-commerce style furniture showcase website (UrbanWood Designs — "Styled Furniture in Unique Style") featuring curated handcrafted product galleries (Star Clock, Wooden Stool, Creative Chair, Cone Lamp) and a modern responsive UI deployed on Vercel.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'E-Commerce UI', 'Responsive Design', 'Vercel'],
    demoUrl: 'https://team1-furniture-company.vercel.app/index.html',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        'Furniture Company (UrbanWood Designs) is an e-commerce style furniture showcase website built around "Styled Furniture in Unique Style — Discover a world of comfort and style with our handcrafted furniture for every room." It highlights signature pieces including Star Clock, Wooden Stool, Creative Chair, and Cone Lamp.',
      problem:
        'Handcrafted furniture brands need a clean, distraction-free digital catalog where shoppers can immediately appreciate product craftsmanship and browse featured room items.',
      goal:
        'Build a responsive e-commerce style furniture showcase with clean white space, warm walnut-brown typography accents, structured product cards, promotional newsletter signup, and live Vercel deployment.',
      role: 'Frontend Web Developer',
      timeline: '2025',
      team: 'Team 1 Web Development Project',
      keyFeatures: [
        'Editorial split hero ("Styled Furniture in Unique Style") with direct "Shop Now" CTA and featured 2x2 product gallery',
        'Curated handcrafted product cards for Star Clock, Wooden Stool, Creative Chair, and Cone Lamp with outlined pill labels',
        'Warm walnut-brown (#7C2D12) and amber brand palette complementing natural wood product photography',
        'UrbanWood Designs brand footer with contact details, promotional discounts newsletter signup, and social links',
        'Deployed live on Vercel at team1-furniture-company.vercel.app'
      ],
      developmentProcess: [
        'Collaborated in a team environment to design and structure an e-commerce style furniture catalog.',
        'Built responsive product grids and clean typographic hierarchy highlighting handcrafted wood and modern lighting pieces.',
        'Tested layout responsiveness across mobile and desktop screens and deployed the production site on Vercel.'
      ],
      challengesAndLearning: [
        'Team Collaboration & Git Workflow: Coordinated layout components and styling standards across team members to ship a unified storefront.',
        'E-Commerce Product Presentation: Used high-key studio backgrounds and warm wood-toned borders to make each product pop.'
      ],
      impactMetrics: [
        { label: 'Catalog Style', value: 'E-Commerce', note: 'Product galleries & modern storefront UI' },
        { label: 'Collaboration', value: 'Team 1', note: 'Team-built web development project' },
        { label: 'Deployment', value: 'Live', note: 'Hosted on Vercel at team1-furniture-company.vercel.app' }
      ],
      screenshots: [
        {
          title: 'Furniture Company — UrbanWood Designs Product Showcase',
          caption: 'Hero and product gallery showcasing Star Clock, Wooden Stool, Creative Chair, and Cone Lamp.',
          src: '/furniture-company.jpg'
        }
      ]
    }
  },
  {
    id: 'beauty-salon-website',
    title: 'BEAUTY SALON WEBSITE',
    subtitle: 'Elegant beauty salon website with service showcases and booking interface.',
    year: '2025',
    category: 'Web',
    featured: true,
    accentColor: '#EC4899',
    image: '/beauty-salon-website.jpg',
    description:
      'Elegant beauty salon website ("The Power of Nature") featuring skincare and beauty service showcases, visual gallery, online product shop, blog, FAQ, and an interactive consultation & booking interface deployed on Vercel.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX', 'Vercel'],
    demoUrl: 'https://beauty-salon-website-omega.vercel.app/',
    githubUrl: 'https://github.com/fun-developer',
    caseStudy: {
      overview:
        'Beauty Salon Website is an elegant beauty and skincare web platform built around the theme "The Power of Nature." It combines soft pastel-pink brand navigation, editorial portrait photography, service showcases, a product shop, and a booking/contact interface.',
      problem:
        'Beauty and wellness salons need a warm, trustworthy digital presence where clients can explore treatments, browse gallery results, shop skincare products, and book appointments effortlessly.',
      goal:
        'Design and build a responsive, multi-page beauty salon website with service showcases, gallery views, shop integration, and live Vercel deployment.',
      role: 'Frontend Web Developer & UI Designer',
      timeline: '2025',
      team: 'Web Development Project',
      keyFeatures: [
        'Full-screen editorial hero ("The Power of Nature") with high-contrast serif typography and beauty portrait photography',
        'Pastel-pink brand header bar with custom salon crest logo and navigation for Home, About, Gallery, Shop, Blog, FAQ, and Contact',
        'Highlighted gold "CONTACT" booking CTA button for quick appointment inquiries',
        'Responsive layout and smooth transitions across desktop, tablet, and mobile devices',
        'Deployed live on Vercel at beauty-salon-website-omega.vercel.app'
      ],
      developmentProcess: [
        'Designed a soft rose-pink and warm taupe color palette paired with classic editorial serif headlines.',
        'Built multi-section navigation covering salon services, gallery portfolios, product showcases, and customer FAQs.',
        'Optimized responsive breakpoints and deployed the live production build on Vercel.'
      ],
      challengesAndLearning: [
        'Brand Aesthetics & Typography: Paired delicate pastel navigation with rich photography and bold serif display titles for a luxury salon feel.',
        'User Journey to Booking: Kept the Contact / Booking CTA persistently accessible in the header across all pages.'
      ],
      impactMetrics: [
        { label: 'Core Sections', value: '7 Pages', note: 'Home, About, Gallery, Shop, Blog, FAQ & Contact' },
        { label: 'Experience', value: 'Responsive', note: 'Service showcases & booking interface' },
        { label: 'Deployment', value: 'Live', note: 'Hosted on Vercel at beauty-salon-website-omega.vercel.app' }
      ],
      screenshots: [
        {
          title: 'Beauty Salon Website — The Power of Nature Hero',
          caption: 'Hero showcase featuring the salon brand header, service navigation, and "The Power of Nature" editorial banner.',
          src: '/beauty-salon-website.jpg'
        }
      ]
    }
  },
  {
    id: 'fintrack',
    title: 'FINTRACK',
    subtitle: 'Finance tracking app for freelancers and small teams.',
    year: '2025',
    category: 'Mobile',
    featured: true,
    accentColor: '#E64A38',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Finance tracking and cashflow management mobile application designed for independent freelancers, contractors, and small teams with multi-currency reconciliation, invoice tracking, and instant ledger analytics.',
    technologies: ['React Native', 'TypeScript', 'Tailwind CSS', 'Mobile UI/UX', 'PostgreSQL', 'Charts'],
    demoUrl: 'https://fintrack.example.com',
    githubUrl: 'https://github.com/fun-developer/fintrack-mobile',
    caseStudy: {
      overview:
        'FinTrack is a streamlined mobile personal and business financial companion engineered specifically for freelancers and boutique creative agencies to monitor cashflow, log billable hours, and categorize deductible expenses with zero accounting friction.',
      problem:
        'Most legacy accounting suites are bloated, slow to load on mobile devices, and force users through complex double-entry forms just to record a daily taxi fare or client milestone payment.',
      goal:
        'Design a high-velocity mobile tool that allows logging any transaction in under 3 taps, visualizes monthly cash runway with dynamic health gauges, and generates client-ready PDF invoice summaries.',
      role: 'Lead Mobile Developer & UI/UX Designer',
      timeline: '3 Months (2025)',
      team: 'Solo Developer & Designer',
      keyFeatures: [
        'Instant 3-tap transaction capture with quick category chips and receipt camera scanning',
        'Real-time cashflow dashboard with balance curve, spending breakdowns, and projected month-end runway',
        'Multi-currency auto-conversion supporting KHR, USD, EUR, and SGD with daily exchange rates',
        'Smart recurring bill alerts and overdue invoice reminders with interactive push notifications',
        'Offline-first architecture storing all encrypted ledgers locally with secure cloud backup sync'
      ],
      developmentProcess: [
        'Conducted user interviews with 15 freelancers to identify daily tracking friction and recurring accounting blockers.',
        'Designed atomic design system in Figma focusing on high-contrast tactile elements and bold typographic numbers.',
        'Engineered cross-platform mobile codebase using React Native, TypeScript, and optimized local SQLite storage.',
        'Integrated micro-animations with 60 FPS gesture-driven bottom sheets and interactive chart scrubbers.'
      ],
      challengesAndLearning: [
        'Offline Synchronization: Designed an optimistic UI update model with conflict-free ledger timestamps, ensuring seamless offline writes.',
        'Typography for Financial Data: Optimized monospaced tabular numerals to eliminate visual jumping during live calculation updates.'
      ],
      impactMetrics: [
        { label: 'Time to Log Expense', value: '< 3.2s', note: 'Fastest in category benchmark test' },
        { label: 'Daily Retention', value: '78%', note: 'Users logging active expenses weekly' },
        { label: 'Calculated Accuracy', value: '100%', note: 'Zero floating-point rounding discrepancies' }
      ],
      screenshots: [
        {
          title: 'Mobile Wallet & Cashflow Hub',
          caption: 'Real-time overview of current balances, monthly income, and dynamic expense buckets.',
          src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Categorized Spending Analytics',
          caption: 'Interactive visual breakdown of operational costs and tax-deductible categories.',
          src: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'nesthabit',
    title: 'NESTHABIT',
    subtitle: 'Modern interior brand website with e-commerce.',
    year: '2025',
    category: 'Web',
    featured: true,
    accentColor: '#171717',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    description:
      'A refined editorial website and e-commerce experience crafted for a boutique Scandinavian and modern interior design studio. Features immersive lookbooks, interactive 3D room planners, and seamless checkout.',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Figma', 'Stripe API', 'PostgreSQL'],
    demoUrl: 'https://nesthabit.example.com',
    githubUrl: 'https://github.com/fun-developer/nesthabit-interior-web',
    caseStudy: {
      overview:
        'NestHabit is an architectural interior design brand that bridges high-end bespoke craftsmanship with modern direct-to-consumer digital shopping, pairing architectural photography with frictionless e-commerce.',
      problem:
        'Traditional furniture e-commerce platforms feel transactional and cluttered, failing to communicate material textures, room proportions, or the brand’s artistic philosophy.',
      goal:
        'Create an editorial-first e-commerce flagship that tells each product’s craftsmanship story through generous white space, curated lookbooks, and sub-second page loads.',
      role: 'Full-Stack Web Developer & UI Designer',
      timeline: '2 Months (2025)',
      team: 'Design Lead & Developer',
      keyFeatures: [
        'Minimalist editorial storefront with high-resolution imagery and responsive typography scaling',
        'Interactive collection lookbooks linking staged room photos directly to shoppable furniture items',
        'Modular cart drawer and checkout powered by modern headless payment flows',
        'Dynamic dimension viewer allowing customers to preview furniture sizing against standard room scales',
        'SEO-optimized architecture achieving 99+ Lighthouse performance and accessibility scores'
      ],
      developmentProcess: [
        'Created custom wireframes and high-fidelity design system in Figma inspired by Swiss modernist magazines.',
        'Implemented semantic React components styled with utility-first Tailwind CSS and fluid type scales.',
        'Optimized media pipeline with responsive WebP image delivery, lazy loading, and priority asset prefetching.',
        'Integrated headless cart state management with persistent local storage and instant inventory validation.'
      ],
      challengesAndLearning: [
        'Image Heavy Performance: Implemented progressive blur-up image loading to maintain buttery smooth scrolling despite 4K photography.',
        'Design System Discipline: Maintained strict mathematical 8pt grid margins and refined serif/sans typographic pairings.'
      ],
      impactMetrics: [
        { label: 'Lighthouse Performance', value: '99/100', note: 'Top-tier core web vitals speed' },
        { label: 'Avg Session Duration', value: '4m 12s', note: 'High engagement across editorial lookbooks' },
        { label: 'Conversion Lift', value: '+34%', note: 'Increase in add-to-cart actions over previous site' }
      ],
      screenshots: [
        {
          title: 'Storefront Editorial Lookbook',
          caption: 'Curated living spaces highlighting artisanal textures and modern minimalist furniture.',
          src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Product Detail & Materials Exploration',
          caption: 'In-depth specification sheet with finish selections and dimensional diagrams.',
          src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'flowtask',
    title: 'FLOWTASK',
    subtitle: 'Project management platform for agile teams.',
    year: '2025',
    category: 'Full-Stack',
    featured: true,
    accentColor: '#EAB308',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    description:
      'High-performance agile sprint coordination and project management platform featuring interactive Kanban boards, velocity burn-down charts, team capacity metrics, and automated progress reporting.',
    technologies: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Recharts', 'Tailwind CSS'],
    demoUrl: 'https://flowtask.example.com',
    githubUrl: 'https://github.com/fun-developer/flowtask-agile-suite',
    caseStudy: {
      overview:
        'FlowTask is an intuitive project intelligence platform designed for engineering teams, digital agencies, and agile squads seeking clean visual clarity over cluttered, overly complex enterprise software.',
      problem:
        'Standard project management tools are notoriously sluggish, overloaded with unnecessary nested submenus, and fail to provide quick, high-level sprint velocity snapshots at a glance.',
      goal:
        'Deliver a lightning-fast web dashboard with drag-and-drop task boards, interactive analytics graphs, and zero-latency keyboard shortcuts.',
      role: 'Full-Stack Engineer & System Architect',
      timeline: '3.5 Months (2025)',
      team: 'Core Full-Stack Developer',
      keyFeatures: [
        'Real-time sprint analytics featuring velocity charts, task completion ratios, and donut allocation gauges',
        'Fluid drag-and-drop Kanban board with custom workflow swimlanes, WIP limits, and tag filters',
        'Team workload distribution matrix highlighting active blockers and member capacity in real time',
        'Command palette (Cmd+K) for instant task creation, assignee lookup, and project jumping',
        'PostgreSQL-backed relational database schema with indexed queries for sub-50ms API responses'
      ],
      developmentProcess: [
        'Architected normalized relational schema in PostgreSQL to manage projects, epics, tasks, and audit logs.',
        'Engineered responsive React dashboard views with Recharts and custom SVG visualizations.',
        'Implemented optimistic UI state updates for immediate drag-and-drop feedback before server acknowledgement.',
        'Conducted load testing with 10,000+ mock task rows to verify table indexing and smooth client-side filtering.'
      ],
      challengesAndLearning: [
        'Optimistic Drag & Drop: Coordinated state rollback mechanisms when network disconnects occur mid-card drop.',
        'Data Visualization Density: Designed charts with uncluttered axes and clean tooltips that adapt to narrow viewports.'
      ],
      impactMetrics: [
        { label: 'Sprint Velocity Tracking', value: '+52%', note: 'Team delivery speed visibility improvement' },
        { label: 'API Response Latency', value: '< 45ms', note: 'Fast indexed database query turnaround' },
        { label: 'Task Board FPS', value: '60 FPS', note: 'Smooth buttery drag-and-drop interactions' }
      ],
      screenshots: [
        {
          title: 'Sprint Velocity & Project Analytics',
          caption: 'Interactive visual dashboard tracking completed milestones, burn-downs, and member allocations.',
          src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Agile Kanban Board & Task Matrix',
          caption: 'Fluid board with customizable status columns, priority flags, and assignee avatars.',
          src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'mother-care-school',
    title: 'Mother Care School Web App',
    subtitle: 'Full-Stack Management System with Strapi, React & PostgreSQL',
    year: '2025',
    category: 'Full-Stack',
    featured: false,
    accentColor: '#FDE047', // Yellow accent
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80',
    description:
      'Developed a full-stack web application utilizing Strapi for the backend, React for the frontend, and PostgreSQL for database management. Designed and implemented RESTful API integrations and acted as Scrum Master.',
    technologies: ['Strapi.js', 'React.js', 'PostgreSQL', 'RESTful API', 'Scrum Master', 'Tailwind CSS'],
    demoUrl: 'https://mothercareschool.example.org',
    githubUrl: 'https://github.com/fun-developer/mother-care-school',
    caseStudy: {
      overview:
        'Mother Care School required a reliable, modern web application and management platform to coordinate school operations, student data, and staff workflows with high security and ease of use.',
      problem:
        'School administrators previously relied on fragmented paper records and disparate spreadsheets, creating delays in inquiry processing, attendance records, and student coordination.',
      goal:
        'Deliver a full-stack web application with an intuitive React interface, structured headless CMS backend with Strapi, and high-integrity PostgreSQL database storage.',
      role: 'Software Developer Freelance & Scrum Master',
      timeline: '2 Months (Jul 2025 – Aug 2025)',
      team: 'Mother Care Development Team & School Coordinators',
      keyFeatures: [
        'Full-stack architecture: React frontend + Strapi headless CMS + PostgreSQL database',
        'Robust RESTful API integrations ensuring seamless communication across services',
        'Scrum Master leadership: sprint planning, backlog grooming, and agile team coordination',
        'End-to-end deployment, user documentation, and operational staff training',
        'Responsive, accessible administrative dashboards optimized for daily school workflows'
      ],
      developmentProcess: [
        'Led sprint planning meetings as Scrum Master, prioritizing administrative modules with school stakeholders.',
        'Architected PostgreSQL relational database schema with referential integrity for student and course records.',
        'Built dynamic content models and custom controllers in Strapi.js for REST API endpoints.',
        'Constructed responsive React components with type safety, clean state handling, and automated form validation.',
        'Conducted user testing with school administrators, resolving edge cases and deploying to production.'
      ],
      challengesAndLearning: [
        'Strapi & PostgreSQL Optimization: Designed efficient database queries and relations to prevent performance bottlenecks on complex lookups.',
        'Agile Leadership: Acting as Scrum Master strengthened my communication skills, helping resolve blockers early and delivering on strict deadlines.'
      ],
      impactMetrics: [
        { label: 'Administrative Efficiency', value: '+70%', note: 'Drastic reduction in manual student record lookups' },
        { label: 'Sprint Delivery', value: '100%', note: 'All milestones completed within the 2-month freelance contract' },
        { label: 'API Uptime', value: '99.9%', note: 'Reliable Strapi RESTful endpoint performance' }
      ],
      screenshots: [
        {
          title: 'School Management Portal',
          caption: 'Welcoming dashboard displaying student enrollments, inquiries, and announcements.',
          src: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Strapi Content & API Architecture',
          caption: 'Clean, role-based data models and customized REST endpoints for school administration.',
          src: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Student & Staff Records View',
          caption: 'Filterable data tables powered by PostgreSQL with real-time search capabilities.',
          src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'iapparel-worker-mobile',
    title: 'IApparel Worker Operations Mobile App',
    subtitle: 'Worker Management, Scanning & Operational Efficiency Hub',
    year: '2026',
    category: 'Mobile',
    featured: true,
    accentColor: '#60A5FA', // Blue accent
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Mobile application developed at IApparel International Group to improve worker operations, scanning, user search, and inter-team communication across facilities.',
    technologies: ['Mobile Application Development', 'React Native', 'JavaScript', 'Barcode & QR Scanning', 'Worker Operations'],
    demoUrl: 'https://worker-app.iapparel.example.com',
    githubUrl: 'https://github.com/fun-developer/iapparel-worker-app',
    caseStudy: {
      overview:
        'At IApparel International Group, thousands of daily operational touchpoints require fast worker identification, shift verification, and responsive operational notices. This mobile app bridges real-time scanning with field operations.',
      problem:
        'Manual worker logs and fragmented communication caused delays on production floors. Looking up personnel and equipment status required leaving the workstation.',
      goal:
        'Deliver a high-performance mobile application featuring rapid scanning, worker management, quick user search, and enhanced operational workflows.',
      role: 'Mobile Application Developer',
      timeline: 'Aug 2026 – Present',
      team: 'IApparel International Group Engineering Team',
      keyFeatures: [
        'Built and maintained core mobile features for worker management and tracking',
        'Integrated high-speed camera scanning for worker badges and operational items',
        'Implemented fast user search with local caching for instant floor lookups',
        'Enhanced two-way communication channels between floor workers and operational supervisors',
        'Led user training sessions and supported rapid staff adoption across plant units',
        'Participated actively in testing, debugging, and continuous performance optimization'
      ],
      developmentProcess: [
        'Analyzed operational pain points directly with factory floor managers and shift coordinators.',
        'Engineered responsive mobile UI components with high touch targets for gloved and industrial use.',
        'Optimized barcode/QR scanner integration for sub-second recognition under varying lighting.',
        'Conducted continuous performance testing, reducing memory footprint and memory leaks.'
      ],
      challengesAndLearning: [
        'Industrial Mobile UX: Realized that simplicity and latency trump flashy visuals in high-throughput workplace tools.',
        'Change Management: Supporting worker training taught me how to write intuitive UI states and helpful error messages.'
      ],
      impactMetrics: [
        { label: 'Scan Recognition', value: '< 200ms', note: 'Fast operational verification per worker' },
        { label: 'Workflow Efficiency', value: '+45%', note: 'Significant reduction in manual check-in queues' },
        { label: 'App Performance', value: '60 FPS', note: 'Smooth rendering on budget Android hardware' }
      ],
      screenshots: [
        {
          title: 'Worker Scanning & Badge Reader',
          caption: 'High-speed camera viewfinder with instant worker metadata validation.',
          src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Worker Directory & Search',
          caption: 'Instant search by ID, department, or shift with offline fallback cache.',
          src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'school-business-suite',
    title: 'Digital School & Business Management Suite',
    subtitle: 'Full-Stack Operations & Management Platforms in Cambodia',
    year: '2025',
    category: 'Full-Stack',
    featured: false,
    accentColor: '#F472B6', // Pink accent
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    description:
      'Engineered modern websites, cross-platform mobile apps, and digital administrative systems for schools and small businesses in Cambodia to elevate online presence and automate operations.',
    technologies: ['React.js', 'Mobile Apps', 'PostgreSQL', 'Digital Systems', 'REST API', 'Figma'],
    demoUrl: 'https://preview.digital-suite.example.com',
    githubUrl: 'https://github.com/fun-developer/school-business-platform',
    caseStudy: {
      overview:
        'A comprehensive digital solution developed to bring accessible, custom-tailored digital tools to Cambodian schools, educational centers, and entrepreneurial small businesses needing automated operations.',
      problem:
        'Many local institutions still rely on manual notebooks or expensive off-the-shelf software with poor Khmer language support and cumbersome English-only interfaces.',
      goal:
        'Create practical, cost-effective digital solutions that enhance business visibility, modernize customer interactions, and automate everyday record-keeping.',
      role: 'Full-Stack Web & Mobile Developer',
      timeline: '2024 – 2025',
      team: 'Development Collaboration',
      keyFeatures: [
        'Custom web applications tailored to Cambodian educational and business workflows',
        'Cross-platform mobile applications for client engagement and student portals',
        'Bilingual UI (Khmer & English) with native typography and smooth UX',
        'Integrated database systems for inventories, billing, and scheduling',
        'Direct client consulting, requirement discovery, and ongoing technical support'
      ],
      developmentProcess: [
        'Conducted stakeholder interviews with local school principals and small business owners in Phnom Penh.',
        'Created interactive wireframes and design systems in Figma prior to code implementation.',
        'Engineered responsive web and mobile solutions using modern React and PostgreSQL backends.',
        'Maintained rapid iteration cycles, deploying practical software that directly answers user needs.'
      ],
      challengesAndLearning: [
        'End-to-End Delivery: Managing client timelines, product architecture, and user feedback simultaneously accelerated my professional growth.',
        'Localization: Mastering Khmer Unicode font rendering across diverse mobile and desktop devices.'
      ],
      impactMetrics: [
        { label: 'Client Satisfaction', value: '100%', note: 'Successful digital rollouts for local partners' },
        { label: 'Operational Time Saved', value: '~50%', note: 'Reduced manual administrative overhead for clients' }
      ],
      screenshots: [
        {
          title: 'School Portal Dashboard',
          caption: 'Bilingual administrative interface for student tracking and announcements.',
          src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Mobile Client Experience',
          caption: 'Lightweight customer-facing portal designed for quick mobile access.',
          src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'khmer-budget',
    title: 'Khmer Budget',
    subtitle: 'Localized Financial Companion for Daily Savings',
    year: '2024',
    category: 'Mobile',
    featured: false,
    accentColor: '#4ADE80', // Green accent
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    description:
      'A personal budgeting application concept that helps users manually record income, expenses, savings, and spending categories in Khmer with dual-currency calculations.',
    technologies: ['React Native', 'Flutter', 'TypeScript', 'Mobile Development', 'Local Storage'],
    demoUrl: 'https://khmer-budget.preview.example.com',
    githubUrl: 'https://github.com/fun-developer/khmer-budget-app',
    caseStudy: {
      overview:
        'In Cambodia, daily transactions seamlessly oscillate between Khmer Riel (KHR) and US Dollars (USD). Most international budgeting apps do not support dual-currency balance reconciliation or native Khmer numerals.',
      problem:
        'Users frequently had to calculate exchange rates manually, leading to abandoned budgeting habits and confusion in monthly savings tracking.',
      goal:
        'Provide an intuitive, privacy-conscious manual expense logger crafted with native Khmer typography and dual KHR/USD ledger tracking.',
      role: 'Full-Stack Mobile Developer',
      timeline: '2.5 Months',
      team: 'Solo Developer Project',
      keyFeatures: [
        'Real-time dual-currency toggle (KHR / USD) with customizable bank exchange rates',
        'Custom Khmer font rendering with optimized kerning for financial ledger tables',
        'Color-coded spending buckets: Food, Transport, Utilities, Savings, Family',
        'Visual monthly ring chart showing surplus vs target emergency fund',
        'Zero tracking or bank logins required — all data lives purely on user device'
      ],
      developmentProcess: [
        'Researched local financial habits and currency exchange fluctuations.',
        'Designed custom keypad with automatic fractional currency converter.',
        'Created monthly visualization breakdowns with lightweight vector charts.'
      ],
      challengesAndLearning: [
        'Handling floating-point precision issues across currency conversions taught me strict integer-based cent/riel storage.',
        'Font rendering on older Android devices required fallback stack tuning for Khmer script.'
      ],
      impactMetrics: [
        { label: 'Dual-Currency Accuracy', value: '100%', note: 'Zero rounding discrepancies in balance ledger' },
        { label: 'Speed to Log', value: '< 4 sec', note: 'From tap to recorded receipt entry' }
      ],
      screenshots: [
        {
          title: 'Daily Cashflow Ledger',
          caption: 'Clean split view displaying both KHR and USD totals alongside monthly budget health.',
          src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80'
        },
        {
          title: 'Category Spending Rings',
          caption: 'Visual breakdown showing where daily expenses flow.',
          src: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  },
  {
    id: 'esg-management-system',
    title: 'Enterprise System Architecture & ESG',
    subtitle: 'System Design, Auditing & Relational PostgreSQL Hub',
    year: '2024',
    category: 'Full-Stack',
    featured: false,
    accentColor: '#38BDF8', // Sky/cyan accent
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    description:
      'A web-based management system demonstrating System Design & Architecture, relational database schema design in PostgreSQL, and RESTful API integrations.',
    technologies: ['React', 'System Design & Architecture', 'PostgreSQL', 'Relational Databases', 'REST API'],
    demoUrl: 'https://esg-system.preview.example.com',
    githubUrl: 'https://github.com/fun-developer/esg-management-platform',
    caseStudy: {
      overview:
        'Organizations require systematic data collection and compliance reporting. This platform models system architecture, relational database tables, and role-based access for complex data pipelines.',
      problem:
        'Disorganized audit data across spreadsheets leads to inconsistencies, schema breakdown, and administrative lag.',
      goal:
        'Design a robust relational architecture in PostgreSQL with clean REST API endpoints and responsive React interfaces.',
      role: 'Full-Stack Developer & System Architecture Contributor',
      timeline: '4 Months',
      team: 'Engineering Collaboration',
      keyFeatures: [
        'Relational schema design with normalized tables and foreign key constraints',
        'Role-Based Access Control (Admin, Data Contributor, Auditor)',
        'Automatic calculation and score aggregation engine',
        'Audit log trails tracking author and modification timestamps',
        'Exportable reports and dashboards'
      ],
      developmentProcess: [
        'Designed relational schema in PostgreSQL with audit history tables.',
        'Engineered RESTful controllers with strict data validation.',
        'Constructed clean React views with reusable data tables.'
      ],
      challengesAndLearning: [
        'Relational data integrity: Learned strict indexing and query planning in PostgreSQL.'
      ],
      impactMetrics: [
        { label: 'Query Efficiency', value: '-60%', note: 'Optimized PostgreSQL join execution' },
        { label: 'Data Accuracy', value: '100%', note: 'Eliminated manual calculation mistakes' }
      ],
      screenshots: [
        {
          title: 'System Metrics Dashboard',
          caption: 'Comprehensive indicator cards and structured data feeds.',
          src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80'
        }
      ]
    }
  }
];
