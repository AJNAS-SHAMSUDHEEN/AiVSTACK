"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES } from "@/data/services";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";
import Link from "next/link";

const BUDGET_RANGES = [
  "Under $1,500 (< ₹1.2 Lakh)",
  "$1,500 - $3,500 (₹1.2L - ₹3L)",
  "$3,500 - $7,500 (₹3L - ₹6.5L)",
  "$7,500 - $15,000 (₹6.5L - ₹12L)",
  "$15,000+ (Enterprise Scope)",
  "Flexible / To Be Estimated",
];

const DEADLINES = [
  "Urgent (2 - 3 Weeks)",
  "1 Month",
  "2 - 3 Months",
  "3 - 6 Months",
  "Flexible / Ongoing",
];

function StartProjectForm() {
  const searchParams = useSearchParams();
  const preSelectedService = searchParams.get("service") || "web-development";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    country: "India",
    company: "",
    serviceId: preSelectedService,
    projectTitle: "",
    description: "",
    budgetRange: BUDGET_RANGES[5],
    expectedDeadline: DEADLINES[1],
    referenceUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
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
        throw new Error(data.error || "Failed to submit project brief");
      }

      setSubmittedId(data.enquiryId || "REC-" + Date.now());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-8 sm:p-14 text-center max-w-2xl mx-auto">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--indigo)] text-[var(--cyan)] mb-5">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[var(--cyan)]">
          Reference: {submittedId}
        </span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white">
          Project Brief Received
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
          Thank you, <span className="font-semibold text-white">{formData.fullName}</span>. We
          have received your requirements for{" "}
          <span className="font-semibold text-white">{formData.projectTitle || "your project"}</span>{" "}
          and will follow up at <span className="font-semibold text-[var(--cyan)]">{formData.email}</span>.
        </p>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3 text-xs font-semibold text-white transition-colors"
          >
            Return to Homepage
          </Link>
          <a
            href="https://wa.me/918921202909"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[var(--ink)] px-6 py-3 text-xs font-semibold text-white hover:border-[var(--cyan)]/60 transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
      {error && (
        <div className="p-4 rounded-xl bg-red-950/60 text-red-200 text-xs sm:text-sm font-medium border border-red-400/30">
          {error}
        </div>
      )}

      {/* 1. Client Identity */}
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--indigo)] text-white text-xs font-bold font-mono">
            1
          </span>
          <h2 className="font-heading text-lg font-bold text-white">
            About You & Your Organization
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Full Name <span className="text-[var(--cyan)]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Email Address <span className="text-[var(--cyan)]">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Location / Country <span className="text-[var(--cyan)]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Kerala, India"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Company / Organization (Optional)
            </label>
            <input
              type="text"
              placeholder="Your company or brand"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 2. Service Category */}
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--indigo)] text-white text-xs font-bold font-mono">
            2
          </span>
          <h2 className="font-heading text-lg font-bold text-white">
            Select Primary Service <span className="text-[var(--cyan)]">*</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES.map((s) => {
            const selected = formData.serviceId === s.slug;
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => setFormData({ ...formData, serviceId: s.slug })}
                className={`p-4 rounded-2xl border text-left transition-colors ${
                  selected
                    ? "border-[var(--cyan)] bg-[var(--indigo)]/25 text-white"
                    : "border-white/10 bg-[var(--ink)] text-[var(--muted-on-dark)] hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="font-heading text-sm font-bold text-white mb-1">
                  {s.title}
                </div>
                <div className="text-xs text-[var(--muted-on-dark)] line-clamp-1">{s.tagline}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Project Details */}
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--indigo)] text-white text-xs font-bold font-mono">
            3
          </span>
          <h2 className="font-heading text-lg font-bold text-white">
            Project Details
          </h2>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Project Title <span className="text-[var(--cyan)]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Custom Billing Web App & Mobile App"
              value={formData.projectTitle}
              onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              What do you want to build? <span className="text-[var(--cyan)]">*</span>
            </label>
            <textarea
              rows={5}
              required
              placeholder="Describe the features, who will use it, and any helpful context..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
                Estimated Budget Range <span className="text-[var(--cyan)]">*</span>
              </label>
              <select
                value={formData.budgetRange}
                onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white focus:border-[var(--cyan)] focus:outline-none"
              >
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
                Target Timeline
              </label>
              <select
                value={formData.expectedDeadline}
                onChange={(e) => setFormData({ ...formData, expectedDeadline: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white focus:border-[var(--cyan)] focus:outline-none"
              >
                {DEADLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-on-dark)] mb-2">
              Reference Website or Link (Optional)
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              value={formData.referenceUrl}
              onChange={(e) => setFormData({ ...formData, referenceUrl: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[var(--ink)] text-sm text-white placeholder:text-[var(--muted-on-dark)]/50 focus:border-[var(--cyan)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="text-center pt-2 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-9 py-4 text-sm font-semibold text-white transition-colors disabled:opacity-50"
          >
            {loading ? (
              <span>Sending Brief...</span>
            ) : (
              <>
                <span>Submit Project Brief to AiVstack</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>

          <a
            href="https://wa.me/918921202909"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[var(--card-dark)] hover:border-[var(--cyan)]/60 px-7 py-4 text-sm font-semibold text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
        <p className="text-xs text-[var(--muted-on-dark)]">
          Your project details stay private and are used only to prepare your response.
        </p>
      </div>
    </form>
  );
}

export default function StartProjectPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ink)] text-white">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="relative overflow-hidden bg-[var(--ink)] text-white pt-14 pb-16 md:pt-20 md:pb-20 border-b border-white/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[var(--card-dark)] px-4 py-1.5 text-xs font-semibold text-[var(--cyan)]">
                Start a Project • AiVstack
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                Tell us about your{" "}
                <span className="text-[var(--cyan)]">project.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--muted-on-dark)] leading-relaxed">
                Share the basics of what you need. We will review your goals and get back to you
                with a practical plan and next steps.
              </p>
            </div>
          </div>
        </section>

        {/* Guided Form Container */}
        <section className="py-14 sm:py-20 bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Suspense fallback={<div className="text-center py-12 text-sm text-[var(--muted-on-dark)]">Loading form...</div>}>
              <StartProjectForm />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
