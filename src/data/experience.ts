import type { ExperienceItem } from "@/types/portfolio";

/**
 * Editable professional timeline.
 * NOTE: No real corporate employment is listed on the resume.
 * The first entry is an explicit editable placeholder for internships or future roles;
 * the second entry reflects verified academic project experience at CMR Engineering College.
 */
export const experienceItems: ExperienceItem[] = [
  {
    id: "placeholder-role",
    company: "Company Name (Editable Placeholder)",
    role: "Data Analyst / Data Engineer Intern (Editable)",
    period: "Add Dates — e.g. Jan 2027 – Present",
    location: "Hyderabad / Remote (Editable)",
    type: "Editable Placeholder",
    isPlaceholder: true,
    responsibilities: [
      "Replace this entry in src/data/experience.ts with your internship, freelance, or full-time role details.",
      "Document ETL pipelines, SQL reporting, or Snowflake warehouse tasks you owned.",
      "Highlight collaboration with product, business, or engineering stakeholders.",
    ],
    technologies: ["SQL", "Snowflake", "Python", "Power BI", "MySQL"],
    achievements: [
      "Add measurable impact once completed (e.g., automated weekly KPI reporting or improved query turnaround).",
    ],
  },
  {
    id: "academic-project-track",
    company: "CMR Engineering College — Academic & Project Track",
    role: "B.Tech Graduate & Data Analytics Builder",
    period: "2022 – 2026",
    location: "Medchal-Malkajgiri, Telangana",
    type: "Academic & Applied Projects",
    isPlaceholder: false,
    responsibilities: [
      "Completed B.Tech in Electronics & Communication Engineering (ECE) while building applied data warehousing and BI projects.",
      "Designed relational schemas and tables for customer, product, and order datasets in SQL and Snowflake.",
      "Performed end-to-end data cleaning, transformation, and sales trend analysis using SQL and Power BI.",
    ],
    technologies: ["SQL", "Snowflake", "Power BI", "Python", "MySQL"],
    achievements: [
      "Graduated with 8.21 CGPA in B.Tech (ECE, 2026).",
      "Earned HackerRank SQL (Basic) and SQL (Intermediate) verified certifications in Sep 2026.",
    ],
  },
];
