import { Briefcase, Building2, CalendarDays } from "lucide-react";
import React from "react";
import {
  SiHtml5, 
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiClerk,
  SiJsonwebtokens,
  SiFastify,
} from "react-icons/si";

import {
  SiVercel,
  SiNetlify,
  SiRender,
  SiCloudinary,
} from "react-icons/si";

import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { DiCss3 } from "react-icons/di"; // For CSS3

function Experience() {
  const skillCategories = [
    {
      id: 1,
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: SiHtml5, color: "#E34F26" }, 
        { name: "CSS3", icon: DiCss3, color: "#1572B6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      ],
    },
    {
      id: 2,
      title: "Backend",
      skills: [
        { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
        { name: "Express.js", icon: SiExpress, color: "#ffffff" },
        { name: "REST APIs", icon: TbApi, color: "#06B6D4" },
        { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
        { name: "Clerk", icon: SiClerk, color: "#6C47FF" },
        { name: "Fastify", icon: SiFastify, color: "#000000" }, // Using Node.js icon for Fastify
      ],
    },
    {
      id: 3,
      title: "Database",
      skills: [
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      ],
    },
    {
      id: 4,
      title: "Tools",
      skills: [
        { name: "Git", icon: SiGit, color: "#F05032" },
        { name: "GitHub", icon: SiGithub, color: "#ffffff" },
        { name: "Postman", icon: SiPostman, color: "#FF6C37" },
        { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      ],
    },
    {
      id: 5,
      title: "Cloud & Deployment",
      icon: SiVercel,
      skills: [
        {
          name: "Vercel",
          icon: SiVercel,
          color: "#ffffff",
        },
        {
          name: "Netlify",
          icon: SiNetlify,
          color: "#00C7B7",
        },
        {
          name: "Render",
          icon: SiRender,
          color: "#46E3B7",
        },
        {
          name: "Cloudinary",
          icon: SiCloudinary,
          color: "#3448C5",
        },
      ],
    }
  ];

  const experiences = [
    {
      id: 1,
      role: "Software Development Intern",
      company: "Vtricks Technologies",
      date: "Nov 2025 – Present",
      technologies: [
        "React.js",
        "Next.js",
        "Node.js",
        "MongoDB",
        "TypeScript",
      ],
      highlights: [
        "Developed scalable full-stack web applications.",
        "Built reusable UI component libraries.",
        "Integrated REST APIs and Clerk Authentication.",
        "Implemented booking workflows and payment gateways.",
      ],
    },
    {
      id: 2,
      role: "Web Development Intern",
      company: "Prinston Smart Engineers",
      date: "Feb 2025 – Mar 2025",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      highlights: [
        "Developed responsive MERN applications.",
        "Integrated frontend with backend APIs.",
        "Improved application performance.",
        "Resolved production issues through debugging.",
      ],
    },
  ];

  // Helper function to get category icon
  const getCategoryIcon = (title) => {
    const icons = {
      "Frontend": "🎨",
      "Backend": "⚙️",
      "Database": "🗄️",
      "Tools": "🛠️"
    };
    return icons[title] || "📚";
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 text-white"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid gap-20 lg:grid-cols-2">
          {/* LEFT COLUMN */}
          <div data-aos="fade-right" data-aos-duration="900">
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-[5px] text-primary">
                MY STACK
              </span>
              <h2 className="mt-2 text-5xl font-black leading-tight">
                Technical <span className="text-primary">Expertise</span>
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
            </div>

            <div className="space-y-8">
              {skillCategories.map((category) => {
                return (
                  <div
                    key={category.id}
                    className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#111827] to-[#1E293B] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-[0_25px_60px_rgba(6,182,212,.18)]"
                  >
                    {/* Glow */}
                    <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl" />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5" />

                    <div className="relative flex items-center gap-3 mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-cyan-500/20 group-hover:scale-110">
                        <div className="text-2xl text-primary transition-transform duration-300 group-hover:rotate-6">
                          {getCategoryIcon(category.title)}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-cyan-300">
                        {category.title}
                      </h3>
                    </div>

                    <div className="relative flex flex-wrap gap-3">
                      {category.skills.map((skill) => {
                        const Icon = skill.icon;
                        // Check if Icon is defined
                        if (!Icon) {
                          console.warn(`Icon not found for ${skill.name}`);
                          return null;
                        }
                        return (
                          <div
                            key={skill.name}
                            className="group/skill relative flex items-center gap-3 overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-[#111d33] hover:shadow-[0_15px_35px_rgba(6,182,212,.18)]"
                          >
                            <div className="absolute inset-0 opacity-0 transition-all duration-300 group-hover/skill:opacity-100 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />
                            <Icon
                              size={22}
                              style={{ color: skill.color }}
                              className="relative z-10 transition-all duration-300 group-hover/skill:scale-125 group-hover/skill:rotate-6"
                            />
                            <span className="relative z-10 text-sm font-medium transition-colors duration-300 group-hover/skill:text-cyan-300">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div data-aos="fade-left" data-aos-duration="900" className="relative">
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-[5px] text-primary">
                PROFESSIONAL JOURNEY
              </span>
              <h2 className="mt-2 text-5xl font-black leading-tight">
                Work <span className="text-primary">Experience</span>
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-cyan-500/60 to-transparent" />

              <div className="space-y-10">
                {experiences.map((exp, index) => (
                  <div
                    key={exp.id}
                    className="relative pl-16"
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#0F172A] shadow-[0_0_20px_rgba(6,182,212,.35)]">
                      <div className="absolute inset-0 rounded-full bg-cyan-400/20 animate-ping" />
                      <Briefcase size={18} className="relative z-10 text-cyan-400" />
                    </div>

                    {/* Experience Card */}
                    <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#111827] to-[#1E293B] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_25px_50px_rgba(6,182,212,.18)]">
                      <h3 className="text-2xl font-bold">{exp.role}</h3>
                      <div className="mt-3 flex flex-wrap gap-5 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Building2 size={16} className="text-primary" />
                          {exp.company}
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-primary" />
                          {exp.date}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="cursor-default rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-sm text-cyan-300 transition duration-300 hover:bg-cyan-400 hover:text-black"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Highlights */}
                      <ul className="mt-6 space-y-4">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex gap-3 text-gray-300">
                            <div className="mt-2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#06b6d4]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="mt-10 rounded-[28px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6 backdrop-blur-xl">
              <p className="text-lg italic leading-8 text-gray-300">
                "Clean code, scalable architecture, and intuitive user
                experiences are at the heart of every project I build."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Decorations */}
      <div className="pointer-events-none absolute right-24 top-36 h-5 w-5 animate-bounce rounded-full bg-cyan-400/30 blur-sm" />
      <div className="pointer-events-none absolute bottom-24 left-20 h-3 w-3 animate-pulse rounded-full bg-blue-400/40" />
    </section>
  );
}

export default Experience;