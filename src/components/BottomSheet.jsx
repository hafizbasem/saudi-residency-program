import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function BottomSheet({
  open,
  onClose,
  title,
  badge,
  closeLabel = 'Kapat',
  children,
}) {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef(null);
  const closedByPopRef = useRef(false);

  useEffect(() => {
    if (!open) return undefined;

    closedByPopRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const stateTag = { sheetOpen: true, ts: Date.now() };
    window.history.pushState(stateTag, '');

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const onPopState = () => {
      closedByPopRef.current = true;
      onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
      if (!closedByPopRef.current && window.history.state?.sheetOpen) {
        window.history.back();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (startYRef.current === null) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) setDragY(delta);
  };

  const handleTouchEnd = () => {
    if (dragY > 95) {
      setDragY(0);
      startYRef.current = null;
      onClose();
      return;
    }
    setDragY(0);
    startYRef.current = null;
  };

  return (
    <div
      className="sheet-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="sheet-panel"
        style={
          dragY > 0
            ? { transform: `translateY(${dragY}px)`, transition: 'none' }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sheet-handle-zone"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="sheet-handle" />
        </div>

        <div className="sheet-header">
          <div style={{ minWidth: 0 }}>
            {badge}
            {title && <h2 className="sheet-title">{title}</h2>}
          </div>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X size={16} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
