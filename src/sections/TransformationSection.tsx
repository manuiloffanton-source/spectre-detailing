import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './TransformationSection.css';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function TransformationSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const userInteractedRef = useRef(false);
  const demoPlayedRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(pct, 2, 98));
  }, []);

  // Gentle automatic demonstration sweep on first entry into viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting || demoPlayedRef.current || userInteractedRef.current) {
          return;
        }
        demoPlayedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const totalDuration = 1650;

        const animate = (now: number) => {
          if (userInteractedRef.current) return;
          const t = clamp((now - start) / totalDuration, 0, 1);
          // Smooth sweep: 50 -> 28 -> 70 -> 50
          const wave = Math.sin(t * Math.PI * 2) * (1 - t * 0.15) * 20;
          setPosition(50 - wave);
          if (t < 1) {
            rafId = requestAnimationFrame(animate);
          } else {
            setPosition(50);
          }
        };

        rafId = requestAnimationFrame(animate);
      },
      { threshold: 0.45 }
    );

    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    userInteractedRef.current = true;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    userInteractedRef.current = true;
    const step = event.shiftKey ? 15 : 5;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => clamp(prev - step, 2, 98));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => clamp(prev + step, 2, 98));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(5);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(95);
    }
  };

  const setPreset = (value: number) => {
    userInteractedRef.current = true;
    setPosition(value);
  };

  return (
    <section
      id="transformation"
      className="transformation"
      aria-labelledby="transformation-title"
    >
      <div className="container">
        <div className="transformation__head">
          <div>
            <span className="eyebrow">04 · The Transformation</span>
            <h2 id="transformation-title" className="transformation__title">
              Оптическая глубина
              <br />
              без искажений.
            </h2>
          </div>

          <div className="transformation__lead">
            <p className="editorial-copy">
              Сравните характер отражения линейного света на тёмном металлическом лаке: сетка микрорисок и помутнение до полировки против чистой зеркальной чёткости после коррекции.
            </p>
            <span className="transformation__hint">
              Перетащите разделитель или используйте клавиши &larr; / &rarr;
            </span>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`compare-stage ${isDragging ? 'compare-stage--dragging' : ''}`}
          role="slider"
          tabIndex={0}
          aria-label="Сравнение лакокрасочного покрытия до и после коррекции"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`Показано ${Math.round(position)}% состояния ДО`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          {/* AFTER Layer (full frame underneath) */}
          <div className="compare-layer">
            <ResponsivePicture
              id="transform-after"
              alt="Состояние ПОСЛЕ: чистый зеркальный глянец тёмно-синего кузова под линейным студийным светом"
              sizes="(max-width: 767px) 100vw, 90vw"
              widths={[640, 1280, 1920]}
            />
          </div>

          {/* BEFORE Layer (clipped cleanly from right edge) */}
          <div
            className="compare-layer"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ResponsivePicture
              id="transform-before"
              alt="Состояние ДО: микроцарапины и паутинка от моек, рассеивающие отражение линейного света на кузове"
              sizes="(max-width: 767px) 100vw, 90vw"
              widths={[640, 1280, 1920]}
            />
          </div>

          <span className="compare-badge compare-badge--before">ДО</span>
          <span className="compare-badge compare-badge--after">ПОСЛЕ</span>

          <div
            className="compare-divider"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="compare-handle">
              <span>&lsaquo;</span>
              <span>&rsaquo;</span>
            </div>
          </div>
        </div>

        <div className="transformation__footer">
          <p className="transformation__disclosure">
            Визуализация концепта (AI-исходник + оптическая симуляция микродефектов ЛКП). Демонстрирует интерфейс сравнения и не является фотоотчётом действующего детейлинг-центра.
          </p>
          <div className="transformation__controls" aria-label="Быстрое позиционирование сравнения">
            <button
              type="button"
              className="transformation__preset"
              onClick={() => setPreset(82)}
            >
              До
            </button>
            <button
              type="button"
              className="transformation__preset"
              onClick={() => setPreset(50)}
            >
              50 / 50
            </button>
            <button
              type="button"
              className="transformation__preset"
              onClick={() => setPreset(18)}
            >
              После
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
