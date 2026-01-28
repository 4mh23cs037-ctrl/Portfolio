import { storage } from "./storage";
import { db } from "./db";
import { projects, skills, experience, education } from "@shared/schema";

export async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await db.insert(projects).values([
      {
        title: "AI Code Assistant",
        description: "A smart coding companion that helps developers write better code faster using advanced LLMs.",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
        techStack: ["React", "TypeScript", "Node.js", "OpenAI"],
        featured: true,
        projectUrl: "https://github.com",
        repoUrl: "https://github.com"
      },
      {
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with real-time inventory management and secure payment processing.",
        imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000",
        techStack: ["Next.js", "Prisma", "Stripe", "Tailwind"],
        featured: true,
        projectUrl: "https://github.com",
        repoUrl: "https://github.com"
      },
      {
        title: "Task Management App",
        description: "Collaborative task manager with real-time updates and team productivity analytics.",
        imageUrl: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000",
        techStack: ["Vue.js", "Firebase", "Pinia"],
        featured: false,
        projectUrl: "https://github.com",
        repoUrl: "https://github.com"
      }
    ]);

    await db.insert(skills).values([
      { name: "React", category: "Frontend", proficiency: 95, icon: "atom" },
      { name: "TypeScript", category: "Frontend", proficiency: 90, icon: "file-code" },
      { name: "Node.js", category: "Backend", proficiency: 85, icon: "server" },
      { name: "PostgreSQL", category: "Backend", proficiency: 80, icon: "database" },
      { name: "Docker", category: "Tools", proficiency: 75, icon: "container" },
      { name: "Git", category: "Tools", proficiency: 90, icon: "git-branch" }
    ]);

    await db.insert(experience).values([
      {
        role: "Senior Full Stack Engineer",
        company: "Tech Innovators Inc.",
        duration: "2023 - Present",
        description: "Leading a team of 5 developers building scalable cloud solutions. Reduced infrastructure costs by 30% through optimization.",
        location: "San Francisco, CA",
        order: 1
      },
      {
        role: "Software Developer",
        company: "Digital Solutions Ltd.",
        duration: "2021 - 2023",
        description: "Developed and maintained multiple client-facing web applications. Implemented automated testing pipeline increasing code coverage to 90%.",
        location: "New York, NY",
        order: 2
      }
    ]);

    await db.insert(education).values([
      {
        degree: "Master of Computer Science",
        institution: "Stanford University",
        year: "2019 - 2021",
        description: "Specialized in Artificial Intelligence and Distributed Systems.",
        order: 1
      },
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of California, Berkeley",
        year: "2015 - 2019",
        description: "Graduated with Honors. President of the Coding Club.",
        order: 2
      }
    ]);
  }
}
