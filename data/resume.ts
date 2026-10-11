export const resume = {
  exportOptions: {
    exportPdf: false,
    printPdf: true,
  },
  summary: {
    print: true,
    text: `Senior Software Engineer with 6+ years of experience building high-traffic, production-grade systems with full ownership from architecture to deployment. Currently the primary developer on Namify at Radix, building LLM-driven product features and an automated testing platform from scratch. Deep backend expertise in Node.js, NestJS, TypeScript, AWS, and PostgreSQL, with full-stack delivery in Nuxt, Vue, React, and Next.js.`,
  },
  name: "Mayur Subhash Ghadi",
  title: "Senior Software Engineer",
  contact: {
    email: "ghadim221999@gmail.com",
    phone: "+91 9869128581",
    location: "Mumbai, Maharashtra",
    linkedin: "linkedin.com/in/mayurghadi2299",
    linkedinUrl: "https://www.linkedin.com/in/mayurghadi2299",
  },

  skills: {
    print: true,
    items: [
      { print: true, category: "Languages", items: "JavaScript, TypeScript, Python, PHP" },
      {
        print: true,
        category: "AI & LLM",
        items: "LLM application design, OpenAI API, MCP / ChatGPT Apps SDK",
      },
      {
        print: true,
        category: "Backend",
        items: "Node.js, NestJS, Express.js, Laravel, Serverless Framework, REST APIs",
      },
      { print: true, category: "Frontend", items: "React.js, Next.js, Nuxt, Vue 3, Ext JS" },
      {
        print: true,
        category: "Testing",
        items: "Playwright, test automation, regression baselines",
      },
      {
        print: true,
        category: "Databases",
        items: "PostgreSQL, MySQL, MongoDB, Redis, AWS MemoryDB",
      },
      {
        print: true,
        category: "Cloud & Infra",
        items:
          "AWS (Lambda, S3, EC2), Linux, nginx, PM2, Netlify, CI/CD (Bitbucket Pipelines), Monorepo, Docker",
      },
      {
        print: true,
        category: "Observability",
        items: "SigNoz, Sentry, AppOptics, BetterStack",
      },
      {
        print: true,
        category: "Tools",
        items: "Git, GitHub, GitLab, VAPT Testing",
      },
    ],
  },

  experience: {
    print: true,
    items: [
      {
        print: true,
        company: "Radix",
        location: "Mumbai (Hybrid)",
        totalDates: "Jun 2026 – Present",
        roles: [
          {
            print: true,
            title: "Senior Specialist – Software Development Engineer",
            dates: "Jun 2026 – Present",
            stack: "Nuxt · Vue 3 · TypeScript · React · Node.js · Laravel · Python · Playwright · OpenAI API · MCP / ChatGPT Apps SDK",
            bullets: [
              {
                print: true,
                text: "Primary developer on Namify, Radix's AI naming and domain search product (web + ChatGPT app). Rebuilt its AI domain search as an LLM-driven pipeline that understands a business and recommends names and domain extensions that genuinely fit it.",
              },
              {
                print: true,
                text: "Built a rapid domain search that lets users quickly check everything about the domains they have in mind across 300+ TLDs, from availability to live pricing.",
              },
              {
                print: true,
                text: "Designed and built the product's automated testing platform from scratch (Node.js, Playwright): browser-driven, regression-baselined and scored on three independent quality dimensions. It now runs core and regression checks without human intervention before each release.",
              },
              {
                print: true,
                text: "Working on the next release of the Namify ChatGPT app (MCP, React), which brings domain search, pricing and checkout into ChatGPT.",
              },
              {
                print: true,
                text: "Working on site-wide performance and reliability: improving page speed through server-side caching, resolving production incidents from root cause, and implementing monitoring (error tracking, uptime, health checks) across all services.",
              },
              {
                print: true,
                text: "Implemented the 2026 website redesign across desktop and mobile, verifying every change on phone, tablet and desktop sizes before release.",
              },
            ],
          },
        ],
      },
      {
        print: true,
        company: "Fitpage (IndiaRunning)",
        location: "Mumbai",
        totalDates: "Jun 2024 – Jun 2026",
        roles: [
          {
            print: true,
            title: "Pod Co-Lead — IndiaRunning",
            dates: "Oct 2025 – Jun 2026",
            stack: null,
            bullets: [
              {
                print: true,
                text: "Co-leading the IndiaRunning pod after VP's departure — fully responsible for backend systems, planning, and working with teams across the company for 10k+ daily active users.",
              },
              {
                print: true,
                text: "Architected a unified communication platform handling emails, SMS, and push notifications for 100k+ monthly events — consolidated scattered notification logic into one service supporting 50k+ notifications/day.",
              },
              {
                print: true,
                text: "Driving system architecture decisions end-to-end: API design, service boundaries, and data flow across the platform, achieving sub-100ms p99 response times.",
              },
            ],
          },
          {
            print: true,
            title: "Core Team Lead",
            dates: "Jan 2025 – Oct 2025",
            stack:
              "Node.js · NestJS · TypeScript · AWS · PostgreSQL · Redis · Expo · Bitbucket Pipelines · SigNoz · Sentry",
            bullets: [
              {
                print: true,
                text: "Led a cross-functional team of 3 (2 engineers + 1 DevOps) for feature development and deployment across IndiaRunning.",
              },
              {
                print: true,
                text: "Built a communication microservice from scratch handling emails, SMS, and push notifications — processing 50k+ notifications/day.",
              },
              {
                print: true,
                text: "Led security hardening: conducted VAPT testing across backend services.",
              },
              {
                print: true,
                text: "Replaced frontend file uploads with backend-issued S3 signed URLs, eliminating credential exposure for 10k+ users.",
              },
              {
                print: true,
                text: "Integrated full observability stack (SigNoz, AppOptics, Sentry) from scratch — enabling real-time error tracking, alerting, and performance monitoring across 10+ services.",
              },
              {
                print: true,
                text: "Introduced monorepo architecture and built Bitbucket CI/CD pipelines, standardising multi-service deployments for 10+ backend and frontend apps.",
              },
              {
                print: true,
                text: "Supported DevOps tasks: environment setup, pipeline management, and monitoring integration for production workloads.",
              },
            ],
          },
          {
            print: true,
            title: "Senior Web Application Developer",
            dates: "Jun 2024 – Jan 2025",
            stack: null,
            bullets: [
              {
                print: true,
                text: "Developed core platform modules for IndiaRunning: race listings, user registration, and organiser dashboard serving 10k+ daily active users.",
              },
              {
                print: true,
                text: "Deployed a self-hosted Listmonk email system — eliminated CSV/email-based data sharing, reducing operational risk and third-party costs for 100k+ emails/month.",
              },
              {
                print: true,
                text: "Built an Expo mobile app to digitise and automate on-ground event coordination workflows, replacing previously manual processes for 500+ events/year.",
              },
              {
                print: true,
                text: "Contributed to the launch of Spolo, a sports venue booking platform, building organiser-facing dashboard features supporting 1k+ venues.",
              },
              {
                print: true,
                text: "Prototyped AI-powered features for IndiaRunning at an internal hackathon, targeting 10k+ users.",
              },
              {
                print: true,
                text: "Conducting technical interviews for backend engineering roles.",
              },
            ],
          },
        ],
      },
      {
        print: true,
        company: "Sugar Cosmetics (Vellvette Lifestyle Pvt. Ltd.)",
        location: "Mumbai",
        totalDates: "May 2022 – Jun 2024",
        roles: [
          {
            print: true,
            title: "Backend Developer",
            dates: "May 2022 – Jun 2024",
            stack:
              "Node.js · AWS Lambda · Serverless · MySQL · Redis · React.js",
            bullets: [
              {
                print: true,
                text: "Architected 'CLUB Vellvette', a cross-brand membership feature enabling 20% discount across 3 brands — contributed to a 20–30% increase in average order value post-launch (serving 50k+ users).",
              },
              {
                print: true,
                text: "Designed full backend for two high-traffic birthday campaign events (slot machine, 1-min raids), handling 10k+ concurrent users with randomised reward logic and robust scaling.",
              },
              {
                print: true,
                text: "Built complete backend for two new brand websites (Sugar Pop, Quench) — users, payments, ACL, payment gateways, AWS Lambda, and S3, supporting 100k+ monthly visitors.",
              },
              {
                print: true,
                text: "Integrated Gokwik's address pre-fetch API, reducing user drop-off at the checkout address form and improving conversion rates by 15%.",
              },
              {
                print: true,
                text: "Designed WhatsApp order-journey chatbot with Gupshup, converting abandoned carts to completed orders for 5k+ users/month.",
              },
              {
                print: true,
                text: "Reduced product page API latency by implementing Redis caching for recommendations and recently viewed items — achieved 3x reduction in query time and 90%+ cache hit rate.",
              },
              {
                print: true,
                text: "Built WebEngage-powered notification system for back-in-stock alerts, delivering 10k+ notifications/day with high deliverability.",
              },
            ],
          },
        ],
      },
      {
        print: true,
        company: "Vistaar Technologies",
        location: "Mumbai",
        totalDates: "Aug 2020 – Apr 2022",
        roles: [
          {
            print: true,
            title: "Software Engineer",
            dates: "Aug 2020 – Apr 2022",
            stack: "Node.js · JavaScript · MySQL · MongoDB · Ext JS",
            bullets: [
              {
                print: true,
                text: "Built frontend and backend for Investments & Funds dashboards (client: RNDC), including reusable component architecture.",
              },
              {
                print: true,
                text: "Developed Cloud Operations Dashboard for internal team, automating several previously manual operational workflows.",
              },
              {
                print: true,
                text: "Managed release cycles and contributed to backend API development across multiple client projects.",
              },
            ],
          },
        ],
      },
    ],
  },

  projects: {
    print: true,
    items: [
      {
        print: true,
        name: "Where My Ward's Money Goes — CREATE 2026 Hackathon, 3rd Place",
        featured: true,
        tags: "Nuxt 4 · Netlify · Civic tech",
        github: null,
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Builder on a team of 5 at Radix's internal hackathon. A civic app that shows Mumbai residents how their ward's budget was spent, covering all 24 BMC wards, with a resident forum, petitions and one-tap RTI requests. Built and shipped in one day.",
          },
        ],
      },
      {
        print: true,
        name: "S3 Portal",
        featured: true,
        tags: "Next.js 14 · TypeScript · PostgreSQL · Prisma · AWS S3 · Docker · NextAuth · AES-256-GCM",
        github: "https://github.com/mayurG2299/s3-portal",
        dockerHub: "https://hub.docker.com/r/may99/s3-portal",
        bullets: [
          {
            print: true,
            text: "Production-grade, self-hosted S3 file management portal for teams. AES-256-GCM encryption for all stored credentials and files; zero plaintext secrets. RBAC with team-level access control, audit logs, quota management, and expiring share links. Presigned URL uploads with multipart support for large files. Multi-arch Docker builds (amd64 + arm64), deployable via docker-compose. Six-theme UI system for flexible branding.",
          },
        ],
      },
      {
        print: false,
        name: "Asad Farooqi — Portfolio",
        featured: false,
        tags: "HTML · CSS · JavaScript · Vercel Serverless Functions",
        github: "https://github.com/mayurG2299/asad-portfolio",
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Single-page portfolio for a video editor client who has worked with Zee5, Fitpage, and Tellychakkar. Includes a hero, bio, skills and client logo carousels, and a 30+ Instagram reel showcase with hover to preview and click to play video.",
          },
        ],
      },
      {
        print: false,
        name: "Guess the Songs",
        featured: false,
        tags: "Node.js · Express · Socket.io · React · Vite · Spotify API · YouTube API",
        github: "https://github.com/mayurG2299/guessTheSongs",
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Real-time multiplayer music-guessing game over Socket.io with room-based matchmaking, host controls, and seamless reconnect handling. Players can connect their own Spotify or YouTube for a personalized track pool, or choose curated packs like Bollywood decades, Punjabi, Tamil, and Telugu hits, or K-Pop, with genre, language, region, year, and artist filters. Rounds, timer, and difficulty are all configurable, with ranked scoring for the fastest correct guesses.",
          },
        ],
      },
      {
        print: false,
        name: "Identity Verification using Blockchain",
        featured: false,
        tags: null,
        github: null,
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Decentralized identity verification system on blockchain — users register and verify credentials on-chain.",
          },
        ],
      },
      {
        print: false,
        name: "Chatbot for College Admission Process",
        featured: false,
        tags: null,
        github: null,
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Rule-based chatbot guiding users through admission queries.",
          },
        ],
      },
      {
        print: false,
        name: "Canteen Order System",
        featured: false,
        tags: null,
        github: null,
        dockerHub: null,
        bullets: [
          {
            print: true,
            text: "Web-based canteen ordering platform for students to pre-order meals.",
          },
        ],
      },
    ],
  },

  education: {
    print: true,
    items: [
      {
        print: true,
        degree: "B.E. in Computer Science",
        institution: "A.C. Patil College of Engineering, Mumbai",
        dates: "2016 – 2020",
        grade: "CGPA: 7.63 / 10",
      },
    ],
  },

  certifications: {
    print: true,
    items: [
      {
        print: true,
        text: "Microsoft Technology Associate (MTA) — Security Fundamentals",
      },
    ],
  },
};
