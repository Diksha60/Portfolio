/** Marks admin-editable placeholder content so it's never mistaken for real copy. */
export function isPlaceholder(text: string | undefined | null): boolean {
  return !text || /^\[.*\]$/.test(text.trim());
}

export function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-accent/60 py-1 pl-4 font-mono text-xs leading-relaxed text-muted">
      {children}
    </p>
  );
}
