// Lightweight shimmer skeleton — used everywhere we wait on data.
// Card-shaped by default; pass height/width for inline use.
export default function Skeleton({ height = 16, width = '100%', radius = 8 }) {
  return (
    <span
      className="skeleton"
      style={{ display: 'block', height, width, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}
