export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="brand">Ledger</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>
            Hiring, tracked end-to-end.
          </div>
        </div>
        <div>© {new Date().getFullYear()} Ledger Job Portal</div>
      </div>
    </footer>
  );
}
