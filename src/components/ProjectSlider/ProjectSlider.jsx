import { useCallback, useEffect, useRef, useState } from 'react';
import publicAsset from '../../utils/publicAsset';
import { playHoverSound, playPressSound, uiSoundProps } from '../../utils/uiSound';
import './ProjectSlider.scss';

const SCREEN_REVEAL_DELAY_MS = 500;
const SCREEN_SLIDE_MS = 380;

const ICONS = {
  cabinet: (
    <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1 3v2h10V7H7zm0 4v2h6v-2H7zm0 4v2h8v-2H7z" />
  ),
  shop: (
    <path d="M4 7 6 3h12l2 4v2H4V7zm1 4h14v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9zm3 2v5h2v-5H8zm6 0v5h2v-5h-2z" />
  ),
  rx: (
    <path d="M7 3h10v4H7V3zm-2 6h14v12H5V9zm4 3v2h2.2l2.3 3.2L16 12h2l-3.2 4.4L18 21h-2.1l-2.4-3.4L11 21H9l3.1-4.6L8 12h1z" />
  ),
  tasks: (
    <path d="M9 4h11v2H9V4zm0 7h11v2H9v-2zm0 7h11v2H9v-2zM4.5 3.5 6 5l2.5-2.5L7.2 1 6 2.2 5.2 1.4 4.5 3.5zm0 7L6 12l2.5-2.5L7.2 8 6 9.2 5.2 8.4 4.5 10.5zm0 7L6 19l2.5-2.5L7.2 15 6 16.2 5.2 15.4 4.5 17.5z" />
  ),
};

const LOGO_SRC = {
  cabinet: publicAsset('/projects/finpay-logo.png'),
  shop: publicAsset('/projects/ligamarket-logo.png'),
  tasks: publicAsset('/projects/sberdevices-logo.png'),
};

const SQUARE_LOGOS = new Set(['shop', 'tasks']);

const LOGO_SET = {
  rx: [publicAsset('/projects/366-logo.png'), publicAsset('/projects/gorzdrav-logo.png')],
};

const ProjectLogos = ({ icon }) => {
  const sources = LOGO_SET[icon] || (LOGO_SRC[icon] ? [LOGO_SRC[icon]] : null);

  if (sources) {
    return sources.map((src) => (
      <div
        key={src}
        className={`project-slider__item is-active project-slider__item--logo${SQUARE_LOGOS.has(icon) ? ' project-slider__item--logo-shop' : ''}`}
      >
        <span
          className={`project-slider__icon project-slider__icon--logo${SQUARE_LOGOS.has(icon) ? ' project-slider__icon--logo-shop' : ''}`}
        >
          <img src={src} alt="" aria-hidden="true" />
        </span>
      </div>
    ));
  }

  return (
    <div className="project-slider__item is-active">
      <span className="project-slider__icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {ICONS[icon] || ICONS.cabinet}
        </svg>
      </span>
    </div>
  );
};

const NavArrow = ({ dir = 'prev' }) => (
  <svg className="project-slider__arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
    {dir === 'next' ? (
      <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
    ) : (
      <path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" />
    )}
  </svg>
);

const effectsAllowed = () => {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.getAttribute('data-effects') === 'off') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
};

const ProjectSlider = ({ projects, labels, sectionTitle }) => {
  const rootRef = useRef(null);
  const indexRef = useRef(0);
  const visualIndexRef = useRef(0);
  const screenIndexRef = useRef(0);
  const visualScreenIndexRef = useRef(0);
  const activeRef = useRef(false);
  const lightboxRef = useRef(false);
  const timersRef = useRef([]);
  const [index, setIndex] = useState(0);
  const [visualIndex, setVisualIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const [visualScreenIndex, setVisualScreenIndex] = useState(0);
  const [slideClass, setSlideClass] = useState('');
  const [lightbox, setLightbox] = useState(false);
  const total = projects.length;
  const active = projects[index];
  const visual = projects[visualIndex];
  const screens = visual?.screens || [];
  const activeScreen = screens[visualScreenIndex] || screens[0];
  const selectionProgress = total > 1 ? (index / (total - 1)) * 100 : 0;
  const isScreenTransitioning = visualIndex !== index || Boolean(slideClass);

  indexRef.current = index;
  visualIndexRef.current = visualIndex;
  screenIndexRef.current = screenIndex;
  visualScreenIndexRef.current = visualScreenIndex;
  lightboxRef.current = lightbox;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const resolveDirection = useCallback((from, to, count) => {
    if ((from + 1) % count === to) return 1;
    if ((from - 1 + count) % count === to) return -1;
    return to > from ? 1 : -1;
  }, []);

  const runSlideSwap = useCallback(
    (applySwap, dir) => {
      const exitClass = dir > 0 ? 'is-exit-next' : 'is-exit-prev';
      const enterClass = dir > 0 ? 'is-enter-next' : 'is-enter-prev';

      setSlideClass(exitClass);
      schedule(() => {
        applySwap();
        setSlideClass(enterClass);
        schedule(() => setSlideClass(''), SCREEN_SLIDE_MS);
      }, SCREEN_SLIDE_MS);
    },
    [schedule],
  );

  const go = useCallback(
    (nextIndex) => {
      if (!total) return;
      const to = ((nextIndex % total) + total) % total;
      const from = indexRef.current;
      if (to === from) return;

      playPressSound();
      const dir = resolveDirection(from, to, total);

      setIndex(to);
      setScreenIndex(0);
      setLightbox(false);
      clearTimers();
      setSlideClass('');

      if (!effectsAllowed()) {
        setVisualIndex(to);
        setVisualScreenIndex(0);
        return;
      }

      schedule(() => {
        runSlideSwap(() => {
          setVisualIndex(to);
          setVisualScreenIndex(0);
        }, dir);
      }, SCREEN_REVEAL_DELAY_MS);
    },
    [clearTimers, resolveDirection, runSlideSwap, schedule, total],
  );

  const goScreen = useCallback(
    (nextIndex) => {
      if (visualIndexRef.current !== indexRef.current) return;

      const length = projects[indexRef.current]?.screens?.length || 0;
      if (!length) return;

      const to = ((nextIndex % length) + length) % length;
      const from = visualScreenIndexRef.current;
      if (to === from) return;

      playPressSound();
      setScreenIndex(to);
      clearTimers();
      setSlideClass('');

      if (!effectsAllowed()) {
        setVisualScreenIndex(to);
        return;
      }

      const dir = resolveDirection(from, to, length);
      runSlideSwap(() => setVisualScreenIndex(to), dir);
    },
    [clearTimers, projects, resolveDirection, runSlideSwap],
  );

  const openLightbox = () => {
    if (!activeScreen || isScreenTransitioning) return;
    playPressSound();
    setLightbox(true);
  };

  const closeLightbox = () => {
    playPressSound();
    setLightbox(false);
  };

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    if (!lightbox) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [lightbox]);

  useEffect(() => {
    if (!total) return undefined;

    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return;

      if (lightboxRef.current) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeLightbox();
          return;
        }
        if (event.key === 'ArrowLeft' || event.key === 'Left') {
          event.preventDefault();
          goScreen(screenIndexRef.current - 1);
          return;
        }
        if (event.key === 'ArrowRight' || event.key === 'Right') {
          event.preventDefault();
          goScreen(screenIndexRef.current + 1);
        }
        return;
      }

      if (!activeRef.current) return;

      if (event.key === 'ArrowLeft' || event.key === 'Left') {
        event.preventDefault();
        go(indexRef.current - 1);
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'Right') {
        event.preventDefault();
        go(indexRef.current + 1);
        return;
      }

      if (event.key === 'Home') {
        event.preventDefault();
        go(0);
        return;
      }

      if (event.key === 'End') {
        event.preventDefault();
        go(total - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, goScreen, total]);

  if (!total) return null;

  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  const stepFromProgress = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const clickProgress = ((event.clientX - rect.left) / rect.width) * 100;

    if (clickProgress > selectionProgress) {
      next();
    } else if (clickProgress < selectionProgress) {
      prev();
    }
  };

  const handleProgressKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'Left') {
      event.preventDefault();
      event.stopPropagation();
      prev();
    } else if (event.key === 'ArrowRight' || event.key === 'Right') {
      event.preventDefault();
      event.stopPropagation();
      next();
    }
  };

  const activate = () => {
    activeRef.current = true;
  };

  const deactivate = (event) => {
    if (!rootRef.current?.contains(event.relatedTarget)) {
      activeRef.current = false;
    }
  };

  const screenButtonClass = [
    'project-slider__screen',
    'project-slider__screen--button',
    slideClass,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      ref={rootRef}
      className="project-slider"
      aria-labelledby="projects-title"
      tabIndex={0}
      onMouseEnter={activate}
      onMouseLeave={() => {
        activeRef.current = false;
      }}
      onFocusCapture={activate}
      onBlurCapture={deactivate}
    >
      <h2 id="projects-title">{sectionTitle}</h2>
      <div
        className="project-slider__selection-progress"
        role="slider"
        tabIndex={0}
        aria-label={sectionTitle}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(selectionProgress)}
        aria-valuetext={active.title}
        onClick={stepFromProgress}
        onKeyDown={handleProgressKeyDown}
      >
        <span
          className="project-slider__selection-progress-fill"
          style={{ width: `${selectionProgress}%` }}
        />
        <span
          className="project-slider__selection-progress-tick"
          style={{ left: `${selectionProgress}%` }}
        />
      </div>

      <div className="project-slider__rail">
        <button
          type="button"
          className="project-slider__arrow"
          onClick={prev}
          aria-label={labels.prev}
          onMouseEnter={playHoverSound}
        >
          <NavArrow dir="prev" />
        </button>

        <div className="project-slider__main" key={active.id}>
          <div className="project-slider__track">
            <ProjectLogos icon={active.icon} />
          </div>
          <p className="project-slider__label">{active.title}</p>
        </div>

        <button
          type="button"
          className="project-slider__arrow"
          onClick={next}
          aria-label={labels.next}
          onMouseEnter={playHoverSound}
        >
          <NavArrow dir="next" />
        </button>
      </div>

      <div className={`project-slider__card${screens.length ? ' has-screens' : ''}`}>
        <p className="project-slider__note">{active.note}</p>

        {screens.length && activeScreen ? (
          <div className="project-slider__showcase" aria-label={visual.title}>
            <div className="project-slider__stage">
              <button
                type="button"
                className="project-slider__screen-nav project-slider__screen-nav--prev"
                onClick={() => goScreen(visualScreenIndex - 1)}
                aria-label={labels.prevScreen || labels.prev}
                onMouseEnter={playHoverSound}
                disabled={screens.length < 2 || isScreenTransitioning}
              >
                <NavArrow dir="prev" />
              </button>

              <button
                type="button"
                className={screenButtonClass}
                onClick={openLightbox}
                onMouseEnter={playHoverSound}
                aria-label={labels.expand || activeScreen.alt}
                disabled={isScreenTransitioning}
              >
                <img src={activeScreen.src} alt={activeScreen.alt} loading="lazy" />
                <span className="project-slider__screen-caption">{activeScreen.alt}</span>
              </button>

              <button
                type="button"
                className="project-slider__screen-nav project-slider__screen-nav--next"
                onClick={() => goScreen(visualScreenIndex + 1)}
                aria-label={labels.nextScreen || labels.next}
                onMouseEnter={playHoverSound}
                disabled={screens.length < 2 || isScreenTransitioning}
              >
                <NavArrow dir="next" />
              </button>
            </div>

            {screens.length > 1 ? (
              <div className="project-slider__dots" role="tablist" aria-label={visual.title}>
                {screens.map((screen, i) => (
                  <button
                    key={screen.src}
                    type="button"
                    role="tab"
                    aria-selected={i === visualScreenIndex}
                    className={`project-slider__dot${i === visualScreenIndex ? ' is-active' : ''}`}
                    onClick={() => goScreen(i)}
                    onMouseEnter={playHoverSound}
                    aria-label={screen.alt}
                    disabled={isScreenTransitioning}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : active.href ? (
          <a
            className="project-slider__link"
            href={active.href}
            target="_blank"
            rel="noreferrer"
            {...uiSoundProps}
          >
            {labels.open}
          </a>
        ) : null}
      </div>

      {lightbox && activeScreen ? (
        <div
          className="project-slider__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="project-slider__lightbox-close"
            onClick={closeLightbox}
            onMouseEnter={playHoverSound}
            aria-label={labels.close}
          >
            ×
          </button>

          {screens.length > 1 ? (
            <button
              type="button"
              className="project-slider__lightbox-nav project-slider__lightbox-nav--prev"
              onClick={(event) => {
                event.stopPropagation();
                goScreen(visualScreenIndex - 1);
              }}
              onMouseEnter={playHoverSound}
              aria-label={labels.prevScreen || labels.prev}
            >
              <NavArrow dir="prev" />
            </button>
          ) : null}

          <img
            className="project-slider__lightbox-image"
            src={activeScreen.src}
            alt={activeScreen.alt}
            onClick={(event) => event.stopPropagation()}
          />

          {screens.length > 1 ? (
            <button
              type="button"
              className="project-slider__lightbox-nav project-slider__lightbox-nav--next"
              onClick={(event) => {
                event.stopPropagation();
                goScreen(visualScreenIndex + 1);
              }}
              onMouseEnter={playHoverSound}
              aria-label={labels.nextScreen || labels.next}
            >
              <NavArrow dir="next" />
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
};

export default ProjectSlider;
