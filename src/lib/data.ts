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
  email: "elhamrashik9@gmail.com",
  availability: "Open for freelance & collaboration",
  /**
   * Path to your profile photo, relative to /public.
   * Drop your photo at public/images/profile/profile.jpg (any image name
   * works — just update this path to match). Used in the About section.
   * If left pointing at a file that doesn't exist, the layout gracefully
   * falls back to an initials placeholder — see About component.
   */
  photo: "/images/profile/profile.jpg",
  /**
   * Path to your resume PDF, relative to /public.
   * Drop your CV at public/resume.pdf and this enables the Download CV
   * button in the hero section.
   */
  resumeUrl: "/Full_Resume.pdf",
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
  { label: "Email", href: "mailto:elhamrashik9@gmail.com", icon: Mail },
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
    image: "/images/projects/cv-site.jpg",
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
    image: "/images/projects/graphics-lab.jpg",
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
    image: "/images/projects/c-programming.jpg",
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
    image: "/images/projects/grading-system.jpg",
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
    image: "/images/projects/logo-collection.jpg",
  },
];

/* ---------------------------------------------------------------------------
 * Education & Experience
 * ------------------------------------------------------------------------- */
export interface Education {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  highlights?: string[];
}

export const education: Education[] = [
  {
    degree: "BSc in Computer Science & Engineering (CSE)",
    institution: "University of Information Technology & Sciences (UITS)",
    location: "Dhaka, Bangladesh",
    period: "2023 – 2027 (Expected)",
    highlights: ["Computer Graphics", "Data Structures", "Algorithms", "Software Engineering"],
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    institution: "Mirpur Cantonment Public School & College",
    location: "Dhaka, Bangladesh",
    period: "2020 – 2022",
    highlights: ["GPA 5.00", "President, Photography Club"],
  },
  {
    degree: "Secondary School Certificate (SSC), Science",
    institution: "Mirpur Cantonment Public School & College",
    location: "Dhaka, Bangladesh",
    period: "2018 – 2020",
    highlights: ["GPA 4.72"],
  },
];

export interface Experience {
  title: string;
  org: string;
  location?: string;
  period: string;
  description: string;
}

export const experience: Experience[] = [
  {
    title: "Video Editor",
    org: "Democracy Desk",
    location: "Gulshan, Dhaka",
    period: "Mar 2026 – Present",
    description:
      "Editing long-form documentary-style projects, managing audio syncing, visual pacing, and collaborative pipelines.",
  },
  {
    title: "Organizational Member (Logistics, Operations & Int'l Relations)",
    org: "UNYSA Bangladesh MUN",
    location: "Dhanmondi, Dhaka",
    period: "Jan 2025 – Present",
    description:
      "Facilitating cross-border outreach, resource management, and event coordination for national youth programs.",
  },
  {
    title: "IoT QA Engineer",
    org: "Inovace Technologies",
    location: "Shahbag, Dhaka",
    period: "Mar 2025 – Sep 2025",
    description:
      "Performed QA testing on Tipsoi (biometric HR platform) prior to enterprise deployment, focusing on functionality and hardware integration.",
  },
  {
    title: "Data Entry Specialist",
    org: "Nation IT Limited",
    location: "Savar, Dhaka",
    period: "Jul 2024 – May 2025",
    description:
      "Managed large-scale data processing operations ensuring high accuracy, database tracking, and formatted reporting.",
  },
  {
    title: "Ambassador",
    org: "Goriber Gadget",
    location: "Bashundhara, Dhaka",
    period: "Jul 2024 – Present",
    description:
      "Engaged directly with customers to demonstrate and promote consumer tech gadgets, leading negotiations and finding tailored solutions.",
  },
  {
    title: "Key Account Manager",
    org: "Markshapers 360",
    location: "Paltan, Dhaka",
    period: "Jul 2022 – Jun 2024",
    description:
      "Acted as primary point of contact for high-value clients, using HubSpot/Salesforce to track account health and bridging communication.",
  },
];

/* ---------------------------------------------------------------------------
 * Skills & tools
 * ------------------------------------------------------------------------- */
export type SkillCategory = "CSE & Technical" | "Creative & Multimedia" | "QA & Analytics" | "Business & Ops";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  // CSE & Technical
  { name: "C", category: "CSE & Technical" },
  { name: "C++", category: "CSE & Technical" },
  { name: "HTML / CSS", category: "CSE & Technical" },
  { name: "JavaScript", category: "CSE & Technical" },
  { name: "Next.js", category: "CSE & Technical" },
  { name: "Internet of Things (IoT)", category: "CSE & Technical" },
  { name: "Git / GitHub", category: "CSE & Technical" },
  { name: "Technical Troubleshooting", category: "CSE & Technical" },

  // Creative & Multimedia
  { name: "Premiere Pro", category: "Creative & Multimedia" },
  { name: "After Effects", category: "Creative & Multimedia" },
  { name: "Photoshop", category: "Creative & Multimedia" },
  { name: "Illustrator", category: "Creative & Multimedia" },
  { name: "Lightroom", category: "Creative & Multimedia" },
  { name: "Blender", category: "Creative & Multimedia" },
  { name: "DaVinci Resolve", category: "Creative & Multimedia" },
  { name: "Color Grading", category: "Creative & Multimedia" },
  { name: "Visual Storytelling", category: "Creative & Multimedia" },
  { name: "Videography", category: "Creative & Multimedia" },

  // QA & Analytics
  { name: "QA & Product Testing", category: "QA & Analytics" },
  { name: "Data Accuracy", category: "QA & Analytics" },
  { name: "Reporting", category: "QA & Analytics" },
  { name: "Analytics", category: "QA & Analytics" },
  { name: "CRM (HubSpot, Salesforce)", category: "QA & Analytics" },
  { name: "MS Excel", category: "QA & Analytics" },

  // Business & Ops
  { name: "Key Account Management", category: "Business & Ops" },
  { name: "Client Relations", category: "Business & Ops" },
  { name: "Social Media Strategy", category: "Business & Ops" },
  { name: "Logistics", category: "Business & Ops" },
  { name: "Resource Coordination", category: "Business & Ops" },
  { name: "Workflow Optimization", category: "Business & Ops" },
];

/* ---------------------------------------------------------------------------
 * Testimonials
 * ------------------------------------------------------------------------- */
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  /** Two-letter initials used for the gradient avatar placeholder. */
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Elham delivered our brand video well ahead of schedule and nailed the tone from the first cut. The colour grade alone made our social engagement jump noticeably. I'd work with him again without hesitation.",
    name: "Nadia Rahman",
    role: "Marketing Director",
    company: "Nexus Creatives BD",
    initials: "NR",
  },
  {
    id: "t2",
    quote:
      "He picked up our QA backlog when we were critically understaffed and had everything documented and regression-tested within the week. Methodical, fast, and zero drama — exactly what a release crunch needs.",
    name: "Tariq Hossain",
    role: "Engineering Lead",
    company: "SoftEdge Systems",
    initials: "TH",
  },
  {
    id: "t3",
    quote:
      "The logo set Elham designed for our rebrand is exactly what we needed — clean geometry, versatile across every format, and with a personality that actually reflects who we are. Exceeded expectations.",
    name: "Sadia Islam",
    role: "Founder",
    company: "Studio Mizan",
    initials: "SI",
  },
  {
    id: "t4",
    quote:
      "Worked with Elham on a university research project involving large data sets and visualisations. He's precise, proactive about surfacing issues early, and communicates clearly at every step.",
    name: "Dr. Karim Uddin",
    role: "Associate Professor",
    company: "UITS",
    initials: "KU",
  },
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
  { label: "Skills & CV", href: "#skills", index: "04" },
  { label: "Testimonials", href: "#testimonials", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];
