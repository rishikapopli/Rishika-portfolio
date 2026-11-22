/** Vertical colour columns. Both themes stay mounted and cross-fade. */
export default function PaperBackground() {
  return (
    <div className="mag-bg" aria-hidden="true">
      <div className="mag-bg__layer mag-bg__layer--light" />
      <div className="mag-bg__layer mag-bg__layer--dark" />
    </div>
  );
}
