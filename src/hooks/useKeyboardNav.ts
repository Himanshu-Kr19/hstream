import { useEffect, type RefObject } from 'react';

interface UseKeyboardNavOptions {
  searchInputRef: RefObject<HTMLInputElement | null>;
  favorites: string[];
  onSelectFavoriteByIndex: (channelId: string) => void;
  onToggleFullscreen: () => void;
  onToggleMute: () => void;
  onEscape: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Spatial arrow-key navigation across [data-channel-card="true"] elements plus TV/keyboard hotkeys:
 * - Arrow keys: navigate channel cards spatially
 * - Enter: activate focused channel card
 * - 1..9: switch to top 9 favorite channels
 * - F: toggle fullscreen
 * - M: toggle mute
 * - /: focus search
 * - Escape: clear search / exit theater mode
 */
export function useKeyboardNav({
  searchInputRef,
  favorites,
  onSelectFavoriteByIndex,
  onToggleFullscreen,
  onToggleMute,
  onEscape,
}: UseKeyboardNavOptions): void {
  useEffect(() => {
    const moveFocusSpatially = (direction: 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown') => {
      const cards = Array.from(
        document.querySelectorAll<HTMLElement>('[data-channel-card="true"]')
      ).filter((el) => el.offsetParent !== null);

      if (cards.length === 0) return;

      const active = document.activeElement as HTMLElement | null;
      const currentIndex = active ? cards.indexOf(active) : -1;

      if (currentIndex === -1) {
        cards[0].focus();
        cards[0].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      if (direction === 'ArrowLeft') {
        const next = cards[Math.max(0, currentIndex - 1)];
        next.focus();
        next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      if (direction === 'ArrowRight') {
        const next = cards[Math.min(cards.length - 1, currentIndex + 1)];
        next.focus();
        next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      // Vertical spatial lookup using bounding rectangles
      const currentRect = cards[currentIndex].getBoundingClientRect();
      const currentCx = currentRect.left + currentRect.width / 2;
      const currentCy = currentRect.top + currentRect.height / 2;

      let bestCandidate: HTMLElement | null = null;
      let bestScore = Number.POSITIVE_INFINITY;

      for (const candidate of cards) {
        if (candidate === cards[currentIndex]) continue;
        const rect = candidate.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dy = cy - currentCy;
        const isValidDirection =
          direction === 'ArrowDown' ? dy > currentRect.height * 0.35 : dy < -currentRect.height * 0.35;

        if (!isValidDirection) continue;

        // Prioritize closest row vertically, then horizontal alignment
        const score = Math.abs(dy) * 1.5 + Math.abs(cx - currentCx);
        if (score < bestScore) {
          bestScore = score;
          bestCandidate = candidate;
        }
      }

      if (bestCandidate) {
        bestCandidate.focus();
        bestCandidate.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Escape') {
        if (document.activeElement === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
        onEscape();
        return;
      }

      if (isEditableElement(e.target)) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === 'f') {
        e.preventDefault();
        onToggleFullscreen();
        return;
      }

      if (lower === 'm') {
        e.preventDefault();
        onToggleMute();
        return;
      }

      if (e.key >= '1' && e.key <= '9') {
        const idx = Number(e.key) - 1;
        const favId = favorites[idx];
        if (favId) {
          e.preventDefault();
          onSelectFavoriteByIndex(favId);
        }
        return;
      }

      if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown'
      ) {
        e.preventDefault();
        moveFocusSpatially(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [favorites, onEscape, onSelectFavoriteByIndex, onToggleFullscreen, onToggleMute, searchInputRef]);
}
