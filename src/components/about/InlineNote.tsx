/** A highlighted word in the introduction that reveals a small contextual note. */
export default function InlineNote({ text, note }: { text: string; note: string }) {
  return (
    <span className="ap-inline" tabIndex={0}>
      {text}
      <span className="ap-inline__tip" role="note">{note}</span>
    </span>
  );
}
