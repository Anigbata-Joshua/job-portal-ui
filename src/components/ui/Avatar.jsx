// Renders a company/user logo if present, else a generated initial-letter avatar.
// Avoids the "fake stock icon implying a feature that doesn't exist" trap.
export default function Avatar({ name = '', src, size = 44 }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?';
  if (src) {
    return (
      <span className="company-logo" style={{ width: size, height: size }}>
        <img src={src} alt={name} />
      </span>
    );
  }
  return (
    <span className="company-logo" style={{ width: size, height: size }}>
      {initials}
    </span>
  );
}
