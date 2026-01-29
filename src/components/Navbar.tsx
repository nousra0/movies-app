"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { FormEvent, useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV Series" },
] as const;

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    if (sidebarOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [sidebarOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      closeSidebar();
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark app-navbar sticky-top">
        <div className="container">
          <Link className="navbar-brand" href="/" onClick={closeSidebar}>
            Cine<span>Verse</span>
          </Link>
          <button
            className="navbar-toggler border-0 d-lg-none"
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-expanded={sidebarOpen}
            aria-label="Open menu"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse d-none d-lg-flex" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href} className="nav-item">
                  <Link
                    className={`nav-link ${pathname === href ? "active" : ""}`}
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <form className="d-flex gap-2" role="search" onSubmit={handleSearch}>
              <input
                className="form-control"
                type="search"
                placeholder="Search movies & series…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search"
              />
              <button className="btn btn-search" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Mobile sidebar */}
      <div
        className={`nav-sidebar-overlay ${sidebarOpen ? "nav-sidebar-overlay--open" : ""}`}
        onClick={closeSidebar}
        onKeyDown={(e) => e.key === "Escape" && closeSidebar()}
        role="button"
        tabIndex={sidebarOpen ? 0 : -1}
        aria-label="Close menu"
        aria-hidden={!sidebarOpen}
      />
      <aside
        className={`nav-sidebar d-lg-none ${sidebarOpen ? "nav-sidebar--open" : ""}`}
        aria-label="Main navigation"
        aria-hidden={!sidebarOpen}
      >
        <div className="nav-sidebar__header">
          <span className="nav-sidebar__title font-display">Menu</span>
          <button
            type="button"
            className="nav-sidebar__close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <span aria-hidden>×</span>
          </button>
        </div>
        <nav className="nav-sidebar__nav">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`nav-sidebar__link ${pathname === href ? "nav-sidebar__link--active" : ""}`}
              onClick={closeSidebar}
            >
              {label}
            </Link>
          ))}
        </nav>
        <form className="nav-sidebar__search" role="search" onSubmit={handleSearch}>
          <input
            className="form-control"
            type="search"
            placeholder="Search movies & series…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search"
          />
          <button className="btn btn-search w-100" type="submit">
            Search
          </button>
        </form>
      </aside>
    </>
  );
}
