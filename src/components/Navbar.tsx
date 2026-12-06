
"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      let current = "#home";

      links.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const top = section.getBoundingClientRect().top;

          if (top <= 180) {
            current = link.href;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="navbar">
      <a
        href="#home"
        className="logo"
        onClick={() => setOpen(false)}
      >
        ALVAR<span>.</span>
      </a>

      <nav className={`nav-links ${open ? "mobile-open" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={active === link.href ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <ThemeToggle />

        <a
          href="#contact"
          className="nav-contact"
          onClick={() => setOpen(false)}
        >
          Let's Talk ↗
        </a>

        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
