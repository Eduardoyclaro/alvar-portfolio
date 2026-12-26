
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Cpu,
  Lightbulb,
  Layers3,
  Workflow,
  Terminal,
  Rocket,
} from "lucide-react";

const specialties = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Creating responsive interfaces and interactive web experiences using modern frontend technologies.",
    technologies: ["React", "Next.js", "JavaScript", "Tailwind CSS"],
  },
  {
    icon: Database,
    title: "Backend & Systems",
    description:
      "Developing functional applications with server-side logic, database integration, and organized data management.",
    technologies: ["PHP", "Node.js", "Python", "MySQL"],
  },
  {
    icon: Cpu,
    title: "IoT & Hardware",
    description:
      "Exploring the connection between software and physical devices through microcontrollers, sensors, and automation.",
    technologies: ["ESP8266", "Arduino", "Raspberry Pi"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Plan",
    description: "Understand the problem and define the goal.",
  },
  {
    number: "02",
    title: "Design",
    description: "Structure the interface and system experience.",
  },
  {
    number: "03",
    title: "Build",
    description: "Turn concepts into functional applications.",
  },
  {
    number: "04",
    title: "Test",
    description: "Identify issues and improve reliability.",
  },
  {
    number: "05",
    title: "Deploy",
    description: "Prepare the solution for real-world use.",
  },
  {
    number: "06",
    title: "Improve",
    description: "Maintain, learn, and make things better.",
  },
];

export default function About() {
  return (
    <section id="about" className="content-section section-container">

      {/* INTRODUCTION */}
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">01 / ABOUT ME</span>

        <h2>
          Getting to know <span>me.</span>
        </h2>

        <p>
          Behind the code, ideas, and technology.
        </p>
      </motion.div>

      {/* DEVELOPER INTRODUCTION */}
      <div className="about-grid">

        <motion.div
          className="about-main"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">THE DEVELOPER</span>

          <h3>
            Turning ideas into <span>digital solutions.</span>
          </h3>

          <p>
            I'm Alvar T. Ladja, an Information Technology student
            focused on web development, software systems, and
            emerging technologies. I enjoy building applications
            that are not only functional but also solve practical
            problems.
          </p>

          <p>
            My development experience comes from working on
            different academic and personal projects, where I've
            explored frontend interfaces, backend systems,
            database management, and hardware integration.
          </p>

          <p>
            I believe development is more than writing code.
            It's about understanding problems, designing solutions,
            experimenting with ideas, and continuously improving
            the final result.
          </p>

          <div className="about-quick-info">
            <div>
              <span>FOCUS</span>
              <strong>Full-Stack Web Development</strong>
            </div>

            <div>
              <span>ALSO EXPLORING</span>
              <strong>IoT · Robotics · Automation</strong>
            </div>

            <div>
              <span>APPROACH</span>
              <strong>Learn · Build · Improve</strong>
            </div>
          </div>
        </motion.div>

        {/* DEVELOPER HIGHLIGHTS */}
        <motion.div
          className="about-stat"
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="stat-box">
            <Code2 size={25} />
            <h3>Developer</h3>
            <p>
              Building modern web applications and interactive interfaces.
            </p>
          </div>

          <div className="stat-box">
            <Layers3 size={25} />
            <h3>System Builder</h3>
            <p>
              Connecting frontend, backend, and databases into useful systems.
            </p>
          </div>

          <div className="stat-box">
            <Cpu size={25} />
            <h3>Technology Explorer</h3>
            <p>
              Experimenting with IoT devices and software-hardware integration.
            </p>
          </div>

          <div className="stat-box">
            <Lightbulb size={25} />
            <h3>Problem Solver</h3>
            <p>
              Finding practical approaches to technical challenges.
            </p>
          </div>
        </motion.div>
      </div>

      {/* SPECIALTIES */}
      <motion.div
        className="about-detail-section"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="about-subheading">
          <span className="eyebrow">WHAT I DO</span>

          <h3>
            Areas of <span>focus.</span>
          </h3>

          <p>
            The technologies and development areas I actively explore.
          </p>
        </div>

        <div className="about-skills-grid">
          {specialties.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="about-skill-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Icon size={27} />

                <h4>{item.title}</h4>

                <p>{item.description}</p>

                <div className="skill-tags">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* DEVELOPMENT WORKFLOW */}
      <motion.div
        className="about-detail-section"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="about-subheading">
          <span className="eyebrow">HOW I WORK</span>

          <h3>
            From concept to <span>creation.</span>
          </h3>

          <p>
            A development approach that helps turn ideas into
            organized, functional, and continuously improving solutions.
          </p>
        </div>

        <div className="about-workflow">
          {workflow.map((step, index) => (
            <motion.div
              className="about-workflow-item"
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="about-workflow-number">
                {step.number}
              </span>

              <h4>{step.title}</h4>

              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* DEVELOPER MINDSET */}
      <motion.div
        className="about-mindset"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="about-mindset-icon">
          <Terminal size={30} />
        </div>

        <div className="about-mindset-content">
          <span className="eyebrow">MY DEVELOPER MINDSET</span>

          <h3>
            Code with purpose. <span>Build with curiosity.</span>
          </h3>

          <p>
            I don't believe learning stops after a project works.
            Every challenge is an opportunity to understand
            technology better, improve my approach, and create
            something more useful.
          </p>
        </div>

        <Rocket className="about-mindset-rocket" size={38} />
      </motion.div>

    </section>
  );
}
