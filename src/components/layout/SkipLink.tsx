export function SkipLink() {
  return (
    <a
      className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      href="#main-content"
    >
      Skip to content
    </a>
  );
}
