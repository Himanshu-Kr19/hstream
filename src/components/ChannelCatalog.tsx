import { Heart, Radio, RotateCcw, Tv2 } from 'lucide-react';
import { CATEGORIES, type Channel, type ChannelCategory } from '../types/channel';
import type { CategoryFilter } from './CategoryTabs';
import { ChannelBadge } from './ChannelBadge';

interface ChannelCatalogProps {
  channels: Channel[];
  activeChannelId: string;
  selectedCategory: CategoryFilter;
  favorites: string[];
  onSelectChannel: (channel: Channel) => void;
  onToggleFavorite: (channelId: string) => void;
  onClearFilters: () => void;
  allowSideRail?: boolean;
}

export function ChannelCatalog({
  channels,
  activeChannelId,
  selectedCategory,
  favorites,
  onSelectChannel,
  onToggleFavorite,
  onClearFilters,
  allowSideRail = false,
}: ChannelCatalogProps) {
  if (channels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center dark:border-white/15 dark:bg-white/5">
        <Tv2 className="mb-3 h-8 w-8 text-slate-400" />
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          No matching channels
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
          Try clearing your search query, switching categories, or turning off the Favorites filter.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-400"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  const categoriesToShow: ChannelCategory[] =
    selectedCategory === 'All' ? [...CATEGORIES] : [selectedCategory];

  return (
    <div className="space-y-7">
      {categoriesToShow.map((category) => {
        const categoryChannels = channels.filter((ch) => ch.category === category);
        if (categoryChannels.length === 0) return null;

        return (
          <section key={category} aria-labelledby={`cat-${category}`}>
            <div className="sticky top-[61px] z-10 -mx-1 mb-3 flex items-center justify-between gap-2 bg-[#F8FAFC]/95 px-1 py-1.5 dark:bg-[#0B0F19]/95">
              <div className="flex items-center gap-2">
                <h2
                  id={`cat-${category}`}
                  className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg"
                >
                  {category}
                </h2>
                <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {categoryChannels.length}
                </span>
              </div>
            </div>

            <div
              className={
                allowSideRail
                  ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-1 2xl:gap-2.5'
                  : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              }
            >
              {categoryChannels.map((channel) => {
                const isActive = channel.id === activeChannelId;
                const favIndex = favorites.indexOf(channel.id);
                const isFav = favIndex !== -1;
                const hotkeyNumber = favIndex >= 0 && favIndex < 9 ? favIndex + 1 : null;

                return (
                  <div key={channel.id} className="group relative">
                    <button
                      type="button"
                      data-channel-card="true"
                      onClick={() => onSelectChannel(channel)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 pr-12 text-left transition-transform duration-150 will-change-transform hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-sky-500 bg-sky-50/90 shadow-md ring-1 ring-sky-500/40 dark:border-sky-400/70 dark:bg-sky-500/12 dark:shadow-sky-950/30'
                          : 'border-slate-200/90 bg-white/90 hover:border-slate-300 dark:border-white/10 dark:bg-[#131B2E]/90 dark:hover:border-white/25 dark:hover:bg-[#172138]'
                      }`}
                    >
                      <ChannelBadge
                        logoText={channel.logoText}
                        accentColor={channel.accentColor}
                        size="md"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {channel.name}
                          </span>
                          {isActive && (
                            <Radio
                              className="h-3.5 w-3.5 shrink-0 text-sky-500 dark:text-sky-400"
                              aria-label="Currently playing"
                            />
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="truncate">{channel.language}</span>
                          <span aria-hidden="true">•</span>
                          <span className="uppercase tracking-wider text-[10px] font-semibold">
                            {channel.type === 'youtube' ? 'YT Live' : 'HLS'}
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Favorite Toggle + 1-9 Hotkey Badge */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(channel.id);
                      }}
                      aria-label={
                        isFav
                          ? `Remove ${channel.name} from favorites`
                          : `Add ${channel.name} to favorites`
                      }
                      aria-pressed={isFav}
                      title={
                        hotkeyNumber
                          ? `Favorited (Press ${hotkeyNumber} to play)`
                          : isFav
                            ? 'Remove from Favorites'
                            : 'Add to Favorites'
                      }
                      className={`absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-lg p-1.5 transition-colors duration-150 ${
                        isFav
                          ? 'text-rose-500 hover:bg-rose-500/10'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-white/10'
                      }`}
                    >
                      {hotkeyNumber !== null && (
                        <span className="rounded bg-rose-500/15 px-1 py-0.5 text-[10px] font-bold leading-none text-rose-600 dark:text-rose-300">
                          {hotkeyNumber}
                        </span>
                      )}
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
