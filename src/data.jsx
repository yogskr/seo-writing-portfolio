// Used in page titles, structured data and the footer
export const siteData = {
  name: "Yoga Krisanta",
  location: "Yogyakarta, Indonesia",
  locality: "Yogyakarta",
  countryCode: "ID",
  role: "SEO & Digital Marketing Specialist",
  // Listed in structured data before the niches in homeData.about
  expertise: [
    "Search engine optimization (SEO)",
    "Generative engine optimization (GEO)",
  ],
};

// Hero data
export const heroData = {
  status: "Open to work",
  promise: "I help brands get found in",
  promiseHighlight: "organic search and AI answers.",
  desc: "SEO specialist who audits sites and optimizes content on ERP, AI, Web3, web hosting, and web development for search engines and AI answers.",
  author: "Blasius Yoga Puspa Krisanta",
  role: siteData.role,
  image: "/yoga-krisanta-nord.webp",
  imageWidth: 670,
  imageHeight: 738,
  imageSmall: "/yoga-krisanta-nord-400.webp",
  imageSmallWidth: 400,
  blog: {
    title: "See how I work",
    url: "/blog",
  },
  resume: {
    title: "View resume",
    url: "/resume",
  },
  downloadResume: {
    title: "Download CV",
    // Google Drive's direct-download address, so the file can be replaced there
    link: "https://drive.google.com/uc?export=download&id=1F4hqgSGBV9IjzXLu5PNvXi478bKhG0kQ",
  },
};

// Navigation Bar data
export const navData = {
  // `section` lists other paths that belong under the same link
  links: [
    { id: "home", name: "Home", url: "/", icon: "home" },
    { id: "blog", name: "Blog", url: "/blog", icon: "pen", section: "/blog/" },
    { id: "work", name: "Work", url: "/work", icon: "archive" },
    {
      id: "about",
      name: "About",
      url: "/#about",
      icon: "user",
      section: "/resume",
    },
    { id: "contact", name: "Contact", url: "/contact", icon: "send" },
  ],

  brand: { boldName: "yoga", restOfName: "on page" },
  navTitle: "seo specialist",
};

// Home page data
export const homeData = {
  articles: {
    title: "Selected articles",
    link: { title: "All articles", url: "/blog" },
  },
  about: {
    title: "About me",
    link: { title: "Full resume", url: "/resume" },
    paragraphs: [
      "Technology moves fast, and good explanations matter. I'm part writer, part editor, part search nerd, with 5+ years of making complicated tech easy to find and easy to read.",
      "I start with what people are searching for, write something worth their time, then refine it with on-page SEO and generative engine optimization (GEO).",
    ],
    niches: ["ERP", "AI", "Web3", "Cybersecurity", "Web Hosting", "Web Dev"],
    rolesTitle: "Recent roles",
    // Ids from resumeData.work.jobs, in display order
    roleIds: [7, 6, 3, 2],
  },
  work: {
    title: "Selected work",
    link: { title: "All published work", url: "/work" },
  },
  skills: {
    title: "What I do",
  },
  contact: {
    title: "Looking for an SEO specialist? Let's talk.",
    link: { title: "Get in touch", url: "/contact" },
  },
};

// Blog categories: `id` is used in post frontmatter and in the category URL
export const blogCategories = [
  {
    id: "seo",
    name: "SEO",
    description:
      "Keyword research, competitor analysis, on-page SEO and internal linking.",
  },
  {
    id: "geo",
    name: "GEO",
    description:
      "Generative engine optimization: content that AI answers can find, understand and cite.",
  },
  {
    id: "content-audit",
    name: "Content Audit",
    description:
      "Reviewing what a site already has, then deciding what to keep, fix, merge or cut.",
  },
  {
    id: "content-writing",
    name: "Content Writing",
    description:
      "Tutorials, reviews, news and documentation on ERP, AI, Web3 and web hosting.",
  },
];

// Blog page data
export const blogData = {
  title: "Blog",
  description:
    "How I research, audit and write content so people can find it in search and AI answers.",
  author: {
    title: "Written by Yoga",
    description:
      "SEO and digital marketing specialist with 5+ years of writing and optimizing content on ERP, AI, Web3, web hosting and web development.",
  },
  // Shown until the first post of the blog or of a category is published
  empty: {
    title: "No articles here yet",
    description:
      "Until the first one is published, you can read my work for Hostinger, BitDegree and WordPress.org.",
    link: { title: "See published work", url: "/work" },
  },
};

// Work data
export const workData = {
  header: {
    title: "Work",
    description: "published & ranking articles",
  },
  companies: {
    bitdegree: {
      title: "BitDegree",
      desc: "Web3 Learning Platform",
      logo: "/bitdegree.webp",
      logoWidth: 160,
      logoHeight: 108,
    },
    hostinger: {
      title: "Hostinger",
      desc: "Web Hosting Provider",
      logo: "/hostinger.webp",
      logoWidth: 160,
      logoHeight: 108,
    },
    wordpress: {
      title: "WordPress.org",
      desc: "Open-Source Content Management System",
      logo: "/wordpress.webp",
      logoWidth: 160,
      logoHeight: 120,
    },
  },
};

export const bitdegreeArticles = [
  {
    id: 1,
    title: "14 Best Crypto Telegram Groups in 2026",
    description:
      "Reviews top crypto Telegram groups, covering signals, insights, pros, and risks to help traders find reliable communities and avoid scams.",
    url: "https://www.bitdegree.org/crypto/tutorials/best-crypto-telegram-groups",
  },
  {
    id: 2,
    title: "CGMiner Review",
    description:
      "Explores CGMiner features, pros, and cons, highlighting its power, customization, and limitations, especially for beginners and modern mining setups.",
    url: "https://www.bitdegree.org/crypto/cgminer-review",
  },
  {
    id: 3,
    title: "Hashmart Review",
    description:
      "Reviews Hashmart cloud mining, covering features, pricing, profitability, and user feedback, including concerns about withdrawals and reliability.",
    url: "https://www.bitdegree.org/crypto/hashmart-review",
  },
];

export const hostingerArticles = [
  {
    id: 1,
    title:
      "Shared vs Managed WordPress Hosting: Which One Should You Choose for Your WordPress Site?",
    description:
      "Compares shared and managed WordPress hosting options, highlighting their differences, benefits, and drawbacks to help users make an informed decision for their website.",
    url: "https://www.hostinger.com/tutorials/shared-vs-managed-wordpress-hosting",
  },
  {
    id: 2,
    title: "How to update PHP in WordPress safely",
    description:
      "Walks through updating PHP on a WordPress site in six steps, from checking compatibility and making a backup to testing the site after the update.",
    url: "https://www.hostinger.com/tutorials/how-to-update-php-wordpress/",
  },
  {
    id: 3,
    title: "How to change the font color on WordPress using 4 simple methods",
    description:
      "Explains four ways to change the font color in WordPress: the editor, the theme customizer, custom CSS, and a page builder.",
    url: "https://www.hostinger.com/tutorials/change-wordpress-font-color/",
  },
];

export const wordpressArticles = [
  {
    id: 1,
    title: "Comments Title block",
    description:
      "Explains the Comments Title block in WordPress, detailing its purpose, customization options, and how it enhances the comment section of a website.",
    url: "https://wordpress.org/documentation/article/comments-title-block/",
  },
  {
    id: 2,
    title: "Post Template block",
    description:
      "Describes the Post Template block in WordPress, its functionality, and how it allows users to create custom layouts for their posts using the block editor.",
    url: "https://wordpress.org/documentation/article/post-template-block/",
  },
  {
    id: 3,
    title: "Pocket Casts embed",
    description:
      "Provides instructions on how to embed Pocket Casts content into a WordPress site, allowing users to share their favorite podcasts directly on their website.",
    url: "https://wordpress.org/documentation/article/pocket-casts-embed/",
  },
];

// Articles shown on the Home page, with shorter copy than on the Work page
export const featuredArticles = [
  {
    company: "hostinger",
    label: "Hostinger · Tutorial",
    title: "Shared vs Managed WordPress Hosting",
    description: "Differences, benefits and drawbacks to help readers choose.",
    url: hostingerArticles[0].url,
  },
  {
    company: "bitdegree",
    label: "BitDegree · Review",
    title: "14 Best Crypto Telegram Groups in 2026",
    description: "Signals, insights, pros and risks of top crypto communities.",
    url: bitdegreeArticles[0].url,
  },
  {
    company: "wordpress",
    label: "WordPress.org · Docs",
    title: "Post Template block",
    description: "Custom post layouts with the block editor, explained.",
    url: wordpressArticles[1].url,
  },
];

// Resume data, kept in line with the CV (the About text is more personal)
export const resumeData = {
  header: {
    title: "Resume",
    description: "experience ▪ skills ▪ education",
  },
  about: {
    title: "About",
    description:
      "Technology moves fast, and good explanations matter. I'm part writer, part editor, part search nerd, with 5+ years of making complicated tech easy to find and easy to read, across web hosting, Web3, AI, and ERP. I start with what people are searching for, write something worth their time, then refine it with on-page SEO and generative engine optimization (GEO).",
  },
  experience: {
    title: "experience",
    description: "5+ years",
  },
  work: {
    title: "Work Experience",
    jobs: [
      {
        id: 7,
        company: "Doodex (Odoo Official Partner)",
        role: "SEO & Digital Marketing Specialist",
        location: "Yogyakarta, Indonesia (On-site)",
        duration: "July 2026 – Present",
        description: [
          "Grew the company website's organic traffic and AI search citations through on-page optimization, keyword research, and SEO/GEO-optimized content",
          "Developed SEO strategies with the marketing team, using keyword research and competitor analysis to identify growth opportunities",
          "Planned and produced B2B content on Enterprise Resource Planning (ERP) and Odoo solutions, including client case studies",
          "Created module landing pages and managed product descriptions on the Odoo Apps Store",
          "Generated leads through personalized email outreach using Odoo CRM and Hunter.io",
          "Used Odoo CRM, Projects, Knowledge, Documents, and Timesheets for project management",
        ],
      },
      {
        id: 4,
        company: "Self-Employed",
        role: "SEO Content Writer (Freelance)",
        location: "Remote",
        duration: "Aug 2023 – Present",
        description: [
          "Created SEO-optimized articles and blog content for clients across multiple industries",
          "Applied keyword research and SEO best practices to improve content performance",
          "Adapted writing style to each client's brand voice and target audience",
          "Used ChatGPT, Gemini, and Perplexity to speed up keyword and topic research",
        ],
      },
      {
        id: 6,
        company: "BitDegree",
        role: "News Writer & Editor",
        location: "Remote",
        duration: "Nov 2024 – Feb 2026",
        description: [
          "Produced 16 SEO-optimized news articles per day on cryptocurrency, crypto exchanges, Web3, cybersecurity, and AI, aligned with keyword trends and search intent",
          "Used Google Search Console to identify trending topics and monitor organic traffic per article",
          "Edited and optimized articles for SEO structure, clarity, and readability before publishing via CMS",
          "Wrote campaign announcements that encouraged users to join company campaigns",
          "Used ChatGPT and Perplexity to accelerate breaking-news research",
        ],
      },
      {
        id: 5,
        company: "BitDegree",
        role: "SEO Content Writer",
        location: "Remote",
        duration: "May 2024 – Nov 2024",
        description: [
          "Created SEO-optimized tutorials and reviews on cryptocurrencies, crypto exchanges, and money transfer platforms based on keyword research and content strategy",
          "Implemented on-page SEO, including keyword placement, heading structure, and internal linking",
          "Produced evergreen content aligned with audience needs and search intent",
        ],
      },
      {
        id: 3,
        company: "WordPress.org (Five for the Future)",
        role: "Documentation Contributor",
        location: "Remote",
        duration: "Sept 2022 – Oct 2023",
        description: [
          "Created and updated official WordPress documentation for new features, blocks (Comments Title, Post Template, Pocket Casts Embed), and settings",
          "Translated technical features into clear, user-friendly documentation and kept it current with the latest WordPress releases",
          "Collaborated with global open-source contributors to maintain documentation quality and consistency",
        ],
      },
      {
        id: 2,
        company: "Hostinger International",
        role: "SEO Content Writer",
        location: "Remote",
        duration: "Aug 2021 – Aug 2023",
        description: [
          "Wrote SEO-optimized tutorials and blogs on web hosting, web development, and digital marketing",
          "Conducted keyword research and applied SEO best practices to improve search visibility",
          "Optimized content with Surfer SEO to meet SEO performance standards",
          "Collaborated with editorial and SEO teams to maintain content quality and workflow",
          "Used ChatGPT and Jasper AI to support research, editing, and optimization",
        ],
      },
      {
        id: 1,
        company: "Saung Writer",
        role: "English and Indonesian SEO Content Writer",
        location: "Yogyakarta, Indonesia (Remote, Part-time)",
        duration: "June 2021 – Aug 2021",
        description: [
          "Produced SEO-friendly content on business, technology, and digital marketing topics",
          "Optimized content with Yoast SEO and published articles in WordPress CMS",
        ],
      },
      {
        id: 8,
        company: "Alene and Teams",
        role: "Content Writer",
        location: "Yogyakarta, Indonesia",
        duration: "June 2016 – June 2017",
        description: [
          "Wrote English and Indonesian articles for clients on travel, fashion, technology, and entertainment",
          "Coordinated with editors throughout the content production process",
        ],
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        title: "SEO",
        list: [
          "Search Engine Optimization (SEO)",
          "Generative Engine Optimization (GEO)",
          "Keyword Research",
          "Competitor Analysis",
          "On-Page SEO",
          "Search Intent Analysis",
          "Internal Linking",
          "Content Optimization",
        ],
      },
      {
        title: "Content & Marketing",
        list: [
          "SEO Content Writing",
          "Content Strategy",
          "Content Editing",
          "News Writing",
          "Technical Writing",
          "Copywriting",
          "Content Management",
          "Email Outreach",
          "Digital Marketing",
        ],
      },
      {
        title: "SEO Tools",
        list: [
          "Ahrefs",
          "Semrush",
          "OpenSEO",
          "Google Search Console",
          "Google Analytics",
          "Surfer SEO",
          "Yoast",
        ],
      },
      {
        title: "Other Tools",
        list: [
          "Odoo",
          "Hunter.io",
          "WordPress",
          "Elementor",
          "HTML",
          "CSS",
          "JavaScript",
          "Google Docs/Sheets",
        ],
      },
      {
        title: "AI Tools",
        list: ["Claude", "ChatGPT", "Gemini", "Perplexity", "Jasper AI"],
      },
      {
        title: "Industry Knowledge",
        list: [
          "Web Hosting",
          "Web Development",
          "Cryptocurrency and Web3",
          "Cybersecurity",
          "Artificial Intelligence (AI)",
          "Enterprise Resource Planning (ERP)",
        ],
      },
    ],
  },
  education: {
    title: "Education",
    degree: "Bachelor's Degree in English Language Education",
    school: "Sanata Dharma University",
    detail: "Yogyakarta, Indonesia · 2012 – 2017",
  },
  languages: {
    title: "Languages",
    list: [
      { name: "Indonesian", level: "Native" },
      {
        name: "English",
        level: "Professional working proficiency, Cambridge B2 First",
      },
    ],
  },
};

// Contact data
export const contactData = {
  header: {
    title: "Work With Me",
    description: "jobs ▪ projects",
    intro:
      "I'm open to remote roles and projects with companies anywhere: full-time, contract, or freelance. I write and optimize content for organic search and AI answers, and I audit sites to find what holds them back. I work from Indonesia (UTC+7).",
  },
  formFields: {
    title: "Get In Touch",
    name: {
      label: "Name",
      type: "text",
      placeholder: "How may I refer to you?",
      required: true,
    },
    email: {
      label: "Email",
      type: "email",
      placeholder: "your.email@example.com",
      required: true,
    },
    subject: {
      label: "Subject",
      type: "text",
      placeholder: "What is this about?",
      required: true,
    },
    message: {
      label: "Message",
      type: "textarea",
      placeholder: "Tell me more about your project or inquiry...",
      required: true,
    },
  },
  directContact: {
    title: ["Email", "Social"],
    email: "yogakrisanta@gmail.com",
    socialLinks: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/yogakrisanta/",
        icon: "linkedin",
      },
      {
        name: "Threads",
        url: "https://www.threads.net/yogskr",
        icon: "threads",
      },
      {
        name: "GitHub",
        url: "https://www.github.com/yogskr",
        icon: "github",
      },
    ],
  },
  sendButton: {
    successMessage:
      "Thank you! Your message has been sent successfully. I'll get back to you soon.",
    errorMessage:
      "Sorry, there was an error sending your message. Please try again or contact me directly.",
  },
  availability: {
    title: "Availability",
    description: [
      { id: 1, name: "Full-Time" },
      { id: 2, name: "Contract" },
      { id: 4, name: "Freelance" },
    ],
  },
};

// Title and meta description for each page
export const pageMeta = {
  home: {
    title: "Yoga Krisanta | SEO & Digital Marketing Specialist",
    description:
      "Blasius Yoga Puspa Krisanta, SEO specialist who audits sites, optimizes content to rank, and adapts it for AI answers with generative engine optimization.",
  },
  blog: {
    title: "Blog on SEO, GEO and Content | Yoga Krisanta",
    description:
      "Articles by Yoga Krisanta on SEO, GEO, content audits and content writing: how to research, audit and write content people can find in search and AI answers.",
  },
  work: {
    title: "Published Work | Yoga Krisanta",
    description:
      "Published and ranking SEO articles by Blasius Yoga Puspa Krisanta for BitDegree, Hostinger, and WordPress.org.",
  },
  resume: {
    title: "Resume | Yoga Krisanta",
    description:
      "Resume of Blasius Yoga Puspa Krisanta: SEO & Digital Marketing Specialist at Doodex, an Odoo Official Partner, and former news writer and editor at BitDegree.",
  },
  contact: {
    title: "Contact | Yoga Krisanta",
    description:
      "Work with Blasius Yoga Puspa Krisanta on SEO content and strategy. Send a project inquiry or connect on LinkedIn, Threads, or GitHub.",
  },
  notFound: {
    title: "Page not found | Yoga Krisanta",
    description: "This page does not exist or has moved.",
  },
};
