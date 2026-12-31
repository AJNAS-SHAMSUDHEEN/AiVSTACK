"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    country: "India",
    company: "",
    serviceId: "web-development",
    projectTitle: "General Contact Inquiry",
    description: "",
    budgetRange: "To be discussed",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit message");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="relative overflow-hidden bg-[var(--cloud)] text-[var(--ink)] pt-14 pb-16 md:pt-20 md:pb-24 border-b border-[var(--ink)]/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center rounded-full border border-[var(--indigo)]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[var(--indigo)] shadow-xs">
                Contact AiVstack • Iritty, Kannur, Kerala
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                Let&apos;s talk about your{" "}
                <span className="text-[var(--indigo)]">idea.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                Have a project in mind or questions about our work? Message us on WhatsApp, send an
                email, or use the contact form below.
              </p>
              <div className="pt-1">
                <a
                  href="https://wa.me/918921202909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Direct channels */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-7 sm:p-9">
                  <h2 className="font-heading text-2xl font-bold text-[var(--ink)] mb-6">
                    Direct Channels
                  </h2>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[var(--ink)]/10 text-[var(--indigo)] shrink-0 mt-0.5">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)]">
                          Email
                        </span>
                        <a
                          href="mailto:aivstack@gmail.com"
                          className="text-base font-semibold text-[var(--ink)] hover:text-[var(--indigo)] transition-colors break-all"
                        >
                          aivstack@gmail.com
                        </a>
                        <p className="text-xs text-[var(--slate)] mt-0.5">
                          We usually respond within one business day.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[var(--ink)]/10 text-[var(--indigo)] shrink-0 mt-0.5">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)]">
                          WhatsApp & Phone
                        </span>
                        <a
                          href="https://wa.me/918921202909"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-semibold text-[var(--ink)] hover:text-[var(--indigo)] transition-colors"
                        >
                          +91 8921202909
                        </a>
                        <p className="text-xs text-[var(--slate)] mt-0.5">
                          Fastest way to start a conversation.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[var(--ink)]/10 text-[var(--indigo)] shrink-0 mt-0.5">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)]">
                          Studio Location
                        </span>
                        <span className="text-base font-semibold text-[var(--ink)]">
                          Iritty, Kannur, Kerala, India
                        </span>
                        <p className="text-xs text-[var(--slate)] mt-0.5">
                          Serving businesses in Iritty, Kannur, across Kerala, and remotely worldwide.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Structured brief reminder card */}
                <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-7 sm:p-8 text-[var(--ink)]">
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)] mb-2">
                    Want to send a full project brief?
                  </h3>
                  <p className="text-sm text-[var(--slate)] mb-6 leading-relaxed">
                    Use our guided project form to share your target features, timeline, and budget
                    range.
                  </p>
                  <Link
                    href="/start-a-project"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-6 py-3 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Contact form */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-7 sm:p-10">
                  {submitted ? (
                    <div className="py-10 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--indigo)] text-white mb-5">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[var(--ink)]">
                        Message Received
                      </h3>
                      <p className="mt-3 text-sm text-[var(--slate)] max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to AiVstack. We have received your message and
                        will reply to <span className="font-semibold text-[var(--indigo)]">{formData.email}</span> shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            fullName: "",
                            email: "",
                            country: "India",
                            company: "",
                            serviceId: "web-development",
                            projectTitle: "General Contact Inquiry",
                            description: "",
                            budgetRange: "To be discussed",
                          });
                        }}
                        className="mt-7 inline-flex rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-6 py-2.5 text-xs font-semibold text-white transition-colors"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <h2 className="font-heading text-2xl font-bold text-[var(--ink)]">
                        Send Us a Message
                      </h2>

                      {error && (
                        <div className="p-3.5 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                          {error}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2">
                            Full Name <span className="text-[var(--indigo)]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Your full name"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--ink)]/15 bg-white text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:border-[var(--indigo)] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2">
                            Email Address <span className="text-[var(--indigo)]">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--ink)]/15 bg-white text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:border-[var(--indigo)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2">
                            Company / Organization (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="Your company name"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--ink)]/15 bg-white text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:border-[var(--indigo)] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2">
                            Location / Country <span className="text-[var(--indigo)]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Kerala, India"
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--ink)]/15 bg-white text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:border-[var(--indigo)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2">
                          Your Message / Inquiry <span className="text-[var(--indigo)]">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell us about what you want to build or discuss..."
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[var(--ink)]/15 bg-white text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:border-[var(--indigo)] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-8 py-3.5 text-sm font-semibold text-white transition-colors disabled:opacity-50"
                      >
                        {loading ? (
                          <span>Submitting...</span>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
