export function TrustBadges() {
  return (
    <dl className="estate-wrap project-facts">
      {[
        ["Plot area", "1,200–2,400 sq ft"],
        ["Dimensions", "30×40 · 30×50 · 40×60 ft"],
        ["Approvals", "HDUDA & NA-KJP"],
        ["Township", "20+ planned amenities"],
      ].map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
