import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { ArrowDown, Code, ExternalLink, Github, Mail, Send, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema } from "@shared/schema";
import type { InsertContactMessage } from "@shared/schema";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

import {
  useProjects,
  useSkills,
  useExperience,
  useEducation,
  useContact
} from "@/hooks/use-portfolio";

// --- HERO SECTION ---
function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background pt-20">
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center gap-6">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <div className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
              <span className="text-sm md:text-base font-mono text-primary font-medium tracking-wide">
                Computer Science Engineering Student | Aspiring Software Engineer
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight tracking-tight mt-4"
          >
            Hello, I am <br />
            <span className="text-gradient-accent">Dhanushree GM</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl text-white font-bold"
          >
            A CSE student and aspiring software engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light mt-2"
          >
            Passionate CSE student skilled in HTML, CSS, PHP and Python. Focused on
            solving real world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <ScrollLink to="projects" smooth={true} offset={-100} duration={500}>
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 font-bold">
                View Work <span className="ml-2">→</span>
              </Button>
            </ScrollLink>
            <a href="/resume.jpg" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5 text-white font-bold">
                Download CV <span className="ml-2">↓</span>
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ScrollLink to="about" smooth={true} offset={-100} duration={500} className="cursor-pointer text-muted-foreground hover:text-white transition-colors">
          <ArrowDown className="w-6 h-6" />
        </ScrollLink>
      </motion.div>
    </section>
  );
}

// --- ABOUT SECTION ---
function About() {
  return (
    <section id="about" className="py-24 bg-secondary/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Scenic mountain landscape from Unsplash */}
            <div className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
              <img
                src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=800&q=80"
                alt="Workspace"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading title="About Me" subtitle="Who I Am" alignment="left" />
            <div className="space-y-6 text-muted-foreground">
              <p>
                I am an engineering student with a strong interest in learning new technologies and problem-solving. I enjoy understanding concepts practically and improving my technical skills through projects and coding.
              </p>
              <p>
                I am a quick learner, hardworking, and always motivated to enhance my knowledge in the field of engineering. My goal is to build a successful career and contribute positively to society through technology.
              </p>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- EXPERIENCE SECTION ---
function Experience() {
  const { data: experiences, isLoading } = useExperience();

  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience" subtitle="My Journey" />

        <div className="relative border-l border-white/10 ml-4 md:ml-0 pl-8 md:pl-0">
          {/* Campus Placement Portal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12 relative"
          >
            <span className="absolute -left-[41px] md:left-1/2 md:-ml-[9px] top-0 h-4 w-4 rounded-full bg-accent border-4 border-background z-10" />
            <div className="flex flex-col md:flex-row gap-8 md:flex-row-reverse">
              <div className="flex-1 md:w-1/2" />
              <div className="flex-1 md:w-1/2 md:px-8">
                <Card className="glass-card hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="border-primary/50 text-primary">Mini Project</Badge>
                      <span className="text-xs text-muted-foreground font-mono">Academic Project</span>
                    </div>
                    <CardTitle className="text-xl text-white">Web Application Developer</CardTitle>
                    <CardDescription className="text-accent">Campus Placement Portal</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
                      Designed a web portal for managing student placements.{"\n"}
                      Implemented student registration, job listings, and application tracking.{"\n"}
                      Technologies used: HTML, CSS, JavaScript, basic backend concepts.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12 relative"
          >
            <span className="absolute -left-[41px] md:left-1/2 md:-ml-[9px] top-0 h-4 w-4 rounded-full bg-accent border-4 border-background z-10" />
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 md:w-1/2" />
              <div className="flex-1 md:w-1/2 md:px-8">
                <Card className="glass-card hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="border-primary/50 text-primary">2023-2024</Badge>
                      <span className="text-xs text-muted-foreground font-mono">Certificates</span>
                    </div>
                    <CardTitle className="text-xl text-white">Certifications & Online Courses</CardTitle>
                    <CardDescription className="text-accent">Scholar</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-muted-foreground text-sm leading-relaxed">
                      <ul className="list-disc list-inside space-y-1">
                        <li>Cyber security technologies (Coursera)</li>
                        <li>Java boot camp</li>
                        <li>Hackverse</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- SKILLS SECTION ---
function Skills() {
  const skillCats = [
    {
      category: "Frontend",
      skills: [
        { name: "HTML", proficiency: 98 },
        { name: "CSS", proficiency: 95 }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "PHP", proficiency: 85 },
        { name: "Python", proficiency: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills & Tech" subtitle="My Toolkit" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skillCats.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 glow-hover"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Code className="w-5 h-5 text-accent" />
                {cat.category}
              </h3>
              <div className="space-y-6">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-muted-foreground">{skill.name}</span>
                      <span className="text-xs font-mono text-accent">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5">
                      <motion.div
                        className="bg-primary h-1.5 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- PROJECTS SECTION ---
function Projects() {
  const { data: projects, isLoading } = useProjects();

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Projects" subtitle="My Work" />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-96 w-full bg-white/5 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden glass-card border-none"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 bg-white/10 rounded-full hover:bg-primary hover:text-white transition-colors backdrop-blur-sm"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 bg-white/10 rounded-full hover:bg-primary hover:text-white transition-colors backdrop-blur-sm"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack?.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-white/5 hover:bg-white/10 text-xs font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// --- EDUCATION SECTION ---
function Education() {
  const { data: education, isLoading } = useEducation();

  return (
    <section id="education" className="py-24 bg-secondary/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Education" subtitle="Academic Background" />

        <div className="space-y-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map(i => <Skeleton key={i} className="h-32 w-full bg-white/5 rounded-xl" />)}
            </div>
          ) : (
            education?.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/5 hover:border-accent/30 transition-colors"
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <Badge variant="outline" className="text-accent border-accent/20 px-3 py-1">
                    {edu.year}
                  </Badge>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}


// --- CONTACT SECTION ---
function Contact() {
  const { mutate: sendMessage, isPending } = useContact();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  function onSubmit(data: InsertContactMessage) {
    sendMessage(data, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Get In Touch" subtitle="Let's Work Together" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white">Have a project in mind?</h3>
            <p className="text-muted-foreground text-lg">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-full text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email me at</p>
                  <a href="mailto:dhanudhanushreegm@gmail.com" className="text-white font-medium hover:text-primary transition-colors">dhanudhanushreegm@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-full text-accent">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Check my code</p>
                  <a href="https://github.com/DhanushreeGM" target="_blank" rel="noreferrer" className="text-white font-medium hover:text-primary transition-colors">github.com/DhanushreeGM</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="glass-card p-8 rounded-2xl space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Name</label>
                <Input
                  {...form.register("name")}
                  className="bg-background/50 border-white/10 focus:border-primary/50 text-white placeholder:text-muted-foreground/50 h-12"
                  placeholder="John Doe"
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Email</label>
                <Input
                  {...form.register("email")}
                  type="email"
                  className="bg-background/50 border-white/10 focus:border-primary/50 text-white placeholder:text-muted-foreground/50 h-12"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Message</label>
                <Textarea
                  {...form.register("message")}
                  className="bg-background/50 border-white/10 focus:border-primary/50 text-white placeholder:text-muted-foreground/50 min-h-[120px] resize-none"
                  placeholder="Tell me about your project..."
                />
                {form.formState.errors.message && (
                  <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25"
              >
                {isPending ? (
                  "Sending..."
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-accent/30 text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
