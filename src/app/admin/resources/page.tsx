"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import {
  Sparkles,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Save,
  X,
  ArrowUp,
  ArrowDown,
  Upload,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Search,
  Pin,
} from "lucide-react";
import { auth } from "@/lib/firebase/config";
import {
  DEFAULT_SEED_RESOURCE,
  ResourceItem,
  ResourceType,
  getResourceTypeLabel,
  getSafeUrl,
  isValidSlug,
  slugifyResourceTitle,
  sortResources,
} from "@/lib/resources";
import {
  deleteAdminResource,
  getAllAdminResources,
  saveAdminResource,
  seedDefaultResourceToFirestore,
  toggleResourcePinned,
  toggleResourcePublished,
  uploadResourceFile,
} from "@/lib/firebase/resources";
import { ResourceCard } from "@/components/resources/ResourceCard";

const EMPTY_DRAFT: ResourceItem = {
  id: "",
  title: "",
  titleMl: "",
  slug: "",
  summary: "",
  summaryMl: "",
  type: "prompt",
  tag: "",
  keyword: "",
  guide: "",
  steps: ["Copy the prompt", "Open your tool and paste it"],
  content: "",
  scripts: [{ title: "Script 1", content: "" }],
  fileUrl: "",
  linkUrl: "",
  note: "",
  reelUrl: "",
  coverImageUrl: "",
  published: true,
  pinned: false,
  createdAt: "",
  updatedAt: "",
};

export default function AdminResourcesPage() {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [firebaseAuthed, setFirebaseAuthed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "hidden">("all");

  // Editor state
  const [draft, setDraft] = useState<ResourceItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [previousSlug, setPreviousSlug] = useState("");

  // Action states
  const [saving, setSaving] = useState(false);
  const [uploadingFile, setUploadingFile] = useState<number | null>(null);
  const [uploadingCover, setUploadingCover] = useState<number | null>(null);
  const [confirmDeleteItem, setConfirmDeleteItem] = useState<ResourceItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const revalidatePublicPages = async (slug?: string, prevSlug?: string) => {
    try {
      await fetch("/api/resources/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, previousSlug: prevSlug }),
      });
    } catch {
      // Non-blocking: ISR 60s handles fallback refresh
    }
  };

  const loadResources = async (autoSeedIfFresh: boolean) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const { items, initialized } = await getAllAdminResources();
      if (items.length === 0 && !initialized && autoSeedIfFresh && auth.currentUser) {
        const seeded = await seedDefaultResourceToFirestore();
        setResources([seeded]);
        await revalidatePublicPages(seeded.slug);
      } else {
        setResources(items);
      }
    } catch (err: unknown) {
      console.error("Admin loadResources error:", err);
      setErrorMsg(
        err instanceof Error
          ? `Could not load resources from Firestore: ${err.message}`
          : "Could not load resources from Firestore. Check your Firestore rules and Firebase sign-in."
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
        loadResources(true);
      } else {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const openNewEditor = () => {
    setIsNew(true);
    setSlugTouched(false);
    setPreviousSlug("");
    setDraft({
      ...EMPTY_DRAFT,
      steps: ["Copy the prompt", "Paste and run it"],
      scripts: [{ title: "Script 1", content: "" }],
    });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const openEditEditor = (item: ResourceItem) => {
    setIsNew(false);
    setSlugTouched(true);
    setPreviousSlug(item.slug);
    const initialScripts =
      item.scripts && item.scripts.length > 0
        ? item.scripts.map((s) => ({ ...s }))
        : item.content.trim()
          ? [{ title: item.title || "Main Script", content: item.content }]
          : [{ title: "Script 1", content: "" }];
    setDraft({
      ...item,
      guide: item.guide || "",
      scripts: initialScripts,
      steps: item.steps.length > 0 ? [...item.steps] : [],
    });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleTitleChange = (title: string) => {
    if (!draft) return;
    const nextSlug = !slugTouched && isNew ? slugifyResourceTitle(title) : draft.slug;
    setDraft({ ...draft, title, slug: nextSlug });
  };

  const handleSlugChange = (val: string) => {
    if (!draft) return;
    setSlugTouched(true);
    setDraft({ ...draft, slug: slugifyResourceTitle(val) });
  };

  const addStep = () => {
    if (!draft) return;
    setDraft({ ...draft, steps: [...draft.steps, ""] });
  };

  const updateStep = (index: number, value: string) => {
    if (!draft) return;
    const next = [...draft.steps];
    next[index] = value;
    setDraft({ ...draft, steps: next });
  };

  const removeStep = (index: number) => {
    if (!draft) return;
    setDraft({ ...draft, steps: draft.steps.filter((_, idx) => idx !== index) });
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    if (!draft) return;
    const target = index + direction;
    if (target < 0 || target >= draft.steps.length) return;
    const next = [...draft.steps];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setDraft({ ...draft, steps: next });
  };

  const addScript = () => {
    if (!draft) return;
    const current = draft.scripts || [];
    setDraft({
      ...draft,
      scripts: [...current, { title: `Script ${current.length + 1}`, content: "" }],
    });
  };

  const updateScriptField = (index: number, field: "title" | "content", value: string) => {
    if (!draft) return;
    const next = [...(draft.scripts || [])];
    if (!next[index]) return;
    next[index] = { ...next[index], [field]: value };
    setDraft({
      ...draft,
      scripts: next,
      content: next[0]?.content ?? draft.content,
    });
  };

  const removeScript = (index: number) => {
    if (!draft) return;
    const current = draft.scripts || [];
    if (current.length <= 1) return;
    const next = current.filter((_, idx) => idx !== index);
    setDraft({
      ...draft,
      scripts: next,
      content: next[0]?.content ?? "",
    });
  };

  const moveScript = (index: number, direction: -1 | 1) => {
    if (!draft) return;
    const current = [...(draft.scripts || [])];
    const target = index + direction;
    if (target < 0 || target >= current.length) return;
    const [moved] = current.splice(index, 1);
    current.splice(target, 0, moved);
    setDraft({
      ...draft,
      scripts: current,
      content: current[0]?.content ?? draft.content,
    });
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    targetField: "fileUrl" | "coverImageUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setErrorMsg("");

    const slugForName = draft.slug || slugifyResourceTitle(draft.title) || "resource";
    const folder = targetField === "fileUrl" ? "files" : "covers";
    const setPct = targetField === "fileUrl" ? setUploadingFile : setUploadingCover;

    try {
      setPct(1);
      const url = await uploadResourceFile(file, slugForName, folder, (pct) => setPct(pct));
      setDraft((prev) => (prev ? { ...prev, [targetField]: url } : prev));
      setSuccessMsg(`${file.name} uploaded to Firebase Storage.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? `Upload failed: ${err.message}`
          : "Upload failed. Check Storage rules."
      );
    } finally {
      setPct(null);
      e.target.value = "";
    }
  };

  const validateDraft = (item: ResourceItem): string | null => {
    if (!item.title.trim()) return "Title is required.";
    if (!item.slug.trim()) return "Slug is required.";
    if (!isValidSlug(item.slug.trim())) {
      return "Slug must use lowercase letters, numbers, and hyphens only (e.g. home-tour).";
    }
    const duplicate = resources.find(
      (r) => r.slug.toLowerCase() === item.slug.trim().toLowerCase() && r.id !== item.id
    );
    if (duplicate) {
      return `The slug "${item.slug}" is already used by "${duplicate.title}". Please pick a unique slug.`;
    }
    if (!item.summary.trim()) return "Summary is required.";
    if (!item.keyword.trim()) return "Instagram keyword is required (e.g. TOUR).";

    if (item.type === "prompt") {
      const validScripts = (item.scripts || []).filter((s) => s.content.trim().length > 0);
      if (validScripts.length === 0 && !item.content.trim()) {
        return "Add at least one script / prompt text for Prompt resources.";
      }
      if (validScripts.some((s) => !s.title.trim())) {
        return "Please enter a name for every script you added.";
      }
    }
    if ((item.type === "pdf" || item.type === "file") && !getSafeUrl(item.fileUrl)) {
      return "A valid http/https file URL (or uploaded file) is required.";
    }
    if (item.type === "link" && !getSafeUrl(item.linkUrl)) {
      return "A valid http/https destination URL is required.";
    }
    if (item.reelUrl.trim() && !getSafeUrl(item.reelUrl)) {
      return "Reel URL must start with http:// or https://.";
    }
    if (item.coverImageUrl.trim() && !getSafeUrl(item.coverImageUrl)) {
      return "Cover image URL must start with http:// or https:// (or start with /).";
    }
    return null;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    setErrorMsg("");
    setSuccessMsg("");

    const validationError = validateDraft(draft);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSaving(true);
    try {
      const saved = await saveAdminResource(draft, isNew);
      if (isNew) {
        setResources((prev) => sortResources([saved, ...prev]));
      } else {
        setResources((prev) =>
          sortResources(prev.map((r) => (r.id === saved.id ? saved : r)))
        );
      }
      await revalidatePublicPages(saved.slug, previousSlug);
      setDraft(null);
      setSuccessMsg(`Saved "${saved.title}" successfully.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? `Save failed: ${err.message}` : "Failed to save resource."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: ResourceItem) => {
    setErrorMsg("");
    setSuccessMsg("");
    const nextPublished = !item.published;
    try {
      await toggleResourcePublished(item.id, nextPublished);
      setResources((prev) =>
        prev.map((r) =>
          r.id === item.id
            ? { ...r, published: nextPublished, updatedAt: new Date().toISOString() }
            : r
        )
      );
      await revalidatePublicPages(item.slug);
      setSuccessMsg(
        nextPublished
          ? `"${item.title}" is now published.`
          : `"${item.title}" is now hidden from visitors.`
      );
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update publish status.");
    }
  };

  const handleTogglePinned = async (item: ResourceItem) => {
    setErrorMsg("");
    setSuccessMsg("");
    const nextPinned = !Boolean(item.pinned);
    try {
      await toggleResourcePinned(item.id, nextPinned);
      setResources((prev) =>
        sortResources(
          prev.map((r) =>
            r.id === item.id
              ? { ...r, pinned: nextPinned, updatedAt: new Date().toISOString() }
              : r
          )
        )
      );
      await revalidatePublicPages(item.slug);
      setSuccessMsg(
        nextPinned
          ? `"${item.title}" is now pinned to the top of /resources.`
          : `"${item.title}" was unpinned.`
      );
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update pin status.");
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteItem) return;
    setDeleting(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminResource(confirmDeleteItem.id);
      setResources((prev) => prev.filter((r) => r.id !== confirmDeleteItem.id));
      await revalidatePublicPages(confirmDeleteItem.slug);
      setSuccessMsg(`Deleted "${confirmDeleteItem.title}".`);
      setConfirmDeleteItem(null);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete resource.");
    } finally {
      setDeleting(false);
    }
  };

  const handleSeedDefault = async () => {
    setErrorMsg("");
    try {
      const seeded = await seedDefaultResourceToFirestore();
      setResources((prev) => {
        const exists = prev.some((r) => r.id === seeded.id);
        return exists ? prev : [seeded, ...prev];
      });
      await revalidatePublicPages(seeded.slug);
      setSuccessMsg(`Seeded "${seeded.title}" (${seeded.slug}) to Firestore.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not seed default resource."
      );
    }
  };

  const filteredList = resources.filter((item) => {
    if (statusFilter === "published" && !item.published) return false;
    if (statusFilter === "hidden" && item.published) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q) ||
      item.keyword.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            Free Resources Manager
          </h1>
          <p className="text-sm text-[var(--slate)] mt-1">
            Add, edit, hide, or delete Instagram reel resources displayed at{" "}
            <Link href="/resources" target="_blank" className="text-[var(--indigo)] font-semibold hover:underline">
              /resources
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!resources.some((r) => r.slug === DEFAULT_SEED_RESOURCE.slug) && firebaseAuthed && (
            <button
              type="button"
              onClick={handleSeedDefault}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--indigo)]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[var(--indigo)] hover:bg-[var(--cloud)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Seed &quot;home-tour&quot;</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNewEditor}
            disabled={!firebaseAuthed}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            <span>Add Resource Tile</span>
          </button>
        </div>
      </div>

      {/* Firebase Auth Notice */}
      {!loading && !firebaseAuthed && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Firebase sign-in required:</strong> Firestore and Storage rules allow resource
            changes only for your authenticated Firebase account. Please sign out and sign in with
            your Firebase email and password.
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
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Editor Modal / Panel with Live Preview */}
      {draft && (
        <div className="rounded-3xl border border-[var(--indigo)]/25 bg-white p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h2 className="font-heading text-lg font-bold text-[var(--ink)]">
                {isNew ? "Add New Resource Tile" : `Edit: ${draft.title || draft.slug}`}
              </h2>
              <p className="text-xs text-[var(--slate)]">
                Public URL: <code className="font-mono">/resources/{draft.slug || "..."}</code>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-500"
              aria-label="Close editor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <form onSubmit={handleSave} className="xl:col-span-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. House Plan to Home Tour"
                    value={draft.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Title (Malayalam)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. വീടിന്റെ പ്ലാൻ ഹോം ടൂർ ആക്കാം"
                    value={draft.titleMl}
                    onChange={(e) => setDraft({ ...draft, titleMl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Unique Slug *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="home-tour"
                    value={draft.slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Resource Type *
                  </label>
                  <select
                    value={draft.type}
                    onChange={(e) =>
                      setDraft({ ...draft, type: e.target.value as ResourceType })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm font-semibold text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  >
                    <option value="prompt">Prompt (Copyable Text)</option>
                    <option value="pdf">PDF Document (Upload or URL)</option>
                    <option value="file">File / Template (Upload or URL)</option>
                    <option value="link">External Link</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Instagram Keyword *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. TOUR"
                    value={draft.keyword}
                    onChange={(e) =>
                      setDraft({ ...draft, keyword: e.target.value.toUpperCase() })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Category Tag
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AI Simulation"
                    value={draft.tag}
                    onChange={(e) => setDraft({ ...draft, tag: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Short Summary (English) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="2-line description shown on the resource tile..."
                    value={draft.summary}
                    onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Summary (Malayalam)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="മലയാളം വിവരണം (ഓപ്ഷണൽ)..."
                    value={draft.summaryMl}
                    onChange={(e) => setDraft({ ...draft, summaryMl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Prominent Guide / Explanation */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  How to Do This / Explanation (Shown Big at Top)
                </label>
                <textarea
                  rows={4}
                  placeholder="Write a clear explanation on how this resource works and how visitors should use it (shown prominently at the top of the resource page)..."
                  value={draft.guide || ""}
                  onChange={(e) => setDraft({ ...draft, guide: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              {/* Dynamic Type-Specific Fields */}
              {draft.type === "prompt" && (
                <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                        Scripts / Prompts *
                      </span>
                      <p className="text-[11px] text-[var(--slate)]">
                        Add one or multiple named scripts. Each gets its own Copy button.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addScript}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-gray-200 px-3.5 py-1.5 text-xs font-semibold text-[var(--indigo)] hover:border-[var(--indigo)] w-fit"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Script</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(draft.scripts || []).map((script, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-gray-200 bg-white p-4 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-1">
                            <span className="inline-flex h-6 px-2 items-center justify-center rounded-full bg-[var(--cloud)] text-[11px] font-bold text-[var(--indigo)] shrink-0">
                              #{idx + 1}
                            </span>
                            <input
                              type="text"
                              required
                              placeholder={`Script ${idx + 1} Name (e.g. Step 1 Prompt)`}
                              value={script.title}
                              onChange={(e) => updateScriptField(idx, "title", e.target.value)}
                              className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-[var(--cloud)] text-xs sm:text-sm font-semibold text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                            />
                          </div>

                          <div className="flex items-center gap-1.5 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => moveScript(idx, -1)}
                              disabled={idx === 0}
                              className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-30"
                              aria-label="Move script up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveScript(idx, 1)}
                              disabled={idx === (draft.scripts?.length || 0) - 1}
                              className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-30"
                              aria-label="Move script down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            {(draft.scripts?.length || 0) > 1 && (
                              <button
                                type="button"
                                onClick={() => removeScript(idx)}
                                className="p-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                                aria-label="Remove script"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <textarea
                          rows={5}
                          required
                          placeholder="Paste script or AI prompt content here..."
                          value={script.content}
                          onChange={(e) => updateScriptField(idx, "content", e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(draft.type === "pdf" || draft.type === "file") && (
                <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      {draft.type === "pdf" ? "PDF File (Upload or URL) *" : "File (Upload or URL) *"}
                    </label>
                    <label className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer w-fit">
                      <Upload className="h-3.5 w-3.5" />
                      <span>
                        {uploadingFile !== null
                          ? `Uploading ${uploadingFile}%...`
                          : "Upload to Firebase Storage"}
                      </span>
                      <input
                        type="file"
                        accept={draft.type === "pdf" ? ".pdf,application/pdf" : "*/*"}
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, "fileUrl")}
                        disabled={uploadingFile !== null}
                      />
                    </label>
                  </div>
                  <input
                    type="url"
                    required
                    placeholder="https://firebasestorage.googleapis.com/..."
                    value={draft.fileUrl}
                    onChange={(e) => setDraft({ ...draft, fileUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
              )}

              {draft.type === "link" && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Destination Link URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://..."
                    value={draft.linkUrl}
                    onChange={(e) => setDraft({ ...draft, linkUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
              )}

              {/* How to Use Steps */}
              <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                    How to Use Steps
                  </span>
                  <button
                    type="button"
                    onClick={addStep}
                    className="inline-flex items-center gap-1 rounded-full bg-white border border-gray-200 px-3 py-1 text-xs font-semibold text-[var(--indigo)] hover:border-[var(--indigo)]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Step</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {draft.steps.map((stepText, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-6 text-center font-mono text-xs font-bold text-[var(--slate)]">
                        {idx + 1}.
                      </span>
                      <input
                        type="text"
                        value={stepText}
                        onChange={(e) => updateStep(idx, e.target.value)}
                        placeholder={`Step ${idx + 1}...`}
                        className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => moveStep(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-30"
                        aria-label="Move step up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveStep(idx, 1)}
                        disabled={idx === draft.steps.length - 1}
                        className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-30"
                        aria-label="Move step down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeStep(idx)}
                        className="p-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                        aria-label="Remove step"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                  {draft.steps.length === 0 && (
                    <p className="text-xs text-[var(--slate)]">No steps added yet.</p>
                  )}
                </div>
              </div>

              {/* Optional Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      Cover Image (Optional)
                    </label>
                    <label className="text-[11px] font-semibold text-[var(--indigo)] hover:underline cursor-pointer">
                      {uploadingCover !== null ? `Uploading ${uploadingCover}%...` : "Upload image"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, "coverImageUrl")}
                        disabled={uploadingCover !== null}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    placeholder="https://... or /assets/..."
                    value={draft.coverImageUrl}
                    onChange={(e) => setDraft({ ...draft, coverImageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    Instagram Reel URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://instagram.com/reel/..."
                    value={draft.reelUrl}
                    onChange={(e) => setDraft({ ...draft, reelUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Honest Note / Disclaimer (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. This is a simulation to understand the layout..."
                  value={draft.note}
                  onChange={(e) => setDraft({ ...draft, note: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
                <div className="flex flex-wrap items-center gap-5">
                  <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--ink)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draft.published}
                      onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                      className="h-4 w-4 accent-[var(--indigo)]"
                    />
                    <span>Published (visible at /resources)</span>
                  </label>

                  <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--ink)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.pinned)}
                      onChange={(e) => setDraft({ ...draft, pinned: e.target.checked })}
                      className="h-4 w-4 accent-[var(--indigo)]"
                    />
                    <span className="inline-flex items-center gap-1">
                      <Pin className="h-3.5 w-3.5 text-[var(--indigo)]" />
                      <span>Pin to Top</span>
                    </span>
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDraft(null)}
                    className="px-5 py-2.5 rounded-full border border-gray-200 text-xs font-semibold text-[var(--slate)] hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-6 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saving ? "Saving..." : "Save Resource"}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Live Card Preview Column */}
            <div className="xl:col-span-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
                Live Card Preview
              </div>
              <div className="rounded-[28px] bg-[var(--cloud)] p-4 border border-[var(--ink)]/10">
                <ResourceCard resource={draft} previewOnly={true} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title, slug, or keyword..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-[var(--cloud)] text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["all", "published", "hidden"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize ${
                statusFilter === status
                  ? "bg-[var(--ink)] text-white"
                  : "bg-[var(--cloud)] text-[var(--slate)] hover:text-[var(--ink)]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
              Delete Resource Tile?
            </h3>
            <p className="text-sm text-[var(--slate)]">
              Are you sure you want to permanently delete{" "}
              <strong className="text-[var(--ink)]">{confirmDeleteItem.title}</strong> (
              <code>/resources/{confirmDeleteItem.slug}</code>)? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteItem(null)}
                className="px-4 py-2 rounded-full border border-gray-200 text-xs font-semibold text-[var(--slate)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-xs font-semibold text-white disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resources Table */}
      <div className="rounded-3xl border border-gray-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--cloud)] border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
              <tr>
                <th className="py-3.5 px-5">Resource</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Keyword</th>
                <th className="py-3.5 px-4">Visibility</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[var(--slate)]">
                    Loading resources from Firestore...
                  </td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[var(--slate)]">
                    No resources found. Click &quot;Add Resource Tile&quot; to create one.
                  </td>
                </tr>
              ) : (
                filteredList.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--cloud)]/60">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[var(--ink)]">{item.title}</span>
                        {item.pinned && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)]/10 border border-[var(--indigo)]/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--indigo)]">
                            <Pin className="h-2.5 w-2.5" />
                            <span>Pinned</span>
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--slate)]">
                        /resources/{item.slug}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex rounded-full bg-[var(--cloud)] border border-gray-200 px-2.5 py-0.5 text-xs font-semibold text-[var(--ink)]">
                        {getResourceTypeLabel(item.type)}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs font-bold text-[var(--indigo)]">
                      {item.keyword}
                    </td>
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(item)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          item.published
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-gray-100 text-gray-600 border border-gray-200"
                        }`}
                      >
                        {item.published ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hidden</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePinned(item)}
                          className={`p-2 rounded-lg transition-colors ${
                            item.pinned
                              ? "text-[var(--indigo)] bg-[var(--indigo)]/10 hover:bg-[var(--indigo)]/20"
                              : "text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                          }`}
                          title={item.pinned ? "Unpin from top" : "Pin to top"}
                        >
                          <Pin className="h-4 w-4" />
                        </button>
                        {item.published && (
                          <Link
                            href={`/resources/${item.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                            title="View public page"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditEditor(item)}
                          className="p-2 rounded-lg text-[var(--slate)] hover:text-[var(--indigo)] hover:bg-[var(--cloud)]"
                          title="Edit resource"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteItem(item)}
                          className="p-2 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50"
                          title="Delete resource"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
