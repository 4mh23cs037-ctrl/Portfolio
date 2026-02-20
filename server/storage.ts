import { db } from "./db";
import {
  projects, skills, experience, education, contactMessages,
  type Project, type Skill, type Experience, type Education, type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { desc, asc } from "drizzle-orm";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getSkills(): Promise<Skill[]>;
  getExperience(): Promise<Experience[]>;
  getEducation(): Promise<Education[]>;
  createContactMessage(message: InsertContactMessage): Promise<void>;
}

export class MemStorage implements IStorage {
  private projects: Project[];
  private skills: Skill[];
  private experience: Experience[];
  private education: Education[];
  private contactMessages: ContactMessage[];
  private currentId: number;

  constructor() {
    this.projects = [
      {
        id: 1,
        title: "Campus placement portal",
        description: "A comprehensive platform for managing campus recruitment, student profiles, and company drives.",
        imageUrl: "/placement-portal.png",
        projectUrl: "http://campusportal.infinityfreeapp.com",
        repoUrl: "#",
        techStack: ["React", "Express", "PostgreSQL", "Tailwind CSS"],
        featured: true,
        createdAt: new Date()
      },
      {
        id: 2,
        title: "Library management system",
        description: "An efficient system for tracking books, member registrations, and automated borrowing workflows.",
        imageUrl: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2532",
        projectUrl: "http://phplms.infinityfreeapp.com",
        repoUrl: "#",
        techStack: ["Node.js", "Express", "PostgreSQL", "React"],
        featured: true,
        createdAt: new Date()
      }
    ];
    this.skills = [
      { id: 1, name: "HTML", category: "Frontend", proficiency: 98, icon: "Code" },
      { id: 2, name: "CSS", category: "Frontend", proficiency: 95, icon: "Palette" },
      { id: 3, name: "PHP", category: "Backend", proficiency: 85, icon: "Server" },
      { id: 4, name: "Python", category: "Backend", proficiency: 90, icon: "FileCode" }
    ];
    this.experience = [
      {
        id: 1,
        role: "Web Application Developer",
        company: "Campus Placement Portal",
        duration: "Mini Project",
        description: "Designed a web portal for managing student placements.\nImplemented student registration, job listings, and application tracking.\nTechnologies used: HTML, CSS, JavaScript, basic backend concepts.",
        location: "Academic Project",
        order: 1
      },
      {
        id: 2,
        role: "Scholar",
        company: "Certifications & Online Courses",
        duration: "2023-2024",
        description: "• Cyber security technologies (Coursera)\n• Java boot camp\n• Hackverse",
        location: "Online",
        order: 2
      }
    ];
    this.education = [
      {
        id: 1,
        degree: "B.E in Computer Science and Engineering",
        institution: "MYSURU",
        year: "2023 - 2027",
        description: "Focusing on core engineering principles and computer science fundamentals.",
        order: 1
      }
    ];
    this.contactMessages = [];
    this.currentId = 100;
  }

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getSkills(): Promise<Skill[]> {
    return this.skills;
  }

  async getExperience(): Promise<Experience[]> {
    return this.experience;
  }

  async getEducation(): Promise<Education[]> {
    return this.education;
  }

  async createContactMessage(message: InsertContactMessage): Promise<void> {
    const newMessage = { ...message, id: this.currentId++, createdAt: new Date() } as ContactMessage;
    this.contactMessages.push(newMessage);
  }
}

export const storage = new MemStorage();
