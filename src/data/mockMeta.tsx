import { SiInstagram, SiGithub, SiTiktok, SiReact, SiTailwindcss, SiAstro, SiPhp, SiTypescript, SiJavascript, SiGraphql, SiMysql, SiArchlinux, SiNeovim, SiWordpress, SiNetlify, SiNotion } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa"
import { BookOpen, Compass, Dumbbell, FlaskConical, Music, Terminal } from "lucide-react";
import type { Experience, HobbyItem, Project } from "@/types/common";
export const socialLinksData = [
    {
        label: "instagram",
        href: "https://instagram.com/yanuar.avs96",
        icon: SiInstagram
    },
    {
        label: "github",
        href: "https://github.com/advsyanuar",
        icon: SiGithub
    },
    {
        label: "linkedin",
        href: "https://www.linkedin.com/in/yanuar-adinagoro",
        icon: FaLinkedin
    },
    {
        label: "tikTok",
        href: "https://tiktok.com/yanuar.avs96",
        icon: SiTiktok
    }
];

export const personalData = {
    photo: "",
    fullname: "Yanuar Adinagoro Vishnu Saputro",
    employmentStatus: "open",
    position: "Software Developer",
    gender: "male",
    birthday: "January, 1996",
    location: "Malang, East Java",
    nationality: "Indonesia",
    summary: "Software Developer/Engineer with 5+ years of experiences building scalable systems with focus on user experiences while being on a team. Professional team player, tinkerer, and eager to explore and experiment",
    totalExperiences: 5,
    cvLink: "",
    contact: {
        email: "adinagyanuar@gmail.com",
        phone: "+6281249030315"
    }
}

export const techStackData = [
    {
        icon: <SiReact size={32} />, 
        color: 'blue', 
        label: 'react'
    },
    {
        icon: <SiTailwindcss size={32} />, 
        color: 'teal', 
        label: 'tailwindcss'
    },
    {
        icon: <SiAstro size={32} />, 
        color: 'black', 
        label: 'astro'
    },
    {
        icon: <SiPhp size={32} />, 
        color: 'purple', 
        label: 'PHP'
    },
    {
        icon: <SiTypescript size={32} />, 
        color: 'blue', 
        label: 'typescript'
    },
    {
        icon: <SiJavascript size={32} />, 
        color: 'yellow', 
        label: 'javascript'
    },
    {
        icon: <SiMysql size={32} />, 
        color: 'indgo', 
        label: 'MySQL'
    }
];

export const toolsUsedData = [
    {
        icon: <SiArchlinux size={32} />, 
        color: 'blue', 
        label: 'Arch Linux'
    },
    {
        icon: <SiNeovim size={32} />, 
        color: 'green', 
        label: 'neovim'
    },
    {
        icon: <Terminal size={32} />, 
        color: 'black', 
        label: 'opencode'
    },
    {
        icon: <SiWordpress size={32} />, 
        color: 'teal', 
        label: 'wordpress'
    },
    {
        icon: <SiNetlify size={32} />, 
        color: 'teal', 
        label: 'netlify'
    },
    {
        icon: <SiNotion size={32} />, 
        color: 'black', 
        label: 'notion'
    },
];

export const projectsData: Project[] = [
    {
      title: "Militan Company Pyro Crafter E-commerce",
      description: "Redesign the outdated design and add checkout functionality for Militan Company pyro crafter company based in Malang, East Java.",
      tags: ["React", "Astro", "WordPress", "WooCommerce"],
    },
    {
      title: "Filo Coffee Roaster Digital Ecosystem",
      description: "Building E-Commerce, POS and Web menu for Filo Coffee Roaster, a cafe run by family based in Malang East Java.",
      tags: ["React", "Astro", "WordPress", "WooCommerce", "Tauri"],
    },
    {
      title: "Personal Portfolio Website",
      description: "Simple and Minimalist portfolio website for myself using Bento UI design.",
      tags: ["React", "Astro", "Netlify"],
      isCurrent: true,
    },
  ];

  export const experiencesData: Experience[] = [
    {
      id: "1",
      role: "Technology Specialist",
      company: "PT Berca Hardayaperkasa",
      type: "Full Time",
      workMode: "Hybrid",
      startDate: "March 2024",
      endDate: "January 2026",
      description:
        "Led technology initiatives, provided technical expertise for enterprise solutions, and drove architectural decisions across multiple projects.",
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
      achievements: [
        "Delivered enterprise-scale projects on schedule while maintaining high quality standards",
        "Improved system performance by 40% through architectural optimizations",
        "Mentored junior developers and established coding best practices across the team",
      ],
    },
    {
      id: "2",
      role: "Junior Software Engineer",
      company: "Nusantara Duta Solusindo",
      type: "Contract",
      workMode: "Hybrid",
      startDate: "December 2019",
      endDate: "November 2023",
      description:
        "Developed and maintained web applications for diverse clients across various industries, focusing on full-stack development.",
      technologies: ["JavaScript", "PHP", "Laravel", "MySQL", "Git", "REST APIs"],
      achievements: [
        "Built and deployed 5+ production applications serving thousands of users",
        "Reduced bug rate by 30% through comprehensive testing and code reviews",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
    },
  ];
  export const hobbiesData: HobbyItem[] = [
    {
      name: "Music",
      icon: <Music size={22} />,
      imageUrl:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop&auto=format",
    },
    {
      name: "Reading",
      icon: <BookOpen size={22} />,
      imageUrl:
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop&auto=format",
    },
    {
      name: "Workout",
      icon: <Dumbbell size={22} />,
      imageUrl:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&auto=format",
    },
    {
      name: "Experiment",
      icon: <FlaskConical size={22} />,
      imageUrl:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop&auto=format",
    },
    {
      name: "Exploring",
      icon: <Compass size={22} />,
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format",
    },
  ]
  