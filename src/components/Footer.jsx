// Global footer for authenticated pages. Mirrors the public landing footer
// (src/features/home/Footer.jsx) but kept here so the dashboard chrome stays
// self-contained — `Layout.jsx` doesn't need to import from `features/home`.
export default function Footer() {
  return (
    <footer className="app-footer">
      <div>© {new Date().getFullYear()} Ledger Job Portal</div>
      <div className="app-footer-sub">Hiring, tracked.</div>
    </footer>
  );
}
