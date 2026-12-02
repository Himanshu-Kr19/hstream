import type { RefObject } from 'react';
import { Heart, Home, Moon, Radio, Search, Sun, Tv, X } from 'lucide-react';
import type { ThemeMode } from '../types/channel';

export type ViewMode = 'home' | 'watch';

interface HeaderProps {
  viewMode: ViewMode;
  onGoHome: () => void;
  onGoWatch: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  favoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  favoritesCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  viewMode,
  onGoHome,
  onGoWatch,
  searchQuery,
  onSearchChange,
  searchInputRef,
  favoritesOnly,
  onToggleFavoritesOnly,
  favoritesCount,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0B0F19]/95">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand + Home / Live TV Navigation */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onGoHome}
            className="group flex items-center gap-2.5 rounded-xl text-left transition-transform duration-150 active:scale-[0.98]"
            title="HStream — Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/30 dark:text-sky-400">
              <Tv className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                HStream
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
                Free &amp; Legal Live TV
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/70 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={onGoHome}
              aria-current={viewMode === 'home' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'home'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-sky-500 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={onGoWatch}
              aria-current={viewMode === 'watch' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'watch'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-sky-500 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Radio className="h-3.5 w-3.5" />
              <span>Live TV</span>
            </button>
          </nav>
        </div>

        {/* Search & Quick Controls */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="relative w-full max-w-xs sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="channel-search"
              name="channelSearch"
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search channel or language..."
              aria-label="Search channels by name or language"
              className="w-full rounded-xl border border-slate-200 bg-slate-100/80 py-2 pl-9 pr-14 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-[#131A2A]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-500 sm:inline-block">
                /
              </kbd>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleFavoritesOnly}
            aria-pressed={favoritesOnly}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              favoritesOnly
                ? 'border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            <Heart className={`h-4 w-4 ${favoritesOnly ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">Favorites</span>
            {favoritesCount > 0 && (
              <span className="rounded-full bg-slate-200/80 px-1.5 py-0.2 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'light'}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>
        </div>
      </div>
    </header>
  );
}
