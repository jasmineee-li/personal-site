"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import "./SiteHeader.css";

const navLinks = [
  { href: "/", label: "home" },
  { href: "/work", label: "work" },
  { href: "/resume", label: "resume" },
];

const SiteHeader = () => {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Read initial theme from document (set by blocking script in layout)
    if (document.documentElement.getAttribute("data-theme") === "dark") {
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <header className="site-header">
      <Link href="/" className="site-header-name">
        Jasmine Li
      </Link>
      <nav className="site-header-nav" aria-label="Main">
        {navLinks.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`site-header-link ${active ? "active" : ""}`}
            >
              {link.label}
            </Link>
          );
        })}
        <button
          type="button"
          className="site-header-link site-header-theme"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          <svg
            className="site-header-theme-icon"
            viewBox="0 0 16 16"
            width="13"
            height="13"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 1.5a6.5 6.5 0 0 0 0 13z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default SiteHeader;
