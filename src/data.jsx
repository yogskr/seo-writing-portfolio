// Hero data
export const heroData = {
  status: "Open to work",
  greeting: "Hello, I'm Yoga.",
  specialty: "SEO specialist",
  goal: "for organic growth.",
  desc: "I write and optimize content on ERP, AI, Web3, SaaS and web development, so complex tech gets found and understood.",
  author: "Blasius Yoga Puspa Krisanta",
  role: "SEO & Digital Marketing Specialist · Doodex",
  image: "yoga-krisanta-nord.webp",
  imageWidth: 670,
  imageHeight: 738,
  contact: {
    title: "Work with me",
    url: "/contact",
  },
  downloadResume: {
    title: "Resume",
    link: "https://drive.google.com/file/d/1F4hqgSGBV9IjzXLu5PNvXi478bKhG0kQ/view",
  },
};

// Navigation Bar data
export const navData = {
  links: [
    { id: "home", name: "Home", url: "/", icon: "home" },
    {
      id: "work",
      name: "Work",
      url: "/work",
      icon: "archive",
    },
    {
      id: "resume",
      name: "Resume",
      url: "/resume",
      icon: "briefcase",
    },
    {
      id: "contact",
      name: "Contact",
      url: "/contact",
      icon: "send",
    },
  ],

  brand: "yoga.krisanta",
  navTitle: "seo specialist",
};

// Home page data
export const homeData = {
  experience: {
    title: "Experience",
    value: "4+ yrs",
  },
  publishers: {
    title: "Publishers",
  },
  specialty: {
    title: "Specialty",
    desc: "Technology moves fast. Good explanations matter.",
    niches: ["ERP", "AI", "Web3", "SaaS", "Web Dev"],
  },
  work: {
    title: "Selected work",
    link: { title: "See all", url: "/work" },
  },
  resume: {
    title: "Experience & tools",
    rolesTitle: "Recent roles",
    // Ids from resumeData.work.jobs, in display order
    roleIds: [7, 6, 2, 3],
    link: { title: "Full resume", url: "/resume" },
  },
  contact: {
    title: "Let's make your content rank.",
    link: { title: "Get in touch", url: "/contact" },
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
      logo: "bitdegree.webp",
      logoWidth: 300,
      logoHeight: 203,
    },
    hostinger: {
      title: "Hostinger",
      desc: "Web Hosting Provider",
      logo: "hostinger.webp",
      logoWidth: 375,
      logoHeight: 254,
    },
    wordpress: {
      title: "WordPress.org",
      desc: "Open-Source Content Management System",
      logo: "wordpress.webp",
      logoWidth: 320,
      logoHeight: 240,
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
    title:
      "How to Create a WordPress Chat Room to Boost Website Engagement + Plugin Recommendations",
    description:
      "Provides a step-by-step guide on creating a WordPress chat room to enhance website engagement, along with plugin recommendations for easy implementation.",
    url: "https://www.hostinger.com/tutorials/how-to-create-wordpress-chatroom",
  },
  {
    id: 3,
    title: "How to sell stuff online: 9 steps for beginners",
    description:
      "Offers a comprehensive 9-step guide for beginners on how to sell products online, covering everything from choosing a platform to marketing strategies for success.",
    url: "https://www.hostinger.com/tutorials/how-to-sell-online",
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

// Resume data
export const resumeData = {
  header: {
    title: "Resume",
    description: "experience ▪ skills ▪ tech",
  },
  about: {
    title: "About",
    description:
      "SEO content specialist focused on organic traffic growth and increased search visibility",
  },
  experience: {
    title: "experience",
    description: "4+ years",
  },
  work: {
    title: "Work Experience",
    jobs: [
      {
        id: 7,
        company: "Doodex - Odoo Official Partner",
        role: "SEO & Digital Marketing Specialist",
        duration: "July 2026 - Now",
        description: [
          "Worked closely with the marketing team to develop SEO strategies for the company's online presence",
          "Conducted keyword research and competitor analysis to identify opportunities for growth",
          "Created landing pages for the company's modules",
          "Managed the company's module product descriptions on Odoo Apps Store",
        ],
      },
      {
        id: 6,
        company: "BitDegree",
        role: "News Writer and Editor",
        duration: "Nov 2024 - Feb 2026",
        description: [
          "Produced 16 SEO-optimized news articles per day about cryptocurrencies, crypto exchanges, cybersecurity, and AI",
          "Created announcements to help attract more users to participate in the company's campaigns",
          "Used Google Search Console to research trends and monitor traffic growth per article",
          "Edited and optimized articles for SEO structure, clarity, and readability before publication",
          "Leveraged ChatGPT and Perplexity to help research the latest breaking news",
        ],
      },
      {
        id: 5,
        company: "BitDegree",
        role: "SEO Content Writer",
        duration: "May 2024 - Nov 2024",
        description: [
          "Created SEO-optimized articles, including tutorials and reviews about cryptocurrencies, crypto exchanges, and money transfer platforms",
          "Implemented on-page SEO best practices, including keyword placement, heading structure, and internal linking",
          "Produced evergreen content aligned with audience needs and search intent",
          "Supported organic search visibility through consistent content production",
        ],
      },
      {
        id: 4,
        company: "Self-Employed",
        role: "Freelance SEO Content Writer",
        duration: "Aug 2023 - Now",
        description: [
          "Created SEO-optimized articles and blog content for various clients and industries",
          "Applied keyword research and SEO best practices to improve content performance",
          "Adapted writing style to match client brand voice and target audience",
          "Used ChatGPT, Gemini, and Perplexity to help research keywords",
        ],
      },
      {
        id: 3,
        company: "WordPress",
        role: "Documentation Contributor",
        duration: "Sept 2022 - Oct 2023",
        description: [
          "Contributed to official WordPress documentation by creating and updating technical content for new features, blocks, and settings",
          "Translated technical concepts into user-friendly documentation to improve usability and accessibility",
          "Collaborated with global open-source contributors to support documentation quality and consistency",
        ],
      },
      {
        id: 2,
        company: "Hostinger",
        role: "SEO Content Writer",
        duration: "Aug 2021 - Aug 2023",
        description: [
          "Produced SEO-optimized tutorials and blog content focused on web hosting, website development, and digital marketing",
          "Conducted keyword research and applied SEO best practices to improve search visibility",
          "Optimized content using Surfer SEO to align with SEO performance standards",
          "Collaborated with the editorial team to maintain content quality and workflow",
        ],
      },
      {
        id: 1,
        company: "Saung Writer",
        role: "Part-Time SEO Content Writer",
        duration: "June - Aug 2021",
        description: [
          "Produced SEO-friendly content across business, technology, and digital marketing topics",
          "Optimized content using Yoast SEO",
          "Published and managed articles using WordPress CMS",
        ],
      },
    ],
  },
  techStack: {
    title: "Tech Stack",
    list: [
      {
        id: 1,
        tech: "WordPress",
      },
      {
        id: 2,
        tech: "Elementor",
      },
      {
        id: 3,
        tech: "Surfer",
      },
      {
        id: 4,
        tech: "Yoast",
      },
      {
        id: 5,
        tech: "GSC",
      },
      {
        id: 6,
        tech: "HTML • CSS • JS",
      },
    ],
  },
};

// Contact data
export const contactData = {
  header: {
    title: "Work With Me",
    description: "jobs ▪ projects",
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

// Meta description for each route (the "/" entry matches index.html)
export const pageMeta = {
  "/": {
    description:
      "Blasius Yoga Puspa Krisanta is an SEO specialist with 4+ years of experience driving organic growth for ERP, AI, Web3, SaaS, and web development brands.",
  },
  "/work": {
    description:
      "Published and ranking SEO articles by Blasius Yoga Puspa Krisanta for BitDegree, Hostinger, and WordPress.org.",
  },
  "/resume": {
    description:
      "Resume of Blasius Yoga Puspa Krisanta: SEO & Digital Marketing Specialist at Doodex, an Odoo Official Partner, and former news writer and editor at BitDegree.",
  },
  "/contact": {
    description:
      "Work with Blasius Yoga Puspa Krisanta on SEO content and strategy. Send a project inquiry or connect on LinkedIn, Threads, or GitHub.",
  },
};
