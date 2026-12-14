export default function PlaceholderNote({ children = 'Editorial stock image · replace with EVANTOS photo' }: { children?: string }) {
  return <span className="placeholder-note">{children}</span>;
}
