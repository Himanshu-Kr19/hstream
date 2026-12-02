interface ChannelBadgeProps {
  logoText: string;
  accentColor: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 text-[11px] rounded-lg',
  md: 'h-11 w-11 text-xs rounded-xl',
  lg: 'h-12 w-12 text-sm rounded-xl',
} as const;

export function ChannelBadge({ logoText, accentColor, size = 'md' }: ChannelBadgeProps) {
  return (
    <div
      className={`relative shrink-0 flex items-center justify-center font-bold tracking-tight text-white shadow-sm ring-1 ring-white/20 select-none ${SIZE_CLASSES[size]}`}
      style={{
        background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
      }}
      aria-hidden="true"
    >
      <span className="px-1 truncate">{logoText}</span>
    </div>
  );
}
