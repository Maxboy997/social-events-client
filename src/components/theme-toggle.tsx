"use client";

import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";


const LIGHT = "forhumanity";
const DARK = "forhumanity-dark";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);


  useEffect(() => {
  const saved = localStorage.getItem("theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setIsDark(saved ? saved === DARK : systemDark);
}, []);

  function toggleTheme() {
    const nextTheme = isDark ? LIGHT : DARK;
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    setIsDark(!isDark);
  }

  return (
    <button onClick={toggleTheme} className="btn btn-ghost btn-circle" aria-label="Switch color theme">
  {isDark ? <FaSun /> : <FaMoon />}
</button>
  );
}