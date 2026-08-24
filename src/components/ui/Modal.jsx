// Modal with backdrop click-to-close and animated card.
// Title is optional; pass children for the body.
export default function Modal({ title, onClose, children }) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          {title && <h2>{title}</h2>}
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
