"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookButton } from "./BookButton";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { CLINIC, SERVICES, conditionHref, generalConditions, serviceHref, sportsConditions } from "@/lib/site";

export function SiteHeader() {
  const path = usePathname() || "/";
  const [navOpen, setNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Desktop dropdowns open on hover / focus-within; after a click they must close even though the pointer is still over them
  const [suppress, setSuppress] = useState(false);
  const suppressLi = useRef<Element | null>(null);

  // close on route change
  useEffect(() => {
    setNavOpen(false);
    setOpenDropdown(null);
    const a = document.activeElement as HTMLElement | null;
    if (a && navRef.current?.contains(a)) a.blur();
  }, [path]);

  const onNavClickCapture = (e: React.MouseEvent) => {
    if (window.innerWidth <= 960) return;
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    suppressLi.current = a.closest(".nav-list > li");
    setSuppress(true);
    // drop focus so :focus-within no longer keeps the menu open
    window.setTimeout(() => (document.activeElement as HTMLElement | null)?.blur?.(), 0);
  };
  const onNavMouseOver = (e: React.MouseEvent) => {
    if (!suppress) return;
    const li = (e.target as HTMLElement).closest(".nav-list > li");
    if (li !== suppressLi.current) setSuppress(false); // hovering a different item re-enables menus
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (navOpen && !navRef.current?.contains(t) && !toggleRef.current?.contains(t)) setNavOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNavOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [navOpen]);

  const active = (prefix: string) => (path.startsWith(prefix) ? "active" : "");
  // Mobile accordion: first tap opens the dropdown, second tap follows the link
  const dropdownClick = (id: string) => (e: React.MouseEvent) => {
    if (window.innerWidth <= 960 && openDropdown !== id) {
      e.preventDefault();
      (e.nativeEvent as unknown as { __noLoader?: boolean }).__noLoader = true; // this tap only opens the submenu; no page change, so no loader
      setOpenDropdown(id);
    }
  };

  return (
    <header className="site-header">
      <div className="header-top-band">
        <div className="container header-top-inner">
          <Link href="/" className="brand-lockup" aria-label="Sashvin Physio Home">
            <Image src="/images/logo.png" alt="Sashvin Physio Logo" className="brand-logo" width={52} height={52} priority />
            <div className="brand-text">
              <span className="brand-name">{CLINIC.name}</span>
              <span className="brand-sub">{CLINIC.subtitle}</span>
            </div>
          </Link>
          <div className="header-actions">
            <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="header-wa-circle" aria-label="Chat on WhatsApp" title="WhatsApp">
              <WhatsAppIcon />
            </a>
            <a href={`tel:${CLINIC.phoneHref}`} className="header-phone-pill">
              <PhoneIcon size={15} />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <BookButton>Book an Appointment</BookButton>
            <button
              type="button"
              className="mobile-nav-toggle"
              id="mobileNavToggle"
              ref={toggleRef}
              aria-label="Toggle Menu"
              aria-expanded={navOpen}
              aria-controls="mainNav"
              onClick={() => setNavOpen((v) => !v)}
            >
              &#9776;
            </button>
          </div>
        </div>
      </div>

      <nav
        className={`header-nav-band${navOpen ? " is-open" : ""}${suppress ? " nav-suppress" : ""}`}
        id="mainNav"
        ref={navRef}
        aria-label="Primary Navigation"
        onClickCapture={onNavClickCapture}
        onMouseOver={onNavMouseOver}
        onMouseLeave={() => setSuppress(false)}
      >
        <div className="container">
          <ul className="nav-list">
            <li>
              <Link href="/" className={path === "/" ? "active" : ""}>Home</Link>
            </li>
            <li>
              <Link href="/about-us/" className={active("/about-us")}>About Us</Link>
            </li>
            <li>
              <Link href="/our-clinic-team/" className={active("/our-clinic-team")}>Our Clinic &amp; Team</Link>
            </li>
            <li className={`nav-dropdown${openDropdown === "services" ? " is-open" : ""}`}>
              <Link href="/services-treatments/" aria-haspopup="true" className={active("/services-treatments")} onClick={dropdownClick("services")}>
                Services &amp; Treatments &#9662;
              </Link>
              <ul className="dropdown-menu">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className={`nav-dropdown nav-mega${openDropdown === "conditions" ? " is-open" : ""}`}>
              <Link href="/conditions-we-treat/" aria-haspopup="true" className={active("/conditions-we-treat")} onClick={dropdownClick("conditions")}>
                Conditions We Treat &#9662;
              </Link>
              <div className="dropdown-menu mega-menu-grid">
                <div className="mega-col">
                  <span className="mega-col-title">General &amp; Musculoskeletal</span>
                  <ul>
                    {generalConditions.map((c) => (
                      <li key={c.slug}>
                        <Link href={conditionHref(c.slug)}>{c.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mega-col">
                  <span className="mega-col-title">Sports Injuries</span>
                  <ul>
                    {sportsConditions.map((c) => (
                      <li key={c.slug}>
                        <Link href={conditionHref(c.slug)}>{c.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
            <li>
              <Link href="/patient-guide/" className={active("/patient-guide")}>Patient Guide</Link>
            </li>
            <li>
              <Link href="/reviews-testimonials/" className={active("/reviews-testimonials")}>Reviews &amp; Testimonials</Link>
            </li>
            <li>
              <Link href="/contact-us/" className={active("/contact-us")}>Contact Us</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
