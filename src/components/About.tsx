
"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="content-section section-container">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">01 / ABOUT ME</span>
        <h2>Getting to know <span>me.</span></h2>
        <p>A little introduction about my journey in technology.</p>
      </motion.div>

      <div className="about-grid">

        <div className="about-main">
          <p>
            I'm Alvar T. Ladja, an Information Technology student
            passionate about building useful digital solutions.
          </p>

          <p>
            My interests include web development, system development,
            robotics, and exploring how technology can solve
            real-world problems.
          </p>

          <p>
            I enjoy learning new technologies, experimenting with
            ideas, and turning concepts into working projects.
          </p>
        </div>

        <div className="about-stat">

          <div className="stat-box">
            <GraduationCap size={25} />
            <h3>IT Student</h3>
            <p>Building knowledge through education and projects.</p>
          </div>

          <div className="stat-box">
            <Code2 size={25} />
            <h3>Developer</h3>
            <p>Interested in web and software development.</p>
          </div>

          <div className="stat-box">
            <Lightbulb size={25} />
            <h3>Innovator</h3>
            <p>Exploring practical technology solutions.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
