import { useState } from 'react';
import { Building2, ShieldCheck, Sparkles } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/processSteps';

function StationGraphic({ id }: { id: ProcessStep['id'] }) {
  if (id === 'furnace') {
    return (
      <svg viewBox="0 0 200 110" width="180" height="96" aria-hidden="true">
        <rect x="28" y="18" width="144" height="78" rx="12" fill="#0B559C" stroke="#18222C" strokeWidth="3" />
        <path
          d="M66 96 L66 50 C66 32 134 32 134 50 L134 96 Z"
          fill="#D9272E"
          stroke="#18222C"
          strokeWidth="3"
        />
        <path
          className="svg-furnace-flame"
          d="M100 44 C112 58 122 68 118 82 C114 92 86 92 82 82 C78 68 88 58 100 44 Z"
          fill="#F4D35E"
        />
      </svg>
    );
  }

  if (id === 'float') {
    return (
      <svg viewBox="0 0 200 110" width="180" height="96" aria-hidden="true">
        <rect x="22" y="76" width="156" height="14" rx="7" fill="#18222C" />
        <g transform="translate(65, 76)">
          <path
            d="M-14 0 L-14 -34 L-7 -45 L-7 -58 L7 -58 L7 -45 L14 -34 L14 0 Z"
            fill="#EBF4FA"
            stroke="#0B559C"
            strokeWidth="3"
          />
        </g>
        <g transform="translate(105, 76)">
          <path
            d="M-15 0 L-15 -38 L-7 -50 L-7 -63 L7 -63 L7 -50 L15 -38 L15 0 Z"
            fill="#74B494"
            fillOpacity="0.82"
            stroke="#18222C"
            strokeWidth="2.5"
          />
        </g>
        <g transform="translate(144, 76)">
          <rect x="-15" y="-42" width="30" height="42" rx="6" fill="#EBF4FA" stroke="#0B559C" strokeWidth="3" />
        </g>
        <g className="svg-glass-sheen">
          <line x1="60" y1="22" x2="48" y2="70" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 110" width="180" height="96" aria-hidden="true">
      <rect x="34" y="20" width="132" height="72" rx="14" fill="#EBF4FA" stroke="#18222C" strokeWidth="3" />
      <circle cx="92" cy="54" r="22" fill="#FFFFFF" stroke="#0B559C" strokeWidth="3.5" />
      <line x1="108" y1="70" x2="128" y2="88" stroke="#18222C" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M82 54 L89 61 L103 46"
        fill="none"
        stroke="#74B494"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductionLabSection() {
  const [activeId, setActiveId] = useState<ProcessStep['id']>('furnace');
  const activeStep = PROCESS_STEPS.find((s) => s.id === activeId) ?? PROCESS_STEPS[0];

  return (
    <section id="production" className="section-pad lab-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Контроль качества на каждом этапе</span>
          <h2 className="section-title">
            Технология производства стеклотары: от печи до вашей линии розлива
          </h2>
          <p className="section-subtitle">
            Нажмите на любой этап — чтобы увидеть и детское объяснение работы родителей, и точные
            инженерные стандарты Şişecam для оптовых заказчиков.
          </p>
        </div>

        <div className="lab-pipeline" role="tablist" aria-label="Этапы производства стеклотары">
          {PROCESS_STEPS.map((step) => {
            const isActive = step.id === activeStep.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`lab-node ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(step.id)}
              >
                <div className="lab-node-head">
                  <span className="lab-step-num">Этап {step.stepNumber}</span>
                  <span className="lab-step-badge" style={{ backgroundColor: step.accentColor }}>
                    {step.badge}
                  </span>
                </div>

                <div className="lab-svg-box">
                  <StationGraphic id={step.id} />
                </div>

                <div>
                  <h3 className="lab-node-title">{step.title}</h3>
                  <p className="lab-node-prompt">{step.triggerPrompt}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lab-detail-card" role="tabpanel" aria-live="polite">
          <div className="lab-detail-pane lab-detail-pane--child">
            <span className="modal-panel-eyebrow" style={{ color: '#9D6B00' }}>
              <Sparkles size={14} aria-hidden="true" />
              <span>Глазами детей</span>
            </span>
            <p className="modal-quote-hand" style={{ marginBottom: 0 }}>
              «{activeStep.childExplanation}»
            </p>
          </div>

          <div className="lab-detail-pane">
            <span className="modal-panel-eyebrow" style={{ color: 'var(--brand-blue)' }}>
              <Building2 size={14} aria-hidden="true" />
              <span>Инженерный стандарт Şişecam</span>
            </span>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem', fontWeight: 800 }}>
              {activeStep.title} — {activeStep.badge}
            </h3>
            <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--ink-dark)' }}>
              {activeStep.realExplanation}
            </p>
            <div className="b2b-guarantee-badge">
              <ShieldCheck
                size={17}
                color="#0B559C"
                style={{ flexShrink: 0, marginTop: '2px' }}
                aria-hidden="true"
              />
              <span>
                <strong>Выгода для B2B-клиента:</strong> {activeStep.b2bValue}
              </span>
            </div>
          </div>

          <div className="lab-detail-metric">
            <div className="lab-metric-num">{activeStep.metricValue}</div>
            <div className="lab-metric-label">{activeStep.metricLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
