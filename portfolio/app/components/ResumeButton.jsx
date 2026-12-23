"use client";

import { getResumeDownloadHref } from "@/app/utils/resumeDownload";

export default function ResumeButton({ href, label = "Download Resume" }) {
  const downloadHref = getResumeDownloadHref(href);

  return (
    <a
      href={downloadHref}
      type="application/pdf"
      download="Azizbek-Aslanov-Resume.pdf"
      className="group relative inline-flex h-12 w-full select-none items-center justify-center gap-3 overflow-hidden rounded-full bg-cta pl-6 pr-2 text-[14px] font-medium text-cta-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.35)] transition-[background-color,transform] duration-300 ease-out hover:bg-cta-hover active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-line/50 sm:w-auto"
    >
      {label}
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-full bg-cta-ink text-cta transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-px"
      >
        <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 2.5v8.5M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />
        </svg>
      </span>
    </a>
  );
}
