"use client";

import { useEffect, useState } from "react";

const LIGHT = "forhumanity";
const DARK = "forhumanity-dark";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);


  useEffect(() => {
    setIsDark(localStorage.getItem("theme") === DARK);
  }, []);

  function toggleTheme() {
    const nextTheme = isDark ? LIGHT : DARK;
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    setIsDark(!isDark);
  }

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-sm"
      aria-label="Switch color theme"
    >
      {isDark ? "Light mode" : "Dark mode"}
    </button>
  );
}