import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  drawingSrc: string;
  realSrc: string;
  drawingAlt: string;
  realAlt: string;
  position: number;
  onPositionChange: (nextPos: number) => void;
}

export function BeforeAfterSlider({
  drawingSrc,
  realSrc,
  drawingAlt,
  realAlt,
  position,
  onPositionChange,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    onPositionChange(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPositionChange(Math.max(4, position - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onPositionChange(Math.min(96, position + 6));
    }
  };

  return (
    <div>
      <div
        ref={containerRef}
        className="ba-wrapper"
        role="slider"
        tabIndex={0}
        aria-label="Сравнение: детский рисунок и реальное производство"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={position}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <img className="ba-image" src={realSrc} alt={realAlt} />

        <div
          className="ba-overlay"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            transition: dragging ? 'none' : 'clip-path 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img className="ba-image" src={drawingSrc} alt={drawingAlt} />
        </div>

        <span className="ba-tag ba-tag--left">Глазами ребёнка</span>
        <span className="ba-tag ba-tag--right">На самом деле</span>

        <div
          className="ba-divider"
          style={{
            left: `${position}%`,
            transition: dragging ? 'none' : 'left 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        <div
          className="ba-handle"
          style={{
            left: `${position}%`,
            transition: dragging ? 'none' : 'left 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          aria-hidden="true"
        >
          <MoveHorizontal size={20} />
        </div>
      </div>

      <p className="ba-hint">
        Потяните шторку влево или вправо, чтобы увидеть переход от фантазии к реальности
      </p>
    </div>
  );
}
