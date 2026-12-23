import React, {useEffect, useState, useCallback} from 'react';

export default function Root({children}) {
  const [lightbox, setLightbox] = useState(null);

  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    function handleClick(event) {
      const target = event.target;
      if (!target || target.tagName !== 'IMG') return;
      if (target.closest('.swiss-lightbox-backdrop')) return;
      if (target.closest('.navbar') || target.closest('.footer')) return;
      if (target.dataset && target.dataset.noZoom === 'true') return;
      if (!target.closest('.markdown') && !target.closest('[data-zoomable="true"]')) return;
      const rect = target.getBoundingClientRect();
      if (rect.width < 90 && rect.height < 90) return;

      const src = target.currentSrc || target.src;
      if (!src) return;
      event.preventDefault();
      setLightbox({
        src,
        alt: target.alt || 'Visualização ampliada da figura',
      });
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setLightbox(null);
      }
    }

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox]);

  return (
    <>
      {children}
      {lightbox && (
        <div
          className="swiss-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={close}>
          <div
            className="swiss-lightbox-stage"
            onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
          </div>
          <div
            className="swiss-lightbox-bar"
            onClick={(e) => e.stopPropagation()}>
            <span>{lightbox.alt}</span>
            <button
              type="button"
              className="swiss-lightbox-close"
              onClick={close}>
              Fechar (Esc)
            </button>
          </div>
        </div>
      )}
    </>
  );
}
