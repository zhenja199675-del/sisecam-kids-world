import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Factory,
  FlaskConical,
  Send,
  ShieldCheck,
  Truck,
  Upload,
} from 'lucide-react';
import type { Story } from '../data/stories';
import { assetUrl } from '../utils/assetUrl';

interface B2BPartnerSectionProps {
  onAddStory: (story: Story) => void;
}

const DEPARTMENT_TEMPLATES: Record<
  string,
  { badge: string; realTitle: string; realImg: string; accent: string; guarantee: string }
> = {
  Завод: {
    badge: 'Стекловарение 24/7',
    realTitle: 'Непрерывное производство стеклотары',
    realImg: assetUrl('images/story-1-real.png'),
    accent: '#D9272E',
    guarantee: 'Стабильный выпуск миллионных партий и предсказуемость в высокий сезон.',
  },
  Лаборатория: {
    badge: 'R&D стеклотары',
    realTitle: 'Разработка прочной и облегчённой тары',
    realImg: assetUrl('images/story-2-real.svg'),
    accent: '#74B494',
    guarantee: 'Оптимальный вес бутылки и защита от микроповреждений при транспортировке.',
  },
  'Контроль качества': {
    badge: 'Оптическая инспекция',
    realTitle: '100% контроль геометрии и прочности',
    realImg: assetUrl('images/story-3-real.svg'),
    accent: '#0B559C',
    guarantee: 'Бесперебойная работа скоростных линий розлива без внеплановых остановок.',
  },
  Логистика: {
    badge: 'Оптовые B2B-поставки',
    realTitle: 'Палетная логистика OTIF по графику',
    realImg: assetUrl('images/story-4-real.svg'),
    accent: '#F4D35E',
    guarantee: 'Точная отгрузка крупнооптовых партий и сохранность стеклотары в пути.',
  },
};

export function B2BPartnerSection({ onAddStory }: B2BPartnerSectionProps) {
  // B2B commercial inquiry state
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState('Тара для напитков (бутылка)');
  const [volume, setVolume] = useState('От 100 000 шт. / мес.');
  const [contactInfo, setContactInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [b2bError, setB2bError] = useState('');
  const [b2bSubmittedId, setB2bSubmittedId] = useState<string | null>(null);

  // Secondary discreet drawer for employees
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('7');
  const [parentName, setParentName] = useState('');
  const [department, setDepartment] = useState('Завод');
  const [parentRole, setParentRole] = useState('');
  const [childQuote, setChildQuote] = useState('');
  const [empError, setEmpError] = useState('');
  const [empSuccess, setEmpSuccess] = useState(false);

  const handleB2bSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !companyName.trim() || !contactInfo.trim()) {
      setB2bError('Пожалуйста, укажите имя, название компании и контакт для связи.');
      return;
    }
    setB2bError('');
    setB2bSubmittedId(`SC-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedFileUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim() || !parentName.trim() || !childQuote.trim()) {
      setEmpError('Заполните имя ребёнка, имя родителя и цитату.');
      return;
    }

    const template = DEPARTMENT_TEMPLATES[department] ?? DEPARTMENT_TEMPLATES['Завод'];
    const cleanQuote = childQuote.trim().startsWith('«')
      ? childQuote.trim()
      : `«${childQuote.trim()}»`;

    const newStory: Story = {
      id: `user-${Date.now()}`,
      zoneName: department,
      zoneBadge: template.badge,
      childName: childName.trim(),
      childAge: Math.max(3, Math.min(16, Number(childAge) || 7)),
      parentName: parentName.trim(),
      parentRelation: 'родитель',
      parentRole: parentRole.trim() || `Специалист направления «${department}»`,
      childQuote: cleanQuote,
      childStory: `${childName.trim()} поделился взглядом на работу родителей в команде Şişecam.`,
      realTitle: template.realTitle,
      realDescription: `${parentName.trim()} отвечает за качество и технологическую дисциплину в подразделении «${department}».`,
      b2bGuarantee: template.guarantee,
      kpiTag: 'Команда качества',
      funFact:
        'Каждая семья сотрудников Şişecam вносит личный вклад в культуру ответственности перед партнёрами компании.',
      drawingImage: uploadedFileUrl || assetUrl('images/hero-factory.png'),
      realImage: template.realImg,
      accentColor: template.accent,
      mapPosition: { x: 50, y: 50 },
      isUserSubmitted: true,
    };

    onAddStory(newStory);
    setEmpError('');
    setEmpSuccess(true);
    setChildName('');
    setParentName('');
    setParentRole('');
    setChildQuote('');
    setUploadedFileUrl(null);
  };

  return (
    <section id="partner" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">B2B-партнёрам и закупщикам</span>
          <h2 className="section-title">Надёжный поставщик стеклотары для вашего бизнеса</h2>
          <p className="section-subtitle">
            За нашими линиями, стандартами ISO и оптовыми отгрузками стоят люди, чью честную работу
            видят и ценят даже их дети. Обсудите поставки стеклотары под ваш график и объёмы.
          </p>
        </div>

        <div className="b2b-grid">
          <div>
            <div className="b2b-pillars">
              <div className="b2b-pillar-card">
                <div className="b2b-pillar-icon" aria-hidden="true">
                  <Factory size={21} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem', fontWeight: 800 }}>
                    Крупнооптовые объёмы и годовые контракты
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink-muted)' }}>
                    Непрерывная работа стекловаренных печей и высокоскоростных IS-линий обеспечивает
                    плановый выпуск партий даже в пиковый сезон напитков и консервации.
                  </p>
                </div>
              </div>

              <div className="b2b-pillar-card">
                <div className="b2b-pillar-icon" aria-hidden="true">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem', fontWeight: 800 }}>
                    100% оптический контроль каждой единицы
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink-muted)' }}>
                    Каждая бутылка и банка проходит автоматическую проверку геометрии венчика,
                    толщины стенок и герметичности — чтобы ваши линии розлива работали без сбоев.
                  </p>
                </div>
              </div>

              <div className="b2b-pillar-card">
                <div className="b2b-pillar-icon" aria-hidden="true">
                  <FlaskConical size={21} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem', fontWeight: 800 }}>
                    Облегчение веса тары и индивидуальные формы
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink-muted)' }}>
                    R&amp;D-лаборатория помогает снижать массу стеклотары до 15% с сохранением
                    прочности — вы экономите на логистике каждой фуры.
                  </p>
                </div>
              </div>

              <div className="b2b-pillar-card">
                <div className="b2b-pillar-icon" aria-hidden="true">
                  <Truck size={21} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem', fontWeight: 800 }}>
                    Палетная логистика OTIF 99,4%
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink-muted)' }}>
                    Надёжная термоусадочная фиксация палет и ритмичные отгрузки авто- и
                    ж/д-транспортом напрямую на склады дистрибьюторов и заводы розлива.
                  </p>
                </div>
              </div>
            </div>

            <div className="b2b-human-note">
              <strong style={{ color: 'var(--brand-blue)' }}>Человеческий фактор — наше преимущество:</strong>{' '}
              когда специалисты живут качеством так, что это замечают их собственные дети, за каждой
              крупной поставкой стоит реальная ответственность.
            </div>
          </div>

          <div className="join-form-card">
            {b2bSubmittedId ? (
              <div className="form-success-card">
                <CheckCircle2
                  size={40}
                  color="#0B559C"
                  style={{ margin: '0 auto 10px' }}
                  aria-hidden="true"
                />
                <h3 style={{ margin: '0 0 8px', fontSize: '1.22rem', fontWeight: 800 }}>
                  Запрос #{b2bSubmittedId} зарегистрирован
                </h3>
                <p style={{ margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                  Спасибо, <strong>{contactName}</strong> ({companyName}). Менеджер по B2B-продажам
                  стеклотары свяжется с вами по контакту <strong>{contactInfo}</strong> и подготовит
                  предложение по категории «{category}» ({volume}).
                </p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setB2bSubmittedId(null);
                    setNotes('');
                  }}
                >
                  Отправить ещё один запрос
                </button>
              </div>
            ) : (
              <form onSubmit={handleB2bSubmit}>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800 }}>
                  Запросить коммерческое предложение
                </h3>
                <p style={{ margin: '0 0 16px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  Подберём типовую или индивидуальную стеклотару, рассчитаем стоимость партии и график
                  отгрузок.
                </p>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="b2b-name">Имя и должность *</label>
                    <input
                      id="b2b-name"
                      type="text"
                      className="form-input"
                      placeholder="Иван Петров, рук. закупок"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="b2b-company">Компания *</label>
                    <input
                      id="b2b-company"
                      type="text"
                      className="form-input"
                      placeholder="ООО «Завод напитков»"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="b2b-category">Категория стеклотары</label>
                    <select
                      id="b2b-category"
                      className="form-input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="Тара для напитков (бутылка)">Тара для напитков (бутылка)</option>
                      <option value="Пищевая банка и консервация">Пищевая банка и консервация</option>
                      <option value="Индивидуальная форма под бренд">Индивидуальная форма под бренд</option>
                      <option value="Крупный дистрибьюторский микс">Крупный дистрибьюторский микс</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="b2b-volume">Плановый объём партии</label>
                    <select
                      id="b2b-volume"
                      className="form-input"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                    >
                      <option value="Пробная палета / от 1 фуры">Пробная палета / от 1 фуры</option>
                      <option value="От 100 000 шт. / мес.">От 100 000 шт. / мес.</option>
                      <option value="От 1 000 000 шт. / мес.">От 1 000 000 шт. / мес.</option>
                      <option value="Годовой B2B-контракт">Годовой B2B-контракт</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="b2b-contact">Рабочий email или телефон *</label>
                  <input
                    id="b2b-contact"
                    type="text"
                    className="form-input"
                    placeholder="zakupki@company.ru / +7 (___) ___-__-__"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="b2b-notes">Требования к таре и логистике</label>
                  <textarea
                    id="b2b-notes"
                    rows={3}
                    className="form-input"
                    placeholder="Объём (мл), цвет стекла (бесцветное / зелёное / коричневое), регион доставки..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {b2bError && (
                  <p
                    role="alert"
                    style={{
                      margin: '0 0 12px',
                      color: 'var(--brand-red)',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                    }}
                  >
                    {b2bError}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Send size={17} aria-hidden="true" />
                  <span>Отправить запрос на поставку</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Discreet secondary drawer for employees to upload an existing drawing */}
        <div className="employee-drawer">
          <button
            type="button"
            className="employee-drawer-toggle"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span>Сотрудникам Şişecam: добавить историю и рисунок вашего ребёнка в галерею</span>
            {drawerOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {drawerOpen && (
            <div className="employee-drawer-body">
              {empSuccess ? (
                <div className="form-success-card">
                  <p style={{ margin: '0 0 10px', fontWeight: 700 }}>
                    История добавлена в раздел «Команда и истории»!
                  </p>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <a className="btn-primary" href="#stories">
                      Перейти к историям
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setEmpSuccess(false)}
                    >
                      Добавить ещё
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEmployeeSubmit}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="emp-child">Имя ребёнка *</label>
                      <input
                        id="emp-child"
                        type="text"
                        className="form-input"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="emp-age">Возраст</label>
                      <input
                        id="emp-age"
                        type="number"
                        min={3}
                        max={16}
                        className="form-input"
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="emp-parent">Имя родителя *</label>
                      <input
                        id="emp-parent"
                        type="text"
                        className="form-input"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="emp-dept">Участок</label>
                      <select
                        id="emp-dept"
                        className="form-input"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                      >
                        <option value="Завод">Завод</option>
                        <option value="Лаборатория">Лаборатория</option>
                        <option value="Контроль качества">Контроль качества</option>
                        <option value="Логистика">Логистика</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="emp-role">Должность</label>
                      <input
                        id="emp-role"
                        type="text"
                        className="form-input"
                        placeholder="Инженер IS-линии"
                        value={parentRole}
                        onChange={(e) => setParentRole(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label>Фото рисунка (опционально)</label>
                      <label
                        className="btn-secondary"
                        style={{
                          padding: '9px 14px',
                          justifyContent: 'center',
                          fontSize: '0.84rem',
                        }}
                      >
                        <Upload size={15} aria-hidden="true" />
                        <span>{uploadedFileUrl ? 'Рисунок загружен ✓' : 'Выбрать файл'}</span>
                        <input type="file" accept="image/*" hidden onChange={handleFileUpload} />
                      </label>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="emp-quote">Цитата ребёнка о работе родителей *</label>
                    <input
                      id="emp-quote"
                      type="text"
                      className="form-input"
                      placeholder="Мои родители следят, чтобы каждая бутылка была самой крепкой!"
                      value={childQuote}
                      onChange={(e) => setChildQuote(e.target.value)}
                    />
                  </div>

                  {empError && (
                    <p
                      role="alert"
                      style={{
                        margin: '0 0 10px',
                        color: 'var(--brand-red)',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                      }}
                    >
                      {empError}
                    </p>
                  )}

                  <button type="submit" className="btn-secondary">
                    Опубликовать историю в галерее
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
