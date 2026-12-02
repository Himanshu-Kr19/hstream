import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Play } from 'lucide-react';
import { CATEGORIES, type Channel, type ChannelCategory } from '../types/channel';
import { ChannelBadge } from './ChannelBadge';

interface CategorySpotlightRowsProps {
  channels: Channel[];
  favorites: string[];
  onSelectChannel: (channel: Channel) => void;
  onViewAllCategory: (category: ChannelCategory) => void;
  onToggleFavorite: (channelId: string) => void;
}

const PREVIEW_LIMIT = 8;

interface CategoryRowProps {
  category: ChannelCategory;
  categoryChannels: Channel[];
  favorites: string[];
  onSelectChannel: (channel: Channel) => void;
  onViewAllCategory: (category: ChannelCategory) => void;
  onToggleFavorite: (channelId: string) => void;
}

function CategoryRow({
  category,
  categoryChannels,
  favorites,
  onSelectChannel,
  onViewAllCategory,
  onToggleFavorite,
}: CategoryRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const previewChannels = categoryChannels.slice(0, PREVIEW_LIMIT);
  const remainingCount = categoryChannels.length - previewChannels.length;

  const scrollRow = (direction: 'left' | 'right') => {
    const el = rowRef.current;
    if (!el) return;
    const offset = Math.max(280, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-labelledby={`home-cat-${category}`} className="space-y-3">
      {/* Category Header with Right-Aligned View All Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2
            id={`home-cat-${category}`}
            className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg"
          >
            {category}
          </h2>
          <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
            {categoryChannels.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {previewChannels.length > 3 && (
            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => scrollRow('left')}
                aria-label={`Scroll ${category} left`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/15"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow('right')}
                aria-label={`Scroll ${category} right`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/15"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onViewAllCategory(category)}
            className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-600 transition-colors hover:bg-sky-500 hover:text-white dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-white sm:text-sm"
          >
            <span>View All</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Netflix-style Channel Strip */}
      <div
        ref={rowRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2"
      >
        {previewChannels.map((channel) => {
          const isFav = favorites.includes(channel.id);
          return (
            <div
              key={channel.id}
              className="group relative w-[235px] shrink-0 snap-start sm:w-[260px]"
            >
              <button
                type="button"
                data-channel-card="true"
                onClick={() => onSelectChannel(channel)}
                className="flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-lg dark:border-white/10 dark:bg-[#131B2E] dark:hover:border-sky-400/50"
              >
                {/* Poster / Banner Area */}
                <div
                  className="relative flex h-28 w-full items-end justify-between p-3.5"
                  style={{
                    backgroundImage: `radial-gradient(circle at 85% 20%, ${channel.accentColor}66 0%, transparent 60%), linear-gradient(135deg, ${channel.accentColor}38 0%, #0F172A 85%)`,
                  }}
                >
                  <ChannelBadge
                    logoText={channel.logoText}
                    accentColor={channel.accentColor}
                    size="md"
                  />

                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white ring-1 ring-white/15">
                      {channel.type === 'hls' ? 'HLS' : 'YouTube'}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-950 opacity-90 shadow transition-transform duration-150 group-hover:scale-110 group-hover:bg-white">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="flex w-full items-center justify-between gap-2 p-3.5 pr-11">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {channel.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {channel.language}
                    </p>
                  </div>
                </div>
              </button>

              {/* Favorite Toggle */}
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
                className={`absolute bottom-3 right-3 rounded-lg p-1.5 transition-colors ${
                  isFav
                    ? 'text-rose-500 hover:bg-rose-500/10'
                    : 'text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
              </button>
            </div>
          );
        })}

        {remainingCount > 0 && (
          <button
            type="button"
            onClick={() => onViewAllCategory(category)}
            className="flex w-[160px] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-100/60 p-4 text-center transition-colors hover:border-sky-500 hover:bg-sky-50/70 dark:border-white/15 dark:bg-white/[0.03] dark:hover:border-sky-400/60 dark:hover:bg-sky-500/10"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <ChevronRight className="h-5 w-5" />
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-white">
              +{remainingCount} more
            </span>
            <span className="text-xs font-medium text-sky-600 dark:text-sky-400">
              View All
            </span>
          </button>
        )}
      </div>
    </section>
  );
}

export function CategorySpotlightRows({
  channels,
  favorites,
  onSelectChannel,
  onViewAllCategory,
  onToggleFavorite,
}: CategorySpotlightRowsProps) {
  return (
    <div className="space-y-8">
      {CATEGORIES.map((category) => {
        const categoryChannels = channels.filter((ch) => ch.category === category);
        if (categoryChannels.length === 0) return null;

        return (
          <CategoryRow
            key={category}
            category={category}
            categoryChannels={categoryChannels}
            favorites={favorites}
            onSelectChannel={onSelectChannel}
            onViewAllCategory={onViewAllCategory}
            onToggleFavorite={onToggleFavorite}
          />
        );
      })}
    </div>
  );
}
