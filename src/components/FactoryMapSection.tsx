import { Check, MapPin } from 'lucide-react';
import type { Story } from '../data/stories';
import { assetUrl } from '../utils/assetUrl';

interface FactoryMapSectionProps {
  stories: Story[];
  visitedIds: Set<string>;
  onSelectStory: (storyId: string) => void;
}

export function FactoryMapSection({
  stories,
  visitedIds,
  onSelectStory,
}: FactoryMapSectionProps) {
  const mapStories = stories.filter((story) => !story.isUserSubmitted);

  return (
    <section id="factory-map" className="section-pad map-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Карта производства стеклотары</span>
          <h2 className="section-title">Как устроен завод глазами детей и технологов</h2>
          <p className="section-subtitle">
            Выберите любой участок цепочки — от варки стекла в печи до палетной B2B-логистики — и
            посмотрите, кто отвечает за качество вашей будущей партии.
          </p>
        </div>

        <div className="map-board">
          <div className="map-canvas-wrap">
            <img
              src={assetUrl('images/map-factory.svg')}
              alt="Иллюстрированная карта завода стеклотары Şişecam"
              className="map-image"
            />

            {mapStories.map((story) => {
              const isVisited = visitedIds.has(story.id);
              return (
                <button
                  key={story.id}
                  type="button"
                  className={`map-pin ${isVisited ? 'is-visited' : ''}`}
                  style={{
                    left: `${story.mapPosition.x}%`,
                    top: `${story.mapPosition.y}%`,
                  }}
                  aria-label={`Открыть участок: ${story.zoneName} — ${story.parentRole}`}
                  onClick={() => onSelectStory(story.id)}
                >
                  <span className="map-pin-pulse" aria-hidden="true" />
                  <span className="map-pin-bubble" aria-hidden="true">
                    <span className="map-pin-bubble-name">
                      {story.childName}, {story.childAge} лет · {story.kpiTag}
                    </span>
                    <span className="map-pin-bubble-quote">{story.childQuote}</span>
                  </span>

                  <span className="map-pin-btn">
                    <span
                      className="map-pin-dot"
                      style={{ backgroundColor: story.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{story.zoneName}</span>
                    {isVisited ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <MapPin size={14} aria-hidden="true" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="map-quick-chips" aria-label="Участки производства">
          {mapStories.map((story) => {
            const isVisited = visitedIds.has(story.id);
            return (
              <button
                key={story.id}
                type="button"
                className={`map-chip ${isVisited ? 'is-visited' : ''}`}
                onClick={() => onSelectStory(story.id)}
              >
                <div>
                  <span className="map-chip-zone">{story.zoneName}</span>
                  <span className="map-chip-child">
                    {story.kpiTag} · {story.parentName}
                  </span>
                </div>
                {isVisited ? (
                  <Check size={18} color="#2c7a56" aria-hidden="true" />
                ) : (
                  <MapPin size={18} color="#0B559C" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
