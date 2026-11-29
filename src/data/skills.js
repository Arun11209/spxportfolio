// Skills grouped for a marketing-first portfolio. Icon values are string
// keys resolved against src/lib/iconMap.jsx. No fake proficiency %.

export const skillGroups = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    items: [
      { name: "SEO", icon: "FiSearch" },
      { name: "On-Page SEO", icon: "FiFileText" },
      { name: "Keyword Research", icon: "FiKey" },
      { name: "Content Marketing", icon: "FiEdit3" },
      { name: "Google Ads / PPC", icon: "SiGoogleads" },
      { name: "Social Media Marketing", icon: "FiShare2" },
    ],
  },
  {
    id: "social-media",
    title: "Social Media",
    items: [
      { name: "LinkedIn", icon: "FaLinkedin" },
      { name: "Instagram", icon: "FaInstagram" },
      { name: "Facebook", icon: "FaFacebook" },
      { name: "Content Planning", icon: "FiCalendar" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    items: [
      { name: "HTML", icon: "FaHtml5" },
      { name: "CSS", icon: "FaCss3Alt" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "React.js", icon: "FaReact" },
      { name: "Node.js", icon: "FaNodeJs" },
      { name: "Express.js", icon: "SiExpress" },
      { name: "TailwindCSS", icon: "SiTailwindcss" },
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Productivity",
    items: [
      { name: "Excel", icon: "FaFileExcel" },
      { name: "Power BI", icon: "FaChartPie" },
      { name: "Python", icon: "SiPython" },
      { name: "SQL", icon: "TbSql" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: "FaGitAlt" },
      { name: "GitHub", icon: "FaGithub" },
      { name: "VS Code", icon: "VscVscode" },
      { name: "Jupyter Notebook", icon: "SiJupyter" },
      { name: "Google Colab", icon: "SiGooglecolab" },
    ],
  },
];

// Scrolling toolbox band
export const techMarquee = [
  "SEO", "Google Ads", "Content Strategy", "Social Media", "Brand Positioning",
  "React.js", "On-Page SEO", "Keyword Research", "Analytics", "Power BI",
  "Campaign Planning", "UX & Conversion", "Competitor Analysis", "Storytelling",
];

export const nonTechnicalSkills = [
  "Problem-Solving",
  "Critical Thinking",
  "Adaptability",
  "Communication",
  "Creativity",
];

// Certifications — from resume
export const certifications = [
  {
    title: "Complete Digital Marketing 2025: SEO, Ads, Social and More",
    org: "Udemy",
    points: [
      "Practical SEO, Google Ads (PPC) and social media marketing",
      "Campaign planning for Facebook, Instagram and LinkedIn",
      "Keyword research, search visibility and social promotion",
    ],
  },
  {
    title: "Ultimate Microsoft Office: Excel, Word, PowerPoint & Access",
    org: "Udemy",
    points: [
      "Automated reports and dashboards with PivotTables, charts and formulas",
      "Word formatting and mail merge",
      "Presentations with transitions and animation",
    ],
  },
];
