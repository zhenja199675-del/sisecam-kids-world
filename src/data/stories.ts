import { assetUrl } from '../utils/assetUrl';

export interface Story {
  id: string;
  zoneName: string;
  zoneBadge: string;
  childName: string;
  childAge: number;
  parentName: string;
  parentRelation: string;
  parentRole: string;
  childQuote: string;
  childStory: string;
  realTitle: string;
  realDescription: string;
  b2bGuarantee: string;
  kpiTag: string;
  funFact: string;
  drawingImage: string;
  realImage: string;
  accentColor: string;
  mapPosition: { x: number; y: number };
  hasCustomPhotoSlots?: boolean;
  customChildPhotoPath?: string;
  customParentPhotoPath?: string;
  isUserSubmitted?: boolean;
}

export const INITIAL_STORIES: Story[] = [
  {
    id: 'factory-director',
    zoneName: 'Завод',
    zoneBadge: 'Стекловарение 24/7',
    childName: 'Соня',
    childAge: 7,
    parentName: 'Алексей',
    parentRelation: 'родитель',
    parentRole: 'Директор производственного направления',
    childQuote:
      '«Мои родители управляют большим стеклянным замком! Они следят, чтобы печка никогда не гасла, а каждая бутылка выходила ровной и крепкой.»',
    childStory:
      'Соня знает, что на заводе нельзя отвлекаться: родители каждый день следят за огненной печкой и умными машинами, чтобы стекло получалось самым чистым и надёжным.',
    realTitle: 'Непрерывное производство стеклотары 24/7',
    realDescription:
      'Алексей руководит стекловаренным комплексом и высокоскоростными IS-линиями формования стеклотары. Под его управлением поддерживается стабильность расплава, точность пресс-форм и плановый выпуск миллионных партий без срывов.',
    b2bGuarantee:
      'Гарантированный объём поставок в высокий сезон и стабильность геометрии каждой партии.',
    kpiTag: '24/7 непрерывный цикл',
    funFact:
      'Стекловаренная печь работает непрерывно 24 часа в сутки на протяжении 12–15 лет без единой остановки — её температура достигает 1600 °C.',
    drawingImage: assetUrl('images/story-1-drawing.svg'),
    realImage: assetUrl('images/story-1-real.png'),
    accentColor: '#D9272E',
    mapPosition: { x: 20, y: 45 },
    hasCustomPhotoSlots: true,
    customChildPhotoPath: assetUrl('photos/director-story/child.jpg'),
    customParentPhotoPath: assetUrl('photos/director-story/parent.jpg'),
  },
  {
    id: 'lab-technologist',
    zoneName: 'Лаборатория',
    zoneBadge: 'R&D стеклотары',
    childName: 'Тимур',
    childAge: 6,
    parentName: 'Елена',
    parentRelation: 'родитель',
    parentRole: 'Ведущий технолог R&D-лаборатории',
    childQuote:
      '«В лаборатории придумывают секретный рецепт, чтобы стеклянные банки и бутылки были лёгкими, но суперпрочными!»',
    childStory:
      'Тимур рассказывает друзьям, что его родители постоянно тестируют новые формулы и проверяют прочность стекла, чтобы оно выдерживало любую дорогу и не подводило людей.',
    realTitle: 'Облегчённая и высокопрочная стеклотара',
    realDescription:
      'Елена разрабатывает составы стекла и защитные горячие и холодные покрытия для пищевой тары и тары под напитки. Технология облегчения веса (lightweighting) снижает массу бутылки без потери прочности.',
    b2bGuarantee:
      'Снижение логистических и углеродных издержек на каждой фуре при сохранении ударной прочности.',
    kpiTag: '−15% веса без потери прочности',
    funFact:
      'На поверхность каждой стеклянной бутылки наносится защитный микрослой толщиной в доли микрона, защищающий тару от потёртостей на скоростных конвейерах розлива.',
    drawingImage: assetUrl('images/story-2-drawing.png'),
    realImage: assetUrl('images/story-2-real.svg'),
    accentColor: '#74B494',
    mapPosition: { x: 46, y: 26 },
  },
  {
    id: 'quality-control',
    zoneName: 'Контроль качества',
    zoneBadge: 'Оптическая инспекция',
    childName: 'Алиса',
    childAge: 8,
    parentName: 'Дмитрий',
    parentRelation: 'родитель',
    parentRole: 'Инженер по контролю качества стеклотары',
    childQuote:
      '«Каждую бутылочку просвечивают супер-лучами, чтобы ни одна трещинка не проскочила к покупателям!»',
    childStory:
      'Алиса гордится тем, как серьёзно её родители относятся к проверкам: они не пропустят ни одной неидеальной баночки или бутылки, потому что отвечают за качество своим именем.',
    realTitle: '100% оптический и механический контроль',
    realDescription:
      'Дмитрий отвечает за работу автоматизированных инспекционных машин: проверяются геометрия венчика, толщина стенок, термостойкость, внутреннее давление и отсутствие микродефектов у каждой единицы тары.',
    b2bGuarantee:
      'Бесперебойная работа ваших скоростных линий розлива и минимальный технологический бой.',
    kpiTag: '100% инспекция каждой единицы',
    funFact:
      'Автоматические инспекционные камеры проверяют до 600 бутылок в минуту, моментально отбраковывая тару даже с микроскопическим отклонением геометрии горлышка.',
    drawingImage: assetUrl('images/story-3-drawing.svg'),
    realImage: assetUrl('images/story-3-real.svg'),
    accentColor: '#0B559C',
    mapPosition: { x: 54, y: 72 },
  },
  {
    id: 'logistics-hub',
    zoneName: 'Логистика',
    zoneBadge: 'Оптовые B2B-поставки',
    childName: 'Егор',
    childAge: 7,
    parentName: 'Наталья',
    parentRelation: 'родитель',
    parentRole: 'Руководитель направления B2B-логистики',
    childQuote:
      '«Мои родители строят самые аккуратные маршруты, чтобы тысячи стеклянных бутылок доехали целыми точно к сроку!»',
    childStory:
      'Егор уверен, что у родителей на работе всё расписано по минутам: каждая палета аккуратно упакована, чтобы заводы напитков и продуктов получили свои заказы вовремя.',
    realTitle: 'Ритмичные B2B-поставки крупными партиями',
    realDescription:
      'Наталья управляет палетированием, термоусадочной защитой и графиком отгрузок стеклотары авто- и ж/д транспортом на предприятия напитков и пищевой промышленности по всей стране.',
    b2bGuarantee:
      'Точность поставок OTIF 99,4% и сохранность палет на всём плече доставки.',
    kpiTag: '99,4% поставок точно в срок',
    funFact:
      'На одну стандартную европалету плотно укладывается свыше 2 000 стеклянных бутылок в несколько ярусов с герметичной термоусадочной фиксацией.',
    drawingImage: assetUrl('images/story-4-drawing.svg'),
    realImage: assetUrl('images/story-4-real.svg'),
    accentColor: '#F4D35E',
    mapPosition: { x: 82, y: 49 },
  },
];
