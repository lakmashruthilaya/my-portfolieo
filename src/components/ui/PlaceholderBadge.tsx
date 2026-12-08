export function PlaceholderBadge({ label = "Editable Placeholder" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-300">
      {label}
    </span>
  );
}
