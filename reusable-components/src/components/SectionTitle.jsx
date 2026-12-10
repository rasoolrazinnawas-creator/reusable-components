
/**
 * Displays a section heading and subtitle.
 *
 * @param {Object} props
 * @param {string} props.title - Main heading
 * @param {string} props.subtitle - Supporting description
 */
function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export default SectionTitle;
