"use client";

import { useState } from "react";
import { Copy, Check, Download, ExternalLink, Eye } from "lucide-react";
import { ResourceItem, getSafeUrl } from "@/lib/resources";

export function ResourceDetailClient({ resource }: { resource: ResourceItem }) {
  const [copied, setCopied] = useState(false);

  const safeFileUrl = getSafeUrl(resource.fileUrl);
  const safeLinkUrl = getSafeUrl(resource.linkUrl);

  const handleCopy = async () => {
    const textToCopy = resource.content || "";
    if (!textToCopy) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      setCopied(true);
    } catch {
      // Fallback for in-app mobile browsers (e.g. Instagram WebView)
      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setTimeout(() => setCopied(false), 2000);
  };

  if (resource.type === "prompt") {
    return (
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
              AI Prompt
            </span>
            <h2 className="font-heading text-xl font-bold text-white mt-0.5">
              Copy & Paste Prompt
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-[var(--indigo)] hover:bg-[var(--violet)] text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[var(--ink)] p-4 sm:p-5 overflow-x-auto">
          <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm text-[var(--muted-on-dark)] leading-relaxed select-all">
            {resource.content || "Prompt content coming soon."}
          </pre>
        </div>
      </div>
    );
  }

  if (resource.type === "pdf") {
    return (
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
            PDF Resource
          </span>
          <h2 className="font-heading text-xl font-bold text-white mt-1">
            View or Download PDF
          </h2>
        </div>

        {safeFileUrl ? (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={safeFileUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </a>
            <a
              href={safeFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[var(--ink)] hover:border-[var(--cyan)]/60 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              <Eye className="h-4 w-4 text-[var(--cyan)]" />
              <span>View</span>
            </a>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted-on-dark)]">
            PDF link is not available yet.
          </p>
        )}
      </div>
    );
  }

  if (resource.type === "file") {
    return (
      <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
            Downloadable File
          </span>
          <h2 className="font-heading text-xl font-bold text-white mt-1">
            Get Your File
          </h2>
        </div>

        {safeFileUrl ? (
          <a
            href={safeFileUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </a>
        ) : (
          <p className="text-sm text-[var(--muted-on-dark)]">
            Download link is not available yet.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 space-y-5">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
          External Resource
        </span>
        <h2 className="font-heading text-xl font-bold text-white mt-1">
          Open Resource Link
        </h2>
      </div>

      {safeLinkUrl ? (
        <a
          href={safeLinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
        >
          <span>Open</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : (
        <p className="text-sm text-[var(--muted-on-dark)]">
          Link is not available yet.
        </p>
      )}
    </div>
  );
}
