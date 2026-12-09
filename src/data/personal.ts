import type { PersonalInfo, StatItem } from "@/types/portfolio";

/**
 * Editable personal profile configuration.
 * Pre-filled from Lakma Shruthilaya's resume.
 * Update githubUrl, githubUsername, linkedinUrl, or profileImage when ready.
 */
export const personalInfo: PersonalInfo = {
  name: "Lakma Shruthilaya",
  initials: "LS",
  headline: "I Build Scalable Data & Digital Experiences.",
  roles: [
    "Data Analyst",
    "Data Engineer",
    "SQL & Snowflake Builder",
    "Power BI Storyteller",
  ],
  summary:
    "Recent B.Tech graduate with hands-on project experience in SQL, Snowflake, Python, MySQL, and Power BI—seeking an entry-level Data Analyst or Data Engineering role focused on data processing, database management, and analytical problem-solving.",
  aboutIntro:
    "I am a B.Tech (ECE, 2026) graduate from CMR Engineering College with a strong foundation in SQL, Snowflake cloud data warehousing, Python, MySQL, and Power BI. Through academic and analytical projects like Online Order Data Warehouse and Zepto Sales Analysis, I have developed practical skills in schema design, data cleaning, complex SQL transformations, and interactive KPI reporting.",
  aboutHighlights: [
    {
      title: "Data Processing & ETL",
      description:
        "Cleaning, transforming, and structuring raw datasets into reliable, analytics-ready tables.",
      iconName: "Workflow",
    },
    {
      title: "Database Design",
      description:
        "Designing relational schemas, primary/foreign key models, and normalized tables in SQL and MySQL.",
      iconName: "Database",
    },
    {
      title: "Cloud Data Warehousing",
      description:
        "Building structured data warehouses in Snowflake for customer, product, and order analytics.",
      iconName: "Layers",
    },
    {
      title: "Analytical SQL",
      description:
        "Writing JOINs, GROUP BY aggregations, and multi-dimensional queries for business insights.",
      iconName: "Terminal",
    },
    {
      title: "BI & Visualization",
      description:
        "Crafting interactive Power BI dashboards with KPI cards and trend breakdowns across categories and cities.",
      iconName: "BarChart3",
    },
    {
      title: "Problem-Solving Mindset",
      description:
        "Combining strong academic fundamentals (8.21 CGPA) with continuous learning to support business goals.",
      iconName: "Sparkles",
    },
  ],
  email: "lakmashruthilaya@gmail.com",
  phone: "+91 9014536574",
  location: "Nizamabad, Telangana, 503308",
  availabilityText: "Available for Entry-Level Data Analyst & Data Engineering Roles",
  profileImage: "/images/profile-avatar.svg",
  resumePdfPath: "/Lakma_Shruthilaya_Resume.pdf",
  // Editable placeholders — replace with your actual profile URLs when available
  githubUrl: "https://github.com/lakmashruthilaya",
  githubUsername: "lakmashruthilaya",
  linkedinUrl: "",
};

/**
 * Verifiable metrics sourced directly from resume credentials.
 */
export const portfolioStats: StatItem[] = [
  {
    id: "btech-cgpa",
    label: "B.Tech CGPA (ECE, 2026)",
    value: "8.21",
    detail: "CMR Engineering College, Medchal-Malkajgiri",
    accent: "emerald",
  },
  {
    id: "intermediate-score",
    label: "Intermediate (MPC, 2022)",
    value: "93.4%",
    detail: "Impulse Junior College, Hyderabad",
    accent: "purple",
  },
  {
    id: "school-cgpa",
    label: "Secondary School (2020)",
    value: "10.0",
    detail: "TSWRS (Govt), Navipet, Nizamabad",
    accent: "emerald",
  },
  {
    id: "certifications-count",
    label: "Verified SQL Credentials",
    value: "2x",
    detail: "HackerRank SQL Basic & Intermediate",
    accent: "purple",
  },
];
