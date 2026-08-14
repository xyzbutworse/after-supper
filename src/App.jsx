import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { DinnerTable } from './DinnerTable.jsx';
import { MemorySheet } from './MemorySheet.jsx';
import { memories, objectStates, scenes } from './data.js';


function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [memoryId, setMemoryId] = useState(null);
  const [introDone, setIntroDone] = useState(false);
  const stageRef = useRef(null);
  const sectionRefs = useRef([]);
  const reducedMotion = useReducedMotion();
  const activeScene = scenes[activeIndex];
  const memory = memoryId ? memories[memoryId] : null;

  const animateScene = useCallback((sceneId, immediate = false) => {
    const root = stageRef.current;
    if (!root) return;
    const s = objectStates[sceneId];
    const duration = immediate || reducedMotion ? 0.16 : sceneId === 'complete' ? 1.6 : 0.9;
    const ease = sceneId === 'complete' ? 'power3.inOut' : 'power2.out';

    const camera = root.querySelector('.table-camera');
    const afterPhoto = root.querySelector('.photo-after');
    const beforePhoto = root.querySelector('.photo-before');
    const plates = root.querySelectorAll('.meal-plate');
    const bowl = root.querySelector('.asset-bowl');
    const glasses = root.querySelectorAll('.asset-glass');
    const spoon = root.querySelector('.asset-spoon');
    const linen = root.querySelector('.asset-linen');
    const recipe = root.querySelector('.asset-recipe');
    const traces = root.querySelectorAll('.trace');

    gsap.to(root, { '--warmth': s.warmth, duration, ease });
    gsap.to(camera, {
      scale: s.cameraScale,
      xPercent: s.cameraX,
      yPercent: s.cameraY,
      duration,
      ease,
    });
    gsap.to(afterPhoto, { opacity: s.afterPhoto, duration, ease });
    gsap.to(beforePhoto, { opacity: s.beforePhoto, duration, ease });
    gsap.to(plates, {
      opacity: s.plateOpacity,
      scale: s.plateScale,
      duration,
      ease,
      transformOrigin: '50% 50%',
    });
    gsap.to(bowl, { opacity: s.bowlOpacity, scale: 0.82 + s.bowlOpacity * 0.18, duration, ease });
    gsap.to(glasses, { opacity: s.glassOpacity, scale: 0.86 + s.glassOpacity * 0.14, duration, ease });
    gsap.to(spoon, { opacity: s.spoonOpacity, rotate: 27 - s.spoonOpacity * 10, duration, ease });
    gsap.to(linen, { opacity: s.linenOpacity, rotate: 7 - s.linenOpacity * 9, duration, ease });
    gsap.to(recipe, {
      opacity: s.recipeOpacity,
      rotate: sceneId === 'recipe' ? -7 : -3,
      scale: sceneId === 'recipe' ? 1.08 : 1,
      duration,
      ease,
    });
    gsap.to(traces, { opacity: s.annotations, duration: Math.min(duration, 0.55), ease });

    if (sceneId === 'complete' && !reducedMotion) {
      gsap.fromTo(plates,
        { y: 24, scale: 0.72, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'power3.out', stagger: 0.055 }
      );
      gsap.fromTo([bowl, ...glasses, spoon, linen].filter(Boolean),
        { y: 16, opacity: 0, filter: 'brightness(.72)' },
        { y: 0, opacity: (_, target) => target.classList.contains('asset-linen') ? s.linenOpacity : target.classList.contains('asset-spoon') ? s.spoonOpacity : target.classList.contains('asset-bowl') ? s.bowlOpacity : s.glassOpacity, filter: 'brightness(1)', duration: 1.15, ease: 'power3.out', stagger: 0.07 }
      );
    }
  }, [reducedMotion]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), reducedMotion ? 80 : 520);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    animateScene(activeScene.id, activeIndex === 0);
    document.title = `${activeScene.time} — After Supper`;
  }, [activeIndex, activeScene.id, activeScene.time, animateScene]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const index = Number(visible.target.dataset.index);
      setActiveIndex(index);
    }, { threshold: [0.42, 0.58, 0.72] });

    sectionRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (memoryId) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        jumpTo(Math.min(activeIndex + 1, scenes.length - 1));
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        jumpTo(Math.max(activeIndex - 1, 0));
      }
      if (event.key.toLowerCase() === 'r') jumpTo(0);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const jumpTo = (index) => {
    const target = sectionRefs.current[index];
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const progressLabel = useMemo(() => `${activeIndex + 1} of ${scenes.length}`, [activeIndex]);

  return (
    <main className={`app ${introDone ? 'is-ready' : ''}`}>
      <a className="skip-link" href="#story">Skip to the dinner story</a>
      <header className="masthead" aria-label="Site controls">
        <button className="wordmark" onClick={() => jumpTo(0)} aria-label="Restart After Supper">AFTER SUPPER</button>
        <div className="masthead__meta"><span>SUNDAY</span><span>{activeScene.time}</span></div>
        <button className="restart" onClick={() => jumpTo(0)}>Restart <kbd>R</kbd></button>
      </header>

      <div className="scene-shell" aria-hidden={memory ? 'true' : undefined}>
        <DinnerTable ref={stageRef} activeScene={activeScene.id} onMemory={(id) => setMemoryId(id)} />
        <div className="vignette" aria-hidden="true" />
      </div>

      <nav className="time-rail" aria-label="Dinner chronology">
        <span className="time-rail__label">TIME / {progressLabel}</span>
        {scenes.map((scene, index) => (
          <button key={scene.id} className={index === activeIndex ? 'active' : ''} onClick={() => jumpTo(index)} aria-current={index === activeIndex ? 'step' : undefined}>
            <span>{scene.time}</span><i aria-hidden="true" />
          </button>
        ))}
      </nav>

      <div id="story" className="story">
        {scenes.map((scene, index) => (
          <section
            key={scene.id}
            ref={(node) => { sectionRefs.current[index] = node; }}
            data-index={index}
            className={`story-section story-section--${scene.id}`}
            aria-labelledby={`title-${scene.id}`}
          >
            <div className="story-copy">
              <p className="meta">{scene.kicker}</p>
              {index === 0 ? (
                <h1 id={`title-${scene.id}`}>{scene.title}</h1>
              ) : (
                <h2 id={`title-${scene.id}`}>{scene.title}</h2>
              )}
              <p className="lede">{scene.body}</p>
              {index === 0 && <p className="scroll-cue"><span aria-hidden="true">↓</span> SCROLL BACK</p>}
              {scene.id === 'complete' && (
                <div className="inspect-note">
                  <span>THE TABLE IS OPEN</span>
                  <p>Tab or tap the marked objects to inspect six memories.</p>
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="epilogue" aria-labelledby="epilogue-title">
          <div>
            <p className="meta">AFTER / AGAIN</p>
            <h2 id="epilogue-title">Comfort food isn't what was on the plate.</h2>
            <p className="epilogue__answer">It's remembering who was around it.</p>
            <button className="text-button" onClick={() => jumpTo(0)}>Restart the evening ↗</button>
          </div>
        </section>
      </div>

      <div className="sr-live" aria-live="polite">Dinner, {activeScene.time}. {activeScene.kicker.split('/')[0].trim()}.</div>
      <MemorySheet memory={memory} onClose={() => setMemoryId(null)} />
    </main>
  );
}
