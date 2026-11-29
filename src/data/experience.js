// Professional experience + education, exactly per resume. Newest first.

export const experience = [
  {
    id: "exp-tiri",
    role: "Web Development & Digital Marketing Associate",
    org: "TIRI Systems",
    period: "Mar 2026 – Present",
    current: true,
    summary:
      "Run website and digital-marketing activities side by side — maintaining and optimising the site while planning content, SEO and campaigns that drive visibility and engagement.",
    points: [
      "Manage and support website development, maintenance and optimisation using HTML, CSS, JavaScript and modern web technologies.",
      "Handle SEO activities — keyword optimisation, on-page SEO, content optimisation, meta titles, meta descriptions and search-visibility improvements.",
      "Create and manage digital content for social platforms including LinkedIn, Instagram and other business channels.",
      "Develop social posts, captions, promotional content and marketing creatives aligned with brand communication.",
      "Assist with Google Ads and paid activity — campaign planning, keyword research and performance monitoring.",
      "Analyse website and marketing performance with available analytics and reporting tools to find improvement opportunities.",
      "Coordinate web and marketing work to improve brand awareness, online engagement and website visibility.",
    ],
    skills: ["SEO", "Content Strategy", "Social Media", "Google Ads", "Web Optimisation", "Analytics"],
    // Selected work shown alongside the role (label + internal route)
    relatedWork: [
      { label: "Website & Digital Marketing", to: "/work/tiri-systems-digital-marketing" },
      { label: "Product Brand Film", to: "/work/tiri-systems-brand-film" },
      { label: "Case Study", to: "/case-studies/tiri-systems-digital-brand" },
    ],
  },
  {
    id: "exp-webninjaz",
    role: "Web Development Intern",
    org: "Webninjaz Technology Pvt. Ltd.",
    period: "Sep 2025 – Feb 2026",
    current: false,
    summary:
      "Built responsive front-end interfaces and collaborated with the dev team on real website features and fixes.",
    points: [
      "Worked on front-end development using React.js, HTML, CSS and JavaScript.",
      "Assisted in developing responsive, user-friendly websites and web applications.",
      "Collaborated with the development team to implement features and resolve technical issues.",
      "Used Git and GitHub for version control, repository management and development workflows.",
      "Helped improve website responsiveness, functionality and overall user experience.",
    ],
    skills: ["React.js", "HTML / CSS / JS", "Responsive Design", "Git & GitHub"],
    relatedWork: [
      { label: "Responsive Frontend Development", to: "/work/webninjaz-frontend-development" },
      { label: "Case Study", to: "/case-studies/webninjaz-frontend-internship" },
    ],
  },
];

export const education = [
  {
    id: "edu-gla",
    title: "Bachelor of Computer Application (Data Science)",
    org: "GLA University, Mathura",
    period: "Aug 2023 – Aug 2026",
    detail: "CGPA: 8.5. Coursework: DSA, DBMS, OOP, Operating Systems, Computer Networks.",
    current: true,
  },
  {
    id: "edu-12",
    title: "Intermediate (12th Grade)",
    org: "St. Chanu Ram Bajaj Memorial Public School, Mainpuri",
    period: "May 2022 – May 2023",
    detail: "Scored 62.8%.",
  },
  {
    id: "edu-10",
    title: "High School (10th Grade)",
    org: "Suditi Global Academy, Mainpuri",
    period: "May 2020 – May 2021",
    detail: "Scored 69%.",
  },
];

export const extraCurricular = [
  "Solved 250+ coding problems on LeetCode.",
  "Secured 5th place in the Chess Competition hosted by GLA University.",
];
