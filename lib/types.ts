import type { StaticImageData } from "next/image";

export interface Skill {
  name: string;
  category: "security" | "tools" | "frameworks" | "foundation";
  detail: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  status: "live" | "ongoing" | "completed";
  github?: string;
  screenshot?: { image: StaticImageData; alt: string };
  demo?: string;
  highlight?: boolean;
  domain?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  topics: string[];
  status?: "completed" | "in-progress";
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  status?: "in-progress" | "completed";
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  hours?: string;
  points: string[];
}
