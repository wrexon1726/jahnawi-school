import { siteConfig } from "@/config/site";

const years = new Date().getFullYear() - siteConfig.school.established;

/** Key facts shown as big figures (home, about). Keep them true — no estimates. */
export const stats = [
  { value: `${years}+`, label: "Years of teaching in Gola" },
  { value: "10", label: "Classes, LKG to Grade 8" },
  { value: "Co-ed", label: "Boys and girls learn together" },
  { value: "2", label: "Ways to study: day or hostel" },
];

export const establishedYears = years;
