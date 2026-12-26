
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  GraduationCap,
  Sprout,
  Users,
  Bot,
  CheckCircle2,
  Coffee,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "EduTrack",
    category: "WEB APPLICATION",
    description:
      "A student progress monitoring platform for managing grades, attendance, and academic performance.",
    details:
      "EduTrack is designed to help educational institutions organize student academic records in one centralized platform. It aims to simplify grade monitoring, attendance tracking, and student progress reporting.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    features: [
      "Student academic record management",
      "Grade and attendance monitoring",
      "Student progress reports",
      "Centralized data management",
    ],
    icon: GraduationCap,
    symbol: "ED",
    color: "purple",
    status: "Academic Project",
  },
  {
    number: "02",
    name: "Smart Farming",
    category: "INTERNET OF THINGS",
    description:
      "An IoT-based monitoring system that collects environmental and soil condition data.",
    details:
      "The Smart Farming project uses ESP8266 and sensors to monitor soil moisture, temperature, humidity, and air quality. It uses Blynk for displaying sensor information.",
    technologies: ["ESP8266", "Blynk", "DHT11", "MQ135", "Sensors"],
    features: [
      "Soil moisture monitoring",
      "Temperature and humidity monitoring",
      "Air quality monitoring",
      "Wireless sensor data through Blynk",
    ],
    icon: Sprout,
    symbol: "SF",
    color: "green",
    status: "IoT Project",
  },
  {
    number: "03",
    name: "HR Management",
    category: "WEB APPLICATION",
    description:
      "A centralized employee management system with attendance and leave monitoring.",
    details:
      "This system provides an organized way to manage employee information, departments, attendance records, and leave requests through an administrative dashboard.",
    technologies: ["PHP", "MySQL", "XAMPP", "JavaScript"],
    features: [
      "Employee information management",
      "Department management",
      "Attendance monitoring",
      "Leave request management",
    ],
    icon: Users,
    symbol: "HR",
    color: "blue",
    status: "System Development",
  },
  {
    number: "04",
    name: "Teacher Assistant Robot",
    category: "ROBOTICS",
    description:
      "A Raspberry Pi-based humanoid robot concept for interactive educational assistance.",
    details:
      "This robotics concept explores a humanoid assistant using Raspberry Pi, servo motors, and interactive features. Its goal is to demonstrate how robotics can support educational activities.",
    technologies: ["Raspberry Pi", "Python", "SG90", "Electronics"],
    features: [
      "Interactive educational assistance",
      "LCD-based information display",
      "Servo motor movement",
      "Teacher-support features",
    ],
    icon: Bot,
    symbol: "TR",
    color: "orange",
    status: "Robotics Concept",
  },
  {
    number: "05",
    name: "Cafe Management POS",
    category: "WEB APPLICATION & IOT",
    description:
      "A cafe management and QR-based ordering concept connecting table access with cashier operations.",
    details:
      "This project explores a cafe ordering system where each table has a unique QR code for accessing its ordering page. A laptop hosts the PHP and MySQL system through XAMPP, while an ESP8266/NodeMCU serves as a Wi-Fi connectivity bridge between the cashier system and customers.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "XAMPP",
      "ESP8266",
      "NodeMCU",
    ],
    features: [
      "Unique QR code for each cafe table",
      "Table-based customer ordering concept",
      "Centralized laptop-hosted server",
      "ESP8266/NodeMCU Wi-Fi connectivity bridge",
      "Connection between customer access and cashier operations",
    ],
    icon: Coffee,
    symbol: "POS",
    color: "orange",
    status: "In Development",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <section
      id="projects"
      className="content-section section-container"
    >
      <div className="section-heading">
        <span className="eyebrow">03 / SELECTED WORK</span>

        <h2>
          Projects & <span>experiments.</span>
        </h2>

        <p>
          A collection of development projects, experiments,
          and technology concepts.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.button
              type="button"
              key={project.number}
              className="project-card"
              aria-label={`View details for ${project.name}`}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`project-image ${project.color}`}>
                <span>{project.category}</span>

                <ArrowUpRight
                  size={22}
                  className="project-arrow"
                />

                <div className="project-art">
                  <Icon size={65} strokeWidth={1.2} />
                  <strong>{project.symbol}</strong>
                </div>

                <div className="project-image-bottom">
                  PROJECT {project.number}
                </div>
              </div>

              <div className="project-info">
                <span className="eyebrow">
                  {project.status}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="skill-tags">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-view">
                  View Project Details <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <span className="eyebrow">
                PROJECT {selectedProject.number} /{" "}
                {selectedProject.category}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.name}
              </h2>

              <p className="modal-description">
                {selectedProject.details}
              </p>

              <h4>KEY FEATURES</h4>

              <div className="project-features">
                {selectedProject.features.map((feature) => (
                  <div className="project-feature" key={feature}>
                    <CheckCircle2 size={17} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <h4>TECHNOLOGIES USED</h4>

              <div className="skill-tags">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="modal-status">
                <span>Status</span>
                <strong>{selectedProject.status}</strong>
              </div>

              <p className="modal-note">
                Project preview and source code links can be
                added when available.
              </p>

              <button
                className="primary-button modal-done"
                onClick={() => setSelectedProject(null)}
              >
                Close Details <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
