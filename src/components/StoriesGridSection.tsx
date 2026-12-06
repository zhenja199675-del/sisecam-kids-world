import { ArrowRight, Camera, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { Story } from '../data/stories';

interface StoriesGridSectionProps {
  stories: Story[];
  visitedIds: Set<string>;
  hasUploadedDirectorPhoto: boolean;
  onSelectStory: (storyId: string) => void;
}

export function StoriesGridSection({
  stories,
  visitedIds,
  hasUploadedDirectorPhoto,
  onSelectStory,
}: StoriesGridSectionProps) {
  return (
    <section id="stories" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Команда и гарантии качества</span>
          <h2 className="section-title">Люди, которым доверяют крупные партии стеклотары</h2>
          <p className="section-subtitle">
            Откройте любую карточку, чтобы сравнить искренний рассказ ребёнка о работе родителей с
            реальными технологическими процессами и гарантиями для B2B-клиентов.
          </p>
        </div>

        <div className="stories-grid">
          {stories.map((story) => {
            const isVisited = visitedIds.has(story.id);
            const showPhotoSlotBadge = story.hasCustomPhotoSlots && !hasUploadedDirectorPhoto;

            return (
              <article
                key={story.id}
                className="story-card"
                onClick={() => onSelectStory(story.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStory(story.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Открыть историю: ${story.zoneName} — ${story.parentName}`}
              >
                <span
                  className="story-card-accent-bar"
                  style={{ backgroundColor: story.accentColor }}
                  aria-hidden="true"
                />

                <div className="story-card-media">
                  <img
                    src={story.drawingImage}
                    alt={`Рисунок ${story.childName}: ${story.zoneName}`}
                    className="story-card-img"
                  />

                  <div className="story-card-badges">
                    <span className="badge-pill">{story.kpiTag}</span>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {showPhotoSlotBadge && (
                        <span className="badge-pill badge-pill--photo">
                          <Camera size={13} aria-hidden="true" />
                          <span>Слот под фото</span>
                        </span>
                      )}
                      {isVisited && (
                        <span className="badge-pill badge-pill--mint">
                          <CheckCircle2 size={13} aria-hidden="true" />
                          <span>Изучено</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="story-card-body">
                  <div className="story-card-header">
                    <h3 className="story-card-title">
                      {story.zoneName} · {story.childName}, {story.childAge} лет
                    </h3>
                    <span className="story-card-role">{story.zoneBadge}</span>
                  </div>

                  <p className="story-card-quote">{story.childQuote}</p>

                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    <strong style={{ color: 'var(--ink-dark)' }}>{story.parentName}</strong> ·{' '}
                    {story.parentRole}
                  </div>

                  <div className="b2b-guarantee-badge">
                    <ShieldCheck
                      size={17}
                      color="#0B559C"
                      style={{ flexShrink: 0, marginTop: '2px' }}
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Для бизнеса:</strong> {story.b2bGuarantee}
                    </span>
                  </div>
                </div>

                <div className="story-card-footer">
                  <span>Сравнить взгляд ребёнка и реальность</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
