(() => {
  'use strict';

  const ITEMS_KEY = 'mk-portfolio-items-v1';
  const SETTINGS_KEY = 'mk-portfolio-settings-v1';
  const LINKS_KEY = 'mk-portfolio-links-v1';
  const UNLOCK_KEY = 'mk-portfolio-unlocked';
  const GH_KEY = 'mk-portfolio-github-v1';
  const PROFILE_KEY = 'mk-portfolio-profile-v1';
  const FS_DB = 'mk-portfolio-fs';
  const FS_STORE = 'handles';
  const FS_KEY = 'project';
  const PASSWORD_HASH = 'aa343676b23e4e6b8d118a70bf33f3f4e81bc9c2388327e1ee56e06ac19594b5';
  const TRANSLATE_API = 'https://api.mymemory.translated.net/get';
  const TABS = ['programs', 'designs', 'videos'];
  const LANGS = ['ru', 'en', 'uk'];
  const PERF_MODES = ['optimized', 'balanced', 'appearance'];

  const I18N = {
    ru: {
      pageTitle: 'Misha Cutora — портфолио',
      name: 'Misha Cutora',
      heroKicker: 'Привет, я',
      lead: 'Вайб-кодер, дизайнер и ютубер. Собираю продукты от идеи до релиза и показываю процесс.',
      statProjects: '10+ проектов',
      statYears: '2+ года вайб-кодинга',
      statRole: 'Ютубер и дизайнер',
      scrollCue: 'Ниже — работы',
      tabPrograms: 'Все мои программы',
      tabDesigns: 'Все мои дизайны',
      tabVideos: 'Все мои видео',
      langLabel: 'Язык',
      perfLabel: 'Производительность',
      langRu: 'Русский',
      langEn: 'English',
      langUk: 'Українська',
      perfOptimized: 'Оптимизировано',
      perfBalanced: 'Баланс',
      perfAppearance: 'Внешний вид',
      edit: 'Редактировать',
      done: 'Готово',
      add: 'Добавить',
      editCard: 'Изменить',
      deleteCard: 'Удалить',
      open: 'Открыть',
      empty: 'Здесь пока пусто. Нажмите «Добавить», чтобы создать первую запись.',
      untitled: 'Без названия',
      dialogNew: 'Новая запись',
      dialogEdit: 'Изменить запись',
      fieldTitle: 'Название',
      fieldDesc: 'Описание',
      fieldIcon: 'Иконка (эмодзи или ссылка)',
      fieldTag: 'Тег',
      fieldLink: 'Ссылка (необязательно)',
      save: 'Сохранить',
      cancel: 'Отмена',
      confirmDelete: 'Удалить эту запись?',
      footer: '© 2026 Misha Cutora',
      folderButton: 'Папка',
      profileButton: 'Профиль',
      profileTitle: 'Профиль',
      profileHint: 'Имя и подпись сохранятся в файле content.js.',
      fieldName: 'Имя',
      fieldLead: 'Подпись под именем',
      folderSaved: 'Сохранил в content.js',
      folderError: 'Не сохранилось в папке:',
      folderUnsupported: 'Нужен Chrome или Edge.',
      editLinks: 'Изменить ссылки',
      linksTitle: 'Ссылки',
      fieldDiscord: 'Discord',
      fieldEmail: 'E-mail',
      fieldYoutube: 'YouTube',
      uploadImage: 'Загрузить',
      removeImage: 'Удалить картинку',
      cropTitle: 'Обрезать картинку',
      cropHint: 'Двигайте картинку мышкой и меняйте размер.',
      cropZoom: 'Размер',
      apply: 'Применить',
      imageTooBig: 'Картинка больше 8 МБ.',
      passwordTitle: 'Редактор закрыт',
      passwordHint: 'Введите пароль, чтобы менять записи.',
      passwordLabel: 'Пароль',
      passwordWrong: 'Неверный пароль.',
      passwordUnavailable: 'Пароль нельзя проверить: нужен адрес https.',
      unlock: 'Открыть',
      exportContent: 'Скачать content.js',
      github: 'GitHub',
      ghTitle: 'Публикация на GitHub',
      ghHint: 'Сайт сохранит content.js прямо в репозиторий. Нужен токен с правом Contents: Read and write. Токен хранится только в этом браузере.',
      ghOwner: 'Владелец',
      ghRepo: 'Репозиторий',
      ghBranch: 'Ветка',
      ghPath: 'Файл',
      ghToken: 'Токен GitHub',
      ghTokenHelp: 'Создать токен с доступом Contents: Read and write',
      ghConnect: 'Проверить и сохранить',
      ghDisconnect: 'Отключить',
      ghChecking: 'Проверяю доступ…',
      ghConnected: 'Подключено',
      ghDisconnected: 'Отключено',
      ghFillAll: 'Заполните владельца, репозиторий и токен.',
      ghError: 'Не получилось:',
      publishing: 'Публикую в GitHub…',
      published: 'Опубликовано в GitHub',
      publishFailed: 'Ошибка публикации:',
      tags: { programs: 'Программа', designs: 'Дизайн', videos: 'Видео' },
    },
    en: {
      pageTitle: 'Misha Cutora — portfolio',
      name: 'Misha Cutora',
      heroKicker: "Hi, I'm",
      lead: 'Vibe coder, designer and YouTuber. I build products from idea to release and show the process.',
      statProjects: '10+ projects',
      statYears: '2+ years of vibe coding',
      statRole: 'YouTuber and designer',
      scrollCue: 'Work below',
      tabPrograms: 'All my programs',
      tabDesigns: 'All my designs',
      tabVideos: 'All my videos',
      langLabel: 'Language',
      perfLabel: 'Performance',
      langRu: 'Русский',
      langEn: 'English',
      langUk: 'Українська',
      perfOptimized: 'Optimized',
      perfBalanced: 'Balanced',
      perfAppearance: 'Appearance',
      edit: 'Edit',
      done: 'Done',
      add: 'Add',
      editCard: 'Edit',
      deleteCard: 'Delete',
      open: 'Open',
      empty: 'Nothing here yet. Press "Add" to create the first entry.',
      untitled: 'Untitled',
      dialogNew: 'New entry',
      dialogEdit: 'Edit entry',
      fieldTitle: 'Title',
      fieldDesc: 'Description',
      fieldIcon: 'Icon (emoji or URL)',
      fieldTag: 'Tag',
      fieldLink: 'Link (optional)',
      save: 'Save',
      cancel: 'Cancel',
      confirmDelete: 'Delete this entry?',
      footer: '© 2026 Misha Cutora',
      folderButton: 'Folder',
      profileButton: 'Profile',
      profileTitle: 'Profile',
      profileHint: 'The name and tagline are saved to content.js.',
      fieldName: 'Name',
      fieldLead: 'Tagline',
      folderSaved: 'Saved to content.js',
      folderError: 'Folder save failed:',
      folderUnsupported: 'Use Chrome or Edge.',
      editLinks: 'Edit links',
      linksTitle: 'Links',
      fieldDiscord: 'Discord',
      fieldEmail: 'E-mail',
      fieldYoutube: 'YouTube',
      uploadImage: 'Upload',
      removeImage: 'Remove image',
      cropTitle: 'Crop image',
      cropHint: 'Drag the image and change the size.',
      cropZoom: 'Size',
      apply: 'Apply',
      imageTooBig: 'The image is larger than 8 MB.',
      passwordTitle: 'Editor is locked',
      passwordHint: 'Enter the password to edit entries.',
      passwordLabel: 'Password',
      passwordWrong: 'Wrong password.',
      passwordUnavailable: 'Cannot check the password: an https address is needed.',
      unlock: 'Unlock',
      exportContent: 'Download content.js',
      github: 'GitHub',
      ghTitle: 'Publish to GitHub',
      ghHint: 'The site will save content.js to your repository. You need a token with Contents: Read and write. The token is stored only in this browser.',
      ghOwner: 'Owner',
      ghRepo: 'Repository',
      ghBranch: 'Branch',
      ghPath: 'File',
      ghToken: 'GitHub token',
      ghTokenHelp: 'Create a token with Contents: Read and write',
      ghConnect: 'Check and save',
      ghDisconnect: 'Disconnect',
      ghChecking: 'Checking access…',
      ghConnected: 'Connected',
      ghDisconnected: 'Disconnected',
      ghFillAll: 'Fill in the owner, repository and token.',
      ghError: 'Failed:',
      publishing: 'Publishing to GitHub…',
      published: 'Published to GitHub',
      publishFailed: 'Publish failed:',
      tags: { programs: 'Program', designs: 'Design', videos: 'Video' },
    },
    uk: {
      pageTitle: 'Misha Cutora — портфоліо',
      name: 'Misha Cutora',
      heroKicker: 'Привіт, я',
      lead: 'Вайб-кодер, дизайнер і ютубер. Збираю продукти від ідеї до релізу та показую процес.',
      statProjects: '10+ проєктів',
      statYears: '2+ роки вайб-кодингу',
      statRole: 'Ютубер і дизайнер',
      scrollCue: 'Нижче — роботи',
      tabPrograms: 'Усі мої програми',
      tabDesigns: 'Усі мої дизайни',
      tabVideos: 'Усі мої відео',
      langLabel: 'Мова',
      perfLabel: 'Продуктивність',
      langRu: 'Русский',
      langEn: 'English',
      langUk: 'Українська',
      perfOptimized: 'Оптимізовано',
      perfBalanced: 'Баланс',
      perfAppearance: 'Зовнішній вигляд',
      edit: 'Редагувати',
      done: 'Готово',
      add: 'Додати',
      editCard: 'Змінити',
      deleteCard: 'Видалити',
      open: 'Відкрити',
      empty: 'Тут поки порожньо. Натисніть «Додати», щоб створити перший запис.',
      untitled: 'Без назви',
      dialogNew: 'Новий запис',
      dialogEdit: 'Змінити запис',
      fieldTitle: 'Назва',
      fieldDesc: 'Опис',
      fieldIcon: 'Іконка (емодзі або посилання)',
      fieldTag: 'Тег',
      fieldLink: 'Посилання (необов’язково)',
      save: 'Зберегти',
      cancel: 'Скасувати',
      confirmDelete: 'Видалити цей запис?',
      footer: '© 2026 Misha Cutora',
      folderButton: 'Папка',
      profileButton: 'Профіль',
      profileTitle: 'Профіль',
      profileHint: 'Імʼя та підпис збережуться у файлі content.js.',
      fieldName: 'Імʼя',
      fieldLead: 'Підпис під імʼям',
      folderSaved: 'Зберіг у content.js',
      folderError: 'Не збереглося в папці:',
      folderUnsupported: 'Потрібен Chrome або Edge.',
      editLinks: 'Змінити посилання',
      linksTitle: 'Посилання',
      fieldDiscord: 'Discord',
      fieldEmail: 'E-mail',
      fieldYoutube: 'YouTube',
      uploadImage: 'Завантажити',
      removeImage: 'Видалити картинку',
      cropTitle: 'Обрізати картинку',
      cropHint: 'Рухайте картинку мишкою та змінюйте розмір.',
      cropZoom: 'Розмір',
      apply: 'Застосувати',
      imageTooBig: 'Зображення більше 8 МБ.',
      passwordTitle: 'Редактор закрито',
      passwordHint: 'Введіть пароль, щоб змінювати записи.',
      passwordLabel: 'Пароль',
      passwordWrong: 'Невірний пароль.',
      passwordUnavailable: 'Пароль не можна перевірити: потрібна адреса https.',
      unlock: 'Відкрити',
      exportContent: 'Завантажити content.js',
      github: 'GitHub',
      ghTitle: 'Публікація на GitHub',
      ghHint: 'Сайт збереже content.js прямо в репозиторій. Потрібен токен із правом Contents: Read and write. Токен зберігається лише в цьому браузері.',
      ghOwner: 'Власник',
      ghRepo: 'Репозиторій',
      ghBranch: 'Гілка',
      ghPath: 'Файл',
      ghToken: 'Токен GitHub',
      ghTokenHelp: 'Створити токен із доступом Contents: Read and write',
      ghConnect: 'Перевірити й зберегти',
      ghDisconnect: 'Відключити',
      ghChecking: 'Перевіряю доступ…',
      ghConnected: 'Підключено',
      ghDisconnected: 'Відключено',
      ghFillAll: 'Заповніть власника, репозиторій і токен.',
      ghError: 'Не вийшло:',
      publishing: 'Публікую в GitHub…',
      published: 'Опубліковано в GitHub',
      publishFailed: 'Помилка публікації:',
      tags: { programs: 'Програма', designs: 'Дизайн', videos: 'Відео' },
    },
  };

  const DEFAULT_ITEMS = {
    programs: [
      { title: 'Nebula Notes', desc: 'Заметки с офлайн-режимом и умной сортировкой.', icon: '📝', iconImage: '', tag: 'Web app', link: '', lang: 'ru', translations: {} },
      { title: 'Focus Timer', desc: 'Таймер для работы и трекер привычек в одном окне.', icon: '⏱️', iconImage: '', tag: 'Desktop', link: '', lang: 'ru', translations: {} },
      { title: 'Pocket Budget', desc: 'Учёт расходов без подключения к банку.', icon: '💰', iconImage: '', tag: 'Mobile', link: '', lang: 'ru', translations: {} },
    ],
    designs: [
      { title: 'Fintech Dashboard', desc: 'Тёмный интерфейс аналитики для личных финансов.', icon: '📊', iconImage: '', tag: 'UI/UX', link: '', lang: 'ru', translations: {} },
      { title: 'Coffee Brand Identity', desc: 'Логотип, упаковка и гайд по бренду для кофейни.', icon: '☕', iconImage: '', tag: 'Branding', link: '', lang: 'ru', translations: {} },
      { title: 'Portfolio 2025', desc: 'Сайт-визитка, который вы сейчас читаете.', icon: '🖥️', iconImage: '', tag: 'Web design', link: '', lang: 'ru', translations: {} },
    ],
    videos: [
      { title: 'Как я сделал приложение за 3 дня', desc: 'Весь процесс вайб-кодинга: от идеи до релиза.', icon: '▶️', iconImage: '', tag: 'YouTube', link: '', lang: 'ru', translations: {} },
      { title: 'Дизайн, который продаёт', desc: 'Разбор трёх редизайнов и того, что сработало.', icon: '🎬', iconImage: '', tag: 'YouTube', link: '', lang: 'ru', translations: {} },
    ],
  };

  const DEFAULT_LINKS = {
    discord: 'https://discord.com/',
    email: 'hello@example.com',
    youtube: 'https://www.youtube.com/',
  };

  const $ = (selector, root = document) => root.querySelector(selector);

  const grid = $('#grid');
  const langSelect = $('#langSelect');
  const perfSelect = $('#perfSelect');
  const editToggle = $('#editToggle');
  const addBtn = $('#addBtn');
  const exportBtn = $('#exportBtn');
  const entryDialog = $('#entryDialog');
  const entryForm = $('#entryForm');
  const dialogTitle = $('#dialogTitle');
  const fTitle = $('#fTitle');
  const fDesc = $('#fDesc');
  const fIcon = $('#fIcon');
  const fIconFile = $('#fIconFile');
  const fTag = $('#fTag');
  const fLink = $('#fLink');
  const iconPreview = $('#iconPreview');
  const uploadIconBtn = $('#uploadIconBtn');
  const removeIconImageBtn = $('#removeIconImageBtn');
  const cancelBtn = $('#cancelBtn');
  const cropDialog = $('#cropDialog');
  const cropForm = $('#cropForm');
  const cropStage = $('#cropStage');
  const cropImageEl = $('#cropImage');
  const cropZoomInput = $('#cropZoom');
  const cropCancelBtn = $('#cropCancelBtn');
  const passwordDialog = $('#passwordDialog');
  const passwordForm = $('#passwordForm');
  const passwordInput = $('#passwordInput');
  const passwordError = $('#passwordError');
  const passwordCancelBtn = $('#passwordCancelBtn');
  const linksDialog = $('#linksDialog');
  const linksForm = $('#linksForm');
  const lDiscord = $('#lDiscord');
  const lEmail = $('#lEmail');
  const lYoutube = $('#lYoutube');
  const linksCancelBtn = $('#linksCancelBtn');
  const editLinksBtn = $('#editLinksBtn');
  const socialDiscord = $('#socialDiscord');
  const socialEmail = $('#socialEmail');
  const socialYoutube = $('#socialYoutube');
  const githubBtn = $('#githubBtn');
  const githubDialog = $('#githubDialog');
  const githubForm = $('#githubForm');
  const ghOwner = $('#ghOwner');
  const ghRepo = $('#ghRepo');
  const ghBranch = $('#ghBranch');
  const ghPath = $('#ghPath');
  const ghToken = $('#ghToken');
  const ghError = $('#ghError');
  const ghStatus = $('#ghStatus');
  const ghDisconnect = $('#ghDisconnect');
  const ghCancel = $('#ghCancel');
  const publishToast = $('#publishToast');
  const folderBtn = $('#folderBtn');
  const profileBtn = $('#profileBtn');
  const profileDialog = $('#profileDialog');
  const profileForm = $('#profileForm');
  const pName = $('#pName');
  const pLead = $('#pLead');
  const profileCancelBtn = $('#profileCancelBtn');

  const state = {
    lang: 'ru',
    perf: 'balanced',
    tab: 'programs',
    editing: false,
  };

  let items = loadItems();
  let links = loadLinks();
  let profile = loadProfile();
  let gh = loadGh();
  let dirHandle = null;
  let folderTimer = 0;
  let editIndex = null;
  let publishing = false;
  let pendingPublish = false;
  let publishTimer = 0;
  let toastTimer = 0;
  let pendingIconImage = '';
  let quotaStop = false;
  let translationQueue = Promise.resolve();

  let cropBaseScale = 1;
  let cropZoomValue = 1;
  let cropOffset = { x: 0, y: 0 };
  let cropDragging = false;
  let cropStart = { x: 0, y: 0, ox: 0, oy: 0 };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeTranslations(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const lang of LANGS) {
      const tr = raw[lang];
      if (tr && typeof tr === 'object' && typeof tr.title === 'string' && tr.title) {
        out[lang] = { title: tr.title, desc: typeof tr.desc === 'string' ? tr.desc : '' };
      }
    }
    return out;
  }

  function normalizeItem(raw) {
    return {
      title: raw && typeof raw.title === 'string' ? raw.title : '',
      desc: raw && typeof raw.desc === 'string' ? raw.desc : '',
      icon: raw && typeof raw.icon === 'string' ? raw.icon : '',
      iconImage: raw && typeof raw.iconImage === 'string' && raw.iconImage.startsWith('data:image/') ? raw.iconImage : '',
      tag: raw && typeof raw.tag === 'string' ? raw.tag : '',
      link: raw && typeof raw.link === 'string' ? raw.link : '',
      lang: raw && LANGS.includes(raw.lang) ? raw.lang : '',
      translations: normalizeTranslations(raw && raw.translations),
    };
  }

  function normalizeLinks(raw) {
    return {
      discord: typeof raw.discord === 'string' ? raw.discord : DEFAULT_LINKS.discord,
      email: typeof raw.email === 'string' ? raw.email : DEFAULT_LINKS.email,
      youtube: typeof raw.youtube === 'string' ? raw.youtube : DEFAULT_LINKS.youtube,
    };
  }

  function normalizeProfile(raw) {
    return {
      name: raw && typeof raw.name === 'string' ? raw.name : '',
      lead: raw && typeof raw.lead === 'string' ? raw.lead : '',
    };
  }

  function readItemsRaw(raw) {
    const result = {};
    for (const tab of TABS) {
      result[tab] = Array.isArray(raw[tab]) ? raw[tab].map(normalizeItem) : [];
    }
    return result;
  }

  function loadItems() {
    try {
      const raw = JSON.parse(localStorage.getItem(ITEMS_KEY) || 'null');
      if (raw && typeof raw === 'object') return readItemsRaw(raw);
    } catch (error) {
      /* ignore broken storage */
    }
    const site = window.SITE_CONTENT;
    if (site && site.items && typeof site.items === 'object') return readItemsRaw(site.items);
    return clone(DEFAULT_ITEMS);
  }

  function loadLinks() {
    try {
      const raw = JSON.parse(localStorage.getItem(LINKS_KEY) || 'null');
      if (raw && typeof raw === 'object') return normalizeLinks(raw);
    } catch (error) {
      /* ignore broken storage */
    }
    const site = window.SITE_CONTENT;
    if (site && site.links && typeof site.links === 'object') return normalizeLinks(site.links);
    return { ...DEFAULT_LINKS };
  }

  function loadProfile() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      if (raw && typeof raw === 'object') return normalizeProfile(raw);
    } catch (error) {
      /* ignore broken storage */
    }
    const site = window.SITE_CONTENT;
    if (site && site.profile && typeof site.profile === 'object') return normalizeProfile(site.profile);
    return { name: '', lead: '' };
  }

  function loadSavedSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return null;
      const saved = {};
      if (LANGS.includes(raw.lang)) saved.lang = raw.lang;
      if (PERF_MODES.includes(raw.perf)) saved.perf = raw.perf;
      return Object.keys(saved).length ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function detectLang() {
    const list = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (const tag of list) {
      const code = String(tag).toLowerCase();
      if (code.startsWith('uk')) return 'uk';
      if (code.startsWith('ru')) return 'ru';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  function detectPerf() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const memory = navigator.deviceMemory || 8;
    const cores = navigator.hardwareConcurrency || 8;
    if (reduced || memory <= 2 || cores <= 2) return 'optimized';
    const small = window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
    if (small || memory <= 4) return 'balanced';
    return 'appearance';
  }

  function saveItems() {
    try {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    } catch (error) {
      /* storage may be full or blocked */
    }
    scheduleFolderWrite();
  }

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (error) {
      /* storage may be full or blocked */
    }
    scheduleFolderWrite();
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang: state.lang, perf: state.perf }));
    } catch (error) {
      /* storage may be full or blocked */
    }
  }

  function saveLinks() {
    try {
      localStorage.setItem(LINKS_KEY, JSON.stringify(links));
    } catch (error) {
      /* storage may be full or blocked */
    }
    scheduleFolderWrite();
  }

  function t(key) {
    const lang = I18N[state.lang] || I18N.ru;
    const value = lang[key];
    if (value !== undefined) return value;
    return I18N.ru[key] !== undefined ? I18N.ru[key] : key;
  }

  function defaultTag(tab) {
    const tags = I18N[state.lang].tags || I18N.ru.tags;
    return tags[tab] || '';
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = I18N[state.lang][el.dataset.i18n];
      if (typeof value === 'string') el.textContent = value;
    });
    document.title = t('pageTitle');
  }

  function applyPerf() {
    document.documentElement.dataset.perf = state.perf;
  }

  function applyProfile() {
    if (profile.name) {
      const nameEl = $('.hero-name');
      if (nameEl) nameEl.textContent = profile.name;
      const suffix = state.lang === 'en' ? 'portfolio' : state.lang === 'uk' ? 'портфоліо' : 'портфолио';
      document.title = profile.name + ' — ' + suffix;
    }
    if (profile.lead) {
      const leadEl = $('.hero-lead');
      if (leadEl) leadEl.textContent = profile.lead;
    }
  }

  function syncEditMode() {
    document.body.classList.toggle('is-editing', state.editing);
    addBtn.hidden = !state.editing;
    githubBtn.hidden = !state.editing;
    folderBtn.hidden = !state.editing;
    profileBtn.hidden = !state.editing;
    editLinksBtn.hidden = !state.editing;
    editToggle.textContent = t(state.editing ? 'done' : 'edit');
    editToggle.setAttribute('aria-pressed', String(state.editing));
  }

  function renderTabs() {
    document.querySelectorAll('.tab').forEach((btn) => {
      const tab = btn.dataset.tab;
      const active = tab === state.tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      const count = btn.querySelector('.tab-count');
      if (count) count.textContent = String(items[tab].length);
    });
  }

  function normalizeLink(value) {
    const link = value.trim();
    if (!link) return '';
    if (/^(https?:\/\/|mailto:|\/|#)/i.test(link)) return link;
    return 'https://' + link;
  }

  function normalizeSocial(kind, value) {
    const link = (value || '').trim();
    if (!link) return '';
    if (kind === 'email') {
      return /^mailto:/i.test(link) ? link : 'mailto:' + link;
    }
    return /^(https?:\/\/|mailto:|\/|#)/i.test(link) ? link : 'https://' + link;
  }

  function renderSocials() {
    const pairs = [
      ['discord', socialDiscord],
      ['email', socialEmail],
      ['youtube', socialYoutube],
    ];
    pairs.forEach(([kind, el]) => {
      const href = normalizeSocial(kind, links[kind]);
      if (!href) {
        el.hidden = true;
        el.removeAttribute('href');
        return;
      }
      el.hidden = false;
      el.setAttribute('href', href);
    });
  }

  function localized(item) {
    const source = item.lang || 'ru';
    if (source === state.lang) return item;
    const tr = item.translations && item.translations[state.lang];
    if (!tr) return item;
    return {
      title: tr.title || item.title,
      desc: tr.desc || item.desc,
    };
  }

  function iconSource(item) {
    if (item.iconImage) return item.iconImage;
    const icon = (item.icon || '').trim();
    if (/^(https?:\/\/|\/|data:image\/)/i.test(icon)) return icon;
    return '';
  }

  function createIconTile(item) {
    const tile = document.createElement('span');
    tile.className = 'card-icon';
    const src = iconSource(item);
    const textIcon = (item.icon || '').trim();

    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      tile.append(img);
    } else if (textIcon) {
      tile.textContent = textIcon;
    } else {
      tile.textContent = ((item.title || '?').trim().charAt(0) || '?').toUpperCase();
      tile.classList.add('is-letter');
    }

    return tile;
  }

  function createCard(item, index) {
    const view = localized(item);
    const card = document.createElement('article');
    card.className = 'card';

    const top = document.createElement('div');
    top.className = 'card-top';

    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = item.tag || defaultTag(state.tab);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.dataset.act = 'edit';
    editBtn.dataset.index = String(index);
    editBtn.textContent = t('editCard');

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.dataset.act = 'delete';
    delBtn.dataset.index = String(index);
    delBtn.textContent = t('deleteCard');

    actions.append(editBtn, delBtn);
    top.append(createIconTile(item), tag, actions);

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = view.title || t('untitled');

    card.append(top, title);

    if (view.desc) {
      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = view.desc;
      card.append(desc);
    }

    if (item.link) {
      const foot = document.createElement('div');
      foot.className = 'card-foot';
      const link = document.createElement('a');
      link.className = 'card-link';
      link.href = item.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('open');
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(' ', arrow);
      foot.append(link);
      card.append(foot);
    }

    return card;
  }

  function renderGrid() {
    grid.innerHTML = '';
    const list = items[state.tab];

    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = t('empty');
      grid.append(empty);
      return;
    }

    list.forEach((item, index) => {
      grid.append(createCard(item, index));
    });
  }

  function render() {
    applyLanguage();
    applyProfile();
    renderTabs();
    renderGrid();
    renderSocials();
    syncEditMode();
  }

  /* GitHub publishing */

  function loadGh() {
    try {
      const raw = JSON.parse(localStorage.getItem(GH_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return null;
      if (!raw.owner || !raw.repo || !raw.token) return null;
      return {
        owner: String(raw.owner),
        repo: String(raw.repo),
        branch: raw.branch ? String(raw.branch) : 'main',
        path: raw.path ? String(raw.path) : 'content.js',
        token: String(raw.token),
      };
    } catch (error) {
      return null;
    }
  }

  function saveGh() {
    try {
      if (gh) localStorage.setItem(GH_KEY, JSON.stringify(gh));
      else localStorage.removeItem(GH_KEY);
    } catch (error) {
      /* storage may be full or blocked */
    }
  }

  function contentScript() {
    return 'window.SITE_CONTENT = ' + JSON.stringify({ profile, items, links }, null, 2) + ';\n';
  }

  function parseContentScript(text) {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start < 0 || end <= start) return null;
    try {
      return JSON.parse(text.slice(start, end + 1));
    } catch (error) {
      return null;
    }
  }

  function applySiteContent(data) {
    if (!data || typeof data !== 'object') return;
    if (data.items && typeof data.items === 'object') items = readItemsRaw(data.items);
    if (data.links && typeof data.links === 'object') links = normalizeLinks(data.links);
    if (data.profile && typeof data.profile === 'object') profile = normalizeProfile(data.profile);
  }

  /* Local folder autosave (File System Access API) */

  function folderSupported() {
    return typeof window.showDirectoryPicker === 'function';
  }

  function fsDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('no indexedDB'));
        return;
      }
      const req = window.indexedDB.open(FS_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(FS_STORE)) req.result.createObjectStore(FS_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function fsGet(key) {
    try {
      const db = await fsDb();
      return await new Promise((resolve) => {
        const req = db.transaction(FS_STORE, 'readonly').objectStore(FS_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (error) {
      return null;
    }
  }

  async function fsSet(key, value) {
    try {
      const db = await fsDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(FS_STORE, 'readwrite');
        tx.objectStore(FS_STORE).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (error) {
      return false;
    }
  }

  async function allowDir(handle, ask) {
    if (!handle || typeof handle.queryPermission !== 'function') return false;
    try {
      if (await handle.queryPermission({ mode: 'readwrite' }) === 'granted') return true;
      if (!ask) return false;
      return await handle.requestPermission({ mode: 'readwrite' }) === 'granted';
    } catch (error) {
      return false;
    }
  }

  async function writeFolderContent(ask) {
    if (!dirHandle) return false;
    if (!(await allowDir(dirHandle, ask))) return false;
    try {
      const fileHandle = await dirHandle.getFileHandle('content.js', { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(contentScript());
      await writable.close();
      return true;
    } catch (error) {
      return false;
    }
  }

  async function readFolderContent() {
    if (!dirHandle) return null;
    try {
      const fileHandle = await dirHandle.getFileHandle('content.js');
      const file = await fileHandle.getFile();
      const text = await file.text();
      return parseContentScript(text);
    } catch (error) {
      return null;
    }
  }

  function scheduleFolderWrite() {
    if (!dirHandle) return;
    clearTimeout(folderTimer);
    folderTimer = window.setTimeout(async () => {
      const ok = await writeFolderContent(false);
      if (ok) flashToast(t('folderSaved'), false);
    }, 600);
  }

  async function initFolder() {
    if (!folderSupported()) return;
    const handle = await fsGet(FS_KEY);
    if (!handle) return;
    dirHandle = handle;
    if (!(await allowDir(handle, false))) return;

    let saved = false;
    try {
      saved = !!localStorage.getItem(ITEMS_KEY);
    } catch (error) {
      saved = false;
    }
    if (saved) return;

    const data = await readFolderContent();
    if (data) applySiteContent(data);
  }

  function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  function ghHeaders(token) {
    return {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
  }

  function ghFileUrl() {
    const path = gh.path.split('/').map((part) => encodeURIComponent(part)).join('/');
    return 'https://api.github.com/repos/'
      + encodeURIComponent(gh.owner) + '/'
      + encodeURIComponent(gh.repo) + '/contents/' + path;
  }

  function flashToast(text, isError) {
    clearTimeout(toastTimer);
    publishToast.hidden = false;
    publishToast.className = 'toast' + (isError ? ' is-error' : ' is-ok');
    publishToast.textContent = text;
    toastTimer = window.setTimeout(() => {
      publishToast.hidden = true;
    }, 4000);
  }

  function setToast(kind, detail) {
    clearTimeout(toastTimer);
    publishToast.hidden = false;
    publishToast.className = 'toast'
      + (kind === 'published' ? ' is-ok' : kind === 'error' ? ' is-error' : '');

    if (kind === 'publishing') publishToast.textContent = t('publishing');
    else if (kind === 'published') publishToast.textContent = t('published');
    else publishToast.textContent = t('publishFailed') + ' ' + (detail || '');

    if (kind !== 'error') {
      toastTimer = window.setTimeout(() => {
        publishToast.hidden = true;
      }, 4000);
    }
  }

  async function publishNow() {
    if (!gh) return;
    if (publishing) {
      pendingPublish = true;
      return;
    }

    publishing = true;
    setToast('publishing');

    try {
      const url = ghFileUrl();
      const headers = ghHeaders(gh.token);
      const getRes = await fetch(url + '?ref=' + encodeURIComponent(gh.branch), {
        headers,
        cache: 'no-store',
      });

      let sha;
      if (getRes.ok) {
        const data = await getRes.json();
        sha = data && data.sha;
      } else if (getRes.status !== 404) {
        throw new Error('HTTP ' + getRes.status);
      }

      const body = {
        message: 'Update portfolio content',
        content: toBase64(contentScript()),
        branch: gh.branch,
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(url, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!putRes.ok) throw new Error('HTTP ' + putRes.status);

      setToast('published');
    } catch (error) {
      setToast('error', error && error.message ? error.message : '');
    } finally {
      publishing = false;
      if (pendingPublish) {
        pendingPublish = false;
        publishNow();
      }
    }
  }

  function schedulePublish() {
    if (!gh) return;
    clearTimeout(publishTimer);
    publishTimer = window.setTimeout(publishNow, 700);
  }

  /* Translation */

  async function translateText(text, from, to) {
    const value = String(text || '').trim();
    if (!value || quotaStop) return '';
    try {
      const url = TRANSLATE_API
        + '?q=' + encodeURIComponent(value.slice(0, 450))
        + '&langpair=' + encodeURIComponent(from + '|' + to);
      const response = await fetch(url);
      if (!response.ok) return '';
      const data = await response.json();
      if (data && data.quotaFinished) {
        quotaStop = true;
        return '';
      }
      if (data && data.responseStatus && data.responseStatus !== 200) return '';
      const out = data && data.responseData && data.responseData.translatedText;
      if (typeof out !== 'string') return '';
      const result = out.trim();
      if (!result || /^MYMEMORY WARNING/i.test(result)) return '';
      return result;
    } catch (error) {
      return '';
    }
  }

  async function translateItem(tab, index, onlyLang) {
    const item = items[tab] && items[tab][index];
    if (!item || !item.title || quotaStop) return;
    const source = item.lang || 'ru';
    const targets = LANGS.filter((lang) => {
      if (lang === source) return false;
      if (onlyLang && lang !== onlyLang) return false;
      const tr = item.translations && item.translations[lang];
      return !tr || !tr.title;
    });

    for (const lang of targets) {
      const title = await translateText(item.title, source, lang);
      if (!title) continue;
      const desc = item.desc ? await translateText(item.desc, source, lang) : '';
      item.translations = item.translations || {};
      item.translations[lang] = { title, desc };
      saveItems();
      if (lang === state.lang) renderGrid();
    }
  }

  function queueTranslation(tab, index, onlyLang) {
    translationQueue = translationQueue
      .then(() => translateItem(tab, index, onlyLang))
      .catch(() => {});
    return translationQueue;
  }

  function translateVisible() {
    if (quotaStop) return;
    items[state.tab].forEach((item, index) => {
      if (!item.title) return;
      const source = item.lang || 'ru';
      if (source === state.lang) return;
      const tr = item.translations && item.translations[state.lang];
      if (tr && tr.title) return;
      queueTranslation(state.tab, index, state.lang);
    });
  }

  /* Icon upload and crop */

  function renderIconPreview() {
    iconPreview.innerHTML = '';
    iconPreview.classList.remove('is-letter');
    const textIcon = fIcon.value.trim();
    const imageSrc = pendingIconImage || (/^(https?:\/\/|\/|data:image\/)/i.test(textIcon) ? textIcon : '');

    if (imageSrc) {
      const img = document.createElement('img');
      img.src = imageSrc;
      img.alt = '';
      iconPreview.append(img);
    } else if (textIcon) {
      iconPreview.textContent = textIcon;
    } else {
      iconPreview.textContent = (fTitle.value.trim().charAt(0) || '?').toUpperCase();
      iconPreview.classList.add('is-letter');
    }

    removeIconImageBtn.hidden = !pendingIconImage;
  }

  function renderCrop() {
    const stage = cropStage.clientWidth;
    const w = cropImageEl.naturalWidth;
    const h = cropImageEl.naturalHeight;
    if (!stage || !w || !h) return;

    cropBaseScale = Math.max(stage / w, stage / h);
    const scale = cropBaseScale * cropZoomValue;
    const dispW = w * scale;
    const dispH = h * scale;
    const maxX = Math.max(0, (dispW - stage) / 2);
    const maxY = Math.max(0, (dispH - stage) / 2);
    cropOffset.x = Math.max(-maxX, Math.min(maxX, cropOffset.x));
    cropOffset.y = Math.max(-maxY, Math.min(maxY, cropOffset.y));

    cropImageEl.style.width = dispW + 'px';
    cropImageEl.style.height = dispH + 'px';
    cropImageEl.style.transform = 'translate(-50%, -50%) translate('
      + cropOffset.x + 'px, ' + cropOffset.y + 'px)';
  }

  function openCrop(source) {
    const size = Math.max(180, Math.min(260, window.innerWidth - 120));
    cropStage.style.width = size + 'px';
    cropStage.style.height = size + 'px';
    cropZoomValue = 1;
    cropZoomInput.value = '1';
    cropOffset = { x: 0, y: 0 };
    cropBaseScale = 1;
    cropImageEl.src = source;
    cropDialog.showModal();
  }

  function closeCrop() {
    if (cropDialog.open) cropDialog.close();
  }

  function setCropZoom(value) {
    cropZoomValue = Math.max(1, Math.min(3, value));
    cropZoomInput.value = String(cropZoomValue);
    renderCrop();
  }

  function applyCrop() {
    const stage = cropStage.clientWidth;
    const w = cropImageEl.naturalWidth;
    const h = cropImageEl.naturalHeight;
    const scale = cropBaseScale * cropZoomValue;
    if (!stage || !w || !h || !scale) return;

    const cropSize = stage / scale;
    const cx = w / 2 - cropOffset.x / scale;
    const cy = h / 2 - cropOffset.y / scale;
    const sx = Math.max(0, Math.min(w - cropSize, cx - cropSize / 2));
    const sy = Math.max(0, Math.min(h - cropSize, cy - cropSize / 2));

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cropImageEl, sx, sy, cropSize, cropSize, 0, 0, 256, 256);

    let dataUrl = canvas.toDataURL('image/webp', 0.9);
    if (!/^data:image\/webp/.test(dataUrl)) dataUrl = canvas.toDataURL('image/png');

    pendingIconImage = dataUrl;
    renderIconPreview();
    closeCrop();
  }

  /* Password lock */

  async function hashPassword(text) {
    if (!(window.crypto && window.crypto.subtle)) return null;
    try {
      const data = new TextEncoder().encode(text);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (error) {
      return null;
    }
  }

  function isUnlocked() {
    try {
      return sessionStorage.getItem(UNLOCK_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function setUnlocked() {
    try {
      sessionStorage.setItem(UNLOCK_KEY, '1');
    } catch (error) {
      /* ignore */
    }
  }

  /* Dialogs */

  function openEntryDialog(index = null) {
    editIndex = index;
    const item = index !== null ? items[state.tab][index] : null;

    dialogTitle.textContent = t(item ? 'dialogEdit' : 'dialogNew');
    entryForm.reset();
    pendingIconImage = item ? item.iconImage : '';

    if (item) {
      fTitle.value = item.title;
      fDesc.value = item.desc;
      fIcon.value = item.icon;
      fTag.value = item.tag;
      fLink.value = item.link;
    }

    renderIconPreview();
    entryDialog.showModal();
    requestAnimationFrame(() => fTitle.focus());
  }

  function closeEntryDialog() {
    if (entryDialog.open) entryDialog.close();
    editIndex = null;
  }

  function openLinksDialog() {
    lDiscord.value = links.discord;
    lEmail.value = links.email;
    lYoutube.value = links.youtube;
    linksDialog.showModal();
    requestAnimationFrame(() => lDiscord.focus());
  }

  function closeLinksDialog() {
    if (linksDialog.open) linksDialog.close();
  }

  function openProfileDialog() {
    pName.value = profile.name || '';
    pLead.value = profile.lead || '';
    profileDialog.showModal();
    requestAnimationFrame(() => pName.focus());
  }

  function closeProfileDialog() {
    if (profileDialog.open) profileDialog.close();
  }

  /* Events */

  langSelect.addEventListener('change', () => {
    state.lang = langSelect.value;
    saveSettings();
    render();
    translateVisible();
  });

  perfSelect.addEventListener('change', () => {
    state.perf = perfSelect.value;
    applyPerf();
    saveSettings();
  });

  document.querySelector('.tabs').addEventListener('click', (event) => {
    const btn = event.target.closest('.tab');
    if (!btn) return;
    state.tab = btn.dataset.tab;
    render();
    translateVisible();
  });

  editToggle.addEventListener('click', async () => {
    if (state.editing) {
      state.editing = false;
      syncEditMode();
      return;
    }
    if (isUnlocked()) {
      state.editing = true;
      syncEditMode();
      return;
    }
    passwordError.hidden = true;
    passwordInput.value = '';
    passwordDialog.showModal();
    requestAnimationFrame(() => passwordInput.focus());
  });

  passwordForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const hash = await hashPassword(passwordInput.value);
    if (!hash) {
      passwordError.textContent = t('passwordUnavailable');
      passwordError.hidden = false;
      return;
    }
    if (hash !== PASSWORD_HASH) {
      passwordError.textContent = t('passwordWrong');
      passwordError.hidden = false;
      passwordInput.select();
      return;
    }
    setUnlocked();
    passwordDialog.close();
    state.editing = true;
    syncEditMode();
  });

  passwordCancelBtn.addEventListener('click', () => passwordDialog.close());
  passwordDialog.addEventListener('click', (event) => {
    if (event.target === passwordDialog) passwordDialog.close();
  });

  addBtn.addEventListener('click', () => openEntryDialog(null));

  grid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-act]');
    if (!btn) return;
    const index = Number(btn.dataset.index);

    if (btn.dataset.act === 'edit') {
      openEntryDialog(index);
      return;
    }

    if (btn.dataset.act === 'delete') {
      if (!window.confirm(t('confirmDelete'))) return;
      items[state.tab].splice(index, 1);
      saveItems();
      render();
      schedulePublish();
    }
  });

  entryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = fTitle.value.trim();
    if (!title) {
      fTitle.focus();
      return;
    }

    const entry = {
      title,
      desc: fDesc.value.trim(),
      icon: fIcon.value.trim(),
      iconImage: pendingIconImage,
      tag: fTag.value.trim(),
      link: normalizeLink(fLink.value),
      lang: state.lang,
      translations: {},
    };

    let savedIndex;

    if (editIndex !== null) {
      items[state.tab][editIndex] = entry;
      savedIndex = editIndex;
    } else {
      items[state.tab].push(entry);
      savedIndex = items[state.tab].length - 1;
    }

    saveItems();
    closeEntryDialog();
    render();
    queueTranslation(state.tab, savedIndex);
    schedulePublish();
  });

  fTitle.addEventListener('input', () => {
    if (!fIcon.value.trim() && !pendingIconImage) renderIconPreview();
  });

  fIcon.addEventListener('input', renderIconPreview);

  uploadIconBtn.addEventListener('click', () => fIconFile.click());

  fIconFile.addEventListener('change', () => {
    const file = fIconFile.files && fIconFile.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    if (file.size > 8 * 1024 * 1024) {
      window.alert(t('imageTooBig'));
      fIconFile.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') openCrop(reader.result);
    };
    reader.readAsDataURL(file);
    fIconFile.value = '';
  });

  removeIconImageBtn.addEventListener('click', () => {
    pendingIconImage = '';
    renderIconPreview();
  });

  cropImageEl.addEventListener('load', renderCrop);

  cropStage.addEventListener('pointerdown', (event) => {
    if (!cropImageEl.naturalWidth) return;
    cropDragging = true;
    cropStart = { x: event.clientX, y: event.clientY, ox: cropOffset.x, oy: cropOffset.y };
    cropStage.setPointerCapture(event.pointerId);
  });

  cropStage.addEventListener('pointermove', (event) => {
    if (!cropDragging) return;
    cropOffset.x = cropStart.ox + (event.clientX - cropStart.x);
    cropOffset.y = cropStart.oy + (event.clientY - cropStart.y);
    renderCrop();
  });

  const stopDrag = () => {
    cropDragging = false;
  };

  cropStage.addEventListener('pointerup', stopDrag);
  cropStage.addEventListener('pointercancel', stopDrag);

  cropStage.addEventListener('wheel', (event) => {
    event.preventDefault();
    setCropZoom(cropZoomValue - event.deltaY * 0.0015);
  }, { passive: false });

  cropZoomInput.addEventListener('input', () => setCropZoom(Number(cropZoomInput.value)));

  cropForm.addEventListener('submit', (event) => {
    event.preventDefault();
    applyCrop();
  });

  cropCancelBtn.addEventListener('click', closeCrop);
  cropDialog.addEventListener('click', (event) => {
    if (event.target === cropDialog) closeCrop();
  });

  cancelBtn.addEventListener('click', closeEntryDialog);
  entryDialog.addEventListener('click', (event) => {
    if (event.target === entryDialog) closeEntryDialog();
  });

  editLinksBtn.addEventListener('click', openLinksDialog);

  linksForm.addEventListener('submit', (event) => {
    event.preventDefault();
    links = {
      discord: lDiscord.value.trim(),
      email: lEmail.value.trim(),
      youtube: lYoutube.value.trim(),
    };
    saveLinks();
    closeLinksDialog();
    renderSocials();
    schedulePublish();
  });

  linksCancelBtn.addEventListener('click', closeLinksDialog);
  linksDialog.addEventListener('click', (event) => {
    if (event.target === linksDialog) closeLinksDialog();
  });

  profileBtn.addEventListener('click', openProfileDialog);

  profileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    profile = { name: pName.value.trim(), lead: pLead.value.trim() };
    saveProfile();
    closeProfileDialog();
    render();
    schedulePublish();
  });

  profileCancelBtn.addEventListener('click', closeProfileDialog);
  profileDialog.addEventListener('click', (event) => {
    if (event.target === profileDialog) closeProfileDialog();
  });

  folderBtn.addEventListener('click', async () => {
    if (!folderSupported()) {
      flashToast(t('folderUnsupported'), true);
      return;
    }
    try {
      dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      await fsSet(FS_KEY, dirHandle);
      const ok = await writeFolderContent(true);
      flashToast(ok ? t('folderSaved') : t('folderError'), !ok);
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      flashToast(t('folderError') + ' ' + (error && error.message ? error.message : ''), true);
    }
  });

  githubBtn.addEventListener('click', () => {
    ghError.hidden = true;
    ghStatus.hidden = true;
    ghOwner.value = gh ? gh.owner : '';
    ghRepo.value = gh ? gh.repo : '';
    ghBranch.value = gh ? gh.branch : '';
    ghPath.value = gh ? gh.path : 'content.js';
    ghToken.value = gh ? gh.token : '';
    ghDisconnect.hidden = !gh;
    githubDialog.showModal();
    requestAnimationFrame(() => ghOwner.focus());
  });

  githubForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const owner = ghOwner.value.trim();
    const repo = ghRepo.value.trim();
    const token = ghToken.value.trim();
    const branchValue = ghBranch.value.trim();
    const pathValue = ghPath.value.trim() || 'content.js';

    ghError.hidden = true;
    ghStatus.hidden = true;

    if (!owner || !repo || !token) {
      ghError.textContent = t('ghFillAll');
      ghError.hidden = false;
      return;
    }

    ghStatus.textContent = t('ghChecking');
    ghStatus.hidden = false;

    try {
      const res = await fetch('https://api.github.com/repos/'
        + encodeURIComponent(owner) + '/' + encodeURIComponent(repo), {
        headers: ghHeaders(token),
        cache: 'no-store',
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const info = await res.json();

      gh = {
        owner,
        repo,
        branch: branchValue || (info && info.default_branch) || 'main',
        path: pathValue,
        token,
      };
      saveGh();

      ghBranch.value = gh.branch;
      ghPath.value = gh.path;
      ghStatus.textContent = t('ghConnected');
      ghStatus.hidden = false;
      ghDisconnect.hidden = false;

      githubDialog.close();
      publishNow();
    } catch (error) {
      ghStatus.hidden = true;
      ghError.textContent = t('ghError') + ' ' + (error && error.message ? error.message : '');
      ghError.hidden = false;
    }
  });

  ghDisconnect.addEventListener('click', () => {
    gh = null;
    saveGh();
    ghToken.value = '';
    ghDisconnect.hidden = true;
    ghStatus.textContent = t('ghDisconnected');
    ghStatus.hidden = false;
  });

  ghCancel.addEventListener('click', () => githubDialog.close());
  githubDialog.addEventListener('click', (event) => {
    if (event.target === githubDialog) githubDialog.close();
  });

  exportBtn.addEventListener('click', () => {
    const text = contentScript();
    const blob = new Blob([text], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'content.js';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  });

  /* Start */

  async function start() {
    const saved = loadSavedSettings();
    state.lang = (saved && saved.lang) || detectLang();
    state.perf = (saved && saved.perf) || detectPerf();

    langSelect.value = state.lang;
    perfSelect.value = state.perf;
    applyPerf();

    await initFolder();

    render();
    translateVisible();
  }

  start();
})();
