import { CATEGORIES, type ChannelCategory } from '../types/channel';

export type CategoryFilter = 'All' | ChannelCategory;

interface CategoryTabsProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  countsByCategory: Record<string, number>;
  totalCount: number;
}

export function CategoryTabs({
  selectedCategory,
  onSelectCategory,
  countsByCategory,
  totalCount,
}: CategoryTabsProps) {
  const tabs: { label: CategoryFilter; count: number }[] = [
    { label: 'All', count: totalCount },
    ...CATEGORIES.map((category) => ({
      label: category,
      count: countsByCategory[category] ?? 0,
    })),
  ];

  return (
    <nav
      aria-label="Channel categories"
      className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
    >
      {tabs.map((tab) => {
        const isActive = selectedCategory === tab.label;
        return (
          <button
            key={tab.label}
            type="button"
            onClick={() => onSelectCategory(tab.label)}
            aria-pressed={isActive}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
              isActive
                ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/10'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
