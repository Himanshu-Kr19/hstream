import { useEffect, useState } from 'react';
import { Check, Github, Instagram, Linkedin, Mail, Share2 } from 'lucide-react';

const ICON_BTN_CLASS =
  'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition-colors hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-white';

export function CreatorSpotlight() {
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    if (!copiedToast) return;
    const timer = window.setTimeout(() => setCopiedToast(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copiedToast]);

  const handleCopyShareLink = async () => {
    const shareUrl = window.location.href;
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedToast(true);
    }
  };

  return (
    <section aria-labelledby="creator-spotlight-heading" className="space-y-3">
      <h2
        id="creator-spotlight-heading"
        className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg"
      >
        Creator Spotlight
      </h2>

      <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-[#111827]/90 sm:p-7">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          {/* Default Dark-Blue-Bordered Circular Avatar with Silhouette Fallback */}
          <div
            className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-2 border-sky-500/45 bg-sky-50 shadow-[0_0_24px_rgba(56,189,248,0.14)] dark:border-sky-400/35 dark:bg-[#0B1220] sm:h-32 sm:w-32"
            aria-hidden="true"
          >
            <div className="flex h-[88%] w-[88%] items-center justify-center overflow-hidden rounded-full bg-sky-500/10 dark:bg-sky-500/10">
              <svg
                viewBox="0 0 64 64"
                className="h-16 w-16 text-sky-600/60 dark:text-sky-300/35 sm:h-20 sm:w-20"
                fill="currentColor"
              >
                <circle cx="32" cy="23" r="11" />
                <path d="M12 56c0-10.5 9-18 20-18s20 7.5 20 18v2H12v-2Z" />
              </svg>
            </div>
          </div>

          {/* Creator Details & Action Links */}
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Himanshu Kumar
              </h3>
              <span className="inline-flex items-center rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                Creator &amp; Developer of HStream • BTech CSE
              </span>
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Built by Himanshu Kumar to make free-to-air Indian TV news, music, devotional,
              entertainment channels effortless to watch on any browser or smart TV setup—with zero
              logins, zero ads, and full keyboard/remote support.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://github.com/Himanshu-Kr19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Himanshu Kumar on GitHub"
                title="GitHub"
                className={ICON_BTN_CLASS}
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/himanshu-kr19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Himanshu Kumar on LinkedIn"
                title="LinkedIn"
                className={ICON_BTN_CLASS}
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                title="Instagram"
                className={ICON_BTN_CLASS}
              >
                <Instagram className="h-4 w-4" />
              </a>

              <a
                href="mailto:honeyhimanshu2003@gmail.com"
                aria-label="Email Himanshu Kumar"
                title="Email"
                className={ICON_BTN_CLASS}
              >
                <Mail className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => void handleCopyShareLink()}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {copiedToast ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                <span>{copiedToast ? 'Link Copied!' : 'Share App'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Link Copied Toast */}
      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl dark:bg-emerald-600"
        >
          <Check className="h-4 w-4 text-emerald-400 dark:text-white" />
          <span>Link Copied!</span>
        </div>
      )}
    </section>
  );
}
