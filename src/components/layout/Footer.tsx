"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ArrowUpRight, Mail, Phone, MapPin, ArrowUp, MessageCircle } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[var(--ink)] text-white pt-14 sm:pt-16 pb-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Quick-Action Band */}
        <MotionReveal>
          <div className="mb-12 rounded-[22px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
                AiVstack Studio • Iritty, Kannur, Kerala
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                Have an idea for a website, software tool, or mobile app?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted-on-dark)]">
                Message us on WhatsApp or start a project brief — we reply directly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="https://wa.me/918921202909"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[var(--ink)] hover:border-[var(--cyan)]/60 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/start-a-project"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-6 py-2.5 text-xs font-bold text-white transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Logo variant="horizontal" size="md" lightMode={true} />

            <p className="text-sm text-[var(--muted-on-dark)] max-w-sm leading-relaxed">
              Your idea, built into software. A software and web studio in Iritty, Kannur, Kerala
              building Custom Business Software, Websites, Mobile Apps, and AI Video Ads.
            </p>

            <div className="pt-1">
              <a
                href="https://wa.me/918921202909"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/services/software-app-development"
                    className="text-[var(--muted-on-dark)] hover:text-white transition-colors"
                  >
                    Custom Business Software
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/web-development"
                    className="text-[var(--muted-on-dark)] hover:text-white transition-colors"
                  >
                    Website Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/software-app-development"
                    className="text-[var(--muted-on-dark)] hover:text-white transition-colors"
                  >
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/video-creative-production"
                    className="text-[var(--muted-on-dark)] hover:text-white transition-colors"
                  >
                    AI Video Ads
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio/wedding-invitation-website"
                    className="text-[var(--muted-on-dark)] hover:text-white transition-colors"
                  >
                    Wedding Invitation Websites
                  </Link>
                </li>
              </ul>
            </div>

            {/* Studio */}
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
                Studio
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link href="/about" className="text-[var(--muted-on-dark)] hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="text-[var(--muted-on-dark)] hover:text-white transition-colors">
                    Our Works
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="text-[var(--muted-on-dark)] hover:text-white transition-colors">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="text-[var(--muted-on-dark)] hover:text-white transition-colors">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-[var(--muted-on-dark)] hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/start-a-project"
                    className="text-[var(--cyan)] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                <li>
                  <Link href="/admin/login" className="text-[var(--muted-on-dark)]/70 hover:text-white transition-colors">
                    Staff Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-[var(--muted-on-dark)]">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[var(--cyan)] mt-0.5 shrink-0" />
                  <a
                    href="mailto:aivstack@gmail.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    aivstack@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[var(--cyan)] mt-0.5 shrink-0" />
                  <a
                    href="https://wa.me/918921202909"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    +91 8921202909
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[var(--cyan)] mt-0.5 shrink-0" />
                  <span>Iritty, Kannur, Kerala, India</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <InstagramIcon className="text-[var(--cyan)] mt-0.5 shrink-0" />
                  <a
                    href="https://instagram.com/aivstack_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @aivstack_
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted-on-dark)]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {new Date().getFullYear()} AiVstack. All rights reserved.</span>
            <span className="hidden sm:inline opacity-30">•</span>
            <span>Iritty, Kannur, Kerala, India</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/aivstack_"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[var(--card-dark)] text-[var(--muted-on-dark)] hover:text-white transition-colors"
              aria-label="AiVstack on Instagram"
            >
              <InstagramIcon />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center justify-center h-8 w-8 rounded-full bg-[var(--card-dark)] text-[var(--muted-on-dark)] hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
