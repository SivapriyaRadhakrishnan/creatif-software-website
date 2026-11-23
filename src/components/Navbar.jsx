import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { services } from "../data/services";
import { NAV_ICONS } from "../config/icons";
import MiniVisual from "./mockups/MiniVisuals";

// Routes whose hero is dark: start with the solid glass navbar so the logo stays legible.
const DARK_HERO_ROUTES = ["/services/erp"];

const links = [
  { to: "/", label: "Home", end: true, icon: NAV_ICONS.home },
  { to: "/about", label: "About", icon: NAV_ICONS.about },
  { label: "Services", dropdown: true, icon: NAV_ICONS.services },
  { to: "/contact", label: "Contact", icon: NAV_ICONS.contact },
];

// Space kept between the open dropdown and the viewport edges.
const VIEWPORT_MARGIN = 16;

export default function Navbar() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(null);
  const dropRef = useRef(null);
  const menuRef = useRef(null);
  const closeTimer = useRef(null);
  const hoverOpened = useRef(false);
  const openRef = useRef(false);
  const lastY = useRef(0);

  const servicesActive = pathname.startsWith("/services");
  const routeIdx = services.findIndex((s) => s.path === pathname);
  const shownIdx = previewIdx ?? (routeIdx >= 0 ? routeIdx : 0);
  const solid = scrolled || mobileOpen || DARK_HERO_ROUTES.includes(pathname);

  // Glass background after leaving the top; hide on fast scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const goingDown = y > lastY.current;
      setHidden(goingDown && y > 480);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation. Adjusting state during render on a changed key
  // avoids a cascading effect render.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDropdown(false);
    setMobileOpen(false);
    setMobileServices(false);
    setPreviewIdx(null);
  }

  useEffect(() => {
    openRef.current = dropdown;
  }, [dropdown]);

  // Keep the dropdown fully on screen: it is centred under "Services", then
  // nudged sideways (via --dd-shift) if that would cross a viewport edge.
  useLayoutEffect(() => {
    if (!dropdown) return undefined;
    const fit = () => {
      const el = menuRef.current;
      if (!el) return;
      el.style.setProperty("--dd-shift", "0px");
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      let shift = 0;
      if (r.left < VIEWPORT_MARGIN) shift = VIEWPORT_MARGIN - r.left;
      else if (r.right > vw - VIEWPORT_MARGIN)
        shift = vw - VIEWPORT_MARGIN - r.right;
      el.style.setProperty("--dd-shift", `${Math.round(shift)}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [dropdown]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Escape and outside click close the dropdown.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDropdown(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropdown(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, []);

  const openHover = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (!openRef.current) hoverOpened.current = true;
    setDropdown(true);
  };
  const closeHover = (e) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => {
      hoverOpened.current = false;
      setDropdown(false);
    }, 160);
  };
  // A mouse user hovers (menu opens) and then clicks: keep it open instead of
  // toggling it shut. Keyboard and touch clicks toggle normally.
  const onServicesClick = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false;
      setDropdown(true);
      return;
    }
    hoverOpened.current = false;
    setDropdown((v) => !v);
  };

  const isActive = (l) =>
    l.dropdown
      ? servicesActive
      : l.end
        ? pathname === l.to
        : pathname.startsWith(l.to);

  return (
    <>
      <header
        className={`nav ${solid ? "nav--scrolled" : ""} ${DARK_HERO_ROUTES.includes(pathname) ? "nav--opaque" : ""} ${hidden && !dropdown && !mobileOpen ? "nav--hidden" : ""}`}
      >
        <div className="container nav__inner">
          <Logo height={42} />

          <nav className="nav__links" aria-label="Main">
            <ul>
              {links.map((l) => (
                <li
                  key={l.label}
                  className="nav__item"
                  ref={l.dropdown ? dropRef : undefined}
                  onPointerEnter={l.dropdown ? openHover : undefined}
                  onPointerLeave={l.dropdown ? closeHover : undefined}
                >
                  {l.dropdown ? (
                    <button
                      className={`nav__link ${isActive(l) ? "is-active" : ""}`}
                      aria-expanded={dropdown}
                      aria-controls="services-menu"
                      onClick={onServicesClick}
                    >
                      {isActive(l) && <ActivePill reduce={reduce} />}
                      <span>Services</span>
                      <ChevronDown
                        className={`nav__chev ${dropdown ? "is-open" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className={`nav__link ${isActive(l) ? "is-active" : ""}`}
                    >
                      {isActive(l) && <ActivePill reduce={reduce} />}
                      <span>{l.label}</span>
                    </NavLink>
                  )}

                  {l.dropdown && (
                    <AnimatePresence>
                      {dropdown && (
                        <motion.div
                          id="services-menu"
                          ref={menuRef}
                          className="dropdown"
                          initial={
                            reduce
                              ? { opacity: 0 }
                              : { opacity: 0, y: 14, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            reduce
                              ? { opacity: 0 }
                              : { opacity: 0, y: 8, scale: 0.98 }
                          }
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <div className="dropdown__main">
                            <p className="dropdown__label">
                              Software solutions
                            </p>
                            <ul className="dropdown__list">
                              {services.map((s, i) => {
                                const Icon = s.icon;
                                return (
                                  <motion.li
                                    key={s.slug}
                                    initial={
                                      reduce ? false : { opacity: 0, x: -8 }
                                    }
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: 0.04 * i + 0.05,
                                      duration: 0.3,
                                    }}
                                  >
                                    <Link
                                      to={s.path}
                                      className={`dropdown__item ${pathname === s.path ? "is-active" : ""} ${
                                        shownIdx === i ? "is-previewed" : ""
                                      }`}
                                      onPointerEnter={() => setPreviewIdx(i)}
                                      onFocus={() => setPreviewIdx(i)}
                                    >
                                      <span className="dropdown__icon">
                                        <Icon aria-hidden="true" />
                                      </span>
                                      <span className="dropdown__text">
                                        <strong>{s.navLabel}</strong>
                                        <small>{s.navHint}</small>
                                      </span>
                                      <ArrowRight
                                        className="dropdown__go"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </motion.li>
                                );
                              })}
                            </ul>
                          </div>
                          <ProductShowcase index={shownIdx} reduce={reduce} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <Button to="/contact" size="sm" className="nav__cta" arrow="up">
              Get Started
            </Button>
            <button
              className={`burger ${mobileOpen ? "is-open" : ""}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{
              duration: reduce ? 0 : 0.5,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <nav aria-label="Mobile">
              <ul className="mobile-menu__list">
                {links.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.06,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {l.dropdown ? (
                      <>
                        <button
                          className={`mobile-menu__link ${isActive(l) ? "is-active" : ""}`}
                          aria-expanded={mobileServices}
                          onClick={() => setMobileServices((v) => !v)}
                        >
                          <span className="mobile-menu__label">
                            <l.icon
                              className="mobile-menu__icon"
                              aria-hidden="true"
                            />
                            Services
                          </span>
                          <ChevronDown
                            className={`nav__chev ${mobileServices ? "is-open" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileServices && (
                            <motion.ul
                              className="mobile-menu__sub"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            >
                              {services.map((s) => {
                                const Icon = s.icon;
                                return (
                                  <li key={s.slug}>
                                    <Link
                                      to={s.path}
                                      className={
                                        pathname === s.path ? "is-active" : ""
                                      }
                                    >
                                      <Icon aria-hidden="true" />
                                      {s.navLabel}
                                    </Link>
                                  </li>
                                );
                              })}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink
                        to={l.to}
                        end={l.end}
                        className={`mobile-menu__link ${isActive(l) ? "is-active" : ""}`}
                      >
                        <span className="mobile-menu__label">
                          <l.icon
                            className="mobile-menu__icon"
                            aria-hidden="true"
                          />
                          {l.label}
                        </span>
                      </NavLink>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mobile-menu__cta"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
            >
              <Button to="/contact" arrow="up">
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Right-hand panel of the Services dropdown: a small product window that
 * previews whichever solution is hovered or focused in the list.
 */
function ProductShowcase({ index, reduce }) {
  const s = services[index];
  const Icon = s.icon;
  const swap = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 10, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -8, scale: 0.98 },
      };
  const ease = [0.22, 1, 0.36, 1];

  return (
    <div className="showcase">
      <div className="showcase__deco" aria-hidden="true">
        <span className="showcase__dots" />
        <span className="showcase__ring" />
        <span className="showcase__ring showcase__ring--inner" />
      </div>

      <div className="showcase__head">
        <span className="showcase__live">
          <i aria-hidden="true" /> Product preview
        </span>
        <span className="showcase__steps" aria-hidden="true">
          {services.map((x, i) => (
            <i key={x.slug} className={i === index ? "is-on" : ""} />
          ))}
        </span>
      </div>

      <div className="showcase__stage" aria-hidden="true">
        <span className="showcase__layer showcase__layer--back" />
        <span className="showcase__layer showcase__layer--mid" />
        <div className="showcase__window">
          <div className="showcase__bar">
            <i />
            <i />
            <i />
            <span>{s.navLabel}</span>
          </div>
          <div className="showcase__screen">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.slug}
                className="showcase__visual"
                {...swap}
                transition={{ duration: 0.3, ease }}
              >
                <MiniVisual type={s.visual} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={s.slug}
            className="showcase__chip"
            {...swap}
            transition={{ duration: 0.3, delay: reduce ? 0 : 0.05, ease }}
          >
            <span className="showcase__chip-icon">
              <Icon />
            </span>
            <span>
              <small>{s.navLabel}</small>
              <strong>{s.previewNote}</strong>
            </span>
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="showcase__foot">
        <p>
          <strong>One smart ecosystem.</strong> Everything your business needs,
          connected.
        </p>
        <Link to="/contact" className="showcase__link">
          Talk to our team <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ActivePill({ reduce }) {
  return (
    <motion.span
      layoutId="nav-active"
      className="nav__pill"
      transition={
        reduce
          ? { duration: 0 }
          : { type: "spring", stiffness: 420, damping: 36 }
      }
    />
  );
}
