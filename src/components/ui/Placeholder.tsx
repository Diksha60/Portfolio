/** Marks admin-editable placeholder content so it's never mistaken for real copy. */
export function isPlaceholder(text: string | undefined | null): boolean {
  return !text || /^\[.*\]$/.test(text.trim());
}

export function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <p data-tone="sun" className="on-tone rounded-2xl px-6 py-5 text-base leading-relaxed text-ink-soft">
      {children}
    </p>
  );
}
