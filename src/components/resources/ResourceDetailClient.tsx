"use client";

import { useState } from "react";
import { Copy, Check, Download, ExternalLink, Eye } from "lucide-react";
import { ResourceItem, getResourceScripts, getSafeUrl } from "@/lib/resources";

async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for in-app mobile browsers (e.g. Instagram WebView)
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

export function ResourceDetailClient({ resource }: { resource: ResourceItem }) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const safeFileUrl = getSafeUrl(resource.fileUrl);
  const safeLinkUrl = getSafeUrl(resource.linkUrl);
  const scripts = getResourceScripts(resource);

  const handleCopy = async (textToCopy: string, idx: number) => {
    if (!textToCopy) return;
    try {
      await copyTextToClipboard(textToCopy);
      setCopiedIndex(idx);
      setTimeout(() => {
        setCopiedIndex((prev) => (prev === idx ? null : prev));
      }, 2000);
    } catch {
      // Clipboard blocked
    }
  };

  if (resource.type === "prompt") {
    if (scripts.length === 0) {
      return (
        <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 shadow-xs">
          <p className="text-sm text-[var(--slate)]">Prompt content coming soon.</p>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        {scripts.map((script, idx) => {
          const isCopied = copiedIndex === idx;
          return (
            <div
              key={`${script.title}-${idx}`}
              className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-4 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    {scripts.length > 1 ? `Script ${idx + 1} of ${scripts.length}` : "AI Prompt / Script"}
                  </span>
                  <h2 className="font-heading text-xl font-bold text-[var(--ink)] mt-0.5">
                    {script.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(script.content, idx)}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors shrink-0 ${
                    isCopied
                      ? "bg-emerald-600 text-white"
                      : "bg-[var(--indigo)] hover:bg-[var(--violet)] text-white"
                  }`}
                >
                  {isCopied ? (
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

              <div className="rounded-2xl border border-[var(--ink)]/10 bg-[var(--cloud)] p-4 sm:p-5 overflow-x-auto">
                <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm text-[var(--ink)] leading-relaxed select-all">
                  {script.content}
                </pre>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (resource.type === "pdf") {
    return (
      <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
            PDF Resource
          </span>
          <h2 className="font-heading text-xl font-bold text-[var(--ink)] mt-1">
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
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] hover:border-[var(--indigo)]/50 px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors"
            >
              <Eye className="h-4 w-4 text-[var(--indigo)]" />
              <span>View</span>
            </a>
          </div>
        ) : (
          <p className="text-sm text-[var(--slate)]">
            PDF link is not available yet.
          </p>
        )}
      </div>
    );
  }

  if (resource.type === "file") {
    return (
      <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
            Downloadable File
          </span>
          <h2 className="font-heading text-xl font-bold text-[var(--ink)] mt-1">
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
          <p className="text-sm text-[var(--slate)]">
            Download link is not available yet.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
          External Resource
        </span>
        <h2 className="font-heading text-xl font-bold text-[var(--ink)] mt-1">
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
        <p className="text-sm text-[var(--slate)]">
          Link is not available yet.
        </p>
      )}
    </div>
  );
}
