import { useEffect, useRef, useState } from 'react';
import data from '../reviews.json';

const entries = data.reviews.filter(
  ({ author, text, rating }) =>
    typeof author === 'string' &&
    author.trim() &&
    (typeof text === 'string' || Number.isInteger(rating)),
);
const source = new URL(data.googleUrl);
const trustedSource =
  source.protocol === 'https:' &&
  /(^|\.)(google\.com|google\.com\.br|goo\.gl|g\.page)$/.test(source.hostname);

function ReviewCard({ entry, position }) {
  const initials = entry.author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('');
  const quote = entry.text?.trim();
  const showStars = Number.isInteger(entry.rating) && entry.rating >= 1 && entry.rating <= 5;

  return (
    <article className="review-card active rounded-md bg-paper" aria-label={position}>
      <div className="flex items-center gap-[14px]">
        <span className="review-avatar" aria-hidden="true">
          {initials}
        </span>
        <div>
          <p className="review-author">{entry.author}</p>
          <span className="review-platform">Avaliação publicada no Google</span>
        </div>
      </div>
      {showStars && (
        <div className="review-stars" aria-label={entry.rating + ' de 5 estrelas'}>
          {'★'.repeat(entry.rating)}
        </div>
      )}
      <blockquote className={quote ? 'review-text' : 'review-text review-no-text'}>
        {quote || 'Avaliação sem comentário escrito.'}
      </blockquote>
      <a
        className="review-full text-link"
        href={source.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Trecho da avaliação · Ler no Google
      </a>
    </article>
  );
}

export default function Reviews() {
  if (!entries.length || !trustedSource) return null;
  return <ReviewCarousel />;
}

function ReviewCarousel() {
  const section = useRef(null);
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const count = entries.length;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateMotion(event) {
      if (event.matches) setPaused(true);
    }
    function updateVisibility() {
      setPageVisible(!document.hidden);
    }

    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) setRevealed(true);
        },
        { threshold: 0.15 },
      );
      observer.observe(section.current);
    } else {
      setInView(true);
      setRevealed(true);
    }

    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (count < 2 || paused || hovering || focused || touchStart || !inView || !pageVisible) return;
    const delay = Math.max(8000, (entries[current].text?.length || 0) * 65);
    const timer = window.setTimeout(() => setCurrent((current + 1) % count), delay);
    return () => window.clearTimeout(timer);
  }, [count, current, focused, hovering, inView, pageVisible, paused, touchStart]);

  function show(index) {
    const next = (index + count) % count;
    setCurrent(next);
    setAnnouncement(next + 1 + ' de ' + count + ' avaliações');
  }

  function startSwipe(event) {
    if (event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('a')) return;
    setTouchStart({ id: event.pointerId, x: event.clientX, y: event.clientY });
  }

  function finishSwipe(event) {
    if (touchStart?.id !== event.pointerId) return;
    setTouchStart(null);

    const horizontal = event.clientX - touchStart.x;
    const vertical = event.clientY - touchStart.y;
    if (Math.abs(horizontal) < 45 || Math.abs(horizontal) <= Math.abs(vertical)) return;

    show(current + (horizontal < 0 ? 1 : -1));
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  }

  return (
    <section
      ref={section}
      className={revealed ? 'reviews section' : 'reviews section reveal-pending'}
      id="avaliacoes"
      aria-labelledby="reviews-title"
    >
      <div className="reviews-heading mx-auto mb-10 max-w-[700px] text-center max-[720px]:mb-7">
        <p className="eyebrow">EXPERIÊNCIAS COMPARTILHADAS</p>
        <h2 id="reviews-title">
          Palavras de quem encontrou
          <br /> um espaço de <em>acolhimento.</em>
        </h2>
        <a
          className="text-link reviews-source"
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver avaliações no Google
        </a>
      </div>
      <div
        className="review-carousel mx-auto max-w-[860px]"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Avaliações no Google"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div
          className="touch-pan-y touch-pinch-zoom"
          aria-live="off"
          onPointerDown={startSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={(event) => {
            if (touchStart?.id === event.pointerId) setTouchStart(null);
          }}
        >
          <ReviewCard
            key={current}
            entry={entries[current]}
            position={'Avaliação ' + (current + 1) + ' de ' + count}
          />
        </div>
        <div className="review-controls flex items-center justify-between">
          <div className="review-navigation flex gap-2">
            <button type="button" aria-label="Avaliação anterior" onClick={() => show(current - 1)}>
              Anterior
            </button>
            <button type="button" aria-label="Próxima avaliação" onClick={() => show(current + 1)}>
              Próxima
            </button>
          </div>
          <div
            className="review-dots flex flex-wrap justify-center gap-1"
            aria-label="Escolher avaliação"
          >
            {entries.map((entry, index) => (
              <button
                key={entry.author}
                type="button"
                aria-label={'Mostrar avaliação de ' + entry.author}
                aria-current={index === current}
                onClick={() => show(index)}
              />
            ))}
          </div>
          <button
            className="review-pause"
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            {paused ? 'Reproduzir' : 'Pausar'}
          </button>
        </div>
        <p className="review-counter" aria-hidden="true">
          {current + 1} de {count} avaliações
        </p>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </span>
      </div>
    </section>
  );
}
