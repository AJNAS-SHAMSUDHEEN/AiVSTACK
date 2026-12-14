"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceId: "software-app-development",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          country: "India",
          serviceId: formData.serviceId,
          projectTitle: "Home Page Consultation Request",
          description: formData.phone
            ? `${formData.description}\n\nPhone / WhatsApp: ${formData.phone}`
            : formData.description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not send your message. Please try again.");
      }
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        serviceId: "software-app-development",
        description: "",
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[var(--surface-alt)]/80 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Dark Ink Brand Contact Block */}
          <div className="lg:col-span-5 rounded-[24px] bg-[var(--card-dark)] border border-white/10 p-7 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[var(--indigo)]/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                Contact Us
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Tell us what you want to build
              </h2>

              <p className="text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
                Reach out by email, WhatsApp, or the short form here. We will reply clearly with
                next steps.
              </p>

              <div className="pt-2">
                <a
                  href="https://wa.me/918921202909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-5 pt-8 mt-8 border-t border-white/10">
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-[var(--ink)] border border-white/10 flex items-center justify-center text-[var(--cyan)]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--muted-on-dark)] font-semibold uppercase tracking-wider">
                    Email
                  </div>
                  <a
                    href="mailto:aivstack@gmail.com"
                    className="text-sm font-semibold text-white hover:text-[var(--cyan)] transition-colors"
                  >
                    aivstack@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-[var(--ink)] border border-white/10 flex items-center justify-center text-[var(--cyan)]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--muted-on-dark)] font-semibold uppercase tracking-wider">
                    Phone / WhatsApp
                  </div>
                  <a
                    href="https://wa.me/918921202909"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover:text-[var(--cyan)] transition-colors"
                  >
                    +91 8921202909
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-[var(--ink)] border border-white/10 flex items-center justify-center text-[var(--cyan)]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--muted-on-dark)] font-semibold uppercase tracking-wider">
                    Studio
                  </div>
                  <div className="text-sm font-semibold text-white">Kerala, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Form Card */}
          <div className="lg:col-span-7 rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                Send a project message
              </h3>
              <p className="text-sm text-[var(--muted-on-dark)] mb-6 leading-relaxed">
                Share a brief note about your software, website, mobile app, or video ad idea.
              </p>

              {error && (
                <div className="mb-5 flex items-center gap-2 rounded-2xl border border-red-400/30 bg-red-950/60 px-4 py-3 text-xs font-semibold text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submitted ? (
                <div className="p-8 rounded-[20px] bg-[var(--ink)] border border-white/10 text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-[var(--indigo)] text-[var(--cyan)] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white">
                    Message sent
                  </h4>
                  <p className="text-sm text-[var(--muted-on-dark)]">
                    Thank you for writing to AiVstack. We have received your message and will reply
                    soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="home-contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[var(--ink)] px-4 py-3 text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[var(--ink)] px-4 py-3 text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="home-contact-phone"
                        type="tel"
                        placeholder="+91 ..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[var(--ink)] px-4 py-3 text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-1.5"
                    >
                      What are you looking for?
                    </label>
                    <select
                      id="home-contact-service"
                      value={formData.serviceId}
                      onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[var(--ink)] px-4 py-3 text-sm text-white focus:border-[var(--cyan)] focus:outline-none"
                    >
                      <option value="software-app-development">Custom Business Software / Mobile App</option>
                      <option value="web-development">Website Design / Wedding Invitation Website</option>
                      <option value="video-creative-production">AI Video Ads</option>
                      <option value="ai-automation">AI & Automation</option>
                      <option value="graphic-design-branding">Graphic Design & Branding</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="home-contact-message"
                      required
                      rows={4}
                      placeholder="Tell us a little about your idea..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[var(--ink)] px-4 py-3 text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] py-3.5 text-sm font-semibold text-white transition-colors disabled:opacity-60"
                  >
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
