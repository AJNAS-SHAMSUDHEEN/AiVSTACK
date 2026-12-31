"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Globe,
  ChevronDown,
  ChevronUp,
  Star,
  Sparkles,
  Search,
} from "lucide-react";
import { auth } from "@/lib/firebase/config";
import { Project, ProjectCategory, ProjectStatus } from "@/data/projects";
import {
  deleteAdminWork,
  getAllAdminWorks,
  saveAdminWork,
  seedInitialWorksToFirestore,
  toggleWorkFeatured,
} from "@/lib/firebase/works";
import { getSafeUrl, slugifyResourceTitle } from "@/lib/resources";
import { WorkShowcaseCard } from "@/components/works/WorkShowcaseCard";

const CATEGORIES: ProjectCategory[] = [
  "Web Development",
  "Mobile Applications",
  "Software & ERP",
  "AI & Automation",
  "Creative Design",
  "Video Production",
];

const STATUSES: ProjectStatus[] = ["Completed", "In Development", "Concept / Prototype"];

function buildEmptyWork(): Project {
  return {
    id: "",
    slug: "",
    title: "",
    category: "Web Development",
    projectStatus: "Completed",
    shortDescription: "",
    overview: "",
    problem: "",
    solution: "",
    features: [],
    technologyStack: [],
    thumbnailUrl: "",
    galleryImages: [],
    liveUrl: "",
    clientName: "",
    completionDate: new Date().getFullYear().toString(),
    isFeatured: true,
  };
}

export default function AdminProjectsPage() {
  const [works, setWorks] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [firebaseAuthed, setFirebaseAuthed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Editor state
  const [editingWork, setEditingWork] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [previousSlug, setPreviousSlug] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Action states
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const revalidateWorks = async (slug?: string, prevSlug?: string) => {
    try {
      await fetch("/api/resources/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scope: "works", slug, previousSlug: prevSlug }),
      });
    } catch {
      // ISR 60s handles fallback refresh
    }
  };

  const loadWorks = async (autoSeedIfFresh: boolean) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const { items, initialized } = await getAllAdminWorks();
      if (!initialized && autoSeedIfFresh && auth.currentUser) {
        await seedInitialWorksToFirestore();
        const refreshed = await getAllAdminWorks();
        setWorks(refreshed.items);
        await revalidateWorks();
      } else {
        setWorks(items);
      }
    } catch (err: unknown) {
      console.error("Failed to load works:", err);
      setErrorMsg(
        err instanceof Error
          ? `Could not load works from Firestore: ${err.message}`
          : "Could not load works from Firestore. Check your Firestore rules."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      const hasUser = Boolean(user);
      setFirebaseAuthed(hasUser);
      if (hasUser) {
        loadWorks(true);
      } else {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const openNewWork = () => {
    setIsNew(true);
    setSlugTouched(false);
    setPreviousSlug("");
    setShowAdvanced(false);
    setEditingWork(buildEmptyWork());
    setErrorMsg("");
    setSuccessMsg("");
  };

  const openEditWork = (work: Project) => {
    setIsNew(false);
    setSlugTouched(true);
    setPreviousSlug(work.slug);
    setShowAdvanced(false);
    setEditingWork({
      ...work,
      liveUrl: work.liveUrl || work.deploymentDetails?.productionUrl || "",
    });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleTitleChange = (title: string) => {
    if (!editingWork) return;
    const nextSlug =
      !slugTouched && isNew ? slugifyResourceTitle(title) : editingWork.slug;
    setEditingWork({ ...editingWork, title, slug: nextSlug });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWork) return;

    setErrorMsg("");
    setSuccessMsg("");

    if (!editingWork.title.trim()) {
      setErrorMsg("Work name is required.");
      return;
    }

    const rawUrl = (editingWork.liveUrl || "").trim();
    if (rawUrl && !getSafeUrl(rawUrl)) {
      setErrorMsg("Website URL must start with http:// or https:// (e.g. https://example.com).");
      return;
    }

    setSaving(true);
    try {
      const saved = await saveAdminWork(editingWork, isNew);
      setWorks((prev) => {
        const exists = prev.some((w) => w.id === saved.id);
        return exists
          ? prev.map((w) => (w.id === saved.id ? saved : w))
          : [saved, ...prev];
      });
      await revalidateWorks(saved.slug, previousSlug);
      setEditingWork(null);
      setSuccessMsg(`Saved "${saved.title}" and updated Our Works showcase.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? `Save failed: ${err.message}` : "Failed to save work."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeatured = async (work: Project) => {
    setErrorMsg("");
    setSuccessMsg("");
    const nextFeatured = !work.isFeatured;
    try {
      await toggleWorkFeatured(work.id, nextFeatured);
      setWorks((prev) =>
        prev.map((w) => (w.id === work.id ? { ...w, isFeatured: nextFeatured } : w))
      );
      await revalidateWorks(work.slug);
      setSuccessMsg(
        nextFeatured
          ? `"${work.title}" is now featured in the Home auto-scroll showcase.`
          : `"${work.title}" was removed from the Home auto-scroll showcase.`
      );
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update featured status.");
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminWork(confirmDelete.id);
      setWorks((prev) => prev.filter((w) => w.id !== confirmDelete.id));
      await revalidateWorks(confirmDelete.slug);
      setSuccessMsg(`Deleted "${confirmDelete.title}" permanently.`);
      setConfirmDelete(null);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete work.");
    } finally {
      setDeleting(false);
    }
  };

  const handleRestoreDefaults = async () => {
    setErrorMsg("");
    setSuccessMsg("");
    try {
      await seedInitialWorksToFirestore();
      const refreshed = await getAllAdminWorks();
      setWorks(refreshed.items);
      await revalidateWorks();
      setSuccessMsg("Restored built-in works into Firestore.");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not restore built-in works."
      );
    }
  };

  const filteredWorks = works.filter((w) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      w.title.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      (w.liveUrl || "").toLowerCase().includes(q) ||
      w.slug.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            Our Works Manager
          </h1>
          <p className="text-sm text-[var(--slate)] mt-1">
            Add, edit, feature, or delete works displayed in the auto-scrolling{" "}
            <Link
              href="/#our-works"
              target="_blank"
              className="text-[var(--indigo)] font-semibold hover:underline"
            >
              Our Works
            </Link>{" "}
            showcase and{" "}
            <Link
              href="/portfolio"
              target="_blank"
              className="text-[var(--indigo)] font-semibold hover:underline"
            >
              /portfolio
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!loading && firebaseAuthed && works.length === 0 && (
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--indigo)]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[var(--indigo)] hover:bg-[var(--cloud)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Restore Built-in Works</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNewWork}
            disabled={!firebaseAuthed}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--violet)] transition-colors disabled:opacity-50"
          >
            <Plus className="h-4 w-4 text-[var(--cyan)]" />
            <span>Add New Work</span>
          </button>
        </div>
      </div>

      {/* Firebase Auth Warning */}
      {!loading && !firebaseAuthed && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Firebase sign-in required:</strong> Sign in with your Firebase email and
            password at `/admin/login` to add, edit, or delete works.
          </div>
        </div>
      )}

      {/* Alerts */}
      {errorMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="flex-1">{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
          <span className="flex-1">{successMsg}</span>
        </div>
      )}

      {/* Quick Add / Edit Work Panel + Live Card Preview */}
      {editingWork && (
        <div className="rounded-3xl border border-[var(--indigo)]/30 bg-white p-6 sm:p-8 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <h2 className="font-heading text-xl font-bold text-[var(--ink)]">
              {isNew ? "Add New Work" : `Edit Work: ${editingWork.title}`}
            </h2>
            <button
              type="button"
              onClick={() => setEditingWork(null)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700"
              aria-label="Close editor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <form onSubmit={handleSave} className="xl:col-span-7 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Work Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Terrestrial Contracting"
                  value={editingWork.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              {/* Website URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Website URL (For Live Preview & Direct Visit)
                </label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={editingWork.liveUrl || ""}
                    onChange={(e) => setEditingWork({ ...editingWork, liveUrl: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-[var(--slate)] mt-1">
                  Visitors see a live preview on the card and go straight to this website when
                  tapped.
                </p>
              </div>

              {/* Optional Short Review */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Short Review / Description (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Optional 1-2 line summary shown below the title..."
                  value={editingWork.shortDescription}
                  onChange={(e) =>
                    setEditingWork({ ...editingWork, shortDescription: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              {/* Category + Featured */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Category
                  </label>
                  <select
                    value={editingWork.category}
                    onChange={(e) =>
                      setEditingWork({ ...editingWork, category: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 sm:pt-6">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-[var(--ink)]">
                    <input
                      type="checkbox"
                      checked={editingWork.isFeatured}
                      onChange={(e) =>
                        setEditingWork({ ...editingWork, isFeatured: e.target.checked })
                      }
                      className="h-4 w-4 accent-[var(--indigo)]"
                    />
                    <span>Show in &quot;Our Works&quot; Auto-Scroll</span>
                  </label>
                </div>
              </div>

              {/* Optional Advanced Details Toggle */}
              <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4">
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-[var(--ink)]"
                >
                  <span>Optional Screenshot & Case Study Details</span>
                  {showAdvanced ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {showAdvanced && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                          URL Slug
                        </label>
                        <input
                          type="text"
                          value={editingWork.slug}
                          onChange={(e) => {
                            setSlugTouched(true);
                            setEditingWork({
                              ...editingWork,
                              slug: slugifyResourceTitle(e.target.value),
                            });
                          }}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                          Status
                        </label>
                        <select
                          value={editingWork.projectStatus}
                          onChange={(e) =>
                            setEditingWork({
                              ...editingWork,
                              projectStatus: e.target.value as ProjectStatus,
                            })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                        Fallback Thumbnail Image URL (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="https://... or /portfolio/..."
                        value={editingWork.thumbnailUrl}
                        onChange={(e) =>
                          setEditingWork({ ...editingWork, thumbnailUrl: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                        Technology Stack (Comma separated)
                      </label>
                      <input
                        type="text"
                        placeholder="Next.js, TypeScript, Tailwind CSS"
                        value={editingWork.technologyStack.join(", ")}
                        onChange={(e) =>
                          setEditingWork({
                            ...editingWork,
                            technologyStack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingWork(null)}
                  className="px-5 py-2.5 rounded-full border border-gray-200 text-xs font-semibold text-[var(--slate)] hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--ink)] text-xs font-bold text-white hover:bg-[var(--violet)] disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5 text-[var(--cyan)]" />
                  <span>{saving ? "Saving..." : "Save Work"}</span>
                </button>
              </div>
            </form>

            {/* Live Card Preview */}
            <div className="xl:col-span-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
                Live Showcase Card Preview
              </div>
              <div className="rounded-[28px] bg-[var(--cloud)] p-4 border border-[var(--ink)]/10">
                <WorkShowcaseCard work={editingWork} previewOnly={true} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search works by name, category, or URL..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-[var(--cloud)] text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
          />
        </div>
        <span className="text-xs font-semibold text-[var(--slate)]">
          Showing {filteredWorks.length} of {works.length} works
        </span>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
              Delete Work?
            </h3>
            <p className="text-sm text-[var(--slate)]">
              Permanently delete <strong className="text-[var(--ink)]">{confirmDelete.title}</strong>{" "}
              from Firestore? It will immediately be removed from Our Works and /portfolio.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-full border border-gray-200 text-xs font-semibold text-[var(--slate)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-xs font-semibold text-white disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified Works Table (Add / Edit / Feature / Delete for every item) */}
      <div className="rounded-3xl border border-gray-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-gray-200 bg-[var(--cloud)] text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
              <tr>
                <th className="py-3.5 px-5">Work Name</th>
                <th className="py-3.5 px-4">Website URL / Destination</th>
                <th className="py-3.5 px-4">Home Showcase</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[var(--slate)]">
                    Loading works from Firestore...
                  </td>
                </tr>
              ) : filteredWorks.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[var(--slate)]">
                    No works found. Click &quot;Add New Work&quot; above to add one.
                  </td>
                </tr>
              ) : (
                filteredWorks.map((work) => {
                  const safeLive = getSafeUrl(
                    work.liveUrl || work.deploymentDetails?.productionUrl
                  );
                  return (
                    <tr key={work.id} className="hover:bg-[var(--cloud)]/60">
                      <td className="py-4 px-5">
                        <div className="font-semibold text-[var(--ink)]">{work.title}</div>
                        <div className="text-[11px] text-[var(--slate)]">
                          {work.category} • /portfolio/{work.slug}
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs">
                        {safeLive ? (
                          <a
                            href={safeLive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--indigo)] hover:underline break-all"
                          >
                            <span>{safeLive}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        ) : (
                          <Link
                            href={`/portfolio/${work.slug}`}
                            target="_blank"
                            className="text-[var(--slate)] hover:text-[var(--indigo)] hover:underline"
                          >
                            Case study (/portfolio/{work.slug})
                          </Link>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(work)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                            work.isFeatured
                              ? "bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/25"
                              : "bg-gray-100 text-gray-500 border border-gray-200"
                          }`}
                        >
                          <Star className="h-3 w-3" />
                          <span>{work.isFeatured ? "Featured" : "Portfolio Only"}</span>
                        </button>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <a
                            href={safeLive || `/portfolio/${work.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                            title={safeLive ? "Open live website" : "View case study"}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                          <button
                            type="button"
                            onClick={() => openEditWork(work)}
                            className="p-2 rounded-lg text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                            title="Edit work"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(work)}
                            className="p-2 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50"
                            title="Delete work"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
