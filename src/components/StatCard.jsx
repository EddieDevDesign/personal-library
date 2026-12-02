export default function StatCard({
  label,
  value,
  icon: Icon,
  variant = "default",
}) {
  return (
    <article className={`stat-card stat-${variant}`}>
      <div className="stat-icon">
        <Icon size={22} aria-hidden="true" />
      </div>

      <h2>{label}</h2>

      <p className="stat-value">{value}</p>
    </article>
  );
}
