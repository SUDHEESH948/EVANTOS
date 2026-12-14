export default function PlaceholderNote({ children = 'Stock photography' }: { children?: string }) {
  return <span className="placeholder-note">{children}</span>;
}
