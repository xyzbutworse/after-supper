import { useEffect, useRef } from 'react';

export function MemorySheet({ memory, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!memory) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll('.memory-sheet button, .memory-sheet [href], .memory-sheet [tabindex]:not([tabindex="-1"])'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      previous?.focus?.();
    };
  }, [memory, onClose]);

  if (!memory) return null;

  return (
    <div className="memory-layer" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="memory-sheet" role="dialog" aria-modal="true" aria-labelledby="memory-title">
        <div className="memory-art" aria-hidden={memory.imageAlt ? undefined : 'true'}>
          <img src={memory.image} alt={memory.imageAlt || ''} />
          <span className="memory-art__index">{memory.eyebrow.split('/')[0]}</span>
        </div>
        <div className="memory-copy">
          <div className="memory-sheet__rule" />
          <p className="meta">{memory.eyebrow}</p>
          <h2 id="memory-title">{memory.title}</h2>
          <p>{memory.body}</p>
          <button ref={closeRef} className="text-button" onClick={onClose}>Close memory <span aria-hidden="true">×</span></button>
        </div>
      </section>
    </div>
  );
}
