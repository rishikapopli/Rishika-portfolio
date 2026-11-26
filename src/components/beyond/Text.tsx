/** Renders copy, marking [bracketed] placeholders so they read as editable. */
export default function T({ children }: { children: string }) {
  return children.includes('[') ? <span className="bd-ph">{children}</span> : <>{children}</>;
}
