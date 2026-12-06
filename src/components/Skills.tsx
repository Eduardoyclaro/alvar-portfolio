
"use client";

import { motion } from "framer-motion";
import { Code, Database, Cpu, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code,
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: ["PHP", "MySQL", "Node.js", "REST APIs"],
  },
  {
    title: "Hardware & IoT",
    icon: Cpu,
    skills: ["Arduino", "ESP8266", "Raspberry Pi", "Sensors", "Robotics"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["VS Code", "Git", "GitHub", "XAMPP", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section section-container">

      <div className="section-heading">
        <span className="eyebrow">02 / MY EXPERTISE</span>
        <h2>Technologies I <span>explore.</span></h2>
        <p>Tools and technologies I use or am currently learning.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              className="skill-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="skill-number">0{index + 1}</span>

              <Icon size={28} />

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
