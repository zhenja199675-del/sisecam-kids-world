export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="navbar-logo-brand">ŞİŞECAM</span>{' '}
          <span className="navbar-logo-hand">people &amp; stories</span>
          <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Оптовые поставки стеклотары · Надёжность производства глазами детей наших сотрудников.
          </p>
        </div>

        <a className="btn-secondary" href="#top" style={{ padding: '10px 18px', fontSize: '0.86rem' }}>
          Наверх ↑
        </a>
      </div>
    </footer>
  );
}
