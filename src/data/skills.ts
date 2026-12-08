import type { SkillCategory } from "@/types/portfolio";

/**
 * Editable technical skills configuration.
 * Primary categories and skills are populated directly from Lakma Shruthilaya's resume.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Scripting & data processing",
    accent: "emerald",
    skills: [
      {
        name: "Python",
        level: "Core Skill",
        iconName: "Code2",
        description:
          "Data manipulation, scripting, and foundational analytical workflows.",
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational querying & schema design",
    accent: "purple",
    skills: [
      {
        name: "SQL",
        level: "HackerRank Certified",
        iconName: "Database",
        description:
          "Complex JOINs, GROUP BY aggregations, filtering, transformations, and data cleaning.",
      },
      {
        name: "MySQL",
        level: "Core Skill",
        iconName: "Table2",
        description:
          "Relational table design, indexing basics, and structured query execution.",
      },
    ],
  },
  {
    id: "warehouse",
    title: "Data Warehouse",
    subtitle: "Cloud warehousing & analytics",
    accent: "emerald",
    skills: [
      {
        name: "Snowflake",
        level: "Project Experience",
        iconName: "Snowflake",
        description:
          "Designing customer, product, and order schemas; loading and querying cloud warehouse datasets.",
      },
    ],
  },
  {
    id: "visualization",
    title: "Visualization",
    subtitle: "Interactive BI & KPI reporting",
    accent: "purple",
    skills: [
      {
        name: "Power BI",
        level: "Project Experience",
        iconName: "BarChart3",
        description:
          "Building interactive dashboards with KPI cards and multi-dimensional sales trend visuals.",
      },
    ],
  },
  {
    id: "tools",
    title: "Workflow & Tools",
    subtitle: "Editable environment stack",
    accent: "emerald",
    skills: [
      {
        name: "Git & GitHub",
        level: "Editable Placeholder",
        iconName: "GitBranch",
        description:
          "Version control for SQL scripts, notebooks, and portfolio source code.",
        isPlaceholder: true,
      },
      {
        name: "VS Code",
        level: "Editable Placeholder",
        iconName: "Terminal",
        description:
          "Primary editor for Python scripts, SQL files, and web projects.",
        isPlaceholder: true,
      },
    ],
  },
];
