import { Company, Job, CandidateProfile } from '../types';

export const INITIAL_CANDIDATE_PROFILE: CandidateProfile = {
  name: 'Alex Morgan',
  title: 'Senior Frontend Engineer & UI/UX Specialist',
  email: 'alex.morgan@example.com',
  phone: '+1 (555) 382-9102',
  location: 'San Francisco, CA (Open to Remote)',
  summary: 'Passionate frontend engineer with 5+ years of experience crafting high-performance, accessible web applications using React, TypeScript, Next.js, and modern CSS architecture.',
  skills: [
    'React',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'GraphQL',
    'UI/UX Design',
    'System Architecture',
    'Vite',
    'State Management',
    'Accessibility (WCAG)'
  ],
  experienceYears: 6,
  preferredSalaryMin: 140000,
  resumeFileName: 'Alex_Morgan_Software_Engineer_CV_2026.pdf',
  resumeLastUpdated: '2 days ago',
  portfolioUrl: 'https://alexmorgan.dev'
};

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'wipro',
    name: 'Wipro',
    logoBg: 'bg-emerald-700',
    logoColor: 'text-white',
    industry: 'IT Services & Digital Consulting',
    rating: 4.3,
    reviewsCount: 8420,
    location: 'Bengaluru, Karnataka • Hybrid',
    employeesCount: '200,000+',
    description: 'Wipro Limited is a leading global information technology, consulting, and business process services company delivering digital innovation, enterprise cloud transformation, cybersecurity, and engineering services.',
    website: 'https://wipro.com',
    perks: ['Global Project Mobility', 'Wipro Academy Certifications', 'Comprehensive Health Care', 'Flexible Hybrid Work', 'Performance Incentive Bonuses']
  },
  {
    id: 'accenture',
    name: 'Accenture',
    logoBg: 'bg-purple-700',
    logoColor: 'text-white',
    industry: 'Management Consulting & IT Services',
    rating: 4.5,
    reviewsCount: 12500,
    location: 'Hyderabad, Telangana • Hybrid',
    employeesCount: '500,000+',
    description: 'Accenture is a global professional services leader providing digital strategy, cloud migration, enterprise software implementation, AI integration, and managed IT services to world-leading corporations.',
    website: 'https://accenture.com',
    perks: ['Accenture Innovation Hubs Access', 'PF Matching & Stock Purchase', 'Generous Paid Parental Leave', 'Tuition Reimbursement', 'Wellness Stipends']
  },
  {
    id: 'tcs',
    name: 'TCS',
    logoBg: 'bg-blue-800',
    logoColor: 'text-white',
    industry: 'IT Services & Enterprise Solutions',
    rating: 4.4,
    reviewsCount: 15400,
    location: 'Chennai, Tamil Nadu • Hybrid',
    employeesCount: '600,000+',
    description: 'Tata Consultancy Services (TCS) is an IT services, consulting, and business solutions organization that has been partnering with many of the world’s largest businesses in their transformation journeys for over 50 years.',
    website: 'https://tcs.com',
    perks: ['TCS iON Learning Platform', 'Global Client Onsite Opportunities', 'Family Medical Benefits', 'Long-term Career Growth', 'Annual Performance Rewards']
  },
  {
    id: 'ibm',
    name: 'IBM',
    logoBg: 'bg-blue-600',
    logoColor: 'text-white',
    industry: 'Hybrid Cloud & AI Platforms',
    rating: 4.5,
    reviewsCount: 9800,
    location: 'Bengaluru, Karnataka • Remote / Hybrid',
    employeesCount: '250,000+',
    description: 'IBM is a global technology pioneer integrating hybrid cloud, artificial intelligence (Watsonx), mainframe security, and quantum computing solutions to help clients transform their operations.',
    website: 'https://ibm.com',
    perks: ['WatsonX AI Tools Access', 'Provident Fund & Employee Stock Ownership', 'Flexible Remote / Hybrid Options', 'Comprehensive Medical & Dental', 'Patent Recognition Awards']
  },
  {
    id: 'nvidia',
    name: 'NVIDIA',
    logoBg: 'bg-emerald-600',
    logoColor: 'text-white',
    industry: 'Semiconductor & Accelerated Computing',
    rating: 4.9,
    reviewsCount: 3400,
    location: 'Bengaluru, Karnataka • Hybrid',
    employeesCount: '25,000+',
    description: 'NVIDIA pioneered accelerated computing to solve challenges no one else can. Our work in AI, deep learning, computer graphics, and autonomous platforms is transforming global industries.',
    website: 'https://nvidia.com',
    perks: ['Top Market Equity Grants (RSUs)', 'Free Catered Meals at Campus', 'Unlimited PTO & Quarterly Recharge Days', 'Full Healthcare & Onsite Clinics', 'Education Stipend']
  },
  {
    id: 'stripe',
    name: 'Stripe',
    logoBg: 'bg-indigo-600',
    logoColor: 'text-white',
    industry: 'Financial Technology',
    rating: 4.8,
    reviewsCount: 1420,
    location: 'Bengaluru, Karnataka • Remote',
    employeesCount: '5,000 - 10,000',
    description: 'Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments and grow revenue.',
    website: 'https://stripe.com',
    perks: ['Unlimited PTO', 'Comprehensive Health', 'Learning Stipend', 'Provident Fund Matching', 'Home Office Setup Budget']
  },
  {
    id: 'linear',
    name: 'Linear',
    logoBg: 'bg-slate-900 dark:bg-slate-100',
    logoColor: 'text-white dark:text-slate-900',
    industry: 'Developer Tools & SaaS',
    rating: 4.9,
    reviewsCount: 380,
    location: 'Mumbai, Maharashtra • Remote First',
    employeesCount: '50 - 200',
    description: 'Linear is the purposeful tool for software development. Streamline issues, projects, and product roadmaps with high-speed execution and precision craftsmanship.',
    website: 'https://linear.app',
    perks: ['100% Remote Flexibility', 'Top Tier Salary & Equity', 'Annual Offsites', 'Latest Apple Hardware', 'Wellness Stipend']
  },
  {
    id: 'figma',
    name: 'Figma',
    logoBg: 'bg-rose-500',
    logoColor: 'text-white',
    industry: 'Design Technology',
    rating: 4.7,
    reviewsCount: 950,
    location: 'Hyderabad, Telangana • Hybrid',
    employeesCount: '1,000 - 5,000',
    description: 'Figma builds design and prototyping tools that help teams create, test, and ship better products together in real time.',
    website: 'https://figma.com',
    perks: ['Flexible Work Setup', 'Generous Equity', 'Parental Leave', 'Catered Meals & Snacks', 'Commuter Allowance']
  },
  {
    id: 'vercel',
    name: 'Vercel',
    logoBg: 'bg-black dark:bg-white',
    logoColor: 'text-white dark:text-black',
    industry: 'Cloud Platform & AI',
    rating: 4.9,
    reviewsCount: 620,
    location: 'San Francisco, CA • Worldwide Remote',
    employeesCount: '200 - 500',
    description: 'Vercel is the Frontend Cloud. Giving developers the frameworks, workflows, and infrastructure to build a faster, more personalized Web.',
    website: 'https://vercel.com',
    perks: ['Work from Anywhere', 'Competitive Global Pay', 'Health & Dental Coverage', 'Home Workstation Allowance', 'Conference Budget']
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    logoBg: 'bg-red-500',
    logoColor: 'text-white',
    industry: 'Travel & Marketplaces',
    rating: 4.6,
    reviewsCount: 3100,
    location: 'San Francisco, CA • Remote First',
    employeesCount: '5,000 - 10,000',
    description: 'Airbnb creates world-class travel experiences, connecting guests with hosts around the global community.',
    website: 'https://airbnb.com',
    perks: ['Travel Credits ($2k/yr)', 'Work from Any Country (90 days)', 'Pension & 401k', 'Stock Options', 'Comprehensive Medical']
  },
  {
    id: 'databricks',
    name: 'Databricks',
    logoBg: 'bg-amber-600',
    logoColor: 'text-white',
    industry: 'Data & AI Analytics',
    rating: 4.7,
    reviewsCount: 1800,
    location: 'Mountain View, CA • Hybrid',
    employeesCount: '5,000 - 10,000',
    description: 'Databricks combines the best of data warehouses and data lakes into a lakehouse architecture to help teams solve tough problems.',
    website: 'https://databricks.com',
    perks: ['High Growth Equity', 'Pre-IPO Opportunity', 'Relocation Package', 'Gym & Fitness Subsidy', 'Tuition Reimbursement']
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Architect (React & TypeScript)',
    companyId: 'stripe',
    companyName: 'Stripe',
    companyLogoBg: 'bg-indigo-600',
    companyLogoColor: 'text-white',
    location: 'San Francisco, CA',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 165000,
    salaryMax: 215000,
    category: 'Engineering',
    postedDate: '1 hour ago',
    featured: true,
    urgent: true,
    description: 'We are seeking a visionary Senior Frontend Architect to lead the next generation of Stripe Dashboard interfaces. You will build high-frequency, resilient dashboard components that process billions in daily transactions globally.',
    responsibilities: [
      'Architect scalable React & TypeScript UI systems across high-traffic dashboard modules.',
      'Partner closely with Product Managers and Designers to craft world-class payment checkout flows.',
      'Optimize Web Vitals, micro-frontend bundle sizes, and state hydration latency.',
      'Mentor senior engineers and establish frontend engineering best practices across the engineering organization.'
    ],
    requirements: [
      '5+ years of production experience with React, TypeScript, and modern state architectures.',
      'Deep understanding of browser rendering performance, DOM architecture, and Web Vitals.',
      'Demonstrated expertise building design systems and complex data tables.',
      'Strong operational focus on accessibility (WCAG 2.1 AA compliant UI).'
    ],
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'State Management', 'Web Vitals', 'System Architecture'],
    benefits: [
      'Top tier salary + Stripe Equity Options',
      'Full healthcare, dental, and vision insurance',
      '401(k) matching up to 6%',
      '$2,500 annual home office upgrade budget',
      'Flexible PTO & quarterly mental wellness days'
    ],
    applicantsCount: 38
  },
  {
    id: 'job-2',
    title: 'Staff Product Designer - Design Systems',
    companyId: 'linear',
    companyName: 'Linear',
    companyLogoBg: 'bg-slate-900 dark:bg-slate-100',
    companyLogoColor: 'text-white dark:text-slate-900',
    location: 'San Francisco, CA',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Lead / Executive',
    salaryMin: 180000,
    salaryMax: 240000,
    category: 'Design',
    postedDate: '3 hours ago',
    featured: true,
    urgent: false,
    description: 'Linear is hiring a Staff Product Designer to own and evolve our core design system. You will define the tactile feel, keyboard shortcuts, animations, and micro-interactions that make software development feel like magic.',
    responsibilities: [
      'Design pixel-perfect components, tokens, and layouts in Figma and code tokens.',
      'Evolve Linear tactile visual language, dark mode contrast, and typography hierarchy.',
      'Collaborate with core engineers to build responsive, buttery-smooth interactions.',
      'Conduct qualitative research and product polish audits across desktop and web clients.'
    ],
    requirements: [
      '6+ years experience designing technical developer or creative productivity tools.',
      'Exceptional portfolio displaying craftsmanship in typography, motion, and interaction design.',
      'Experience with CSS/Tailwind or React code prototyping is a huge plus.',
      'Obsessive attention to detail regarding spatial consistency and micro-feedback.'
    ],
    skillsRequired: ['Figma', 'Design Systems', 'UI/UX Design', 'Prototyping', 'Typography', 'Tailwind CSS'],
    benefits: [
      'Worldwide remote work flex',
      'Top of market compensation package',
      'Latest M3 Max MacBook Pro + Studio Display',
      'Annual team retreats in Europe & North America',
      'Full health & wellness coverage'
    ],
    applicantsCount: 24
  },
  {
    id: 'job-3',
    title: 'Lead Full Stack AI Engineer (Next.js & GenAI)',
    companyId: 'vercel',
    companyName: 'Vercel',
    companyLogoBg: 'bg-black dark:bg-white',
    companyLogoColor: 'text-white dark:text-black',
    location: 'New York, NY',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 170000,
    salaryMax: 220000,
    category: 'Engineering',
    postedDate: '5 hours ago',
    featured: true,
    urgent: true,
    description: 'Join Vercel AI Platform team to build AI SDK integrations, edge streaming assistants, and developer intelligence workflows embedded in v0 and Vercel Analytics.',
    responsibilities: [
      'Build end-to-end streaming AI interfaces with React Server Components and Vercel AI SDK.',
      'Develop Node.js serverless and Edge functions for LLM prompt processing and caching.',
      'Optimize token streaming UI latency and client fallback states.',
      'Engage with open-source community to publish AI templates and documentation.'
    ],
    requirements: [
      '4+ years full stack engineering experience with React, Next.js, and TypeScript.',
      'Experience integrating LLM APIs (Gemini, OpenAI, Anthropic) or vector databases.',
      'Strong API design skills (REST, Server-Sent Events, WebSockets).',
      'Demonstrated passion for open source developer tools.'
    ],
    skillsRequired: ['React', 'TypeScript', 'Next.js', 'Node.js', 'LLMs', 'Vite', 'GraphQL'],
    benefits: [
      'Competitive salary + Vercel equity',
      'Unlimited PTO & mandatory minimums',
      'Comprehensive family healthcare package',
      '100% covered mobile & internet bills',
      '$1,500 annual conference & learning budget'
    ],
    applicantsCount: 45
  },
  {
    id: 'job-4',
    title: 'Principal Data Scientist - Recommendation Engines',
    companyId: 'airbnb',
    companyName: 'Airbnb',
    companyLogoBg: 'bg-red-500',
    companyLogoColor: 'text-white',
    location: 'Seattle, WA',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Lead / Executive',
    salaryMin: 195000,
    salaryMax: 260000,
    category: 'Data Science',
    postedDate: '1 day ago',
    featured: false,
    urgent: false,
    description: 'Airbnb is looking for a Principal Data Scientist to power our search ranking, pricing algorithms, and guest recommendation pipelines across 220+ countries.',
    responsibilities: [
      'Develop state-of-the-art neural collaborative filtering and graph ranking models.',
      'Run large scale A/B experiments to evaluate conversion and guest satisfaction.',
      'Collaborate with machine learning engineers to deploy real-time model pipelines.',
      'Present research findings to C-level product leadership.'
    ],
    requirements: [
      'MS or PhD in Computer Science, Statistics, or Machine Learning.',
      '7+ years experience building production ML ranking systems at consumer scale.',
      'Proficiency with Python, PyTorch, Spark, SQL, and distributed data systems.',
      'Track record of publishing research or shipping high-impact algorithmic products.'
    ],
    skillsRequired: ['Python', 'Machine Learning', 'PyTorch', 'SQL', 'A/B Testing', 'System Architecture'],
    benefits: [
      '$2,000 yearly Airbnb travel stipend',
      'Remote working allowance anywhere in US/Canada',
      '401(k) matching up to 5%',
      'Flexible parental leave (20 weeks)',
      'Onsite wellness programs'
    ],
    applicantsCount: 19
  },
  {
    id: 'job-5',
    title: 'Senior UX Writer & Content Designer',
    companyId: 'figma',
    companyName: 'Figma',
    companyLogoBg: 'bg-rose-500',
    companyLogoColor: 'text-white',
    location: 'San Francisco, CA',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 130000,
    salaryMax: 175000,
    category: 'Design',
    postedDate: '1 day ago',
    featured: false,
    urgent: false,
    description: 'We are seeking a Senior UX Writer to establish clear, concise, and inspiring product copy throughout Figma design, Dev Mode, and FigJam product surfaces.',
    responsibilities: [
      'Write clear in-product UI copy, onboarding tours, error states, and tooltips.',
      'Establish content strategy guidelines and voice & tone principles for Figma.',
      'Partner with Product Managers to simplify complex collaborative workflows.',
      'Conduct usability tests on copy clarity and localization readiness.'
    ],
    requirements: [
      '4+ years UX writing or content design experience for software products.',
      'Strong portfolio demonstrating systemic content design and microcopy solutions.',
      'Ability to translate complex developer and designer concepts into plain english.',
      'Familiarity with design systems and Figma interface paradigms.'
    ],
    skillsRequired: ['UX Writing', 'Content Strategy', 'Figma', 'UI/UX Design', 'User Research'],
    benefits: [
      'Competitive salary + Figma Equity',
      'Free lunch & dinner catered at HQ',
      'Full health, vision, and mental wellness coverage',
      '$1,000 annual wellness budget',
      'Flexible work-from-home schedule'
    ],
    applicantsCount: 31
  },
  {
    id: 'job-6',
    title: 'Backend Infrastructure Engineer (Distributed Systems)',
    companyId: 'databricks',
    companyName: 'Databricks',
    companyLogoBg: 'bg-amber-600',
    companyLogoColor: 'text-white',
    location: 'Mountain View, CA',
    workMode: 'On-site',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 175000,
    salaryMax: 230000,
    category: 'Engineering',
    postedDate: '2 days ago',
    featured: false,
    urgent: true,
    description: 'Build ultra-low latency compute clusters and storage engines handling petabytes of data daily for enterprise lakehouses at Databricks.',
    responsibilities: [
      'Design distributed state stores, RPC protocols, and worker node schedulers in Go / C++ / Java.',
      'Improve multi-cloud fault tolerance across AWS, Azure, and GCP clusters.',
      'Debug concurrency issues, memory leaks, and disk I/O bottlenecks.',
      'Participate in on-call rotation with high reliability SLAs.'
    ],
    requirements: [
      '5+ years experience building distributed storage or database engines.',
      'Deep fluency in Go, Rust, C++, or Java.',
      'Strong knowledge of Linux kernel internals, networking, and cloud APIs.',
      'BS/MS in Computer Science or equivalent field.'
    ],
    skillsRequired: ['Go', 'Node.js', 'System Architecture', 'Distributed Systems', 'Cloud Infrastructure'],
    benefits: [
      'Pre-IPO equity grants',
      'Comprehensive relocation package',
      'Top-tier health and dental benefits',
      'Free commuter shuttle service',
      'On-site gym and personal trainers'
    ],
    applicantsCount: 16
  },
  {
    id: 'job-7',
    title: 'Senior Product Marketing Manager - Developer Platform',
    companyId: 'stripe',
    companyName: 'Stripe',
    companyLogoBg: 'bg-indigo-600',
    companyLogoColor: 'text-white',
    location: 'Austin, TX',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 140000,
    salaryMax: 185000,
    category: 'Marketing',
    postedDate: '2 days ago',
    featured: false,
    urgent: false,
    description: 'Stripe is looking for a Product Marketing Manager to drive go-to-market strategies for our API suite, connect platforms, and billing engine.',
    responsibilities: [
      'Craft compelling product messaging, developer docs positioning, and launch campaigns.',
      'Conduct market research and competitor benchmarking to inform pricing models.',
      'Collaborate with Sales Enablement to equip field teams with technical demos.',
      'Measure campaign ROI, developer signups, and adoption funnels.'
    ],
    requirements: [
      '4+ years B2B SaaS or developer product marketing experience.',
      'Ability to speak fluently to software engineering audiences.',
      'Data-driven mindset with analytical proficiency (SQL/Amplitude/Mixpanel).',
      'Proven track record of executing successful major product launches.'
    ],
    skillsRequired: ['Product Marketing', 'Go-To-Market', 'Analytics', 'Content Strategy', 'Copywriting'],
    benefits: [
      'Attractive salary and equity package',
      'Remote work setup stipend',
      'Comprehensive healthcare and dental',
      'Generous 401(k) matching',
      'Unlimited paid leave'
    ],
    applicantsCount: 28
  },
  {
    id: 'job-8',
    title: 'Frontend UI/UX Intern (Fall 2026)',
    companyId: 'linear',
    companyName: 'Linear',
    companyLogoBg: 'bg-slate-900 dark:bg-slate-100',
    companyLogoColor: 'text-white dark:text-slate-900',
    location: 'San Francisco, CA',
    workMode: 'Remote',
    type: 'Internship',
    experienceLevel: 'Entry Level',
    salaryMin: 85000,
    salaryMax: 105000,
    category: 'Engineering',
    postedDate: '3 days ago',
    featured: false,
    urgent: false,
    description: 'Gain hands-on experience building sleek web applications with modern React, TypeScript, and Tailwind CSS alongside senior engineers at Linear.',
    responsibilities: [
      'Implement responsive UI components and bug fixes in Linear web application.',
      'Write clean, typed React code and unit test coverage.',
      'Participate in daily engineering standups and code reviews.',
      'Build a capstone project feature to ship directly to end users.'
    ],
    requirements: [
      'Currently enrolled in Computer Science or related degree, or bootcamp graduate.',
      'Solid foundations in HTML, CSS, JavaScript, React, and Git basics.',
      'Eye for design and passion for clean, intuitive user interfaces.',
      'Portfolio project showcasing interactive web development.'
    ],
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Vite'],
    benefits: [
      'Industry-leading intern salary rate ($50/hr equivalent)',
      '1-on-1 mentorship with senior staff engineers',
      'Newest MacBook Pro equipment provided',
      'Possible full-time return offer upon graduation'
    ],
    applicantsCount: 92
  },
  {
    id: 'job-9',
    title: 'Full Stack Software Developer',
    companyId: 'stripe',
    companyName: 'Stripe',
    companyLogoBg: 'bg-indigo-600',
    companyLogoColor: 'text-white',
    location: 'San Francisco, CA',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 145000,
    salaryMax: 185000,
    category: 'Engineering',
    postedDate: 'Just now',
    featured: true,
    urgent: false,
    description: 'We are looking for a versatile Full Stack Software Developer to design, build, and maintain core business tools and external API endpoints across our billing and payments infrastructure.',
    responsibilities: [
      'Develop scalable full stack web applications using React, Node.js, and TypeScript.',
      'Design clean RESTful and GraphQL APIs for transaction processing and partner dashboards.',
      'Write comprehensive unit and integration test suites to maintain 99.99% uptime.',
      'Collaborate with product and security teams to build resilient financial services.'
    ],
    requirements: [
      '3+ years of software development experience with JavaScript/TypeScript, React, and Node.js.',
      'Solid understanding of database systems (SQL / PostgreSQL, Redis).',
      'Experience with version control (Git), modern CI/CD pipelines, and web security best practices.',
      'Bachelor’s degree in Computer Science, Software Engineering, or equivalent experience.'
    ],
    skillsRequired: ['TypeScript', 'React', 'Node.js', 'SQL', 'GraphQL', 'REST API', 'System Architecture'],
    benefits: [
      'Competitive base salary + Stripe stock equity',
      'Comprehensive health, dental, and vision insurance',
      '401(k) matching up to 6%',
      '$2,000 annual learning & professional development stipend',
      'Flexible hybrid work options'
    ],
    applicantsCount: 14
  },
  {
    id: 'job-10',
    title: 'Software Testing & Automation Engineer (QA)',
    companyId: 'linear',
    companyName: 'Linear',
    companyLogoBg: 'bg-slate-900 dark:bg-slate-100',
    companyLogoColor: 'text-white dark:text-slate-900',
    location: 'San Francisco, CA',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 125000,
    salaryMax: 165000,
    category: 'Testing & QA',
    postedDate: '2 hours ago',
    featured: true,
    urgent: true,
    description: 'Linear is hiring a Software Testing Engineer to lead automated testing, performance benchmarking, and quality assurance workflows across our desktop, web, and mobile clients.',
    responsibilities: [
      'Design, write, and execute automated E2E and integration test suites using Playwright, Cypress, and Jest.',
      'Perform detailed exploratory testing on new features, identifying edge cases and regression bugs.',
      'Collaborate with developers to integrate continuous automated test suites into CI/CD pipelines.',
      'Analyze performance metrics, network latency, and UI micro-interaction responsiveness.'
    ],
    requirements: [
      '3+ years experience in Software Testing, Quality Assurance, or SDET roles.',
      'Strong hands-on scripting skills in TypeScript / JavaScript or Python.',
      'Expertise in automation frameworks such as Playwright, Cypress, Selenium, or Appium.',
      'Deep knowledge of bug tracking workflows, test plan design, and API testing (Postman).'
    ],
    skillsRequired: ['Testing & QA', 'Playwright', 'Cypress', 'TypeScript', 'Jest', 'API Testing', 'CI/CD'],
    benefits: [
      '100% remote flexibility worldwide',
      'Top tier salary & equity options',
      'Latest Apple M3 Max hardware',
      'Wellness and home office setup budgets',
      'Annual global team offsites'
    ],
    applicantsCount: 22
  },
  {
    id: 'job-11',
    title: 'HR Executive & People Operations Specialist',
    companyId: 'figma',
    companyName: 'Figma',
    companyLogoBg: 'bg-rose-500',
    companyLogoColor: 'text-white',
    location: 'San Francisco, CA',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 105000,
    salaryMax: 140000,
    category: 'Human Resources',
    postedDate: '4 hours ago',
    featured: false,
    urgent: false,
    description: 'We are seeking a proactive HR Executive to oversee employee lifecycle management, onboarding experiences, talent engagement, and human resources compliance at Figma.',
    responsibilities: [
      'Manage end-to-end employee onboarding, orientation, and offboarding processes.',
      'Administer employee benefits, leave policies, performance review cycles, and HRIS records.',
      'Partner with hiring managers and talent acquisition teams to streamline recruitment workflows.',
      'Drive employee engagement initiatives, workplace wellness programs, and team culture events.'
    ],
    requirements: [
      '3+ years experience as an HR Executive, HR Generalist, or People Operations Specialist.',
      'In-depth knowledge of employment labor laws, workplace compliance, and HR best practices.',
      'Familiarity with HRIS software (Workday, BambooHR, or Greenhouse) and Excel/G-Suite.',
      'Exceptional interpersonal communication, conflict resolution, and empathy skills.'
    ],
    skillsRequired: ['Human Resources', 'People Operations', 'HRIS', 'Talent Acquisition', 'Employee Engagement', 'Labor Compliance'],
    benefits: [
      'Competitive salary + Figma equity',
      'Catered gourmet lunches & dinners',
      'Comprehensive medical, dental, and vision care',
      '$1,200 annual health & wellness stipend',
      'Generous parental leave'
    ],
    applicantsCount: 18
  },
  {
    id: 'job-12',
    title: 'DevOps & Platform Reliability Engineer',
    companyId: 'vercel',
    companyName: 'Vercel',
    companyLogoBg: 'bg-black dark:bg-white',
    companyLogoColor: 'text-white dark:text-black',
    location: 'New York, NY',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 160000,
    salaryMax: 210000,
    category: 'DevOps & Cloud',
    postedDate: '1 hour ago',
    featured: true,
    urgent: true,
    description: 'Join Vercel as a DevOps & Platform Engineer to automate global edge infrastructure, manage Kubernetes clusters, optimize CI/CD builds, and ensure zero-downtime deployments.',
    responsibilities: [
      'Build and maintain Infrastructure-as-Code (IaC) using Terraform, CloudFormation, and Pulumi.',
      'Manage AWS, GCP, and Cloudflare Edge infrastructure serving billions of daily HTTP requests.',
      'Design, secure, and optimize automated CI/CD pipelines (GitHub Actions, ArgoCD).',
      'Monitor system health, error budgets, and logging using Prometheus, Grafana, and Datadog.'
    ],
    requirements: [
      '4+ years experience in DevOps, Site Reliability Engineering (SRE), or Cloud Platform Engineering.',
      'Proficiency with Docker, Kubernetes, Linux systems, and cloud infrastructure (AWS/GCP).',
      'Hands-on expertise with Infrastructure as Code (Terraform) and shell scripting (Bash, Go, or Python).',
      'Experience maintaining high-availability production environments with SLOs/SLAs.'
    ],
    skillsRequired: ['DevOps', 'Kubernetes', 'Docker', 'Terraform', 'AWS', 'CI/CD', 'GitHub Actions', 'Prometheus'],
    benefits: [
      'Global work-from-anywhere flexibility',
      'Top tier compensation + high-growth stock options',
      'Full family healthcare and dental coverage',
      '$2,000 annual workstation and internet reimbursement',
      'Unlimited paid leave'
    ],
    applicantsCount: 31
  },
  {
    id: 'job-13',
    title: 'Senior Software Developer (Java & Cloud Services)',
    companyId: 'wipro',
    companyName: 'Wipro',
    companyLogoBg: 'bg-emerald-700',
    companyLogoColor: 'text-white',
    location: 'East Brunswick, NJ',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 135000,
    salaryMax: 175000,
    category: 'Engineering',
    postedDate: '10 minutes ago',
    featured: true,
    urgent: true,
    description: 'Wipro is looking for a Senior Software Developer to lead full-lifecycle backend engineering and cloud microservice development for core global banking clients.',
    responsibilities: [
      'Design, build, and deploy high-throughput Java microservices on Spring Boot and Docker.',
      'Optimize database queries, relational schemas (Oracle SQL / PostgreSQL), and Caching layers (Redis).',
      'Integrate RESTful and Kafka messaging streams for asynchronous transactional processing.',
      'Lead code review sessions and mentor junior developers across agile sprint teams.'
    ],
    requirements: [
      '5+ years of software engineering experience focusing on Java, Spring Boot, and Microservices.',
      'Demonstrated expertise with SQL, NoSQL, Kafka or RabbitMQ, and AWS / Azure cloud services.',
      'Proven track record implementing CI/CD pipelines, JUnit test coverage, and SonarQube quality gates.',
      'Strong problem-solving abilities and communication skills for stakeholder interactions.'
    ],
    skillsRequired: ['Java', 'Spring Boot', 'Microservices', 'SQL', 'Kafka', 'AWS', 'REST API', 'Docker'],
    benefits: [
      'Health, dental, and vision insurance with dependent coverage',
      'Performance-linked quarterly bonuses',
      'Wipro Digital Academy certifications budget',
      '401(k) matching up to 5%',
      'Flexible hybrid schedule'
    ],
    applicantsCount: 19
  },
  {
    id: 'job-14',
    title: 'Software Testing & Automation Engineer (Selenium & Java)',
    companyId: 'tcs',
    companyName: 'TCS',
    companyLogoBg: 'bg-blue-800',
    companyLogoColor: 'text-white',
    location: 'Edison, NJ',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 110000,
    salaryMax: 145000,
    category: 'Testing & QA',
    postedDate: '30 minutes ago',
    featured: true,
    urgent: false,
    description: 'Tata Consultancy Services (TCS) is hiring an experienced QA Automation Engineer to design robust test automation frameworks for enterprise web and API applications.',
    responsibilities: [
      'Develop, maintain, and execute automated regression and functional test suites using Selenium WebDriver with Java.',
      'Perform REST API automated testing using RestAssured and Postman collections.',
      'Integrate test execution scripts into Jenkins and Azure DevOps CI/CD pipelines.',
      'Collaborate with business analysts and developers to convert functional requirements into Gherkin BDD test scenarios.'
    ],
    requirements: [
      '3+ years experience in Software Testing, Quality Assurance, or SDET roles.',
      'Strong hands-on Java programming skills for automation framework development.',
      'Hands-on expertise with Selenium WebDriver, TestNG/JUnit, Maven/Gradle, and Cucumber BDD.',
      'Familiarity with SQL for database verification and defect lifecycle tools (Jira).'
    ],
    skillsRequired: ['Testing & QA', 'Selenium', 'Java', 'API Testing', 'RestAssured', 'Jenkins', 'Jira', 'BDD Cucumber'],
    benefits: [
      'TCS Global Project Deployment opportunities',
      'Comprehensive health care & life insurance',
      'Unlimited access to TCS iON training platform',
      'Paid time off and festive company holidays',
      '401(k) retirement plan'
    ],
    applicantsCount: 27
  },
  {
    id: 'job-15',
    title: 'HR Executive & Global Talent Partner',
    companyId: 'ibm',
    companyName: 'IBM',
    companyLogoBg: 'bg-blue-600',
    companyLogoColor: 'text-white',
    location: 'Armonk, NY',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 115000,
    salaryMax: 150000,
    category: 'Human Resources',
    postedDate: '1 hour ago',
    featured: true,
    urgent: false,
    description: 'IBM is seeking a dynamic HR Executive to partner with business unit leaders, driving talent acquisition strategies, employee experience programs, and workforce analytics across IBM Cloud & Watson teams.',
    responsibilities: [
      'Oversee full employee lifecycle, from executive talent sourcing and onboarding to career development reviews.',
      'Manage employee relations, workplace compliance, diversity & inclusion initiatives, and policy implementation.',
      'Utilize IBM HR analytics dashboards and Workday to evaluate employee retention and sentiment metrics.',
      'Facilitate leadership training workshops, performance management, and compensation benchmarking.'
    ],
    requirements: [
      '4+ years of progressive HR experience in Human Resources, People Operations, or Talent Management.',
      'Hands-on proficiency with modern HRIS software (Workday, SuccessFactors, or SAP HR).',
      'In-depth knowledge of federal and state labor employment laws and HR compliance standards.',
      'Excellent organizational, negotiation, and interpersonal relationship building skills.'
    ],
    skillsRequired: ['Human Resources', 'People Operations', 'HRIS', 'Workday', 'Talent Acquisition', 'Employee Relations', 'Workforce Analytics'],
    benefits: [
      'Work from home remote options',
      'IBM WatsonX AI tools training',
      'Comprehensive health, vision & dental plans',
      'Generous 401(k) matching and stock plan',
      'Employee assistance & wellness stipends'
    ],
    applicantsCount: 16
  },
  {
    id: 'job-16',
    title: 'Lead Cloud DevOps & Infrastructure Architect',
    companyId: 'accenture',
    companyName: 'Accenture',
    companyLogoBg: 'bg-purple-700',
    companyLogoColor: 'text-white',
    location: 'Chicago, IL',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Lead / Executive',
    salaryMin: 170000,
    salaryMax: 225000,
    category: 'DevOps & Cloud',
    postedDate: '2 hours ago',
    featured: true,
    urgent: true,
    description: 'Accenture is seeking a Cloud DevOps Architect to design, automate, and manage multi-cloud infrastructure transformations (AWS/Azure/GCP) for Fortune 500 enterprise clients.',
    responsibilities: [
      'Architect enterprise Infrastructure-as-Code (IaC) solutions utilizing Terraform, Ansible, and CloudFormation.',
      'Deploy and orchestrate enterprise Kubernetes clusters (EKS/AKS/OpenShift) with Helm and ArgoCD.',
      'Establish zero-trust DevSecOps security policies, vulnerability scanning, and compliance guardrails.',
      'Mentor engineering teams and lead client technical workshops on cloud reliability engineering (SRE).'
    ],
    requirements: [
      '6+ years experience in Cloud DevOps, SRE, or Infrastructure Engineering.',
      'Certifications in AWS Certified DevOps Engineer, Azure Solutions Architect, or CKA (Kubernetes) preferred.',
      'Expert proficiency with Terraform, Docker, Kubernetes, Linux systems, and Bash/Python scripting.',
      'Experience with monitoring stacks (Prometheus, Grafana, Datadog, ELK).'
    ],
    skillsRequired: ['DevOps', 'Kubernetes', 'AWS', 'Terraform', 'Docker', 'CI/CD', 'Ansible', 'Python', 'System Architecture'],
    benefits: [
      'Accenture Stock Purchase Plan & High Equity Incentives',
      'Access to Accenture Innovation & Technology Labs',
      'Full healthcare coverage including mental wellness',
      'Tuition reimbursement & professional certification funding',
      'Annual performance bonuses'
    ],
    applicantsCount: 35
  },
  {
    id: 'job-17',
    title: 'Senior CUDA & AI Systems Developer',
    companyId: 'nvidia',
    companyName: 'NVIDIA',
    companyLogoBg: 'bg-emerald-600',
    companyLogoColor: 'text-white',
    location: 'Santa Clara, CA',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 195000,
    salaryMax: 265000,
    category: 'Engineering',
    postedDate: '3 hours ago',
    featured: true,
    urgent: true,
    description: 'NVIDIA is looking for a world-class Software Developer to build high-performance GPU accelerated libraries, CUDA runtime engines, and deep learning compilers for next-gen AI supercomputing clusters.',
    responsibilities: [
      'Design and optimize C++ and CUDA kernel algorithms for AI LLM training and inference engines (TensorRT).',
      'Analyze memory bandwidth, GPU tensor core utilization, and hardware bottlenecks in deep learning models.',
      'Collaborate with hardware designers to define architecture requirements for future GPU generations.',
      'Author highly maintainable, test-driven C++ code targeting multi-GPU DGX clusters.'
    ],
    requirements: [
      '4+ years experience in C/C++ software development and parallel computing.',
      'Strong knowledge of CUDA programming, GPU microarchitecture, and memory hierarchy.',
      'Familiarity with deep learning frameworks (PyTorch, TensorFlow, or TensorRT).',
      'BS/MS or PhD in Computer Science, Computer Engineering, or related technical discipline.'
    ],
    skillsRequired: ['Software Development', 'C++', 'CUDA', 'Python', 'Deep Learning', 'PyTorch', 'System Architecture', 'GPU Computing'],
    benefits: [
      'Exceptional NVIDIA RSU Stock Equity Grants',
      'Onsite gourmet dining and fitness center',
      'Unlimited PTO & quarterly company-wide recharge days',
      'Comprehensive medical, vision, and dental plans',
      'Relocation assistance & student loan repayment'
    ],
    applicantsCount: 42
  },
  {
    id: 'job-18',
    title: 'Senior HR Executive & People Experience Lead',
    companyId: 'accenture',
    companyName: 'Accenture',
    companyLogoBg: 'bg-purple-700',
    companyLogoColor: 'text-white',
    location: 'New York, NY',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 125000,
    salaryMax: 160000,
    category: 'Human Resources',
    postedDate: '5 hours ago',
    featured: false,
    urgent: false,
    description: 'Join Accenture as a Senior HR Executive to lead employee engagement strategies, career advisory frameworks, and talent retention initiatives across our technology consulting practice.',
    responsibilities: [
      'Lead workplace culture programs, employee feedback surveys, and career progression pathways.',
      'Coordinate executive onboarding, leadership coaching, and organizational change management.',
      'Drive corporate DEI (Diversity, Equity & Inclusion) initiatives and community mentorship programs.',
      'Partner with legal and compliance teams to ensure adherence to employment regulations.'
    ],
    requirements: [
      '5+ years experience as an HR Manager, HR Business Partner, or Senior HR Executive in corporate settings.',
      'Deep understanding of HR strategy, compensation structures, performance management, and HRIS tools.',
      'Outstanding communication, mediation, and leadership relationship management skills.',
      'Bachelor or Master’s degree in Human Resources, Business Administration, or Organizational Psychology.'
    ],
    skillsRequired: ['Human Resources', 'People Operations', 'HRIS', 'Employee Engagement', 'Talent Strategy', 'Change Management'],
    benefits: [
      'Comprehensive Accenture health & pension plans',
      'Flexible hybrid schedule with remote Fridays',
      '401(k) matching up to 6%',
      'Personal wellness allowance',
      'Career acceleration programs'
    ],
    applicantsCount: 21
  },
  {
    id: 'job-19',
    title: 'Cloud DevOps & Site Reliability Engineer',
    companyId: 'wipro',
    companyName: 'Wipro',
    companyLogoBg: 'bg-emerald-700',
    companyLogoColor: 'text-white',
    location: 'Dallas, TX',
    workMode: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 125000,
    salaryMax: 160000,
    category: 'DevOps & Cloud',
    postedDate: '1 day ago',
    featured: false,
    urgent: false,
    description: 'Wipro is seeking a Cloud DevOps Engineer to support continuous integration, infrastructure automation, and cloud monitoring across AWS and Microsoft Azure environments.',
    responsibilities: [
      'Maintain automated CI/CD build and release pipelines using Azure DevOps and GitHub Actions.',
      'Provision cloud resources using Terraform scripts and maintain Docker container registries.',
      'Monitor application metrics, error rates, and server health using Dynatrace and Datadog.',
      'Respond to infrastructure incidents and perform root cause analysis (RCA).'
    ],
    requirements: [
      '3+ years experience in DevOps, Cloud Engineering, or System Administration.',
      'Solid experience with Docker, Kubernetes, Terraform, and Linux administration.',
      'Scripting proficiency in Python, Bash, or PowerShell.',
      'Hands-on experience with AWS or Azure cloud platforms.'
    ],
    skillsRequired: ['DevOps', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Python', 'CI/CD'],
    benefits: [
      '100% remote flexibility across North America',
      'Medical, dental, and vision insurance',
      'Certification incentives for AWS / Azure',
      '401(k) retirement options',
      'Generous paid holidays & vacation'
    ],
    applicantsCount: 25
  },
  {
    id: 'job-20',
    title: 'Software Developer - React & Node.js',
    companyId: 'tcs',
    companyName: 'TCS',
    companyLogoBg: 'bg-blue-800',
    companyLogoColor: 'text-white',
    location: 'Atlanta, GA',
    workMode: 'Hybrid',
    type: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: 115000,
    salaryMax: 150000,
    category: 'Engineering',
    postedDate: '1 day ago',
    featured: false,
    urgent: false,
    description: 'TCS is looking for a Software Developer with expertise in React, JavaScript/TypeScript, and Node.js microservices to craft next-generation enterprise digital applications.',
    responsibilities: [
      'Develop modular React web interfaces with Tailwind CSS and state management libraries.',
      'Build scalable backend REST APIs using Node.js, Express, and MongoDB / PostgreSQL.',
      'Write clean, unit-tested code conforming to TCS software quality standards.',
      'Participate in daily Agile scrums, sprint planning, and technical reviews.'
    ],
    requirements: [
      '3+ years of full stack software development experience.',
      'Proficiency in JavaScript, TypeScript, React, HTML5/CSS3, and Node.js.',
      'Familiarity with Git version control, RESTful web services, and database queries.',
      'Bachelor’s degree in Computer Science, Information Technology, or Engineering.'
    ],
    skillsRequired: ['Software Development', 'React', 'TypeScript', 'Node.js', 'REST API', 'SQL', 'Tailwind CSS'],
    benefits: [
      'Competitive salary + annual performance bonus',
      'Comprehensive health care package',
      'TCS internal certification rewards',
      '401(k) matching',
      'Flexible work hours'
    ],
    applicantsCount: 30
  }
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-101',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Architect (React & TypeScript)',
    companyName: 'Stripe',
    appliedDate: 'Yesterday',
    status: 'Interviewing' as const,
    coverNote: 'Excited about scaling Stripe payment interfaces and building reusable design system tokens!',
    expectedSalary: '$185,000 / yr',
    resumeName: 'Alex_Morgan_Software_Engineer_CV_2026.pdf',
    notes: 'Technical recruiter screen scheduled for Thursday at 2 PM PST.'
  },
  {
    id: 'app-102',
    jobId: 'job-3',
    jobTitle: 'Lead Full Stack AI Engineer (Next.js & GenAI)',
    companyName: 'Vercel',
    appliedDate: '3 days ago',
    status: 'Applied' as const,
    coverNote: 'Have 5+ years with React/Next.js and built AI streaming applications with Google Gemini.',
    expectedSalary: '$190,000 / yr',
    resumeName: 'Alex_Morgan_Software_Engineer_CV_2026.pdf',
    notes: 'Awaiting recruiter feedback after initial application submission.'
  }
];
