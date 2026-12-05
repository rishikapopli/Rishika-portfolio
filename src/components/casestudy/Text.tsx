/** Text from the project data. Anything wrapped in [brackets] is a gap, and is shown as one. */
export default function Text({ children }: { children: string }) {
  const gap = /^\[(.*)\]$/s.exec(children.trim());
  if (!gap) return <>{children}</>;
  return (
    <span className="cs-gap">
      <span className="mono">To be supplied</span> {gap[1]}
    </span>
  );
}
