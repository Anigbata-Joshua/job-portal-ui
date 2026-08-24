// Small reusable "section header" — eyebrow + h2 + optional right-side link/CTA.
// Keeps FeaturedJobs and other home sections under the 85-line budget.
export default function SectionHead({ eyebrow, title, action }) {
  return (
    <div className="section-head">
      <div>
        <div className="page-eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}
