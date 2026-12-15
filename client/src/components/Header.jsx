import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Brand from "./Brand.jsx";
import { courses, navLinks } from "../data/siteData.js";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <div className="topline">
        <span>Hands-on digital skill training</span>
        <span className="topline-dot" /> <span>Jodhpur, Rajasthan</span>
        <Link to="/workshop">
          Join a free workshop <ArrowUpRight size={13} />
        </Link>
      </div>
      <header className="site-header">
        <div className="header-inner container">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.slice(0, 1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="nav-course-wrap">
              <details className="nav-course-menu">
                <summary
                  className={`nav-link${location.pathname.startsWith("/courses") ? " active" : ""}`}
                >
                  Courses <ChevronDown size={14} />
                </summary>
                <div className="course-dropdown">
                  <div className="dropdown-heading">
                    <span className="eyebrow">Find your starting point</span>
                    <Link to="/courses">
                      All courses <ArrowUpRight size={14} />
                    </Link>
                  </div>
                  {courses.map((course) => (
                    <Link
                      to={`/courses/${course.slug}`}
                      className="dropdown-course"
                      key={course.slug}
                    >
                      <span className="dropdown-dot" />
                      <span>
                        <b>{course.title}</b>
                        <small>
                          {course.duration} · {course.category}
                        </small>
                      </span>
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
              </details>
            </div>
            {navLinks.slice(2).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <Link to="/contact" className="header-advisor">
              Talk to advisor
            </Link>
            <Link to="/workshop" className="button button-small button-gold">
              Free workshop <ArrowUpRight size={15} />
            </Link>
          </div>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <div
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? " open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `mobile-nav-link${isActive ? " active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-course-links">
              <span className="eyebrow">Explore programs</span>
              {courses.map((course) => (
                <Link key={course.slug} to={`/courses/${course.slug}`}>
                  {course.title}
                  <span>{course.duration}</span>
                </Link>
              ))}
            </div>
            <div className="mobile-ctas">
              <Link to="/workshop" className="button button-gold">
                Join free workshop <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="button button-outline">
                Talk to an advisor
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
