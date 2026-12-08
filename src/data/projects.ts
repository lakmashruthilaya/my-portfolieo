import type { ProjectItem } from "@/types/portfolio";

/**
 * Featured projects configuration.
 * Projects 1 & 2 are sourced directly from Lakma Shruthilaya's resume.
 * Project 3 is a clearly marked editable sample template for future expansion.
 */
export const projectItems: ProjectItem[] = [
  {
    id: "online-order-data-warehouse",
    title: "Online Order Data Warehouse",
    period: "Sep 2026",
    category: "Data Warehouse",
    description:
      "Developed a structured data warehouse using SQL and Snowflake to organize, load, and analyze customer, product, and order data at scale.",
    highlights: [
      "Designed normalized schemas and tables for customer, product, and order entities.",
      "Loaded and managed structured operational datasets inside Snowflake.",
      "Used SQL JOINs, GROUP BY, and aggregate functions to evaluate sales, order volume, and product performance.",
    ],
    technologies: ["SQL", "Snowflake", "Schema Design", "Aggregations"],
    thumbnail: "/images/project-warehouse.svg",
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: false,
  },
  {
    id: "zepto-sales-analysis",
    title: "Zepto Sales Analysis",
    period: "Oct 2026",
    category: "BI & Analytics",
    description:
      "End-to-end sales analytics pipeline and interactive Power BI dashboard analyzing revenue, orders, product categories, cities, and discount patterns.",
    highlights: [
      "Performed thorough data cleaning, transformation, and analytical querying using SQL and Snowflake.",
      "Evaluated sales, revenue, orders, products, categories, cities, and discount impact.",
      "Built an interactive Power BI dashboard featuring KPI cards and visual trend breakdowns.",
    ],
    technologies: ["Snowflake", "SQL", "Power BI", "KPI Modeling"],
    thumbnail: "/images/project-zepto.svg",
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: false,
  },
  {
    id: "sample-python-etl-template",
    title: "Python & MySQL ETL Pipeline (Sample Template)",
    period: "Editable Placeholder",
    category: "Sample Template",
    description:
      "Configurable placeholder project card ready to be replaced in src/data/projects.ts with your next Python, MySQL, or Power BI case study.",
    highlights: [
      "Demonstrates how additional GitHub repositories and live demos appear in the portfolio grid.",
      "Supports category filtering across Data Warehouse, BI & Analytics, and Sample Template.",
      "Swap title, description, thumbnail, and repository URLs in src/data/projects.ts anytime.",
    ],
    technologies: ["Python", "MySQL", "SQL", "ETL (Template)"],
    thumbnail: "/images/project-template.svg",
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: true,
  },
];
