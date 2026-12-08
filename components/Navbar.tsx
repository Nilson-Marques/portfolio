"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const sections = [
  ["notes", "Learning Notes"],
  ["projects", "Labs"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
      setTheme("light");
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  }

  return (
    <header className="site-header">
      <nav className="shell site-nav" aria-label="Main navigation">
        <Link href="/" className="brand"><span aria-hidden="true">NM</span> Nilson Marques</Link>
        <ul>
          {sections.map(([id, label]) => (
            <li key={id}><Link href={`/#${id}`}>{label}</Link></li>
          ))}
        </ul>
        <button type="button" className="theme-toggle" onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        </button>
      </nav>
    </header>
  );
}
