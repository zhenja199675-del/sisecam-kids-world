import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, ShieldCheck, Sparkles, X } from 'lucide-react';
import type { Story } from '../data/stories';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { PhotoSlot } from './PhotoSlot';

interface StoryModalProps {
  stories: Story[];
  activeStoryId: string | null;
  customDirectorPhotos: { child?: string; parent?: string };
  onUpdateDirectorPhoto: (slot: 'child' | 'parent', dataUrl: string) => void;
  onSelectStory: (storyId: string) => void;
  onClose: () => void;
}

export function StoryModal({
  stories,
  activeStoryId,
  customDirectorPhotos,
  onUpdateDirectorPhoto,
  onSelectStory,
  onClose,
}: StoryModalProps) {
  const [mode, setMode] = useState<'child' | 'real'>('child');
  const [sliderPos, setSliderPos] = useState(82);

  const currentIndex = stories.findIndex((s) => s.id === activeStoryId);
  const story = currentIndex >= 0 ? stories[currentIndex] : null;

  useEffect(() => {
    if (!story) return;
    setMode('child');
    setSliderPos(82);
  }, [story?.id]);

  useEffect(() => {
    if (!story) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [story, onClose]);

  if (!story) return null;

  const switchMode = (nextMode: 'child' | 'real') => {
    setMode(nextMode);
    setSliderPos(nextMode === 'child' ? 86 : 14);
  };

  const handleSliderMove = (nextPos: number) => {
    setSliderPos(nextPos);
    if (nextPos >= 52 && mode !== 'child') {
      setMode('child');
    } else if (nextPos < 52 && mode !== 'real') {
      setMode('real');
    }
  };

  const prevStory = stories[(currentIndex - 1 + stories.length) % stories.length];
  const nextStory = stories[(currentIndex + 1) % stories.length];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`История: ${story.zoneName} — ${story.parentName}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`story-modal ${mode === 'child' ? 'mode-child' : 'mode-real'}`}>
        <div className="modal-topbar">
          <div className="mode-switch" role="tablist" aria-label="Режим просмотра истории">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'child'}
              className={`mode-switch-btn ${mode === 'child' ? 'is-active-child' : ''}`}
              onClick={() => switchMode('child')}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>Глазами ребёнка</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'real'}
              className={`mode-switch-btn ${mode === 'real' ? 'is-active-real' : ''}`}
              onClick={() => switchMode('real')}
            >
              <Building2 size={15} aria-hidden="true" />
              <span>На самом деле</span>
            </button>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Закрыть историю"
          >
            <X size={20} />
          </button>
        </div>

        <BeforeAfterSlider
          drawingSrc={story.drawingImage}
          realSrc={story.realImage}
          drawingAlt={`Детский рисунок ${story.childName}`}
          realAlt={`Производство Şişecam: ${story.realTitle}`}
          position={sliderPos}
          onPositionChange={handleSliderMove}
        />

        <div className="modal-columns">
          <section
            className={`modal-panel modal-panel--child ${
              mode === 'child' ? 'is-highlighted' : ''
            }`}
          >
            <span className="modal-panel-eyebrow" style={{ color: '#9D6B00' }}>
              <Sparkles size={14} aria-hidden="true" />
              <span>
                Как это видит {story.childName}, {story.childAge} лет
              </span>
            </span>

            <p className="modal-quote-hand">{story.childQuote}</p>
            <p className="modal-body-text">{story.childStory}</p>

            {story.hasCustomPhotoSlots && story.customChildPhotoPath && (
              <PhotoSlot
                label={`Реальное фото: ${story.childName}`}
                defaultPath={story.customChildPhotoPath}
                fileHint="public/photos/director-story/child.jpg"
                customUrl={customDirectorPhotos.child}
                onSelectCustom={(dataUrl) => onUpdateDirectorPhoto('child', dataUrl)}
              />
            )}
          </section>

          <section
            className={`modal-panel modal-panel--real ${
              mode === 'real' ? 'is-highlighted' : ''
            }`}
          >
            <span className="modal-panel-eyebrow" style={{ color: 'var(--brand-blue)' }}>
              <Building2 size={14} aria-hidden="true" />
              <span>А как на самом деле · Şişecam B2B</span>
            </span>

            <h3 className="modal-real-title">
              {story.parentName} — {story.parentRole}
            </h3>
            <p className="modal-body-text">{story.realDescription}</p>

            <div className="b2b-guarantee-badge" style={{ marginBottom: '12px' }}>
              <ShieldCheck
                size={18}
                color="#0B559C"
                style={{ flexShrink: 0, marginTop: '2px' }}
                aria-hidden="true"
              />
              <span>
                <strong>Что это значит для вашего бизнеса:</strong> {story.b2bGuarantee}
              </span>
            </div>

            <div className="fun-fact-box">
              <strong>Факт о производстве стеклотары</strong>
              <span>{story.funFact}</span>
            </div>

            {story.hasCustomPhotoSlots && story.customParentPhotoPath && (
              <PhotoSlot
                label={`Реальное фото: ${story.parentName} (${story.parentRole})`}
                defaultPath={story.customParentPhotoPath}
                fileHint="public/photos/director-story/parent.jpg"
                customUrl={customDirectorPhotos.parent}
                onSelectCustom={(dataUrl) => onUpdateDirectorPhoto('parent', dataUrl)}
              />
            )}
          </section>
        </div>

        <div className="modal-footer-nav">
          <button
            type="button"
            className="modal-nav-btn"
            onClick={() => onSelectStory(prevStory.id)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{prevStory.zoneName}</span>
          </button>

          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
            {currentIndex + 1} / {stories.length}
          </span>

          <button
            type="button"
            className="modal-nav-btn"
            onClick={() => onSelectStory(nextStory.id)}
          >
            <span>{nextStory.zoneName}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
