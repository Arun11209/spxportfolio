// Central project data. Add a new project by appending an object here and
// (optionally) dropping a cover image in /public/assets/covers — if no image
// is supplied, an on-brand generated CoverArt is used automatically.
//
// Supported fields (all optional except id, slug, title, category):
//   id, slug, title, category, description, objective, strategy, execution,
//   deliverables[], tools[], platforms[], thumbnail, coverImage,
//   galleryImages[], videoUrl, videoThumbnail, publishedDate, featured,
//   metrics[], liveUrl, tags[]
//
// NOTE: No performance metrics are claimed where they aren't documented.
// Leave `metrics` empty and use objective / strategy / execution instead.

export const projectCategories = [
  "All Work",
  "Digital Marketing",
  "Social Media Campaigns",
  "Brand & Creative Design",
  "Video & Reels",
  "Website Development",
  "SEO & Content",
  "Marketing Projects",
];

export const projects = [
  {
    id: "pr-tiri-brand-film",
    slug: "tiri-systems-brand-film",
    title: "TIRI Systems — Product Brand Film",
    category: "Video & Reels",
    featured: true,
    description:
      "A short brand film produced as part of TIRI Systems' product marketing — concept, creative direction and edit aligned to the brand.",
    objective:
      "Present TIRI Systems' product in a concise, on-brand video suitable for social and website use.",
    strategy:
      "Keep the edit tight and product-led: a clear hook, the product in focus, and brand identity preserved throughout rather than overlaid with heavy effects.",
    execution:
      "Handled creative direction and assembly of the footage into a finished 16:9 cut, maintaining the original TIRI Systems branding and product appearance.",
    deliverables: [
      "Finished 16:9 brand film",
      "Social-ready creative direction",
      "On-brand edit preserving product identity",
    ],
    tools: ["Video Editing", "Creative Direction"],
    platforms: ["Instagram", "Website", "LinkedIn"],
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    aspectRatio: "16:9",
    publishedDate: "2026",
    tags: ["Branding", "Product Video", "Creative Strategy"],
  },
  {
    id: "pr-tiri-digital",
    slug: "tiri-systems-digital-marketing",
    title: "TIRI Systems — Website & Digital Marketing",
    category: "Digital Marketing",
    featured: true,
    description:
      "Ongoing website optimisation, SEO and social media work for TIRI Systems — combining development and marketing in one role.",
    objective:
      "Improve TIRI Systems' online visibility and engagement by optimising the website and running coordinated SEO and social content.",
    strategy:
      "Treat the website and social channels as one funnel: optimise on-page SEO and site structure, then feed consistent, brand-aligned content and campaigns into the channels that bring people back to it.",
    execution:
      "Maintain and optimise the website, run on-page SEO (meta titles/descriptions, keyword and content optimisation), plan and create social content for LinkedIn and Instagram, support Google Ads campaign planning and monitor performance.",
    deliverables: [
      "On-page SEO improvements (titles, meta descriptions, content)",
      "Social content for LinkedIn & Instagram",
      "Marketing creatives and captions",
      "Google Ads / PPC campaign support",
      "Performance monitoring with available analytics",
    ],
    tools: ["SEO", "Google Ads", "Analytics", "HTML/CSS/JS"],
    platforms: ["Website", "LinkedIn", "Instagram"],
    publishedDate: "2026",
    tags: ["SEO", "Social Media", "Campaign Support"],
  },
  {
    id: "pr-webninjaz-frontend",
    slug: "webninjaz-frontend-development",
    title: "Webninjaz Technology — Responsive Frontend Development",
    category: "Website Development",
    featured: true,
    description:
      "Front-end development during my internship at Webninjaz Technology — building responsive, user-friendly interfaces in React.js alongside the development team.",
    objective:
      "Contribute production front-end work to the team's websites and web applications, with a focus on responsiveness and usability.",
    strategy:
      "Build mobile-first and component-first: reusable React components, layouts that adapt cleanly across screen sizes, and small, reviewable changes through a Git workflow.",
    execution:
      "Worked on front-end development using React.js, HTML, CSS and JavaScript; assisted in developing responsive websites and web applications; collaborated with the development team to implement features and resolve technical issues; and used Git and GitHub for version control and repository management.",
    deliverables: [
      "Responsive front-end interfaces",
      "React.js components and pages",
      "Feature implementation and bug fixes",
      "Improved responsiveness and user experience",
    ],
    tools: ["React.js", "HTML", "CSS", "JavaScript", "Git", "GitHub"],
    platforms: ["Website", "Web Applications"],
    publishedDate: "2025 – 2026",
    tags: ["React.js", "Responsive Design", "Frontend"],
  },
  {
    id: "pr-seo-business-site",
    slug: "seo-optimized-business-website",
    title: "SEO-Optimised Business Website",
    category: "SEO & Content",
    featured: true,
    description:
      "A responsive business website built and optimised for search visibility and usability from the ground up.",
    objective:
      "Build a fast, responsive business website whose structure and content support search-engine visibility and a clean user experience.",
    strategy:
      "Bake SEO into the build rather than bolt it on: a clean page structure, optimised titles and meta descriptions, sensible headings and URLs, and content written for both readers and search engines.",
    execution:
      "Developed and maintained the site in HTML, CSS and JavaScript; implemented on-page SEO across titles, meta descriptions, headings, URLs and keyword placement; and tuned layouts for mobile responsiveness, usability and faster navigation.",
    deliverables: [
      "Responsive business website",
      "On-page SEO implementation",
      "Improved content structure & readability",
      "Mobile-optimised layouts",
    ],
    tools: ["HTML", "CSS", "JavaScript", "SEO"],
    platforms: ["Website"],
    tags: ["SEO", "Web Development", "On-Page"],
  },
  {
    id: "pr-blog-platform",
    slug: "business-blog-content-platform",
    title: "Business Blog & Content Platform",
    category: "Website Development",
    featured: false,
    description:
      "A responsive blog and content platform with authentication, role-based access and SEO-friendly structure, built on React and Appwrite.",
    objective:
      "Give a business a self-serve platform to publish and manage content that is both easy to run and easy for search engines to read.",
    strategy:
      "Combine a clean React/Tailwind front end with Appwrite for auth, database and storage, and structure every post around SEO-friendly headings and keywords so published content works as organic reach.",
    execution:
      "Built the platform in React.js and TailwindCSS; integrated Appwrite for authentication, database and content storage; implemented full blog CRUD with role-based access; and structured content with SEO-friendly headings, keywords and page structure.",
    deliverables: [
      "React + TailwindCSS content platform",
      "Appwrite auth, database & storage",
      "Blog CRUD with role-based access control",
      "SEO-friendly content structure",
      "Mobile-optimised reading experience",
    ],
    tools: ["React.js", "TailwindCSS", "Appwrite", "SEO"],
    platforms: ["Website"],
    tags: ["Full Stack", "Content", "SEO"],
  },
  {
    id: "pr-dm-campaign",
    slug: "digital-marketing-campaign-project",
    title: "Digital Marketing Campaign Project",
    category: "Marketing Projects",
    featured: false,
    description:
      "An end-to-end digital campaign planned across search and social, from audience and keyword research through to content and measurement.",
    objective:
      "Plan and run digital marketing campaigns across search and social channels tied to a target audience and clear business objectives.",
    strategy:
      "Start from the audience and objective, research the keywords that match intent, then create channel-specific content for search and social and read the results back to improve the next round.",
    execution:
      "Planned campaigns across search and social; performed keyword research for SEO and paid ads; created promotional content and copy for LinkedIn, Instagram and Facebook; applied SEO, PPC and social concepts to improve visibility and engagement; and used performance data and basic reporting to evaluate effectiveness.",
    deliverables: [
      "Cross-channel campaign plan",
      "Keyword research for SEO & PPC",
      "Social copy for LinkedIn, Instagram & Facebook",
      "Performance evaluation & reporting",
    ],
    tools: ["SEO", "Google Ads / PPC", "Social Media Marketing"],
    platforms: ["Search", "LinkedIn", "Instagram", "Facebook"],
    tags: ["Campaign", "Strategy", "Analytics"],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
