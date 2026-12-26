
"use client";

import HeroScene from "./HeroScene";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  Mail,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero section-container">
      <div className="hero-content">

        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="status-dot" />
          IT STUDENT · ASPIRING DEVELOPER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Building digital
          <br />
          experiences with
          <br />
          <span>purpose.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hi, I'm <strong>Alvar T. Ladja.</strong> An IT student
          passionate about web development, robotics, and
          innovative technology solutions.
        </motion.p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </a>

           <a
            href="mailto:https://gmailcom"
           className="secondary-button"
              >
                <Mail size={18} />
                Contact Me
              </a>

          <a
            href="/alvar_taulani_ladja_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            <FileText size={18} />
            View My CV
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Eduardoyclaro?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/ladja-alvar-t-3081842a8/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://www.facebook.com/alvar.ladja.5"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>

          <a
            href="https://www.instagram.com/alvarladja12/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>

          <span>CONNECT WITH ME</span>
        </div>

      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="visual-glow" />

        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <HeroScene />

        <div className="workflow-card workflow-code">
          <span className="workflow-number">08 / DEVELOPMENT</span>
          <div className="workflow-content">
            <span className="workflow-icon">&lt;/&gt;</span>
            <div>
              <strong>Code</strong>
              <small>Bring ideas to life</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-innovation">
          <span className="workflow-number">09 / CREATIVITY</span>
          <div className="workflow-content">
            <span className="workflow-icon">✦</span>
            <div>
              <strong>Innovation</strong>
              <small>Think beyond limits</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-plan">
          <span className="workflow-number">01 / DISCOVER</span>
          <div className="workflow-content">
            <span className="workflow-icon">⌕</span>
            <div>
              <strong>Plan</strong>
              <small>Define the vision</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-build">
          <span className="workflow-number">02 / CREATE</span>
          <div className="workflow-content">
            <span className="workflow-icon">⌘</span>
            <div>
              <strong>Build</strong>
              <small>Turn ideas into code</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-test">
          <span className="workflow-number">03 / VALIDATE</span>
          <div className="workflow-content">
            <span className="workflow-icon">✓</span>
            <div>
              <strong>Test</strong>
              <small>Find and fix issues</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-protect">
          <span className="workflow-number">04 / SECURITY</span>
          <div className="workflow-content">
            <span className="workflow-icon">◇</span>
            <div>
              <strong>Protect</strong>
              <small>Keep systems secure</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-deploy">
          <span className="workflow-number">05 / LAUNCH</span>
          <div className="workflow-content">
            <span className="workflow-icon">↗</span>
            <div>
              <strong>Deploy</strong>
              <small>Ship the experience</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-design">
          <span className="workflow-number">02 / ARCHITECTURE</span>
          <div className="workflow-content">
            <span className="workflow-icon">◈</span>
            <div>
              <strong>Design</strong>
              <small>Shape the experience</small>
            </div>
          </div>
        </div>

        <div className="workflow-card workflow-maintain">
          <span className="workflow-number">07 / EVOLVE</span>
          <div className="workflow-content">
            <span className="workflow-icon">⟳</span>
            <div>
              <strong>Maintain</strong>
              <small>Improve continuously</small>
            </div>
          </div>
        </div>

      </motion.div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>

    </section>
  );
}
