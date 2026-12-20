import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";

export default function Gallery({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeLightbox = () => setActiveIndex(null);
  const showPrevious = () => setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % photos.length);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("lightbox-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("lightbox-open");
    };
  }, [activeIndex, photos.length]);

  return (
    <section className="gallery-section reveal" id="gallery">
      <div className="section-wrap gallery-inner">
        <div className="section-kicker"><span>04</span><span className="kicker-rule" /><span>Seen along the way</span></div>
        <div className="section-heading">
          <div><p className="eyebrow">Little moments</p><h2>A view through<br /><em>my lens.</em></h2></div>
          <p className="section-heading-note">A small collection of places, details, and passing moments I wanted to keep.</p>
        </div>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button className={`gallery-item gallery-item-${index % 3}`} type="button" key={photo.src} onClick={() => setActiveIndex(index)} aria-label={`Enlarge photo: ${photo.caption}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="gallery-caption">{photo.caption}<span>↗</span></span>
            </button>
          ))}
        </div>
      </div>
      {activeIndex !== null && photos[activeIndex] && (
        <div className="lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}>
          <section className="lightbox-panel" role="dialog" aria-modal="true" aria-label={photos[activeIndex].caption}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close image"><FiX /></button>
            <button className="lightbox-arrow lightbox-previous" onClick={showPrevious} aria-label="Previous image"><FiArrowLeft /></button>
            <img src={photos[activeIndex].src} alt={photos[activeIndex].alt} />
            <button className="lightbox-arrow lightbox-next" onClick={showNext} aria-label="Next image"><FiArrowRight /></button>
            <p>{photos[activeIndex].caption} <span>{String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span></p>
          </section>
        </div>
      )}
    </section>
  );
}
