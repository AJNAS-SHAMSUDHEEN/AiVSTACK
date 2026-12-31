"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { SERVICES } from "@/data/services";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  Building2,
  GitBranch,
  Sparkles,
  Briefcase,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
};

const ABOUT_MENU_ITEMS = [
  {
    name: "About AiVstack",
    description: "Who we are & our Kerala studio",
    href: "/about",
    icon: Building2,
  },
  {
    name: "Our Process",
    description: "Talk, Plan, Build & Launch",
    href: "/process",
    icon: GitBranch,
  },
  {
    name: "Free Resources",
    description: "AI prompts, templates & guides",
    href: "/resources",
    icon: Sparkles,
  },
  {
    name: "All Works",
    description: "Complete portfolio directory",
    href: "/portfolio",
    icon: Briefcase,
  },
  {
    name: "Contact Us",
    description: "Email, phone & WhatsApp",
    href: "/contact",
    icon: Mail,
  },
  {
    name: "Staff Portal",
    description: "Admin & team login",
    href: "/admin/login",
    icon: ShieldCheck,
  },
];

type DropdownKey = "services" | "about" | null;

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [scrolled, setScrolled] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setMobileAccordion(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenHover = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  const handleCloseHover = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (pathname === "/") {
      const target = document.getElementById("our-works");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isHomeActive = pathname === "/";
  const isServicesActive = pathname.startsWith("/services");
  const isAboutActive = ["/about", "/process", "/resources", "/portfolio", "/contact"].some((p) =>
    pathname.startsWith(p)
  );

  const isHomeTop = pathname === "/" && !scrolled && !mobileMenuOpen;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isHomeTop
          ? "bg-transparent border-b border-transparent py-4"
          : scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[var(--ink)]/12 py-3 shadow-[0_4px_24px_rgba(11,16,32,0.06)]"
            : "bg-white/90 backdrop-blur-sm border-b border-[var(--ink)]/10 py-3.5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={navContainerRef}>
        <div className="flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Logo variant="horizontal" size="md" lightMode={false} />

          {/* Right: Navigation + Primary CTA aligned together opposite the Logo */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            <nav className="flex items-center gap-1" aria-label="Main navigation">
              {/* 1. Home */}
              <Link
                href="/"
                onClick={() => setOpenDropdown(null)}
                className={`px-3.5 py-2 rounded-full text-xs lg:text-sm font-semibold transition-colors duration-200 ${
                  isHomeActive
                    ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                    : "text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--ink)]/[0.04]"
                }`}
              >
                Home
              </Link>

              {/* 2. Services (Dropdown with Direct Selection) */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenHover("services")}
                onMouseLeave={handleCloseHover}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === "services" ? null : "services"))
                  }
                  aria-expanded={openDropdown === "services"}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs lg:text-sm font-semibold transition-colors duration-200 ${
                    isServicesActive || openDropdown === "services"
                      ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                      : "text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--ink)]/[0.04]"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === "services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 mt-2 w-[360px] rounded-2xl border border-[var(--ink)]/10 bg-white p-2.5 shadow-[0_20px_50px_rgba(11,16,32,0.12)]"
                    >
                      <div className="space-y-0.5">
                        {SERVICES.map((service) => {
                          const Icon = SERVICE_ICONS[service.iconName] || Globe;
                          return (
                            <Link
                              key={service.id}
                              href={`/services/${service.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--cloud)]"
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--indigo)]/10 text-[var(--indigo)] group-hover:bg-[var(--indigo)] group-hover:text-white transition-colors">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--indigo)] transition-colors">
                                  {service.title}
                                </div>
                                <p className="text-[11px] text-[var(--slate)] line-clamp-1 mt-0.5">
                                  {service.shortDescription}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-2 border-t border-[var(--ink)]/10 pt-2">
                        <Link
                          href="/services"
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[var(--indigo)] hover:bg-[var(--indigo)]/[0.06] transition-colors"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Work (Direct Jump to Works Section) */}
              <Link
                href="/#our-works"
                onClick={handleWorkClick}
                className="px-3.5 py-2 rounded-full text-xs lg:text-sm font-semibold text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--ink)]/[0.04] transition-colors duration-200"
              >
                Work
              </Link>

              {/* 4. About Us (Dropdown with Resources, Process, Portfolio, Contact, Staff) */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenHover("about")}
                onMouseLeave={handleCloseHover}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === "about" ? null : "about"))}
                  aria-expanded={openDropdown === "about"}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs lg:text-sm font-semibold transition-colors duration-200 ${
                    isAboutActive || openDropdown === "about"
                      ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                      : "text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--ink)]/[0.04]"
                  }`}
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === "about" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 mt-2 w-[300px] rounded-2xl border border-[var(--ink)]/10 bg-white p-2.5 shadow-[0_20px_50px_rgba(11,16,32,0.12)]"
                    >
                      <div className="space-y-0.5">
                        {ABOUT_MENU_ITEMS.map((item) => {
                          const Icon = item.icon;
                          const active = pathname.startsWith(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                active ? "bg-[var(--indigo)]/[0.06]" : "hover:bg-[var(--cloud)]"
                              }`}
                            >
                              <div
                                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                  active
                                    ? "bg-[var(--indigo)] text-white"
                                    : "bg-[var(--indigo)]/10 text-[var(--indigo)] group-hover:bg-[var(--indigo)] group-hover:text-white"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div
                                  className={`text-xs font-bold transition-colors ${
                                    active
                                      ? "text-[var(--indigo)]"
                                      : "text-[var(--ink)] group-hover:text-[var(--indigo)]"
                                  }`}
                                >
                                  {item.name}
                                </div>
                                <p className="text-[11px] text-[var(--slate)] mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Primary CTA next to Nav links on the right */}
            <Link
              href="/start-a-project"
              onClick={() => setOpenDropdown(null)}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs lg:text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-4 py-2 text-xs font-bold text-white transition-colors"
            >
              <span>Get a Quote</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-xl p-2 text-[var(--ink)] hover:bg-[var(--cloud)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 rounded-2xl border border-[var(--ink)]/10 bg-white/95 backdrop-blur-md p-3 shadow-lg md:hidden"
            >
              <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isHomeActive
                      ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                      : "text-[var(--ink)] hover:bg-[var(--cloud)]"
                  }`}
                >
                  Home
                </Link>

                {/* Mobile Services Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === "services" ? null : "services"))
                    }
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isServicesActive || mobileAccordion === "services"
                        ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                        : "text-[var(--ink)] hover:bg-[var(--cloud)]"
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileAccordion === "services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileAccordion === "services" && (
                    <div className="mt-1 ml-3 pl-3 border-l border-[var(--ink)]/10 space-y-1">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-lg text-xs font-semibold text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                        >
                          {service.title}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-lg text-xs font-bold text-[var(--indigo)] hover:bg-[var(--cloud)]"
                      >
                        View All Services →
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/#our-works"
                  onClick={handleWorkClick}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[var(--ink)] hover:bg-[var(--cloud)] transition-colors"
                >
                  Work
                </Link>

                {/* Mobile About Us Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === "about" ? null : "about"))
                    }
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isAboutActive || mobileAccordion === "about"
                        ? "bg-[var(--indigo)]/10 text-[var(--indigo)]"
                        : "text-[var(--ink)] hover:bg-[var(--cloud)]"
                    }`}
                  >
                    <span>About Us</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileAccordion === "about" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileAccordion === "about" && (
                    <div className="mt-1 ml-3 pl-3 border-l border-[var(--ink)]/10 space-y-1">
                      {ABOUT_MENU_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-lg text-xs font-semibold text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 mt-2 border-t border-[var(--ink)]/10 flex flex-col gap-2 px-1">
                  <a
                    href="https://wa.me/918921202909"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)]"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--indigo)]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
