/**
 * data.ts
 * ----------------------------------------------------------------------------
 * Single source of truth for all portfolio content.
 * Keeping copy + structured data here (rather than scattered through JSX)
 * makes the site easy to update without touching component logic —
 * swap a project, add a skill, or edit the bio all from one file.
 */

import type { LucideIcon } from "lucide-react";
import {
  Camera,
  Clapperboard,
  Palette,
  LineChart,
  Bug,
  Headset,
  Github,
  Linkedin,
  Mail,
  Facebook,
} from "lucide-react";

/* ---------------------------------------------------------------------------
 * Profile / identity
 * ------------------------------------------------------------------------- */
export const profile = {
  name: "Elham Rafat Mahmud",
  firstName: "Elham",
  lastName: "Rafat Mahmud",
  initials: "ERM",
  role: "Creative Multimedia Professional",
  tagline: "Bridging Design & Technology",
  location: "Dhaka, Bangladesh",
  university: "University of Information Technology & Sciences (UITS)",
  email: "hello@elhamrafat.com",
  availability: "Open for freelance & collaboration",
  /**
   * Path to your profile photo, relative to /public.
   * Drop your photo at public/images/profile/profile.jpg (any image name
   * works — just update this path to match). Used in the About section.
   * If left pointing at a file that doesn't exist, the layout gracefully
   * falls back to an initials placeholder — see About component.
   */
  photo: "/images/profile/profile.jpg",
  subtitle:
    "I craft compelling visuals and build functional digital experiences — from stunning video productions and graphic designs to technical solutions and automation.",
  bio: [
    "I move between two worlds that most people keep separate: the creative and the technical. On one side, a camera, a timeline, a colour grade. On the other, a compiler, a dataset, a bug report.",
    "Based in Dhaka and trained at the University of Information Technology & Sciences (UITS), I've spent the last few years building a practice that treats both sides as one discipline — visuals that communicate, and systems that actually work.",
    "Whether it's producing a video from raw footage to final cut, designing a brand mark, testing software before it ships, or making sense of a messy dataset, the goal is always the same: make it clear, make it work, make it good.",
  ],
} as const;

/* ---------------------------------------------------------------------------
 * Social links
 * ------------------------------------------------------------------------- */
export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/RAIDEN482", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: Facebook,
  },
  { label: "Email", href: "mailto:hello@elhamrafat.com", icon: Mail },
];

/* ---------------------------------------------------------------------------
 * Core strengths (About section pills)
 * ------------------------------------------------------------------------- */
export const strengths: string[] = [
  "Multimedia Production",
  "Video Editing",
  "Graphic Design",
  "Logo Design",
  "Research",
  "Software Testing",
  "Technical Support",
  "Business Analytics",
  "Data Entry",
];

/* ---------------------------------------------------------------------------
 * Services / expertise
 * ------------------------------------------------------------------------- */
export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
}

export const services: Service[] = [
  {
    id: "videography",
    index: "01",
    title: "Videography & Video Production",
    description:
      "End-to-end video production — concept, shooting, lighting, and direction — built for brand films, events, and social content.",
    icon: Camera,
    tags: ["Production", "Direction", "Lighting"],
  },
  {
    id: "video-editing",
    index: "02",
    title: "Video Editing & Post-Production",
    description:
      "Cinematic edits with colour grading, sound design, and motion graphics using Premiere Pro and After Effects.",
    icon: Clapperboard,
    tags: ["Premiere Pro", "After Effects", "Colour Grading"],
  },
  {
    id: "graphic-design",
    index: "03",
    title: "Graphic Design & Logo Design",
    description:
      "Brand identities, logos, and visual systems that hold up across print, screen, and motion.",
    icon: Palette,
    tags: ["Branding", "Logo", "Photoshop", "Illustrator"],
  },
  {
    id: "research-analytics",
    index: "04",
    title: "Research & Business Analytics",
    description:
      "Structured research and data-driven analysis that turns raw information into decisions.",
    icon: LineChart,
    tags: ["Research", "Analytics", "Reporting"],
  },
  {
    id: "software-testing",
    index: "05",
    title: "Software Testing & QA",
    description:
      "Manual and structured testing workflows to catch issues before they reach users.",
    icon: Bug,
    tags: ["QA", "Manual Testing", "Bug Tracking"],
  },
  {
    id: "tech-support",
    index: "06",
    title: "Technical Support & Data Entry",
    description:
      "Reliable technical support, documentation, and high-accuracy data entry for teams that need things done right.",
    icon: Headset,
    tags: ["Support", "Data Entry", "Documentation"],
  },
];

/* ---------------------------------------------------------------------------
 * Projects / featured work
 * ------------------------------------------------------------------------- */
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  href: string;
  year: string;
  /** Gradient used for the placeholder cover when no `image` is supplied. */
  gradient: [string, string];
  /**
   * Optional path to a real screenshot, relative to /public — e.g.
   * "/images/projects/cv-site.jpg". Drop the file in public/images/projects
   * and add this field to switch that card from a gradient placeholder to
   * your real image. Leave it out (or undefined) to keep the gradient.
   */
  image?: string;
}

export const projects: Project[] = [
  {
    id: "cv-site",
    title: "CV — Personal Site",
    description:
      "A clean, static personal CV/portfolio site built from scratch with semantic HTML and hand-rolled CSS.",
    category: "Web Development",
    tags: ["HTML", "CSS", "Personal Branding"],
    href: "https://github.com/RAIDEN482/CV",
    year: "2024",
    gradient: ["#7C5CFF", "#3FE0C5"],
  },
  {
    id: "graphics-lab",
    title: "Graphics Lab",
    description:
      "Computer graphics coursework exploring rendering algorithms, transformations, and 2D/3D primitives in C.",
    category: "Computer Graphics",
    tags: ["C", "Computer Graphics", "Algorithms"],
    href: "https://github.com/RAIDEN482/Graphics_Lab_Elham_Rafat_Mahmud_ID_1056",
    year: "2024",
    gradient: ["#3FE0C5", "#7C5CFF"],
  },
  {
    id: "dsa",
    title: "DSA — Data Structures & Algorithms",
    description:
      "A growing collection of data structure and algorithm implementations — trees, graphs, sorting, and search.",
    category: "Computer Science",
    tags: ["DSA", "Problem Solving", "C/C++"],
    href: "https://github.com/RAIDEN482/DSA",
    year: "2024",
    gradient: ["#FF6B6B", "#7C5CFF"],
  },
  {
    id: "c-programming",
    title: "C Programming",
    description:
      "Foundational C programming exercises — from control flow to pointers, memory, and modular functions.",
    category: "Programming",
    tags: ["C", "Fundamentals", "Logic Building"],
    href: "https://github.com/RAIDEN482/C-Programming",
    year: "2023",
    gradient: ["#7C5CFF", "#FFB84D"],
  },
  {
    id: "grading-system",
    title: "Grading System",
    description:
      "A shell-driven academic grading system that automates score calculation and grade assignment.",
    category: "Automation",
    tags: ["Shell", "Automation", "Scripting"],
    href: "https://github.com/RAIDEN482/Gradding-System",
    year: "2023",
    gradient: ["#3FE0C5", "#FFB84D"],
  },
  {
    id: "pop",
    title: "POP — Programming Practice",
    description:
      "Procedural & object-oriented programming exercises sharpening core software engineering fundamentals.",
    category: "Programming",
    tags: ["OOP", "Software Engineering"],
    href: "https://github.com/RAIDEN482/POP",
    year: "2023",
    gradient: ["#FF6B6B", "#3FE0C5"],
  },
  {
    id: "brand-reel",
    title: "Brand Identity Reel",
    description:
      "A motion reel combining logo animation, colour grading, and sound design for a series of brand concepts.",
    category: "Video & Motion",
    tags: ["Video Editing", "Motion Graphics", "Branding"],
    href: "https://github.com/RAIDEN482",
    year: "2025",
    gradient: ["#7C5CFF", "#FF6B6B"],
  },
  {
    id: "logo-collection",
    title: "Logo Design Collection",
    description:
      "A curated set of logo marks exploring geometry, negative space, and brand storytelling.",
    category: "Graphic Design",
    tags: ["Logo Design", "Illustrator", "Branding"],
    href: "https://github.com/RAIDEN482",
    year: "2025",
    gradient: ["#3FE0C5", "#FF6B6B"],
  },
];

/* ---------------------------------------------------------------------------
 * Skills & tools
 * ------------------------------------------------------------------------- */
export interface Skill {
  name: string;
  category: "Creative" | "Development" | "Analysis";
}

export const skills: Skill[] = [
  { name: "Premiere Pro", category: "Creative" },
  { name: "After Effects", category: "Creative" },
  { name: "Photoshop", category: "Creative" },
  { name: "Illustrator", category: "Creative" },
  { name: "Figma", category: "Creative" },
  { name: "Lightroom", category: "Creative" },
  { name: "DaVinci Resolve", category: "Creative" },
  { name: "HTML / CSS", category: "Development" },
  { name: "JavaScript", category: "Development" },
  { name: "C", category: "Development" },
  { name: "C++", category: "Development" },
  { name: "Next.js", category: "Development" },
  { name: "Git / GitHub", category: "Development" },
  { name: "Excel", category: "Analysis" },
  { name: "Data Entry", category: "Analysis" },
  { name: "QA / Testing", category: "Analysis" },
  { name: "Research", category: "Analysis" },
  { name: "Business Analytics", category: "Analysis" },
];

/* ---------------------------------------------------------------------------
 * Navigation
 * ------------------------------------------------------------------------- */
export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export const navItems: NavItem[] = [
  { label: "About", href: "#about", index: "01" },
  { label: "Expertise", href: "#services", index: "02" },
  { label: "Work", href: "#work", index: "03" },
  { label: "Skills", href: "#skills", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];
