import publicAsset from '../utils/publicAsset';

const resumes = {
  ru: {
    pageTitle: 'Фарсиев Богдан — Frontend разработчик',
    kicker: 'Резюме',
    languageLabel: 'Язык',
    themeLabel: 'Стиль',
    soundLabel: 'Звук',
    effectsLabel: 'Эффекты',
    soundOn: 'Вкл',
    soundOff: 'Выкл',
    effectsOn: 'Вкл',
    effectsOff: 'Выкл',
    themes: {
      clean: 'Clean',
      nfsu2: 'UG2',
    },
    trax: {
      aria: 'EA Trax',
      play: 'Играть',
      pause: 'Пауза',
      prev: 'Назад',
      next: 'Далее',
      progress: 'Прогресс трека',
      volume: 'Громкость',
      missing: 'Добавь mp3 в public/trax — см. README',
      soundOff: 'Звук выключен. Включи его в переключателе «Звук», чтобы слушать треки.',
    },
    sections: {
      projects: 'Выбор сайта',
      experience: 'Опыт',
      education: 'Образование',
      languages: 'Языки',
      skills: 'Навыки',
    },
    projectSlider: {
      prev: 'Предыдущий проект',
      next: 'Следующий проект',
      open: 'Открыть проект',
      expand: 'Открыть скрин',
      close: 'Закрыть',
      prevScreen: 'Предыдущий скрин',
      nextScreen: 'Следующий скрин',
    },
    feedback: {
      open: 'Написать сообщение',
      carrier: 'cingular',
      title: 'Incoming Mobile Message',
      intro:
        'Открыт к web-dev вакансиям: frontend на React/TypeScript. Формат — удалённо, гибрид или офис. Если есть роль — напишите на почту или в Telegram.',
      mail: 'Почта',
      telegram: 'Telegram',
      back: 'Назад',
      to: 'fbogdan909@gmail.com',
      telegramUrl: 'https://t.me/vkmbf',
    },
    projects: [
      {
        id: 'elk',
        title: 'ЕЛК / FinPay',
        note: 'Личный кабинет и платежи Финуниверситета',
        href: 'https://lk.fa.ru/elk',
        icon: 'cabinet',
        screens: [
          { src: publicAsset('/projects/elk/home.png'), alt: 'ЕЛК — главная личного кабинета' },
          { src: publicAsset('/projects/elk/admin.png'), alt: 'FinPay — счета и администрирование' },
        ],
      },
      {
        id: 'liga-market',
        title: 'ЛигаМаркет',
        note: 'E-commerce: витрина, корзина и админка',
        href: 'https://lmarket.digitalleague.ru',
        icon: 'shop',
        screens: [
          { src: publicAsset('/projects/liga-market/home.png'), alt: 'ЛигаМаркет — главная' },
          { src: publicAsset('/projects/liga-market/categories.png'), alt: 'ЛигаМаркет — категории витрины' },
        ],
      },
      {
        id: 'pharmacy',
        title: '366 / Горздрав',
        note: 'Миграция аптечных витрин на React SPA',
        href: 'https://366.ru/',
        icon: 'rx',
        screens: [
          { src: publicAsset('/projects/pharmacy/366.png'), alt: '366.ru — главная витрина' },
          { src: publicAsset('/projects/pharmacy/gorzdrav.png'), alt: 'Горздрав — главная витрина' },
        ],
      },
      {
        id: 'taskany',
        title: 'Taskany',
        note: 'Open-source трекер задач на Next.js',
        href: 'https://github.com/taskany-inc/issues',
        icon: 'tasks',
        screens: [
          { src: publicAsset('/projects/taskany/goals.png'), alt: 'Taskany — список целей' },
        ],
      },
    ],
    skillMeters: [
      {
        label: 'HTML / CSS / Sass',
        value: 95,
        hint: 'HTML5, CSS3, Sass, адаптив, UI-киты и сложная вёрстка клиентских сценариев.',
      },
      {
        label: 'JavaScript / React',
        value: 90,
        hint: 'JS/TS, React, компонентный подход; базовые знания Vue 3.',
      },
      {
        label: 'REST / HTTP',
        value: 88,
        hint: 'Интеграции с REST API, HTTP-методы, статусы, заголовки, JWT и клиентские BFF-прокси.',
      },
    ],
    disclaimer:
      'Need for Speed™ Underground 2 и EA Trax — товарные знаки правообладателей. Контент на сайте используется только в некоммерческих и демонстрационных целях.',
    name: 'Фарсиев Богдан',
    title: 'Frontend разработчик',
    availability: 'Удалённо, полная занятость. Готов к командировкам.',
    summary:
      'Frontend на HTML5/CSS3 (Sass), JavaScript/TypeScript и React. Уверенная работа с REST API и HTTP: клиентские интеграции, auth и сложные UI-сценарии. Основной опыт — React; базовые знания Vue 3. Есть опыт с Vite, Webpack и Redux Toolkit.',
    contacts: [
      { label: '+7 926 100-34-80', href: 'tel:+79261003480' },
      { label: '+995 595 977 488', href: 'tel:+995595977488' },
      { label: 'fbogdan909@gmail.com', href: 'mailto:fbogdan909@gmail.com' },
      { label: 'Telegram', href: 'https://t.me/vkmbf' },
    ],
    experience: [
      {
        id: 'liga',
        period: 'ноябрь 2023 — сейчас',
        duration: '3 года',
        company: 'Лига Цифровой Экономики',
        position: 'Frontend разработчик',
        site: { label: 'digitalleague.ru', href: 'https://www.digitalleague.ru/' },
        phases: [
          {
            years: '2025–2026',
            summary:
              'Цифровая экосистема Финансового университета: единый личный кабинет, платёжный контур FinPay и админ-модуль. Frontend на React/Next.js — UI, клиентские интеграции с REST и auth.',
            stack: [
              'React 19',
              'Next.js 16',
              'TypeScript',
              'JavaScript',
              'HTML5',
              'CSS Modules',
              'Ant Design',
              'REST API',
              'HTTP / JWT',
              'NextAuth',
              'Keycloak',
              'esbuild',
              'GitLab CI/CD',
            ],
            links: [
              { label: 'lk.fa.ru/elk', href: 'https://lk.fa.ru/elk' },
              { label: 'asr-finpay.fa.ru', href: 'https://asr-finpay.fa.ru' },
            ],
            points: [
              'Верстка и UI единого личного кабинета: виджеты, профили, уведомления, поиск, учебные планы, счета и формы абитуриента — экосистема из 3 приложений (ЕЛК, FinPay, АСР).',
              'Клиентская работа с REST/HTTP: 50+ API-прокси и запросов (menu, user-data, notifications, search, invoices, study-plans), JWT через NextAuth, безопасная работа с access-токенами.',
              'FinPay и АСР: интерфейсы оплаты счетов, статусы, polling ответов сервисов; начисления, справочники, отчёты, квитанции и печатные формы, RBAC на ролях Keycloak.',
              'Global UI — переиспользуемый JS-бандл header/footer (меню, поиск, профиль) для внешних SPA: сборка на esbuild, деплой на стенды, runtime-конфиг API.',
              'Тестирование сценариев auth и платежей: mock-пользователи и роли, проверка статусов счетов, регрессия критичных клиентских потоков перед выкладкой.',
            ],
          },
          {
            years: '2025',
            summary:
              'ЛигаМаркет — e-commerce (витрина и админка): каталог, корзина, заказы, личный кабинет. Frontend на React/Next.js + Redux Toolkit + Sass.',
            stack: [
              'React 18',
              'Next.js 14',
              'TypeScript',
              'JavaScript',
              'Redux Toolkit',
              'Sass',
              'HTML5',
              'CSS3',
              'MUI',
              'REST API',
              'Webpack 5',
              'Jest',
            ],
            links: [
              { label: 'lmarket.digitalleague.ru', href: 'https://lmarket.digitalleague.ru' },
            ],
            points: [
              'Витрина на React/Next.js + Redux Toolkit + MUI + Sass: каталог, карточка товара, фильтры, корзина, checkout и профиль; админка на React + Webpack.',
              'Управление состоянием через Redux Toolkit: корзина, каталог, фильтры и пользовательские сценарии.',
              'Интеграции с REST API: auth (NextAuth / Keycloak), оплата, промокоды, избранное и уведомления; pre-commit на ESLint, Stylelint и Prettier.',
              'Unit-тесты бизнес-логики на Jest + ts-jest (корзина, утилиты каталога и админских сценариев).',
            ],
          },
          {
            years: '2023–2024',
            summary:
              'Перенос витрин 366.ru и Горздрав с монолита SAP Hybris на React SPA с сохранением заказов, остатков и лояльности. Работа с REST/OCC API.',
            stack: [
              'React',
              'TypeScript',
              'JavaScript',
              'HTML5',
              'CSS3',
              'REST/OCC API',
              'HTTP',
              'Keycloak',
              'Docker',
            ],
            links: [
              { label: '366.ru', href: 'https://366.ru/' },
              { label: 'gorzdrav.org', href: 'https://gorzdrav.org/' },
            ],
            points: [
              'Участие в миграции legacy-витрины на React SPA для 2 брендов (366.ru / Горздрав): каталог, карточка, корзина, checkout и личный кабинет.',
              'Интеграция SPA с Hybris OCC/REST по HTTP: остатки, auth (Keycloak), оплата и loyalty (SAP/CFT, Mindbox).',
              'Аптечные UI-сценарии: бронирование, рецептурные заказы, программа лояльности, антифрод и reCAPTCHA по брендам.',
            ],
          },
        ],
      },
      {
        id: 'sber',
        period: 'сентябрь 2022 — декабрь 2022',
        duration: '4 месяца',
        company: 'Сбер',
        position: 'Frontend-разработчик, стажёр',
        phases: [
          {
            years: 'Taskany',
            summary: 'Open-source трекер задач: UI, компоненты и клиентские сценарии на React/Next.js.',
            stack: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'NextAuth'],
            links: [
              { label: 'github.com/taskany-inc/issues', href: 'https://github.com/taskany-inc/issues' },
            ],
            points: [
              'Участие в разработке Taskany на React + TypeScript: задачи, проекты, планирование и UI-компоненты.',
              'Интерфейс на дизайн-системе @taskany/bricks, светлая/тёмная тема, i18n (ru/en); работа в open-source репозитории команды.',
            ],
          },
        ],
      },
    ],
    education: {
      year: '2023',
      level: 'Высшее',
      school: 'Московский политехнический университет',
      faculty: 'Факультет информационных технологий, мобильная разработка',
    },
    languages: [
      { name: 'Русский', level: 'Родной' },
      { name: 'Английский', level: 'B2, средне-продвинутый' },
    ],
    skills: [
      {
        label: 'Вёрстка и стили',
        items: ['HTML5', 'CSS3', 'Sass', 'CSS Modules', 'адаптивная вёрстка', 'Ant Design', 'MUI'],
      },
      {
        label: 'JavaScript и фреймворки',
        items: [
          'JavaScript',
          'TypeScript',
          'React',
          'Next.js',
          'Vue 3 (базовые знания)',
        ],
      },
      {
        label: 'API и протокол',
        items: ['REST API', 'HTTP', 'JWT', 'NextAuth', 'Keycloak'],
      },
      {
        label: 'Состояние',
        items: ['Redux Toolkit', 'знаком с подходами Pinia / Vuex'],
      },
      {
        label: 'Сборка и инструменты',
        items: ['Vite', 'Webpack', 'esbuild', 'Git', 'GitLab CI/CD', 'ESLint', 'Jest', 'Docker'],
      },
    ],
  },
  en: {
    pageTitle: 'Bogdan Farsiev — Frontend developer',
    kicker: 'Resume',
    languageLabel: 'Language',
    themeLabel: 'Style',
    soundLabel: 'Sound',
    effectsLabel: 'Effects',
    soundOn: 'On',
    soundOff: 'Off',
    effectsOn: 'On',
    effectsOff: 'Off',
    themes: {
      clean: 'Clean',
      nfsu2: 'UG2',
    },
    trax: {
      aria: 'EA Trax',
      play: 'Play',
      pause: 'Pause',
      prev: 'Prev',
      next: 'Next',
      progress: 'Track progress',
      volume: 'Volume',
      missing: 'Add mp3 files to public/trax — see README',
      soundOff: 'Sound is off. Turn it on in the Sound switch to play tracks.',
    },
    sections: {
      projects: 'Website selection',
      experience: 'Experience',
      education: 'Education',
      languages: 'Languages',
      skills: 'Skills',
    },
    projectSlider: {
      prev: 'Previous project',
      next: 'Next project',
      open: 'Open project',
      expand: 'Open screenshot',
      close: 'Close',
      prevScreen: 'Previous screenshot',
      nextScreen: 'Next screenshot',
    },
    feedback: {
      open: 'Send a message',
      carrier: 'cingular',
      title: 'Incoming Mobile Message',
      intro:
        'Open to web-dev roles: React/TypeScript frontend. Format — remote, hybrid, or office. If you have an opening — email me or message on Telegram.',
      mail: 'Email',
      telegram: 'Telegram',
      back: 'Back',
      to: 'fbogdan909@gmail.com',
      telegramUrl: 'https://t.me/vkmbf',
    },
    projects: [
      {
        id: 'elk',
        title: 'ELK / FinPay',
        note: 'University account portal and payments',
        href: 'https://lk.fa.ru/elk',
        icon: 'cabinet',
        screens: [
          { src: publicAsset('/projects/elk/home.png'), alt: 'ELK — personal account home' },
          { src: publicAsset('/projects/elk/admin.png'), alt: 'FinPay — invoices and administration' },
        ],
      },
      {
        id: 'liga-market',
        title: 'LigaMarket',
        note: 'E-commerce storefront, cart, and admin',
        href: 'https://lmarket.digitalleague.ru',
        icon: 'shop',
        screens: [
          { src: publicAsset('/projects/liga-market/home.png'), alt: 'LigaMarket — home' },
          { src: publicAsset('/projects/liga-market/categories.png'), alt: 'LigaMarket — storefront categories' },
        ],
      },
      {
        id: 'pharmacy',
        title: '366 / Gorzdrav',
        note: 'Pharmacy storefront migration to React SPA',
        href: 'https://366.ru/',
        icon: 'rx',
        screens: [
          { src: publicAsset('/projects/pharmacy/366.png'), alt: '366.ru — storefront home' },
          { src: publicAsset('/projects/pharmacy/gorzdrav.png'), alt: 'Gorzdrav — storefront home' },
        ],
      },
      {
        id: 'taskany',
        title: 'Taskany',
        note: 'Open-source issue tracker on Next.js',
        href: 'https://github.com/taskany-inc/issues',
        icon: 'tasks',
        screens: [
          { src: publicAsset('/projects/taskany/goals.png'), alt: 'Taskany — goals list' },
        ],
      },
    ],
    skillMeters: [
      {
        label: 'HTML / CSS / Sass',
        value: 95,
        hint: 'HTML5, CSS3, Sass, responsive layouts, UI kits, and complex client UI.',
      },
      {
        label: 'JavaScript / React',
        value: 90,
        hint: 'JS/TS, React, component-driven UI; basic Vue 3 knowledge.',
      },
      {
        label: 'REST / HTTP',
        value: 88,
        hint: 'REST API integrations, HTTP methods, status codes, headers, JWT, and client-side BFF proxies.',
      },
    ],
    disclaimer:
      'Need for Speed™ Underground 2 and EA Trax are trademarks of their respective owners. Content on this site is for non-commercial, demonstration use only.',
    name: 'Bogdan Farsiev',
    title: 'Frontend developer',
    availability: 'Remote, full-time. Open to business trips.',
    summary:
      'Frontend with HTML5/CSS3 (Sass), JavaScript/TypeScript, and React. Solid REST API and HTTP experience: client integrations, auth, and complex UI flows. Primary stack is React; basic Vue 3 knowledge. Hands-on with Vite, Webpack, and Redux Toolkit.',
    contacts: [
      { label: '+7 926 100-34-80', href: 'tel:+79261003480' },
      { label: '+995 595 977 488', href: 'tel:+995595977488' },
      { label: 'fbogdan909@gmail.com', href: 'mailto:fbogdan909@gmail.com' },
      { label: 'Telegram', href: 'https://t.me/vkmbf' },
    ],
    experience: [
      {
        id: 'liga',
        period: 'November 2023 — present',
        duration: '3 years',
        company: 'Digital Economy League',
        position: 'Frontend developer',
        site: { label: 'digitalleague.ru', href: 'https://www.digitalleague.ru/' },
        phases: [
          {
            years: '2025–2026',
            summary:
              'Digital ecosystem for the Financial University: a unified personal account, FinPay payments, and an admin module. Frontend on React/Next.js — UI, REST integrations, and auth.',
            stack: [
              'React 19',
              'Next.js 16',
              'TypeScript',
              'JavaScript',
              'HTML5',
              'CSS Modules',
              'Ant Design',
              'REST API',
              'HTTP / JWT',
              'NextAuth',
              'Keycloak',
              'esbuild',
              'GitLab CI/CD',
            ],
            links: [
              { label: 'lk.fa.ru/elk', href: 'https://lk.fa.ru/elk' },
              { label: 'asr-finpay.fa.ru', href: 'https://asr-finpay.fa.ru' },
            ],
            points: [
              'Built UI for a personal account: widgets, profiles, notifications, search, study plans, invoices, and applicant forms — a 3-app ecosystem (ELK, FinPay, ASR).',
              'Client-side REST/HTTP work: 50+ API proxies and requests (menu, user-data, notifications, search, invoices, study-plans), JWT via NextAuth, safe access-token handling.',
              'FinPay and ASR UIs: invoice payment, statuses, response polling; charges, directories, reports, receipts and print forms, RBAC via Keycloak roles.',
              'Global UI — a reusable header/footer JS bundle (menu, search, profile) for external SPAs: built with esbuild, deployed to staging, runtime API config.',
              'Auth and payment scenario testing: mock users and roles, invoice status checks, regression of critical client flows before release.',
            ],
          },
          {
            years: '2025',
            summary:
              'LigaMarket — e-commerce (storefront and admin): catalog, cart, orders, account area. Frontend on React/Next.js + Redux Toolkit + Sass.',
            stack: [
              'React 18',
              'Next.js 14',
              'TypeScript',
              'JavaScript',
              'Redux Toolkit',
              'Sass',
              'HTML5',
              'CSS3',
              'MUI',
              'REST API',
              'Webpack 5',
              'Jest',
            ],
            links: [
              { label: 'lmarket.digitalleague.ru', href: 'https://lmarket.digitalleague.ru' },
            ],
            points: [
              'Storefront on React/Next.js + Redux Toolkit + MUI + Sass: catalog, product page, filters, cart, checkout, and profile; admin on React + Webpack.',
              'State management with Redux Toolkit: cart, catalog, filters, and user flows.',
              'REST API integrations: auth (NextAuth / Keycloak), payments, promo codes, favorites, and notifications; pre-commit with ESLint, Stylelint, and Prettier.',
              'Business-logic unit tests with Jest + ts-jest (cart, catalog utilities, and admin scenarios).',
            ],
          },
          {
            years: '2023–2024',
            summary:
              'Moved the 366.ru and Gorzdrav storefronts from monolithic SAP Hybris to a React SPA, keeping orders, stock, and loyalty. Worked with REST/OCC APIs.',
            stack: [
              'React',
              'TypeScript',
              'JavaScript',
              'HTML5',
              'CSS3',
              'REST/OCC API',
              'HTTP',
              'Keycloak',
              'Docker',
            ],
            links: [
              { label: '366.ru', href: 'https://366.ru/' },
              { label: 'gorzdrav.org', href: 'https://gorzdrav.org/' },
            ],
            points: [
              'Helped migrate the legacy storefront to a React SPA for 2 brands (366.ru / Gorzdrav): catalog, product page, cart, checkout, and account.',
              'Connected the SPA to Hybris OCC/REST over HTTP: stock, auth (Keycloak), payments, and loyalty (SAP/CFT, Mindbox).',
              'Pharmacy UI flows: reservations, prescription orders, loyalty, anti-fraud, and per-brand reCAPTCHA.',
            ],
          },
        ],
      },
      {
        id: 'sber',
        period: 'September 2022 — December 2022',
        duration: '4 months',
        company: 'Sber',
        position: 'Frontend developer, intern',
        phases: [
          {
            years: 'Taskany',
            summary: 'Open-source issue tracker: UI, components, and client flows on React/Next.js.',
            stack: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'NextAuth'],
            links: [
              { label: 'github.com/taskany-inc/issues', href: 'https://github.com/taskany-inc/issues' },
            ],
            points: [
              'Contributed to Taskany on React + TypeScript: issues, projects, planning, and UI components.',
              'UI on the @taskany/bricks design system, light/dark themes, i18n (ru/en); work in the team’s open-source repository.',
            ],
          },
        ],
      },
    ],
    education: {
      year: '2023',
      level: 'Higher education',
      school: 'Moscow Polytechnic University',
      faculty: 'Faculty of Information Technology, Mobile Development',
    },
    languages: [
      { name: 'Russian', level: 'Native' },
      { name: 'English', level: 'B2, upper-intermediate' },
    ],
    skills: [
      {
        label: 'Markup and styles',
        items: ['HTML5', 'CSS3', 'Sass', 'CSS Modules', 'responsive layout', 'Ant Design', 'MUI'],
      },
      {
        label: 'JavaScript and frameworks',
        items: [
          'JavaScript',
          'TypeScript',
          'React',
          'Next.js',
          'Vue 3 (basics)',
        ],
      },
      {
        label: 'API and protocol',
        items: ['REST API', 'HTTP', 'JWT', 'NextAuth', 'Keycloak'],
      },
      {
        label: 'State',
        items: ['Redux Toolkit', 'familiar with Pinia / Vuex approaches'],
      },
      {
        label: 'Build and tools',
        items: ['Vite', 'Webpack', 'esbuild', 'Git', 'GitLab CI/CD', 'ESLint', 'Jest', 'Docker'],
      },
    ],
  },
};

export default resumes;
