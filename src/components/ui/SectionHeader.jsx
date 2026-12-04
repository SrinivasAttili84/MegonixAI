/** Eyebrow label, heading and optional description used at the top of a section. */
export default function SectionHeader({ eyebrow, title, description, children }) {
  return (
    <div className="section-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-header__title">{title}</h2>
      {description && <p className="section-header__description">{description}</p>}
      {children}
    </div>
  );
}
