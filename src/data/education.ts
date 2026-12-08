import type { CertificationItem, EducationItem } from "@/types/portfolio";

export const educationItems: EducationItem[] = [
  {
    id: "btech-cmr",
    degree: "B.Tech in Electronics & Communication Engineering (ECE)",
    institution: "CMR Engineering College",
    location: "Medchal-Malkajgiri, Telangana",
    stream: "ECE",
    year: "2026",
    score: "CGPA: 8.21",
  },
  {
    id: "intermediate-impulse",
    degree: "Intermediate (MPC)",
    institution: "Impulse Junior College",
    location: "Hyderabad, Telangana",
    stream: "Mathematics, Physics, Chemistry",
    year: "2022",
    score: "93.4%",
  },
  {
    id: "school-tswrs",
    degree: "Secondary School Education",
    institution: "Telangana Social Welfare Residential School (Government)",
    location: "Navipet, Nizamabad",
    year: "2020",
    score: "10 CGPA",
  },
];

export const certificationItems: CertificationItem[] = [
  {
    id: "hackerrank-sql-basic",
    title: "HackerRank SQL (Basic)",
    issuer: "HackerRank",
    date: "Sep 2026",
    credentialUrl: "https://www.hackerrank.com/certificates/28bf343066ea",
    skills: ["SQL Queries", "Filtering", "Aggregations"],
  },
  {
    id: "hackerrank-sql-intermediate",
    title: "HackerRank SQL (Intermediate)",
    issuer: "HackerRank",
    date: "Sep 2026",
    credentialUrl: "https://www.hackerrank.com/certificates/ea6be5c41c8d",
    skills: ["Complex JOINs", "Subqueries", "Analytical Functions"],
  },
];
