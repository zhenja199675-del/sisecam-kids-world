import { ArrowDown, ArrowRight } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

export function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-top">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>ŞİŞECAM · B2B СТЕКЛОТАРА И ЛЮДИ ЗА КАЧЕСТВОМ</span>
          </div>

          <h1 className="hero-title">Кто стоит за нашим стеклом?</h1>
          <p className="hero-subtitle-lead">
            Честный взгляд детей на тех, кто ежедневно отвечает за качество вашей стеклотары и
            стабильность оптовых поставок.
          </p>
          <p className="hero-subtitle-hand">
            Когда дети гордятся работой родителей — партнёры могут быть уверены в каждой партии.
          </p>

          <div className="hero-cta-row">
            <a className="btn-primary" href="#factory-map">
              <span>Увидеть людей за качеством</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="btn-secondary" href="#partner">
              <span>Запросить коммерческое предложение</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-artwork-frame">
          <img
            src={assetUrl('images/hero-factory.png')}
            alt="Детский рисунок стекольного завода глазами детей сотрудников Şişecam"
            className="hero-artwork-img"
          />
          <div className="hero-artwork-caption">
            <span>
              <strong>Проект «Şişecam глазами детей»:</strong> без маркетинговых лозунгов — только
              живое отношение нашей команды к качеству, дисциплине и прогрессу.
            </span>
            <span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>
              Стеклотара для пищевой промышленности и напитков
            </span>
          </div>
        </div>

        <div className="trust-strip" aria-label="Ключевые показатели производства стеклотары">
          <div className="trust-item">
            <div className="trust-value">24/7</div>
            <div className="trust-label">Непрерывный цикл стекловарения и IS-линий</div>
          </div>
          <div className="trust-item">
            <div className="trust-value">100%</div>
            <div className="trust-label">Автоматический оптический контроль каждой бутылки</div>
          </div>
          <div className="trust-item">
            <div className="trust-value">ISO / FSSC</div>
            <div className="trust-label">Международные стандарты пищевой безопасности</div>
          </div>
          <div className="trust-item">
            <div className="trust-value">99,4% OTIF</div>
            <div className="trust-label">Точность оптовых отгрузок в срок и без боя</div>
          </div>
        </div>

        <div className="project-idea-card">
          <div>
            <span className="project-idea-label">Почему это важно для B2B-партнёров</span>
            <h2 className="project-idea-title">Качество партии начинается с людей у линии</h2>
          </div>
          <p className="project-idea-copy">
            <strong>Для крупного заказчика стеклотары важны стабильные объёмы, геометрия и сроки.</strong>{' '}
            Дети не умеют приукрашивать: по их рисункам и словам сразу видно, как родители относятся к
            своему делу — не гасят печь, перепроверяют каждую бутылку и берегут каждый палетный
            рейс. Именно такая команда обеспечивает предсказуемый результат для вашего бизнеса.
          </p>
        </div>
      </div>
    </section>
  );
}
