/** The outer editorial border: four hairlines that draw in on load. */
export default function MagazineFrame() {
  return (
    <div className="frame" aria-hidden="true">
      <span className="frame__line frame__line--t" data-intro="frame" />
      <span className="frame__line frame__line--r" data-intro="frame" />
      <span className="frame__line frame__line--b" data-intro="frame" />
      <span className="frame__line frame__line--l" data-intro="frame" />
    </div>
  );
}
