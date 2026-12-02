import { useState } from 'react';
import { Github, Instagram, Linkedin, Send, Tv, X } from 'lucide-react';
import { CATEGORIES, type ChannelCategory } from '../types/channel';

interface FooterProps {
  onSelectCategory: (category: ChannelCategory) => void;
}

type InfoModalKey = 'about' | 'disclaimer' | 'privacy' | null;

const INFO_CONTENT: Record<Exclude<InfoModalKey, null>, { title: string; body: string[] }> = {
  about: {
    title: 'About HStream',
    body: [
      'HStream is a lightweight, zero-login Live TV web application built with React, TypeScript, Tailwind CSS, and hls.js.',
      'It organizes 73 free-to-air Indian and global channels into clean categories with full keyboard and TV remote navigation.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    body: [
      'HStream does not host, re-stream, or store any video content on private servers. All channels link directly to publicly accessible Free-to-Air HLS (.m3u8) streams or official YouTube Live channel embeds.',
      'All trademarks, logos, and broadcast feeds belong to their respective owners.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'HStream runs 100% client-side in your browser with zero user accounts, zero analytics trackers, and zero backend data collection.',
      'Your selected theme, favorite channels, and last-watched channel preference are stored strictly in your browser localStorage.',
    ],
  },
};

const SOCIAL_ICON_CLASS =
  'inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-600 transition-colors hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-white';

export function Footer({ onSelectCategory }: FooterProps) {
  const [activeModal, setActiveModal] = useState<InfoModalKey>(null);

  return (
    <footer className="mt-12 border-t border-slate-200/80 bg-white/80 dark:border-white/10 dark:bg-[#070B13]">
      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Branding Block */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/40 bg-sky-500/15 text-sky-600 dark:border-sky-400/35 dark:bg-sky-500/10 dark:text-sky-400">
                <Tv className="h-6 w-6" />
              </span>
              <div>
                <span className="block text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  HStream
                </span>
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Free Live TV
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              HStream brings you high-quality free-to-air channels directly to your browser. Enjoy
              live streaming with zero hassle, zero tracking, and complete privacy.
            </p>
          </div>

          {/* Column 2: Categories */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-left text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Project & Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Project &amp; Info
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/Himanshu-Kr19/hstream"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Source Code (GitHub)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('about')}
                  className="text-left text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  About Us
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/Himanshu-Kr19/hstream/issues/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Report Broken Stream
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('disclaimer')}
                  className="text-left text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('privacy')}
                  className="text-left text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Support */}
          <div className="space-y-3.5">
            <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Connect &amp; Support
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/Himanshu-Kr19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className={SOCIAL_ICON_CLASS}
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/himanshu-kr19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={SOCIAL_ICON_CLASS}
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                title="Instagram"
                className={SOCIAL_ICON_CLASS}
              >
                <Instagram className="h-4 w-4" />
              </a>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Twitter / X"
                title="Twitter / X"
                className={SOCIAL_ICON_CLASS}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Telegram"
                title="Telegram"
                className={SOCIAL_ICON_CLASS}
              >
                <Send className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                🎮 Keyboard Shortcuts:
              </p>
              <p className="leading-relaxed">[1-9] Favs | [F] Fullscreen | [Esc] Close</p>
            </div>
          </div>
        </div>

        {/* Bottom Divider Bar */}
        <div className="mt-8 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          © 2026 HStream • Built by Himanshu Kumar 😉
        </div>
      </div>

      {/* Info Modal for About Us / Disclaimer / Privacy Policy */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#131B2E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h4
                id="footer-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                {INFO_CONTENT[activeModal].title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {INFO_CONTENT[activeModal].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
