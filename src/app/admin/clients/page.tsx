"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Save,
  X,
  Upload,
  AlertCircle,
  CheckCircle2,
  Building2,
  ExternalLink,
  Type,
  Sparkles,
} from "lucide-react";
import { auth } from "@/lib/firebase/config";
import {
  ClientLogo,
  deleteAdminClientLogo,
  getAllAdminClientLogos,
  getSafeLogoSrc,
  saveAdminClientLogo,
  seedSampleClientLogosToFirestore,
  toggleClientLogoPublished,
} from "@/lib/firebase/clients";
import {
  TYPOGRAPHY_FONT_OPTIONS,
  TYPOGRAPHY_LOGO_PRESETS,
  TypographyFontId,
  TypographyLogoStyleId,
  buildTypographyLogoDataUrl,
  deriveShortLetters,
} from "@/lib/clientLogoGenerator";
import { getSafeUrl } from "@/lib/resources";

const EMPTY_LOGO: ClientLogo = {
  id: "",
  name: "",
  logoUrl: "",
  websiteUrl: "",
  published: true,
  createdAt: "",
  updatedAt: "",
};

/**
 * Resizes uploaded logo image in-browser so it stores cleanly in Firestore
 * without requiring Firebase Storage setup.
 */
async function fileToOptimizedDataUrl(file: File): Promise<string> {
  if (file.type === "image/svg+xml") {
    const text = await file.text();
    const encoded = btoa(unescape(encodeURIComponent(text)));
    const dataUrl = `data:image/svg+xml;base64,${encoded}`;
    if (dataUrl.length > 320_000) {
      throw new Error("SVG file is too large. Please keep logo SVGs under 200KB.");
    }
    return dataUrl;
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image file."));
      el.src = bitmapUrl;
    });

    const maxW = 360;
    const maxH = 160;
    const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
    const targetW = Math.max(1, Math.round(img.width * ratio));
    const targetH = Math.max(1, Math.round(img.height * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable.");

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    let dataUrl = canvas.toDataURL("image/png");
    if (dataUrl.length > 280_000) {
      dataUrl = canvas.toDataURL("image/webp", 0.88);
    }
    if (dataUrl.length > 320_000) {
      throw new Error("Image is too large even after resizing. Please pick a simpler logo file.");
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export default function AdminClientLogosPage() {
  const [logos, setLogos] = useState<ClientLogo[]>([]);
  const [loading, setLoading] = useState(true);
  const [firebaseAuthed, setFirebaseAuthed] = useState(false);

  const [draft, setDraft] = useState<ClientLogo | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [logoMode, setLogoMode] = useState<"typography" | "upload">("typography");

  // Typographic Logo Generator states
  const [shortLetters, setShortLetters] = useState("AIV");
  const [lettersTouched, setLettersTouched] = useState(false);
  const [taglineText, setTaglineText] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<TypographyLogoStyleId>("geometric");
  const [selectedFont, setSelectedFont] = useState<TypographyFontId>("black");

  const [processingFile, setProcessingFile] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<ClientLogo | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const revalidateHome = async () => {
    try {
      await fetch("/api/resources/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scope: "clients" }),
      });
    } catch {
      // ISR 60s handles fallback refresh
    }
  };

  const loadLogos = async (autoSeedIfFresh: boolean) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const { items, initialized } = await getAllAdminClientLogos();
      if (items.length === 0 && !initialized && autoSeedIfFresh && auth.currentUser) {
        const seeded = await seedSampleClientLogosToFirestore();
        setLogos(seeded);
        await revalidateHome();
      } else {
        setLogos(items);
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? `Could not load client logos: ${err.message}`
          : "Could not load client logos from Firestore."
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
        loadLogos(true);
      } else {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const openNewDraft = () => {
    const initialLetters = "AIV";
    setIsNew(true);
    setLogoMode("typography");
    setShortLetters(initialLetters);
    setLettersTouched(false);
    setTaglineText("");
    setSelectedStyle("geometric");
    setSelectedFont("black");
    setDraft({
      ...EMPTY_LOGO,
      logoUrl: buildTypographyLogoDataUrl(initialLetters, "geometric", "", "black"),
    });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const openEditDraft = (logo: ClientLogo) => {
    const derived = deriveShortLetters(logo.name);
    setIsNew(false);
    setLogoMode(logo.logoUrl.startsWith("data:image/svg+xml") ? "typography" : "upload");
    setShortLetters(derived);
    setLettersTouched(true);
    setTaglineText("");
    setSelectedStyle("geometric");
    setSelectedFont("black");
    setDraft({ ...logo });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const applyTypographyPreset = (
    letters: string,
    style: TypographyLogoStyleId,
    tagline: string,
    fontId: TypographyFontId = selectedFont
  ) => {
    if (!draft) return;
    const svgUrl = buildTypographyLogoDataUrl(letters, style, tagline, fontId);
    setSelectedStyle(style);
    setSelectedFont(fontId);
    setDraft({ ...draft, logoUrl: svgUrl });
  };

  const handleNameChange = (name: string) => {
    if (!draft) return;
    if (!lettersTouched && logoMode === "typography") {
      const nextLetters = deriveShortLetters(name);
      setShortLetters(nextLetters);
      setDraft({
        ...draft,
        name,
        logoUrl: buildTypographyLogoDataUrl(nextLetters, selectedStyle, taglineText, selectedFont),
      });
    } else {
      setDraft({ ...draft, name });
    }
  };

  const handleShortLettersChange = (val: string) => {
    setLettersTouched(true);
    const clean = val.slice(0, 12);
    setShortLetters(clean);
    if (draft && logoMode === "typography") {
      setDraft({
        ...draft,
        logoUrl: buildTypographyLogoDataUrl(clean, selectedStyle, taglineText, selectedFont),
      });
    }
  };

  const handleTaglineChange = (val: string) => {
    const clean = val.slice(0, 22);
    setTaglineText(clean);
    if (draft && logoMode === "typography") {
      setDraft({
        ...draft,
        logoUrl: buildTypographyLogoDataUrl(shortLetters, selectedStyle, clean, selectedFont),
      });
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setProcessingFile(true);
    setErrorMsg("");
    try {
      const optimized = await fileToOptimizedDataUrl(file);
      const suggestedName =
        draft.name.trim() ||
        file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      setDraft({ ...draft, logoUrl: optimized, name: suggestedName });
      setSuccessMsg(`Loaded "${file.name}" and optimized for Home marquee.`);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to read logo image.");
    } finally {
      setProcessingFile(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setErrorMsg("");
    setSuccessMsg("");

    if (!draft.name.trim()) {
      setErrorMsg("Client name is required (used as accessible alt text).");
      return;
    }
    if (!getSafeLogoSrc(draft.logoUrl)) {
      setErrorMsg("Please select a typography logo style or upload an image / URL.");
      return;
    }
    if (draft.websiteUrl.trim() && !getSafeUrl(draft.websiteUrl)) {
      setErrorMsg("Optional website URL must start with http:// or https://.");
      return;
    }

    setSaving(true);
    try {
      const saved = await saveAdminClientLogo(draft, isNew);
      setLogos((prev) =>
        isNew ? [saved, ...prev] : prev.map((item) => (item.id === saved.id ? saved : item))
      );
      await revalidateHome();
      setDraft(null);
      setSuccessMsg(`Saved client logo "${saved.name}".`);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to save client logo.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (logo: ClientLogo) => {
    setErrorMsg("");
    const next = !logo.published;
    try {
      await toggleClientLogoPublished(logo.id, next);
      setLogos((prev) =>
        prev.map((item) => (item.id === logo.id ? { ...item, published: next } : item))
      );
      await revalidateHome();
      setSuccessMsg(
        next ? `"${logo.name}" is now visible on Home.` : `"${logo.name}" is now hidden.`
      );
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update visibility.");
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    setErrorMsg("");
    try {
      await deleteAdminClientLogo(confirmDelete.id);
      setLogos((prev) => prev.filter((item) => item.id !== confirmDelete.id));
      await revalidateHome();
      setSuccessMsg(`Deleted "${confirmDelete.name}".`);
      setConfirmDelete(null);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete logo.");
    } finally {
      setDeleting(false);
    }
  };

  const handleRestoreSamples = async () => {
    setErrorMsg("");
    try {
      const seeded = await seedSampleClientLogosToFirestore();
      setLogos(seeded);
      await revalidateHome();
      setSuccessMsg("Restored sample client logos.");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to restore samples.");
    }
  };

  const previewSrc = draft ? getSafeLogoSrc(draft.logoUrl) : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            Client Logos Manager
          </h1>
          <p className="text-sm text-[var(--slate)] mt-1">
            Add real client logos (upload an image or generate a clean typography logo in seconds)
            for the{" "}
            <Link href="/#our-clients" target="_blank" className="text-[var(--indigo)] font-semibold hover:underline">
              Our Clients
            </Link>{" "}
            marquee.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!loading && firebaseAuthed && logos.length === 0 && (
            <button
              type="button"
              onClick={handleRestoreSamples}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--indigo)]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[var(--indigo)] hover:bg-[var(--cloud)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Restore Sample Logos</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNewDraft}
            disabled={!firebaseAuthed}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            <span>Add Client Logo</span>
          </button>
        </div>
      </div>

      {!loading && !firebaseAuthed && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Firebase sign-in required:</strong> Sign in with your Firebase email and
            password at `/admin/login` to add, generate, or delete client logos.
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Add / Edit Panel */}
      {draft && (
        <div className="rounded-3xl border border-[var(--indigo)]/30 bg-white p-6 sm:p-8 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <h2 className="font-heading text-xl font-bold text-[var(--ink)]">
              {isNew ? "Add Client Logo" : `Edit Logo: ${draft.name}`}
            </h2>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700"
              aria-label="Close editor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <form onSubmit={handleSave} className="xl:col-span-7 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Client / Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. KRM Builders"
                  value={draft.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              {/* Mode Switcher: Typography Logo Generator vs Image Upload */}
              <div className="flex items-center gap-2 p-1 rounded-2xl bg-[var(--cloud)] border border-gray-200 w-fit">
                <button
                  type="button"
                  onClick={() => {
                    setLogoMode("typography");
                    applyTypographyPreset(shortLetters, selectedStyle, taglineText);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    logoMode === "typography"
                      ? "bg-[var(--ink)] text-white"
                      : "text-[var(--slate)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Type className="h-3.5 w-3.5" />
                  <span>Create Typography Logo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLogoMode("upload")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    logoMode === "upload"
                      ? "bg-[var(--ink)] text-white"
                      : "text-[var(--slate)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload Image / URL</span>
                </button>
              </div>

              {logoMode === "typography" ? (
                <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                        Short Letters / Text (2–10 chars) *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. KRM"
                        value={shortLetters}
                        onChange={(e) => handleShortLettersChange(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white font-heading text-sm font-bold uppercase tracking-wider text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                        Subtitle / Tagline (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. STUDIO"
                        value={taglineText}
                        onChange={(e) => handleTaglineChange(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm uppercase tracking-wider text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-2">
                      Choose Bold Font Typeface
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TYPOGRAPHY_FONT_OPTIONS.map((fontOpt) => {
                        const isFontActive = selectedFont === fontOpt.id;
                        return (
                          <button
                            key={fontOpt.id}
                            type="button"
                            onClick={() =>
                              applyTypographyPreset(
                                shortLetters,
                                selectedStyle,
                                taglineText,
                                fontOpt.id
                              )
                            }
                            className={`rounded-xl border px-3 py-2 text-left transition-all ${
                              isFontActive
                                ? "border-[var(--indigo)] bg-[var(--indigo)] text-white shadow-xs"
                                : "border-gray-200 bg-white text-[var(--ink)] hover:border-[var(--indigo)]/50"
                            }`}
                          >
                            <div
                              className="text-sm leading-tight uppercase truncate"
                              style={{
                                fontFamily: fontOpt.fontFamily,
                                fontWeight: fontOpt.fontWeight,
                                fontStyle: fontOpt.fontStyle,
                              }}
                            >
                              {(shortLetters.trim() || "AIV").slice(0, 6)}
                            </div>
                            <div
                              className={`text-[10px] mt-0.5 font-medium ${
                                isFontActive ? "text-white/85" : "text-[var(--slate)]"
                              }`}
                            >
                              {fontOpt.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-2.5">
                      Pick Any Typography Logo Style
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {TYPOGRAPHY_LOGO_PRESETS.map((preset) => {
                        const presetUrl = buildTypographyLogoDataUrl(
                          shortLetters,
                          preset.id,
                          taglineText,
                          selectedFont
                        );
                        const isSelected =
                          selectedStyle === preset.id && draft.logoUrl === presetUrl;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              applyTypographyPreset(
                                shortLetters,
                                preset.id,
                                taglineText,
                                selectedFont
                              )
                            }
                            className={`rounded-2xl border p-3 bg-white text-left transition-all ${
                              isSelected
                                ? "border-[var(--indigo)] ring-2 ring-[var(--indigo)]/20"
                                : "border-gray-200 hover:border-[var(--indigo)]/50"
                            }`}
                          >
                            <div className="h-14 flex items-center justify-center rounded-xl bg-[var(--cloud)] px-3 mb-2">
                              <img
                                src={presetUrl}
                                alt={`${preset.label} style preview`}
                                className="max-h-11 w-auto object-contain"
                              />
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[var(--ink)]">{preset.label}</span>
                              {isSelected && (
                                <span className="text-[10px] font-bold uppercase text-[var(--indigo)]">
                                  Selected
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      Logo Image (Upload File or Paste URL) *
                    </label>
                    <label className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer w-fit">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{processingFile ? "Optimizing..." : "Upload Logo Image"}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
                        className="hidden"
                        onChange={handleFileSelect}
                        disabled={processingFile}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="https://... (or click Upload Logo Image above)"
                    value={draft.logoUrl}
                    onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white font-mono text-xs text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                  />
                  <p className="text-[11px] text-[var(--slate)]">
                    Uploaded PNG, SVG, JPG, or WebP files are automatically resized cleanly — works
                    instantly without needing Firebase Storage.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  Client Website URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://client-website.com"
                  value={draft.websiteUrl}
                  onChange={(e) => setDraft({ ...draft, websiteUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[var(--cloud)] font-mono text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-[var(--ink)]">
                  <input
                    type="checkbox"
                    checked={draft.published}
                    onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                    className="h-4 w-4 accent-[var(--indigo)]"
                  />
                  <span>Visible on Home (&quot;Our Clients&quot;)</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDraft(null)}
                    className="px-5 py-2.5 rounded-full border border-gray-200 text-xs font-semibold text-[var(--slate)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || processingFile}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] hover:bg-[var(--violet)] px-6 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saving ? "Saving..." : "Save Client Logo"}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Marquee Tile Preview */}
            <div className="xl:col-span-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
                Home Marquee Card Preview
              </div>
              <div className="rounded-3xl bg-[var(--cloud)] border border-[var(--ink)]/10 p-8 flex items-center justify-center">
                <div className="flex items-center justify-center h-20 w-52 rounded-2xl border border-[var(--ink)]/10 bg-white px-6 py-3 shadow-xs">
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      alt={draft.name || "Client logo preview"}
                      className="max-h-12 w-auto object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-[var(--slate)]">
                      <Building2 className="h-4 w-4" />
                      <span>Logo Preview</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
              Delete Client Logo?
            </h3>
            <p className="text-sm text-[var(--slate)]">
              Permanently remove{" "}
              <strong className="text-[var(--ink)]">{confirmDelete.name}</strong> from the Our
              Clients marquee?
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

      {/* Logos Grid */}
      <div className="rounded-3xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--ink)]">
            Client Logos ({logos.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-[var(--slate)]">
            Loading client logos from Firestore...
          </div>
        ) : logos.length === 0 ? (
          <div className="p-10 text-center text-sm text-[var(--slate)]">
            No client logos added yet. Click &quot;Add Client Logo&quot; above to upload an image
            or generate a typography logo.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6">
            {logos.map((logo) => {
              const safeSrc = getSafeLogoSrc(logo.logoUrl);
              const safeSite = getSafeUrl(logo.websiteUrl);
              return (
                <div
                  key={logo.id}
                  className="rounded-2xl border border-gray-200 bg-[var(--cloud)] p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-center h-24 rounded-xl bg-white border border-gray-100 p-4">
                    {safeSrc ? (
                      <img
                        src={safeSrc}
                        alt={logo.name}
                        className="max-h-14 w-auto object-contain"
                      />
                    ) : (
                      <Building2 className="h-6 w-6 text-gray-300" />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[var(--ink)] truncate">
                        {logo.name}
                      </div>
                      {safeSite && (
                        <a
                          href={safeSite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[var(--indigo)] hover:underline truncate max-w-full"
                        >
                          <span>Visit</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(logo)}
                        className={`p-2 rounded-lg text-xs ${
                          logo.published
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-white text-gray-400 border border-gray-200"
                        }`}
                        title={logo.published ? "Visible on Home (click to hide)" : "Hidden"}
                      >
                        {logo.published ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditDraft(logo)}
                        className="p-2 rounded-lg bg-white border border-gray-200 text-[var(--slate)] hover:text-[var(--indigo)]"
                        title="Edit client logo"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(logo)}
                        className="p-2 rounded-lg bg-white border border-gray-200 text-red-500 hover:bg-red-50"
                        title="Delete client logo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
