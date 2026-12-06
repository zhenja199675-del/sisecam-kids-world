import { useState } from 'react';
import { CheckCircle2, Menu, ShieldCheck, X } from 'lucide-react';

interface NavbarProps {
  visitedCount: number;
  totalCount: number;
}

export function Navbar({ visitedCount, totalCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isComplete = visitedCount >= totalCount && totalCount > 0;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <nav className="navbar-links" aria-label="Навигация по разделам">
          <a className="navbar-link" href="#factory-map">
            Карта производства
          </a>
          <a className="navbar-link" href="#stories">
            Команда и истории
          </a>
          <a className="navbar-link" href="#production">
            Контроль качества
          </a>
          <a className="navbar-link" href="#partner">
            B2B-партнёрам
          </a>
        </nav>

        <a className="navbar-logo" href="#top" aria-label="ŞİŞECAM People & Stories">
          <span className="navbar-logo-brand">ŞİŞECAM</span>
          <span className="navbar-logo-hand">people &amp; stories</span>
        </a>

        <div className="navbar-actions">
          <div
            className={`progress-pill ${isComplete ? 'is-complete' : ''}`}
            title="Открывайте участки завода и истории команд"
          >
            {isComplete ? (
              <CheckCircle2 size={15} aria-hidden="true" />
            ) : (
              <ShieldCheck size={15} aria-hidden="true" />
            )}
            <span>
              Изучено {visitedCount}/{totalCount}
            </span>
          </div>

          <a className="nav-cta-btn" href="#partner">
            Запросить поставку
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Мобильная навигация">
          <div className="container mobile-nav-inner">
            <a className="mobile-nav-link" href="#factory-map" onClick={closeMenu}>
              Карта производства
            </a>
            <a className="mobile-nav-link" href="#stories" onClick={closeMenu}>
              Команда и истории
            </a>
            <a className="mobile-nav-link" href="#production" onClick={closeMenu}>
              Контроль качества
            </a>
            <a className="mobile-nav-link" href="#partner" onClick={closeMenu}>
              B2B-партнёрам
            </a>
            <a className="btn-primary mobile-nav-cta" href="#partner" onClick={closeMenu}>
              Запросить поставку
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
