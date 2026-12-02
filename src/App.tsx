import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import rawChannels from './data/channels.json';
import type { Channel, ThemeMode } from './types/channel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useKeyboardNav } from './hooks/useKeyboardNav';
import { getInitialChannelId, syncChannelUrlParam } from './utils/streamHelpers';
import { Header } from './components/Header';
import { TheaterPlayer } from './components/TheaterPlayer';
import { CategoryTabs, type CategoryFilter } from './components/CategoryTabs';
import { ChannelCatalog } from './components/ChannelCatalog';

const channels = rawChannels as Channel[];

export function App() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('hstream.theme', 'dark');
  const [favorites, setFavorites] = useLocalStorage<string[]>('hstream.favorites', []);
  const [lastChannelId, setLastChannelId] = useLocalStorage<string | null>(
    'hstream.lastChannel',
    null
  );

  const [activeChannelId, setActiveChannelId] = useState<string>(() =>
    getInitialChannelId(channels, lastChannelId)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  // Sync Tailwind dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Persist last watched channel & keep ?channel=<id> synced
  useEffect(() => {
    if (!activeChannelId) return;
    setLastChannelId(activeChannelId);
    syncChannelUrlParam(activeChannelId);
  }, [activeChannelId, setLastChannelId]);

  // Listen to browser fullscreen changes
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const activeChannel = useMemo(
    () => channels.find((ch) => ch.id === activeChannelId) ?? channels[0],
    [activeChannelId]
  );

  const handleSelectChannel = useCallback((channel: Channel) => {
    setActiveChannelId(channel.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectChannelById = useCallback((channelId: string) => {
    const found = channels.find((ch) => ch.id === channelId);
    if (found) {
      setActiveChannelId(found.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleFavorite = useCallback(
    (channelId: string) => {
      setFavorites((prev) =>
        prev.includes(channelId)
          ? prev.filter((id) => id !== channelId)
          : [...prev, channelId]
      );
    },
    [setFavorites]
  );

  const handleToggleFullscreen = useCallback(async () => {
    const target = playerContainerRef.current;
    if (!target) return;

    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial errors
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setFavoritesOnly(false);
  }, []);

  const handleEscape = useCallback(() => {
    if (searchQuery) {
      setSearchQuery('');
    } else if (isTheaterMode) {
      setIsTheaterMode(false);
    }
  }, [isTheaterMode, searchQuery]);

  useKeyboardNav({
    searchInputRef,
    favorites,
    onSelectFavoriteByIndex: handleSelectChannelById,
    onToggleFullscreen: () => void handleToggleFullscreen(),
    onToggleMute: handleToggleMute,
    onEscape: handleEscape,
  });

  // Search + Favorites base list (used for category pill counts)
  const baseFilteredChannels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return channels.filter((ch) => {
      if (favoritesOnly && !favorites.includes(ch.id)) return false;
      if (!q) return true;
      return (
        ch.name.toLowerCase().includes(q) ||
        ch.language.toLowerCase().includes(q) ||
        ch.category.toLowerCase().includes(q)
      );
    });
  }, [favorites, favoritesOnly, searchQuery]);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ch of baseFilteredChannels) {
      counts[ch.category] = (counts[ch.category] ?? 0) + 1;
    }
    return counts;
  }, [baseFilteredChannels]);

  const visibleChannels = useMemo(() => {
    if (selectedCategory === 'All') return baseFilteredChannels;
    return baseFilteredChannels.filter((ch) => ch.category === selectedCategory);
  }, [baseFilteredChannels, selectedCategory]);

  // Top 9 Favorites quick strip
  const topFavoriteChannels = useMemo(() => {
    return favorites
      .slice(0, 9)
      .map((id) => channels.find((ch) => ch.id === id))
      .filter((ch): ch is Channel => Boolean(ch));
  }, [favorites]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-[#0B0F19] dark:text-slate-100">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchInputRef={searchInputRef}
        favoritesOnly={favoritesOnly}
        onToggleFavoritesOnly={() => setFavoritesOnly((prev) => !prev)}
        favoritesCount={favorites.length}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onResetFilters={handleResetFilters}
      />

      <main
        className={`mx-auto px-4 py-5 sm:px-6 ${
          isTheaterMode ? 'max-w-[1800px]' : 'max-w-[1600px]'
        }`}
      >
        <div
          className={
            isTheaterMode
              ? 'space-y-6'
              : 'space-y-6 2xl:grid 2xl:grid-cols-[minmax(0,1fr)_420px] 2xl:items-start 2xl:gap-7 2xl:space-y-0'
          }
        >
          {/* Main Theater Player */}
          <div className="space-y-4">
            {activeChannel && (
              <TheaterPlayer
                channel={activeChannel}
                isFavorite={favorites.includes(activeChannel.id)}
                favoriteHotkey={
                  favorites.indexOf(activeChannel.id) >= 0 &&
                  favorites.indexOf(activeChannel.id) < 9
                    ? favorites.indexOf(activeChannel.id) + 1
                    : null
                }
                onToggleFavorite={handleToggleFavorite}
                muted={muted}
                onMutedChange={setMuted}
                isTheaterMode={isTheaterMode}
                onToggleTheaterMode={() => setIsTheaterMode((prev) => !prev)}
                playerContainerRef={playerContainerRef}
                isFullscreen={isFullscreen}
                onToggleFullscreen={() => void handleToggleFullscreen()}
              />
            )}

            {/* Top 9 Favorites Quick-Dial Bar + TV Hotkeys Hint */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
              {topFavoriteChannels.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Quick Dial:
                  </span>
                  {topFavoriteChannels.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSelectChannel(ch)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-medium transition-colors ${
                        ch.id === activeChannel.id
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15'
                      }`}
                    >
                      <kbd className="text-[10px] opacity-75">{idx + 1}</kbd>
                      <span>{ch.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <span>
                  Tip: Star channels with the heart button to quick-dial your top 9 Favorites with keys{' '}
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">1</kbd>–
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">9</kbd>.
                </span>
              )}

              <div className="hidden items-center gap-3 text-[11px] sm:flex">
                <span>
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">↑↓←→</kbd> Navigate
                </span>
                <span>
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">Enter</kbd> Play
                </span>
                <span>
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">F</kbd> Fullscreen
                </span>
                <span>
                  <kbd className="rounded border border-slate-300 px-1 dark:border-white/20">M</kbd> Mute
                </span>
              </div>
            </div>
          </div>

          {/* Categorized Channel Guide */}
          <div className="space-y-4">
            <CategoryTabs
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              countsByCategory={countsByCategory}
              totalCount={baseFilteredChannels.length}
            />

            <ChannelCatalog
              channels={visibleChannels}
              activeChannelId={activeChannel?.id ?? ''}
              selectedCategory={selectedCategory}
              favorites={favorites}
              onSelectChannel={handleSelectChannel}
              onToggleFavorite={handleToggleFavorite}
              onClearFilters={handleResetFilters}
              allowSideRail={!isTheaterMode}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
