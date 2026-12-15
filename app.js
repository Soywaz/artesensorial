'use strict';
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const COL = ['#df9d76', '#8fa486', '#db8b89', '#7eaecb', '#cca378', '#9fb38e', '#baabc7'];
const toast = m => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2600); };

/* ---------- Idioma (i18n) & Tema (Modo Día / Oscuro) ---------- */
const I18N = {
  es: {
    skip: 'Saltar al contenido',
    'nav.inicio': 'Inicio',
    'nav.nosotros': 'Arte Sensorial',
    'nav.experiencias': 'Experiencias',
    'nav.proceso': 'Mi proceso creativo',
    'nav.informacion': 'Información',
    'nav.contacto': 'Contacto',
    'acc.title': 'Acceder a portales privados',
    'acc.header': 'Portales privados',
    'lang.title': 'Idioma',
    'lang.aria': 'Cambiar idioma',
    'lang.toast': 'Idioma cambiado a Español',
    'theme.toDark': 'Cambiar a modo oscuro',
    'theme.toLight': 'Cambiar a modo día',
    'theme.toastDark': 'Modo oscuro activado',
    'theme.toastLight': 'Modo día activado',
    'burger.aria': 'Abrir menú',
    'foot.explore': 'Explora',
    'foot.experiences': 'Experiencias',
    'foot.contact': 'Atención & Sede',
    'hero.lema': 'Crear · Sentir · Crecer',
    'hero.ctaExplore': 'Explorar',
    'hero.ctaExp': 'Ver experiencias',
    'hero.ctaProc': 'Mi proceso creativo',
    'hero.frases': [
      'Cada color es una forma de decir lo que a veces no tiene palabras.',
      'Crear es una manera de cuidarse.',
      'No hay obras equivocadas, solo procesos que se están sintiendo.',
      'Crecer también se pinta.'
    ],
    'btt.aria': 'Volver arriba',
    'wa.tooltip': '¿Hablamos?',
    'wa.ariaOpen': 'Abrir chat de WhatsApp',
    'wa.ariaClose': 'Cerrar chat de WhatsApp',
    'wa.subtitle': 'Atención por WhatsApp · Responde pronto',
    'wa.welcome': '¡Hola! 🎨 Soy Silvana de Arte Sensorial. ¿Sobre qué experiencia te gustaría recibir información?',
    'wa.status': 'En línea · Lun–Sáb',
    'wa.placeholder': 'Escribe tu mensaje...',
    'wa.sendAria': 'Enviar por WhatsApp',
    'wa.defaultMsg': 'Hola Silvana, quisiera recibir información sobre las experiencias de Arte Sensorial.',
    'wa.chip1': '🎨 Academia niños',
    'wa.chip2': '🌿 Bienestar adultos',
    'wa.chip3': '🎉 Cumpleaños',
    'wa.chip4': '📅 Horarios y tarifas',
    'wa.chip1Msg': 'Hola Silvana, quisiera información sobre la Academia de pintura para niños.',
    'wa.chip2Msg': 'Hola Silvana, quisiera información sobre las sesiones de Bienestar para adultos.',
    'wa.chip3Msg': 'Hola Silvana, quisiera cotizar un Cumpleaños artístico.',
    'wa.chip4Msg': 'Hola Silvana, quisiera conocer horarios disponibles y tarifas.'
  },
  en: {
    skip: 'Skip to content',
    'nav.inicio': 'Home',
    'nav.nosotros': 'Arte Sensorial',
    'nav.experiencias': 'Experiences',
    'nav.proceso': 'Creative Process',
    'nav.informacion': 'Information',
    'nav.contacto': 'Contact',
    'acc.title': 'Sign in to private portals',
    'acc.header': 'Private portals',
    'lang.title': 'Language',
    'lang.aria': 'Change language',
    'lang.toast': 'Language switched to English',
    'theme.toDark': 'Switch to dark mode',
    'theme.toLight': 'Switch to day mode',
    'theme.toastDark': 'Dark mode enabled',
    'theme.toastLight': 'Day mode enabled',
    'burger.aria': 'Open menu',
    'foot.explore': 'Explore',
    'foot.experiences': 'Experiences',
    'foot.contact': 'Support & Studio',
    'hero.lema': 'Create · Feel · Grow',
    'hero.ctaExplore': 'Explore',
    'hero.ctaExp': 'Explore experiences',
    'hero.ctaProc': 'My creative process',
    'hero.frases': [
      'Every color is a way to express what sometimes has no words.',
      'Creating is a gentle way of caring for yourself.',
      'There are no wrong artworks, only processes waiting to be felt.',
      'Growing can also be painted.'
    ],
    'btt.aria': 'Back to top',
    'wa.tooltip': 'Chat with us?',
    'wa.ariaOpen': 'Open WhatsApp chat',
    'wa.ariaClose': 'Close WhatsApp chat',
    'wa.subtitle': 'WhatsApp support · Replies promptly',
    'wa.welcome': 'Hi! 🎨 I am Silvana from Arte Sensorial. Which experience would you like to learn more about?',
    'wa.status': 'Online · Mon–Sat',
    'wa.placeholder': 'Write your message...',
    'wa.sendAria': 'Send via WhatsApp',
    'wa.defaultMsg': 'Hi Silvana, I would like information about Arte Sensorial experiences.',
    'wa.chip1': '🎨 Kids Academy',
    'wa.chip2': '🌿 Adult Wellness',
    'wa.chip3': '🎉 Birthdays',
    'wa.chip4': '📅 Schedule & rates',
    'wa.chip1Msg': 'Hi Silvana, I would like information about the Kids Painting Academy.',
    'wa.chip2Msg': 'Hi Silvana, I would like information about the Adult Wellness sessions.',
    'wa.chip3Msg': 'Hi Silvana, I would like a quote for an Artistic Birthday.',
    'wa.chip4Msg': 'Hi Silvana, I would like to know available schedules and rates.'
  },
  fr: {
    skip: 'Aller au contenu',
    'nav.inicio': 'Accueil',
    'nav.nosotros': 'Arte Sensorial',
    'nav.experiencias': 'Expériences',
    'nav.proceso': 'Processus créatif',
    'nav.informacion': 'Informations',
    'nav.contacto': 'Contact',
    'acc.title': 'Accéder aux portails privés',
    'acc.header': 'Portails privés',
    'lang.title': 'Langue',
    'lang.aria': 'Changer de langue',
    'lang.toast': 'Langue changée en Français',
    'theme.toDark': 'Passer en mode sombre',
    'theme.toLight': 'Passer en mode jour',
    'theme.toastDark': 'Mode sombre activé',
    'theme.toastLight': 'Mode jour activé',
    'burger.aria': 'Ouvrir le menu',
    'foot.explore': 'Explorer',
    'foot.experiences': 'Expériences',
    'foot.contact': 'Contact & Atelier',
    'hero.lema': 'Créer · Ressentir · Grandir',
    'hero.ctaExplore': 'Explorer',
    'hero.ctaExp': 'Voir les expériences',
    'hero.ctaProc': 'Mon processus créatif',
    'hero.frases': [
      'Chaque couleur est une façon de dire ce qui manque parfois de mots.',
      'Créer est une manière douce de prendre soin de soi.',
      'Il n’y a pas d’œuvres ratées, seulement des processus qui se ressentent.',
      'Grandir se peint aussi.'
    ],
    'btt.aria': 'Haut de page',
    'wa.tooltip': 'On discute ?',
    'wa.ariaOpen': 'Ouvrir le chat WhatsApp',
    'wa.ariaClose': 'Fermer le chat WhatsApp',
    'wa.subtitle': 'Support WhatsApp · Répond rapidement',
    'wa.welcome': 'Bonjour ! 🎨 Je suis Silvana d’Arte Sensorial. Quelle expérience souhaitez-vous découvrir ?',
    'wa.status': 'En ligne · Lun–Sam',
    'wa.placeholder': 'Écrivez votre message...',
    'wa.sendAria': 'Envoyer sur WhatsApp',
    'wa.defaultMsg': 'Bonjour Silvana, je souhaite des informations sur les expériences d’Arte Sensorial.',
    'wa.chip1': '🎨 Académie enfants',
    'wa.chip2': '🌿 Bien-être adultes',
    'wa.chip3': '🎉 Anniversaires',
    'wa.chip4': '📅 Horaires et tarifs',
    'wa.chip1Msg': 'Bonjour Silvana, je souhaite des informations sur l’Académie de peinture pour enfants.',
    'wa.chip2Msg': 'Bonjour Silvana, je souhaite des informations sur les séances Bien-être pour adultes.',
    'wa.chip3Msg': 'Bonjour Silvana, je souhaite un devis pour un Anniversaire artistique.',
    'wa.chip4Msg': 'Bonjour Silvana, je souhaite connaître les horaires disponibles et les tarifs.'
  }
};

function getStoredTheme() {
  try {
    return localStorage.getItem('as_theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

function getStoredLang() {
  try {
    const l = localStorage.getItem('as_lang');
    return (l && I18N[l]) ? l : 'es';
  } catch (e) {
    return 'es';
  }
}

let currentTheme = getStoredTheme();
let currentLang = getStoredLang();

function t(key) {
  const dict = I18N[currentLang] || I18N.es;
  return dict[key] !== undefined ? dict[key] : (I18N.es[key] !== undefined ? I18N.es[key] : key);
}

function updateThemeButtonUI() {
  const themeBtn = $('#themeBtn');
  if (!themeBtn) return;
  const isDark = currentTheme === 'dark';
  const label = isDark ? t('theme.toLight') : t('theme.toDark');
  themeBtn.setAttribute('aria-pressed', String(isDark));
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
}

function applyTheme(theme, showToast = false) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem('as_theme', currentTheme);
  } catch (e) {}
  updateThemeButtonUI();
  if (showToast) {
    toast(currentTheme === 'dark' ? t('theme.toastDark') : t('theme.toastLight'));
  }
}

function applyLanguage(lang, showToast = false) {
  currentLang = (lang && I18N[lang]) ? lang : 'es';
  document.documentElement.lang = currentLang;
  try {
    localStorage.setItem('as_lang', currentLang);
  } catch (e) {}

  $$('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  const langCode = $('#langCode');
  if (langCode) langCode.textContent = currentLang.toUpperCase();

  const langBtn = $('#langBtn');
  if (langBtn) {
    langBtn.setAttribute('aria-label', t('lang.aria'));
    langBtn.title = `${t('lang.title')} (${currentLang.toUpperCase()})`;
  }

  $$('.lang-option').forEach(opt => {
    const active = opt.dataset.lang === currentLang;
    opt.classList.toggle('active', active);
    opt.setAttribute('aria-checked', String(active));
  });

  const burger = $('#burger');
  if (burger) burger.setAttribute('aria-label', t('burger.aria'));

  updateThemeButtonUI();
  updateNavSessionUI();
  updateFloatingWidgetsI18N();

  if ($('#phrase')) {
    const phrases = t('hero.frases');
    if (Array.isArray(phrases) && phrases.length) {
      $('#phrase').textContent = phrases[0];
    }
  }

  if (showToast) {
    toast(t('lang.toast'));
  }
}

/* ---------- Datos (reemplaza por los reales) ---------- */
const WA = '573162559674', MAIL = 'hola@artesensorial.co';
const EXP = [
  { id: 'academia', t: 'Academia de pintura', p: 'Niños', d: 'Clases donde cada niño explora color, textura y gesto a su ritmo.', x: ['Grupos por edades', 'Materiales incluidos', 'Muestra de obras al cierre de cada ciclo'] },
  { id: 'bienestar', t: 'Bienestar para adultos', p: 'Adultos', d: 'Espacios de pintura para soltar tensión y reconectar con lo que sientes.', x: ['No necesitas experiencia', 'Grupos pequeños', 'Música y ambiente cuidado'] },
  { id: 'cumpleanos', t: 'Cumpleaños artísticos', p: 'Familias', d: 'Una celebración donde los invitados crean y se llevan su obra.', x: ['Duración de 2 horas', 'Actividad guiada', 'Obra para cada invitado'] },
  { id: 'instituciones', t: 'Instituciones', p: 'Colegios y empresas', d: 'Programas especiales de arte sensorial diseñados para tu comunidad.', x: ['Propuesta a la medida', 'Sesiones en tu sede', 'Informe de resultados'] },
  { id: 'individual', t: 'Acompañamiento individual', p: 'Todas las edades', d: 'Sesiones personalizadas con seguimiento del proceso creativo.', x: ['Plan según tu objetivo', 'Registro de avances', 'Comunicación con la familia'] },
  { id: 'vitaminicos', t: 'Encuentros Vitamínicos', p: 'Comunidad', d: 'Encuentros breves y llenos de energía para recargar la creatividad.', x: ['Cupos limitados', 'Temática distinta cada vez', 'Abiertos a todos'] }
];
const FRASES = ['Cada color es una forma de decir lo que a veces no tiene palabras.', 'Crear es una manera de cuidarse.', 'No hay obras equivocadas, solo procesos que se están sintiendo.', 'Crecer también se pinta.'];
const TEST = [['Mi hija llegó tímida y hoy no quiere irse de las clases.', 'Mamá de Sofía'], ['Salí de la sesión más tranquilo de lo que entré.', 'Participante de bienestar'], ['Los niños del colegio pidieron repetir el programa.', 'Coordinadora de institución']];
const FAQ = [['¿Necesito experiencia previa?', 'No. Acompañamos cada proceso desde cero.'], ['¿Qué materiales debo llevar?', 'Todo está incluido en la experiencia.'], ['¿Cómo reservo?', 'Escríbenos por WhatsApp o desde el formulario de contacto.']];
const db = {
  kids: [
    { id: 1, n: 'Sofía', e: 7, f: 'Laura', obras: [['Mar de colores', '2026-10-04', 0], ['Mi casa', '2026-10-18', 1], ['El jardín', '2026-11-05', 3]], notas: ['Primer día: observó antes de pintar.', 'Empezó a mezclar colores por su cuenta.'] },
    { id: 2, n: 'Mateo', e: 9, f: 'Laura', obras: [['Volcán', '2026-10-11', 2], ['Noche', '2026-11-08', 1]], notas: ['Disfruta las texturas con esponja.'] },
    { id: 3, n: 'Valentina', e: 6, f: 'Andrés', obras: [['Arcoíris', '2026-11-01', 0]], notas: ['Se integra con facilidad al grupo.'] }
  ],
  ses: [{ k: 'Sofía', a: 'Pintura con esponjas', d: '2026-11-05', dim: 'Emocional', o: 'Muy expresiva hoy.' }],
  fam: [{ n: 'Ana (mamá de Sofía)', r: 'Familia' }, { n: 'Laura', r: 'Facilitador' }, { n: 'Andrés', r: 'Facilitador' }],
  msgs: [['Silvana', 'Sofía hizo un gran avance esta semana.'], ['Tú', 'Gracias, ¿podemos hablar el jueves?']]
};

/* ---------- Cuentas y Gestión de Sesión Profesional ---------- */
const ACCOUNTS = {
  admin: {
    id: 'admin',
    name: 'Silvana',
    roleTitle: 'Directora & Administradora',
    email: 'silvana@artesensorial.co',
    pass: 'arte2026',
    avatar: '🎨',
    desc: 'Gestión pedagógica, dirección y seguimiento'
  },
  familia: {
    id: 'familia',
    name: 'Ana (Familia)',
    roleTitle: 'Acudiente de Sofía',
    email: 'familia@artesensorial.co',
    pass: 'familia2026',
    avatar: '👨‍👩‍👧',
    desc: 'Bitácora y avances de tu niño'
  },
  facilitador: {
    id: 'facilitador',
    name: 'Laura',
    roleTitle: 'Facilitadora de Taller',
    email: 'laura@artesensorial.co',
    pass: 'taller2026',
    avatar: '🖌️',
    desc: 'Registro de sesiones y obras del taller'
  }
};

function getStoredSession() {
  try {
    const raw = localStorage.getItem('as_session') || sessionStorage.getItem('as_session');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.rol && ACCOUNTS[parsed.rol]) return parsed;
    }
  } catch(e) {}
  return { rol: null, tab: 0, loginAt: null };
}

const sess = getStoredSession();

function saveSession(rol, remember = true) {
  sess.rol = rol;
  sess.tab = 0;
  sess.loginAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const payload = JSON.stringify({ rol: sess.rol, tab: sess.tab, loginAt: sess.loginAt });
  if (remember) {
    localStorage.setItem('as_session', payload);
  } else {
    sessionStorage.setItem('as_session', payload);
  }
}

function clearSession() {
  sess.rol = null;
  sess.tab = 0;
  sess.loginAt = null;
  localStorage.removeItem('as_session');
  sessionStorage.removeItem('as_session');
}

/* ---------- Helpers de vista ---------- */
const hd = (t, s) => `<section class="pageh"><h1 style="font-size:clamp(2rem,5vw,3.4rem)">${t}</h1><p>${s || ''}</p></section>`;
const swatch = (c, extra = '') => `<i style="background:radial-gradient(circle at 30% 30%,${COL[(c + 1) % COL.length]},${COL[c % COL.length]});${extra}"></i>`;
const faq = a => a.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('');
const cards = (a, f) => a.map((x, i) => `<article class="card c${i % 6}">${f(x, i)}</article>`).join('');

/* ---------- Páginas públicas ---------- */
const V = {};
V.inicio = () => `
<div class="inicio-page-wrapper">
  <!-- 1. Hero Inmersivo -->
  <section class="hero" aria-label="Bienvenida">
    <div class="hero-content">
      <span class="hero-badge">🌿 Experiencia inmersiva · Antioquia, Colombia</span>
      <h1>Arte Sensorial</h1>
      <p class="lema" data-i18n="hero.lema">Crear · Sentir · Crecer</p>
      <p class="phrase" id="phrase" aria-live="polite">${t('hero.frases')[0]}</p>
      <div class="cta">
        <button type="button" class="btn hero-explore-btn" data-jump="inicio-frases" data-i18n="hero.ctaExplore">Explorar</button>
        <a class="btn ghost hero-secondary-btn" href="#/experiencias" data-i18n="hero.ctaExp">Ver experiencias</a>
      </div>
    </div>
  </section>

  <!-- 2. Frases de inspiración -->
  <section class="inicio-phrases-band" id="inicio-frases">
    <div class="wrap">
      <div class="inicio-section-header">
        <span class="inicio-eyebrow">Inspiración</span>
        <h2>Frases de inspiración</h2>
        <p class="inicio-sec-lead">
          Palabras que sostienen nuestra manera de mirar el color, la calma y cada proceso creativo.
        </p>
      </div>

      <div class="inicio-phrases-grid">
        <div class="inicio-phrases-media-card">
          <img src="assets/1.png" alt="Mano pintando con acuarelas en Arte Sensorial" loading="lazy">
          <span class="inicio-media-badge">Crear · Sentir · Crecer</span>
        </div>

        <div class="inicio-phrases-list">
          ${FRASES.map(frase => `
            <blockquote class="inicio-phrase-card">
              <span class="inicio-phrase-mark" aria-hidden="true">❝</span>
              <p>${frase}</p>
            </blockquote>
          `).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- 3. Experiencias destacadas & Acceso rápido a experiencias -->
  <section class="wrap inicio-section" id="inicio-experiencias">
    <div class="inicio-section-header">
      <span class="inicio-eyebrow">Acceso rápido a experiencias</span>
      <h2>Experiencias destacadas</h2>
      <p class="inicio-sec-lead">
        Espacios de arte, bienestar y exploración sensorial pensados para cada etapa y momento de la vida.
      </p>
    </div>

    <nav class="inicio-quick-exp-bar" aria-label="Acceso rápido a experiencias">
      ${EXP.map(x => {
        const m = EXP_META[x.id] || {};
        return `<a class="inicio-quick-exp-pill" href="#/experiencias/${x.id}">${m.icon || ''} ${x.t}</a>`;
      }).join('')}
    </nav>

    <div class="inicio-featured-grid">
      ${EXP.slice(0, 3).map((x, i) => {
        const m = EXP_META[x.id] || {};
        const title = m.displayTitle || x.t;
        return `
        <article class="inicio-feat-card c${i}">
          <div class="feat-card-canvas" style="background:${m.bgGradient || '#f4ede7'}">
            <span class="feat-card-icon">${m.icon || '🎨'}</span>
            <span class="feat-card-target">${x.p}</span>
          </div>
          <div class="feat-card-body">
            <h3>${title}</h3>
            <p class="feat-card-desc">${x.d}</p>
            <ul class="feat-checklist">
              ${x.x.map(item => `<li><span class="chk">✓</span> ${item}</li>`).join('')}
            </ul>
            <div class="feat-card-footer">
              <a class="btn alt btn-sm" href="#/experiencias/${x.id}">Ver detalle</a>
              <a class="btn ghost btn-sm" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20información%20sobre%20*${encodeURIComponent(title)}*." target="_blank" rel="noopener noreferrer">Consultar cupos</a>
            </div>
          </div>
        </article>
        `;
      }).join('')}
    </div>

    <div class="inicio-all-exp-row">
      <a class="btn ghost" href="#/experiencias">Explorar todas las experiencias disponibles →</a>
    </div>
  </section>

  <!-- 4. Introducción a Mi Proceso Creativo -->
  <section class="band inicio-born-band" id="inicio-proceso">
    <div class="wrap split inicio-born-split">
      <div class="inicio-born-text">
        <span class="inicio-eyebrow">Una memoria viva</span>
        <h2>Introducción a Mi Proceso Creativo</h2>
        <p class="born-lead">
          Más allá de la obra terminada, acompañamos y documentamos la evolución emocional, sensorial y expresiva de cada participante en una bitácora privada para la familia.
        </p>

        <div class="born-steps-list">
          <div class="born-step-item">
            <span class="step-circle">1</span>
            <div>
              <strong>Sentir y crear sin juicios</strong>
              <p>Sin calificaciones ni moldes impuestos: valoramos la exploración genuina y el ritmo propio.</p>
            </div>
          </div>
          <div class="born-step-item">
            <span class="step-circle">2</span>
            <div>
              <strong>Registro cuidado sesión a sesión</strong>
              <p>Cada obra se fotografía con luz natural junto a observaciones pedagógicas respetuosas.</p>
            </div>
          </div>
          <div class="born-step-item">
            <span class="step-circle">3</span>
            <div>
              <strong>Bitácora privada en línea</strong>
              <p>Historia, línea de tiempo, galería y resúmenes disponibles en el Portal Privado de Familia.</p>
            </div>
          </div>
        </div>

        <div class="born-action-row">
          <a class="btn alt" href="#/proceso">Conocer Mi Proceso Creativo</a>
          <a class="btn ghost" href="#/portal/familia">Acceder al Portal Privado</a>
        </div>
      </div>

      <div class="inicio-born-visual">
        <div class="inicio-proceso-card">
          <div class="inicio-proceso-media">
            <img src="assets/4.png" alt="Bitácora de Mi Proceso Creativo" loading="lazy">
            <span class="inicio-media-badge">Portal Privado · Memoria viva</span>
          </div>
          <blockquote class="inicio-proceso-quote">
            "No hay obras equivocadas, solo procesos que se están sintiendo."
          </blockquote>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. Testimonios destacados -->
  <section class="inicio-testimonials-section" id="inicio-testimonios">
    <div class="wrap">
      <div class="inicio-section-header">
        <span class="inicio-eyebrow">Voces de nuestra comunidad</span>
        <h2>Testimonios destacados</h2>
        <p class="inicio-sec-lead">
          Familias, participantes y comunidades que han vivido la transformación sensible en nuestro taller.
        </p>
      </div>

      <div class="inicio-testimonials-grid">
        ${TEST.map(([q, a]) => `
          <blockquote class="inicio-test-card">
            <div class="test-stars" aria-hidden="true">★★★★★</div>
            <p class="test-quote">"${q}"</p>
            <cite class="test-cite">
              <strong>${a}</strong>
              <span>Experiencia en Arte Sensorial</span>
            </cite>
          </blockquote>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 6. Botón principal: Explorar -->
  <section class="wrap inicio-cta-wrap" id="inicio-explorar">
    <div class="inicio-cta-card">
      <div class="inicio-cta-content">
        <h2>Explora el universo de Arte Sensorial</h2>
        <p>
          Descubre nuestras experiencias para niños, adultos, familias e instituciones, conoce nuestra historia o escríbenos para iniciar tu recorrido.
        </p>
        <div class="inicio-cta-buttons">
          <a class="btn inicio-explore-main-btn" href="#/experiencias">
            Explorar experiencias →
          </a>
          <a class="btn alt" href="#/nosotros">Conocer Arte Sensorial</a>
          <a class="btn ghost" href="#/contacto">Contactar a Silvana</a>
        </div>
      </div>
    </div>
  </section>
</div>
`;

/* ---------- Página Profesional: Arte Sensorial (Institucional / Nosotros) ---------- */
V.nosotros = () => `
<div class="nosotros-page-wrapper">
  <!-- Hero Principal Institucional -->
  <section class="nosotros-hero-banner" aria-label="Sobre Arte Sensorial">
    <div class="nosotros-hero-bg-blobs" aria-hidden="true">
      <div class="nosotros-blob nb1"></div>
      <div class="nosotros-blob nb2"></div>
      <div class="nosotros-blob nb3"></div>
    </div>
    <div class="wrap nosotros-hero-content">
      <span class="nosotros-eyebrow">Quiénes somos y nuestra esencia</span>
      <h1>Arte Sensorial</h1>
      <p class="nosotros-hero-subtitle">
        Una escuela donde se crea para sentir y se siente para crecer. Creemos en el arte como lenguaje de bienestar, expresión genuina y desarrollo humano sin juicios ni competencias.
      </p>

      <!-- Barra de certezas institucionales -->
      <div class="nosotros-status-bar">
        <div class="nosotros-status-item">
          <span class="nosotros-status-dot"></span>
          <span><strong>Dirección Pedagógica:</strong> Silvana</span>
        </div>
        <div class="nosotros-status-divider" aria-hidden="true"></div>
        <div class="nosotros-status-item">
          <span>📍 Sede Campestre · Antioquia, Colombia</span>
        </div>
        <div class="nosotros-status-divider" aria-hidden="true"></div>
        <div class="nosotros-status-item">
          <span>🌿 Más de 250 procesos creativos acompañados</span>
        </div>
      </div>

      <!-- Navegación rápida por las 7 secciones de Arte Sensorial -->
      <div class="nosotros-quick-nav-bar" role="navigation" aria-label="Secciones de Arte Sensorial">
        <span class="nosotros-nav-title">Conoce nuestra esencia:</span>
        <div class="nosotros-nav-buttons">
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-historia">
            Nuestra historia
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-filosofia">
            Filosofía y enfoque
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-metodologia">
            Metodología
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-silvana">
            Silvana (fundadora)
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-valores">
            Valores
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-galeria">
            Galería inspiracional
          </button>
          <button type="button" class="nosotros-nav-btn" data-jump="nosotros-testimonios">
            Testimonios
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 1: Nuestra historia -->
  <section class="nosotros-section wrap" id="nosotros-historia">
    <div class="nosotros-section-header">
      <h2>Nuestra historia</h2>
      <p class="nosotros-sec-lead">
        Cómo el anhelo de devolverle al arte su carácter sanador transformó una idea en una escuela viva.
      </p>
    </div>

    <div class="nosotros-story-grid">
      <div class="nosotros-story-text">
        <p class="story-lead">
          Arte Sensorial nació del deseo genuino de ofrecer un espacio donde el arte fuera una forma de bienestar, exploración sensible y desarrollo personal, no una competencia evaluativa.
        </p>
        <p>
          Durante años observamos cómo en las escuelas convencionales el dibujo se reducía a colorear sin salirse de la línea o a la copia rígida de modelos exteriores. Esta exigencia provocaba frustración en niños que temían equivocarse y en adultos que aseguraban 'no tener talento para el arte'.
        </p>
        <p>
          Silvana concibió este proyecto como un refugio campestre en Antioquia: un lugar donde las paredes no limitan el movimiento, donde la luz natural entra a raudales y donde cada participante se siente escuchado. Aquí sustituimos la calificación numérica por la presencia afectiva, el error por el descubrimiento plástico y las prisas por la respiración consciente.
        </p>
      </div>

      <div class="nosotros-story-card">
        <div class="nosotros-story-media">
          <img src="assets/2.png" alt="Ilustración botánica de Arte Sensorial" loading="lazy">
          <span class="nosotros-story-badge">Nuestra esencia</span>
        </div>
        <div class="story-card-inner">
          <div class="story-quote-icon">❝</div>
          <blockquote class="story-quote">
            "No enseñamos a pintar para crear cuadros de exhibición; abrimos el lienzo para que cada persona descubra su propia voz y gane confianza en quién es."
          </blockquote>
          <cite class="story-cite">
            <strong>Silvana</strong>
            <span>Fundadora de Arte Sensorial</span>
          </cite>
          <div class="story-stats-strip">
            <div class="story-stat">
              <strong>100%</strong>
              <small>Materiales nobles</small>
            </div>
            <div class="story-stat">
              <strong>Máx. 8</strong>
              <small>Por grupo</small>
            </div>
            <div class="story-stat">
              <strong>Antioquia</strong>
              <small>Entorno verde</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 2: Filosofía y enfoque -->
  <section class="nosotros-section wrap" id="nosotros-filosofia">
    <div class="nosotros-section-header">
      <h2>Filosofía y enfoque</h2>
      <p class="nosotros-sec-lead">
        El proceso importa más que el resultado. Cada persona tiene su propio lenguaje creativo y su tiempo para florecer.
      </p>
    </div>

    <div class="nosotros-philosophy-grid">
      <div class="philosophy-card ph-1">
        <div class="philosophy-icon">🌿</div>
        <h3>El Proceso Sobre el Resultado</h3>
        <p>
          Desmontamos la exigencia del cuadro perfecto. El auténtico aprendizaje y bienestar ocurren en el acto mismo de mezclar, en la vibración del color sobre el lienzo y en la valentía de plasmar lo que se siente sin miedo al qué dirán.
        </p>
      </div>

      <div class="philosophy-card ph-2">
        <div class="philosophy-icon">🎨</div>
        <h3>Lenguaje Creativo Singular</h3>
        <p>
          No imponemos fórmulas estéticas predeterminadas. Cada ser humano posee una paleta interna irrepetible: facilitamos los medios técnicos y sensoriales para que esa identidad aflore con naturalidad y autonomía.
        </p>
      </div>

      <div class="philosophy-card ph-3">
        <div class="philosophy-icon">🤍</div>
        <h3>Vínculo de Confianza y Calma</h3>
        <p>
          Crear requiere desnudarse emocionalmente. Cuidamos un espacio acogedor, íntimo y libre de juicios donde cualquier intento plástico es acogido con ternura pedagógica y respeto irrestricto.
        </p>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 3: Metodología -->
  <section class="nosotros-section wrap" id="nosotros-metodologia">
    <div class="nosotros-section-header">
      <h2>Metodología</h2>
      <p class="nosotros-sec-lead">
        Sensorial, vivencial y observada: un ciclo continuo entre la actividad plástica, el registro pedagógico y la devolución a las familias.
      </p>
    </div>

    <div class="nosotros-methodology-grid">
      <div class="method-card">
        <div class="method-num">01</div>
        <h3>Exploración Sensorial y Táctil</h3>
        <p>
          Iniciamos con el tacto de arcillas naturales, pigmentos ecológicos al agua, esponjas y aromas herbales. Estimulamos los receptores táctiles y propioceptivos para armonizar el sistema nervioso antes de comenzar a pintar.
        </p>
      </div>

      <div class="method-card">
        <div class="method-num">02</div>
        <h3>Acompañamiento Activo en el Aula</h3>
        <p>
          Nuestros facilitadores sostienen el espacio con atención consciente: no corrigen el trazo del alumno, sino que observan su postura, respiración, perseverancia y momentos de desahogo emocional frente al lienzo.
        </p>
      </div>

      <div class="method-card">
        <div class="method-num">03</div>
        <h3>Registro y Devolución Familiar</h3>
        <p>
          Cada obra se fotografía profesionalmente con luz natural y se documenta en la bitácora del Portal Privado de Familia, brindando a los acudientes una ventana transparente a la evolución afectiva de su hijo.
        </p>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 4: Silvana (fundadora) -->
  <section class="nosotros-section wrap" id="nosotros-silvana">
    <div class="nosotros-section-header">
      <h2>Silvana (fundadora)</h2>
      <p class="nosotros-sec-lead">
        Maestra y guía del proceso creativo de cada niño y adulto que llega a Arte Sensorial.
      </p>
    </div>

    <div class="nosotros-founder-card">
      <div class="founder-grid">
        <div class="founder-visual-col">
          <div class="founder-portrait-frame">
            <div class="founder-portrait-canvas">
              <span class="founder-portrait-icon">🎨</span>
            </div>
            <div class="founder-portrait-badge">
              <strong>Silvana</strong>
              <small>Dirección Pedagógica</small>
            </div>
          </div>
        </div>

        <div class="founder-bio-col">
          <h3>Una vida dedicada al arte sensible y la crianza consciente</h3>
          <p>
            Silvana es pedagoga artística, artista visual y apasionada investigadora del desarrollo infantil a través del estímulo multisensorial. Con más de una década de experiencia docente, fundó Arte Sensorial con la convicción de que la pintura es una de las herramientas más poderosas de autorregulación emocional y bienestar humano.
          </p>
          <p>
            Como directora de la escuela, Silvana diseña personalmente las dinámicas de cada ciclo, forma a los facilitadores y redacta las observaciones de las bitácoras pedagógicas. Su enfoque combina la calidez afectiva, la escucha atenta y el respeto absoluto por el ritmo de cada participante.
          </p>
          <blockquote class="founder-personal-quote">
            "Cuando un niño siente que sus trazos son respetados, algo dentro de él se tranquiliza para siempre. Esa misma transformación ocurre en los adultos cuando se permiten soltar el control y jugar otra vez."
          </blockquote>
          <div class="founder-tags-row">
            <span class="founder-tag">🌿 Pedagogía Sensible</span>
            <span class="founder-tag">🎨 Artes Plásticas</span>
            <span class="founder-tag">🤍 Acompañamiento Emocional</span>
            <span class="founder-tag">📖 Bitácoras de Familia</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 5: Valores -->
  <section class="nosotros-section wrap" id="nosotros-valores">
    <div class="nosotros-section-header">
      <h2>Valores</h2>
      <p class="nosotros-sec-lead">
        Los pilares éticos que dan vida a cada sesión y forjan nuestra comunidad.
      </p>
    </div>

    <div class="nosotros-values-grid">
      <div class="value-card v-respeto">
        <div class="value-icon-box">🤝</div>
        <h3>Respeto</h3>
        <p>Por los ritmos singulares de cada ser, por sus elecciones de color, por sus silencios creadores y por su intimidad afectiva.</p>
      </div>

      <div class="value-card v-libertad">
        <div class="value-icon-box">🕊️</div>
        <h3>Libertad</h3>
        <p>Para explorar el lienzo sin moldes impuestos, mancharse con tranquilidad y descubrir nuevos caminos a través del juego plástico.</p>
      </div>

      <div class="value-card v-empatia">
        <div class="value-icon-box">🤍</div>
        <h3>Empatía</h3>
        <p>Acompañamiento con afecto pedagógico, escucha activa de las inquietudes familiares y validación sincera de cada sentimiento.</p>
      </div>

      <div class="value-card v-curiosidad">
        <div class="value-icon-box">✨</div>
        <h3>Curiosidad</h3>
        <p>Mantener viva la capacidad de asombro ante las texturas, los pigmentos naturales y las infinitas posibilidades del arte vivo.</p>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 6: Galería inspiracional -->
  <section class="nosotros-section wrap" id="nosotros-galeria">
    <div class="nosotros-section-header">
      <h2>Galería inspiracional</h2>
      <p class="nosotros-sec-lead">
        Un recorrido visual por los rincones, herramientas y huellas del quehacer cotidiano en nuestro taller.
      </p>
    </div>

    <div class="nosotros-gallery-grid">
      <article class="nosotros-gal-card ng-1">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">El Atelier</span>
        </div>
        <div class="gal-caption">
          <strong>Luz Natural Cenital</strong>
          <small>Caballetes de madera y mesas a escala para crear sin fatiga.</small>
        </div>
      </article>

      <article class="nosotros-gal-card ng-2">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">Materiales</span>
        </div>
        <div class="gal-caption">
          <strong>Pigmentos al Agua</strong>
          <small>Témperas no tóxicas, esponjas de mar y mezclas botánicas.</small>
        </div>
      </article>

      <article class="nosotros-gal-card ng-3">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">Procesos</span>
        </div>
        <div class="gal-caption">
          <strong>Gesto y Textura</strong>
          <small>Arcilla húmeda, arena mineral y espátulas de modelado.</small>
        </div>
      </article>

      <article class="nosotros-gal-card ng-4">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">El Jardín</span>
        </div>
        <div class="gal-caption">
          <strong>Patio Sensorial</strong>
          <small>Pintura gestual al aire libre rodeados de árboles y calma.</small>
        </div>
      </article>

      <article class="nosotros-gal-card ng-5">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">Cuidado</span>
        </div>
        <div class="gal-caption">
          <strong>Delantales de Lino</strong>
          <small>Listos para sumergirse en el color sin miedo a mancharse.</small>
        </div>
      </article>

      <article class="nosotros-gal-card ng-6">
        <div class="gal-canvas-swatch">
          <span class="gal-badge">Comunidad</span>
        </div>
        <div class="gal-caption">
          <strong>Grupos Pequeños</strong>
          <small>Máximo 6 a 8 personas para un acompañamiento respetuoso.</small>
        </div>
      </article>
    </div>
  </section>

  <!-- SECCIÓN 7: Testimonios -->
  <section class="nosotros-section wrap nosotros-testimonials-section" id="nosotros-testimonios">
    <div class="nosotros-section-header">
      <h2>Testimonios</h2>
      <p class="nosotros-sec-lead">
        Voces reales de familias y participantes que han vivido el acompañamiento sensible de Arte Sensorial.
      </p>
    </div>

    <div class="nosotros-testimonials-grid">
      <blockquote class="nosotros-test-card">
        <div class="nosotros-test-stars" aria-hidden="true">★★★★★</div>
        <p class="nosotros-test-quote">
          "Mi hija Sofía era sumamente autoexigente con sus dibujos escolares; si no le quedaban perfectos, se frustraba. En Arte Sensorial descubrió que el arte es un abrazo a sus emociones y hoy disfruta cada encuentro con libertad."
        </p>
        <cite class="nosotros-test-author">
          <strong>Ana María C.</strong>
          <span>Mamá de Sofía · 7 años · Academia de pintura</span>
        </cite>
      </blockquote>

      <blockquote class="nosotros-test-card">
        <div class="nosotros-test-stars" aria-hidden="true">★★★★★</div>
        <p class="nosotros-test-quote">
          "Llegué con agotamiento mental profundo y sin tocar una pintura desde niña. Pintar entre la calma del jardín y sin juicios me devolvió una paz y una ligereza que no encontraba hace años."
        </p>
        <cite class="nosotros-test-author">
          <strong>Carolina Restrepo</strong>
          <span>Participante · Bienestar para adultos</span>
        </cite>
      </blockquote>

      <blockquote class="nosotros-test-card">
        <div class="nosotros-test-stars" aria-hidden="true">★★★★★</div>
        <p class="nosotros-test-quote">
          "Lo que más valoramos de Silvana y su equipo es el respeto genuino por los ritmos de Mateo. No lo apuran, no le imponen moldes y su acompañamiento nos ha ayudado a comprenderlo aún mejor en casa."
        </p>
        <cite class="nosotros-test-author">
          <strong>Andrés Felipe V.</strong>
          <span>Papá de Mateo · 9 años · Familia Arte Sensorial</span>
        </cite>
      </blockquote>
    </div>
  </section>
</div>
`;

/* ---------- Metadatos enriquecidos de Experiencias ---------- */
const EXP_META = {
  academia: {
    num: '01',
    displayTitle: 'Academia de pintura (niños)',
    subBadge: 'Niños · 4 a 14 años',
    icon: '🎨',
    cat: 'ninos',
    image: 'assets/3.png',
    sede: 'Sede Campestre (Antioquia)',
    waLabel: 'Reservar cupo por WhatsApp',
    horario: 'Martes a Viernes (tardes: 2:30 pm / 4:30 pm) · Sábados (mañanas: 9:00 am / 11:15 am)',
    duracion: '2 horas continuas con pausa saludable',
    edad: '4 a 14 años (grupos cuidados por rangos de edad)',
    incluyeText: '100% de materiales nobles (lienzos, arcilla, témperas al agua, pigmentos botánicos), delantal de lino y seguimiento en el Portal de Familia.',
    itemDetails: [
      'Grupos pequeños divididos por rangos de edad (4–6, 7–10 y 11–14 años) para respetar cada etapa.',
      'Lienzos, témperas al agua, arcilla, pigmentos botánicos y delantal de lino sin cobros adicionales.',
      'Exposición afectiva de obras al final de cada ciclo junto a la bitácora del Portal de Familia.'
    ],
    flowText: 'Cada encuentro inicia con una llegada sensorial que invita a desacelerar y conectar con las texturas. Luego cada niño explora el color, el gesto y la materia con total libertad, sin moldes ni calificaciones. Hacemos una pausa de hidratación y cerramos compartiendo sus descubrimientos mientras fotografiamos la obra para su bitácora familiar.',
    bgGradient: 'radial-gradient(circle at 35% 35%, #fceae6, #f3d4ce 60%, #e2b3ac 100%)',
    quote: 'El arte no es una carrera de perfección, sino un territorio seguro para ser uno mismo.'
  },
  bienestar: {
    num: '02',
    displayTitle: 'Bienestar para adultos',
    subBadge: 'Adultos · Bienestar creativo',
    icon: '🌿',
    cat: 'adultos',
    sede: 'Sede Campestre (Antioquia)',
    waLabel: 'Reservar sesión por WhatsApp',
    horario: 'Jueves y Viernes noches (6:00 pm) · Sábados tardes (3:00 pm)',
    duracion: '2.5 horas de inmersión relajante y aromaterapia',
    edad: 'Jóvenes y Adultos (a partir de 15 años)',
    incluyeText: 'Lienzo en bastidor grande listo para colgar, acrílicos y técnicas mixtas ilimitadas, copa de infusión botánica o café orgánico.',
    itemDetails: [
      'Acompañamos desde cero sin exigir técnica previa: el foco está en el disfrute y la calma mental.',
      'Cupo íntimo que garantiza serenidad, escucha cercana y atención dedicada para cada participante.',
      'Aromaterapia natural, música instrumental suave e infusión botánica o café orgánico incluido.'
    ],
    flowText: 'Te recibimos en un entorno campestre sereno con infusión caliente y una breve pausa de respiración para desconectar de la rutina. Frente al lienzo exploras técnicas mixtas y capas de color sin prisa ni autoexigencia, saliendo con una obra lista para colgar y una profunda sensación de descanso.',
    bgGradient: 'radial-gradient(circle at 40% 40%, #e8f2ea, #c8dfcb 60%, #9cb89f 100%)',
    quote: 'Soltar la exigencia mental para escuchar lo que las manos y el cuerpo quieren pintar.'
  },
  cumpleanos: {
    num: '03',
    displayTitle: 'Cumpleaños artísticos',
    subBadge: 'Familias y celebraciones',
    icon: '🎂',
    cat: 'familias',
    sede: 'Sede Campestre (Antioquia)',
    waLabel: 'Cotizar cumpleaños por WhatsApp',
    horario: 'Sábados en la tarde o Domingos (previa reserva de fecha)',
    duracion: '2 a 3 horas de celebración artística exclusiva',
    edad: 'Familias, niños y grupos de amigos (hasta 10 invitados base)',
    incluyeText: '2 facilitadores dedicados, materiales completos para todos, obra terminada para cada invitado y espacio habilitado para torta y fotos.',
    itemDetails: [
      'Celebración privada de 2 a 3 horas con montaje sensorial listo para recibir a los invitados.',
      'Dos facilitadores dedicados que guían la experiencia plástica con cercanía, juego y armonía.',
      'Cada niño o invitado se lleva a casa su propia pintura terminada como recuerdo vivo de la fiesta.'
    ],
    flowText: 'Preparamos el taller especialmente para el homenajeado con una propuesta temática y paleta de colores elegida con la familia. Los invitados disfrutan una inmersión creativa guiada, se llevan su propia obra terminada y cuentan con un espacio acogedor al aire libre para compartir la torta y las fotos.',
    bgGradient: 'radial-gradient(circle at 30% 35%, #faedd9, #edd1ad 60%, #cca378 100%)',
    quote: 'Una fiesta distinta donde el recuerdo para cada invitado es una obra creada por sus manos.'
  },
  instituciones: {
    num: '04',
    displayTitle: 'Instituciones (programas especiales)',
    subBadge: 'Colegios, empresas y comunidades',
    icon: '🏫',
    cat: 'colegios',
    sede: 'Sede Campestre o en tu institución',
    waLabel: 'Solicitar propuesta por WhatsApp',
    horario: 'Jornadas flexibles concertadas con la dirección institucional',
    duracion: 'Talleres puntuales, semanas temáticas o programas continuos',
    edad: 'Estudiantes, cuerpo docente y equipos de empresas',
    incluyeText: 'Diagnóstico pedagógico, diseño de dinámicas a medida, facilitadores y materiales in situ o en sede campestre, e informe de resultados.',
    itemDetails: [
      'Diseño pedagógico o de bienestar adaptado a los objetivos de convivencia, creatividad o pausa activa.',
      'Nos desplazamos con todos los materiales a tu colegio o empresa, o los recibimos en nuestra sede.',
      'Entrega de memorias visuales e informe pedagógico con los hallazgos y logros de la jornada.'
    ],
    flowText: 'Iniciamos con un diagnóstico breve junto a la dirección académica o de talento humano para definir el propósito del encuentro. Ejecutamos dinámicas sensoriales colectivas que fortalecen la empatía, el trabajo en equipo y el bienestar emocional, y cerramos con un informe estructurado de resultados.',
    bgGradient: 'radial-gradient(circle at 45% 45%, #e1eff7, #b8d9ea 60%, #7eaecb 100%)',
    quote: 'El arte vivencial como vehículo de convivencia pacífica, empatía y cohesión comunitaria.'
  },
  individual: {
    num: '05',
    displayTitle: 'Acompañamiento individual',
    subBadge: 'Todas las edades · Sesiones 1 a 1',
    icon: '🤍',
    cat: 'individual',
    sede: 'Sede Campestre (Antioquia)',
    waLabel: 'Agendar valoración por WhatsApp',
    horario: 'Lunes a Viernes con cita previa y valoración inicial',
    duracion: '60 a 90 minutos de acompañamiento personalizado 1 a 1',
    edad: 'Todas las edades con necesidades o ritmos específicos',
    incluyeText: 'Sesión individual con Silvana, observación diagnóstica profunda, bitácora pedagógica confidencial y diálogo continuo con la familia.',
    itemDetails: [
      'Plan de acompañamiento diseñado a la medida del momento emocional, sensorial o expresivo.',
      'Bitácora privada sesión a sesión en Mi Proceso Creativo con fotografías y observaciones.',
      'Retroalimentación cálida y periódica con la familia o el participante sobre su evolución.'
    ],
    flowText: 'Partimos de una sesión de valoración cercana con Silvana para comprender intereses, sensibilidad y ritmo personal. Cada encuentro 1 a 1 ofrece un espacio íntimo, seguro y libre de estímulos abrumadores, documentando cada avance en la bitácora confidencial.',
    bgGradient: 'radial-gradient(circle at 30% 30%, #f4eef9, #ddcde8 60%, #baabc7 100%)',
    quote: 'Un espacio íntimo y seguro para transitar el desarrollo creativo a tu propio compás.'
  },
  vitaminicos: {
    num: '06',
    displayTitle: 'Encuentros Vitamínicos',
    subBadge: 'Comunidad · Encuentros mensuales',
    icon: '⚡',
    cat: 'comunidad',
    sede: 'Sede Campestre (Antioquia)',
    waLabel: 'Consultar próxima fecha',
    horario: 'Encuentros mensuales programados en fin de semana',
    duracion: '2 horas de inyección energética y juego plástico',
    edad: 'Abiertos a toda la comunidad sin límite de edad',
    incluyeText: 'Temática distinta y sorprendente en cada edición, materiales mixtos no convencionales y tertulia artística compartida.',
    itemDetails: [
      'Grupos cuidados con cupo limitado para preservar el ambiente cercano y participativo.',
      'Cada edición propone un reto plástico y sensorial distinto para sorprender y despertar curiosidad.',
      'Abiertos a niños, jóvenes y adultos que desean recargar energía creativa en comunidad.'
    ],
    flowText: 'Cada mes abrimos un encuentro temático breve y vibrante con materiales no convencionales, pigmentos y juego plástico. Es una dosis concentrada de color, conversación y creatividad compartida, ideal tanto para quienes ya nos conocen como para vivir Arte Sensorial por primera vez.',
    bgGradient: 'radial-gradient(circle at 40% 40%, #faeedd, #eecf9e 60%, #df9d76 100%)',
    quote: 'Dosis concentradas de entusiasmo, color y libertad para despertar la curiosidad dormida.'
  }
};

/* ---------- Página Profesional: Experiencias ---------- */
V.experiencias = (id) => {
  const e = EXP.find(x => x.id === id);
  const meta = e ? (EXP_META[e.id] || {}) : null;

  /* ==========================================================
     VISTA DE DETALLE: Experiencia Individual (#/experiencias/:id)
     ========================================================== */
  if (e) {
    const otherExp = EXP.filter(x => x.id !== e.id).slice(0, 3);
    const title = meta.displayTitle || e.t;
    const itemDetails = meta.itemDetails || [];
    return `
    <div class="exp-page-wrapper">
      <!-- Encabezado de la Experiencia -->
      <section class="exp-detail-hero">
        <div class="wrap exp-detail-hero-inner">
          <div class="exp-back-nav">
            <a class="btn ghost btn-sm exp-back-btn" href="#/experiencias">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              Volver a Experiencias
            </a>
          </div>

          <div class="exp-detail-title-group">
            <span class="exp-eyebrow">Experiencia ${meta.num || ''} · ${meta.subBadge || e.p}</span>
            <h1>${title}</h1>
            <p class="exp-detail-target-lead">Diseñado especialmente para: <strong>${meta.edad || e.p}</strong></p>
            <p class="exp-detail-lead">${e.d}</p>
          </div>

          <nav class="exp-detail-switcher" aria-label="Cambiar de experiencia">
            ${EXP.map(item => {
              const im = EXP_META[item.id] || {};
              return `<a class="exp-switcher-pill ${item.id === e.id ? 'active' : ''}" href="#/experiencias/${item.id}">${im.icon || ''} ${item.t}</a>`;
            }).join('')}
          </nav>
        </div>
      </section>

      <!-- Contenido Principal: Dos Columnas -->
      <section class="wrap exp-detail-content-section">
        <div class="exp-detail-grid">
          
          <!-- Columna Principal: Qué incluye y Dinámica -->
          <div class="exp-detail-main-col">
            <div class="exp-detail-card">
              <h2>¿Qué incluye esta experiencia?</h2>
              <p class="exp-card-intro">Cada detalle está previsto para que llegues al taller sin preocupaciones logísticas:</p>
              
              <ul class="exp-pro-checklist">
                ${e.x.map((item, i) => `
                  <li>
                    <span class="chk-icon">✓</span>
                    <div>
                      <strong>${item}</strong>
                      <p>${itemDetails[i] || 'Acompañado en todo momento por facilitadores artísticos con mirada sensible.'}</p>
                    </div>
                  </li>
                `).join('')}
              </ul>

              <div class="exp-session-flow-box">
                <h3>¿Cómo se vive esta experiencia?</h3>
                <p>${meta.flowText || 'Comenzamos con una llegada consciente, exploramos materiales nobles sin juicios ni calificaciones y cerramos compartiendo los descubrimientos de la sesión.'}</p>
                <div class="exp-materials-note">
                  <strong>🌿 100% Materiales incluidos:</strong> ${meta.incluyeText || 'Todos los insumos necesarios están provistos en el taller.'}
                </div>
              </div>

              <!-- Botones de Acción de la Experiencia -->
              <div class="exp-detail-actions">
                <a class="btn" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20reservar%20mi%20lugar%20o%20consultar%20cupos%20para%20la%20experiencia%20de%20*${encodeURIComponent(title)}*." target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  ${meta.waLabel || 'Reservar cupo por WhatsApp'}
                </a>
                <a class="btn alt" href="#/informacion/horarios">Ver horarios y tarifas</a>
                <a class="btn ghost" href="#/contacto">Escribir un mensaje</a>
              </div>
            </div>
          </div>

          <!-- Columna Lateral: Ficha Resumen y Cita Pedagógica -->
          <aside class="exp-detail-side-col">
            <div class="exp-summary-spec-card">
              ${meta.image ? `
                <div class="exp-spec-photo-header">
                  <img src="${meta.image}" alt="${title}" loading="lazy">
                  <span class="exp-spec-icon">${meta.icon || '🎨'}</span>
                  <span class="exp-spec-tag-label">${e.p}</span>
                </div>
              ` : `
                <div class="exp-spec-canvas-header" style="background:${meta.bgGradient || '#f4ede7'}">
                  <span class="exp-spec-icon">${meta.icon || '🎨'}</span>
                  <span class="exp-spec-tag-label">${e.p}</span>
                </div>
              `}
              <div class="exp-spec-body">
                <h3>Ficha Práctica</h3>
                <dl class="exp-spec-list">
                  <div>
                    <dt>Público:</dt>
                    <dd>${meta.edad || e.p}</dd>
                  </div>
                  <div>
                    <dt>Duración:</dt>
                    <dd>${meta.duracion || '2 horas de inmersión'}</dd>
                  </div>
                  <div>
                    <dt>Disponibilidad:</dt>
                    <dd>${meta.horario || 'Sesiones semanales y fin de semana'}</dd>
                  </div>
                  <div>
                    <dt>Sede:</dt>
                    <dd>${meta.sede || 'Sede Campestre (Antioquia)'}</dd>
                  </div>
                  <div>
                    <dt>Experiencia previa:</dt>
                    <dd>No requerida (acompañamos desde cero)</dd>
                  </div>
                </dl>

                ${meta.quote ? `
                  <blockquote class="exp-spec-quote">
                    "${meta.quote}"
                  </blockquote>
                ` : ''}

                <div class="exp-spec-cta">
                  <a class="btn ghost btn-sm" style="width:100%;text-align:center" href="#/proceso">
                    Conocer Mi proceso creativo
                  </a>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </section>

      <!-- Otras Experiencias Relacionadas -->
      <section class="wrap exp-related-section">
        <h2>Otras experiencias que te pueden interesar</h2>
        <div class="exp-related-grid">
          ${otherExp.map(item => {
            const im = EXP_META[item.id] || {};
            return `
            <article class="exp-related-card">
              <span class="related-target">${item.p}</span>
              <h3>${im.displayTitle || item.t}</h3>
              <p>${item.d}</p>
              <a class="related-link" href="#/experiencias/${item.id}">Ver detalle de la experiencia →</a>
            </article>
          `;
          }).join('')}
        </div>
      </section>
    </div>
    `;
  }

  /* ==========================================================
     VISTA GENERAL: Experiencias (#/experiencias)
     ========================================================== */
  return `
  <div class="exp-page-wrapper">
    <!-- Hero Principal de Experiencias -->
    <section class="exp-hero-banner" aria-label="Experiencias · Servicios y programas">
      <div class="exp-hero-bg-blobs" aria-hidden="true">
        <div class="exp-blob eb1"></div>
        <div class="exp-blob eb2"></div>
        <div class="exp-blob eb3"></div>
      </div>
      <div class="wrap exp-hero-content">
        <span class="exp-eyebrow">Servicios y programas</span>
        <h1>Experiencias</h1>
        <p class="exp-hero-subtitle">
          Seis caminos de arte, bienestar y exploración sensorial diseñados para niños, adultos, familias, instituciones y comunidad. Cada experiencia cuenta con su propia página de detalle.
        </p>

        <!-- Barra de Certezas -->
        <div class="exp-status-bar">
          <div class="exp-status-item">
            <span class="exp-status-dot"></span>
            <span><strong>Cupos activos 2026:</strong> Inscripciones abiertas</span>
          </div>
          <div class="exp-status-divider" aria-hidden="true"></div>
          <div class="exp-status-item">
            <span>🎨 100% de materiales incluidos</span>
          </div>
          <div class="exp-status-divider" aria-hidden="true"></div>
          <div class="exp-status-item">
            <span>🌿 Grupos cuidados y acompañamiento sensible</span>
          </div>
        </div>

        <!-- Navegación rápida por las 6 experiencias -->
        <div class="exp-quick-nav-bar" role="navigation" aria-label="Programas de experiencias">
          <span class="exp-filter-label">Explora cada programa:</span>
          <div class="exp-filter-buttons">
            ${EXP.map(x => `
              <button type="button" class="exp-nav-btn" data-jump="exp-${x.id}">
                ${x.t}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- Secciones Individuales de cada Experiencia -->
    <div class="exp-sections-stack">
      ${EXP.map((x, idx) => {
        const m = EXP_META[x.id] || {};
        const title = m.displayTitle || x.t;
        return `
        <section class="exp-feature-section wrap" id="exp-${x.id}">
          <article class="exp-feature-card ${idx % 2 === 1 ? 'is-reversed' : ''}">
            <div class="exp-feature-visual">
              ${m.image ? `
                <div class="exp-feature-photo">
                  <img src="${m.image}" alt="${title}" loading="lazy">
                  <span class="exp-card-icon">${m.icon || '🎨'}</span>
                  <span class="exp-card-target-pill">${x.p}</span>
                </div>
              ` : `
                <div class="exp-feature-canvas" style="background:${m.bgGradient || '#f4ede7'}">
                  <span class="exp-card-icon">${m.icon || '🎨'}</span>
                  <span class="exp-card-target-pill">${x.p}</span>
                </div>
              `}
              <div class="exp-feature-quote-box">
                <blockquote>"${m.quote || ''}"</blockquote>
                <span class="exp-feature-sede">📍 ${m.sede || 'Sede Campestre (Antioquia)'}</span>
              </div>
            </div>

            <div class="exp-feature-body">
              <span class="exp-feature-badge">${m.num || ''} · ${m.subBadge || x.p}</span>
              <h2>${title}</h2>
              <p class="exp-feature-desc">${x.d}</p>

              <div class="exp-feature-specs">
                <span><strong>Duración:</strong> ${m.duracion || '2 horas'}</span>
                <span><strong>Dirigido a:</strong> ${m.edad || x.p}</span>
              </div>

              <div class="exp-card-checklist-wrap">
                <span class="checklist-title">Qué incluye:</span>
                <ul class="exp-card-checklist">
                  ${x.x.map(item => `<li><span class="chk">✓</span> ${item}</li>`).join('')}
                </ul>
              </div>

              <div class="exp-feature-actions">
                <a class="btn alt" href="#/experiencias/${x.id}">
                  Ver detalle de la experiencia →
                </a>
                <a class="btn ghost exp-wa-link" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20recibir%20información%20sobre%20*${encodeURIComponent(title)}*." target="_blank" rel="noopener noreferrer">
                  ${m.waLabel || 'Consultar por WhatsApp'}
                </a>
              </div>
            </div>
          </article>
        </section>
        `;
      }).join('')}
    </div>
  </div>
  `;
};

/* ---------- Página Profesional: Mi Proceso Creativo ---------- */
const PROCESO_FAQ = [
  {
    tag: 'Enfoque',
    q: '¿Mi Proceso Creativo incluye calificaciones o evaluaciones escolares?',
    a: 'No. En Arte Sensorial no calificamos ni comparamos resultados. Documentamos el sentir, la exploración material, la motricidad y la evolución expresiva desde una mirada pedagógica respetuosa y libre de juicios.'
  },
  {
    tag: 'Privacidad',
    q: '¿Quién puede ver las fotos, obras y observaciones de mi hijo/a?',
    a: 'El acceso es estrictamente privado y confidencial. Únicamente los acudientes autorizados con sus credenciales personales, junto con Silvana y el facilitador asignado, pueden consultar el perfil.'
  },
  {
    tag: 'Seguimiento',
    q: '¿Con qué frecuencia se actualiza la bitácora en el portal?',
    a: 'Después de cada sesión cargamos la fotografía de la obra tomada con luz natural junto a las observaciones pedagógicas del encuentro. Además, al cerrar cada ciclo compartimos un resumen integral del recorrido.'
  },
  {
    tag: 'Imágenes',
    q: '¿Debo autorizar fotos en redes sociales para usar el portal privado?',
    a: 'No. La bitácora digital tiene fines exclusivamente pedagógicos y familiares dentro del portal protegido. Cualquier uso externo en redes sociales es 100% opcional y requiere autorización expresa.'
  },
  {
    tag: 'Cobertura',
    q: '¿Todas las experiencias incluyen acceso a Mi Proceso Creativo?',
    a: 'El seguimiento continuo sesión a sesión está incluido en la Academia de Pintura y en los procesos de Acompañamiento Individual. Para experiencias puntuales entregamos una memoria especial del encuentro.'
  },
  {
    tag: 'Acceso',
    q: '¿Cómo obtengo mis credenciales para ingresar al portal privado?',
    a: 'Al formalizar la matrícula o iniciar el acompañamiento, Silvana activa el perfil confidencial del participante y te entrega tus datos de acceso por correo o WhatsApp.'
  }
];

V.proceso = () => `
<div class="proceso-page-wrapper">
  <!-- Hero Banner Principal -->
  <section class="proceso-hero-banner" aria-label="Mi proceso creativo">
    <div class="proceso-hero-bg-blobs" aria-hidden="true">
      <div class="proceso-blob pb1"></div>
      <div class="proceso-blob pb2"></div>
      <div class="proceso-blob pb3"></div>
    </div>
    <div class="wrap proceso-hero-content">
      <span class="proceso-eyebrow">Una memoria viva</span>
      <h1>Mi proceso creativo</h1>
      <p class="proceso-hero-subtitle">
        Una memoria viva del recorrido artístico y emocional de cada participante. Un espacio privado donde las familias acompañan cada trazo, descubrimiento y evolución sesión a sesión.
      </p>

      <!-- Barra de certezas pedagógicas -->
      <div class="proceso-status-bar">
        <div class="proceso-status-item">
          <span class="proceso-dot"></span>
          <span><strong>Una memoria viva:</strong> Historia · Línea de tiempo · Obras</span>
        </div>
        <div class="proceso-status-divider" aria-hidden="true"></div>
        <div class="proceso-status-item">
          <span>🔒 Portal 100% privado para familias</span>
        </div>
        <div class="proceso-status-divider" aria-hidden="true"></div>
        <div class="proceso-status-item">
          <span>🌿 Observación sensible sin calificaciones</span>
        </div>
      </div>

      <!-- Navegación rápida por las 6 secciones de Mi proceso creativo -->
      <div class="proceso-quick-nav-bar" role="navigation" aria-label="Secciones del proceso">
        <span class="proceso-nav-title">Explora esta sección:</span>
        <div class="proceso-nav-buttons">
          <button type="button" class="proceso-nav-btn" data-jump="proceso-que-es">
            Qué es
          </button>
          <button type="button" class="proceso-nav-btn" data-jump="proceso-beneficios">
            Beneficios
          </button>
          <button type="button" class="proceso-nav-btn" data-jump="proceso-como-funciona">
            Cómo funciona
          </button>
          <button type="button" class="proceso-nav-btn" data-jump="proceso-ejemplos">
            Ejemplos visuales
          </button>
          <button type="button" class="proceso-nav-btn" data-jump="proceso-faq">
            Preguntas frecuentes
          </button>
          <button type="button" class="proceso-nav-btn" data-jump="proceso-portal">
            Acceso al portal
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 1: Qué es -->
  <section class="proceso-section wrap" id="proceso-que-es">
    <div class="proceso-section-header">
      <h2>Qué es</h2>
      <p class="proceso-sec-lead">
        Más que un archivo de pinturas: es una memoria viva que documenta el sentir, los descubrimientos y el crecimiento creativo de cada etapa.
      </p>
    </div>

    <div class="proceso-que-es-grid">
      <div class="proceso-que-es-text">
        <p class="proceso-lead-p">
          <strong>Mi Proceso Creativo</strong> es el sistema privado de acompañamiento y documentación viva de Arte Sensorial, creado para que las familias presencien el viaje emocional y creativo completo detrás de cada obra, y no únicamente el resultado final.
        </p>
        <p>
          Sesión tras sesión, Silvana y el equipo de facilitadores construyen una bitácora digital confidencial que reúne cinco miradas complementarias: <strong>Su historia</strong>, <strong>Línea de tiempo</strong>, <strong>Galería de obras</strong>, <strong>Observaciones pedagógicas</strong> y <strong>Resúmenes del recorrido</strong>.
        </p>

        <div class="proceso-que-es-pillars">
          <div class="proceso-pillar-item">
            <span class="proceso-pillar-icon" aria-hidden="true">🌿</span>
            <div>
              <strong>Sin juicios ni notas</strong>
              <span>Valoramos el descubrimiento y la autenticidad por encima de la perfección.</span>
            </div>
          </div>
          <div class="proceso-pillar-item">
            <span class="proceso-pillar-icon" aria-hidden="true">📸</span>
            <div>
              <strong>Registro con luz natural</strong>
              <span>Cada obra se fotografía con cuidado al cierre de la sesión.</span>
            </div>
          </div>
          <div class="proceso-pillar-item">
            <span class="proceso-pillar-icon" aria-hidden="true">🔒</span>
            <div>
              <strong>Espacio confidencial</strong>
              <span>Visible únicamente para las familias y acudientes autorizados.</span>
            </div>
          </div>
        </div>
      </div>

      <aside class="proceso-que-es-visual-card">
        <div class="proceso-journal-media">
          <img src="assets/4.png" alt="Bitácora ilustrada de Mi Proceso Creativo" loading="lazy">
          <span class="proceso-journal-badge">Una memoria viva</span>
        </div>
        <div class="proceso-journal-caption">
          <blockquote>
            "No hay obras equivocadas, solo procesos que se están sintiendo y transformando con el tiempo."
          </blockquote>
          <div class="proceso-journal-stats">
            <div class="proceso-journal-stat">
              <strong>100%</strong>
              <small>Privado</small>
            </div>
            <div class="proceso-journal-stat">
              <strong>Sesión</strong>
              <small>a sesión</small>
            </div>
            <div class="proceso-journal-stat">
              <strong>5 vistas</strong>
              <small>de memoria</small>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>

  <!-- SECCIÓN 2: Beneficios -->
  <section class="proceso-section wrap" id="proceso-beneficios">
    <div class="proceso-section-header">
      <h2>Beneficios</h2>
      <p class="proceso-sec-lead">
        Acompañar y preservar el proceso creativo fortalece la confianza de quien crea y profundiza el vínculo con su familia.
      </p>
    </div>

    <div class="proceso-dimensions-grid">
      <article class="dimension-card d-emocional">
        <div class="dimension-icon-circle" aria-hidden="true">🤍</div>
        <h3>Autoestima y expresión emocional</h3>
        <p class="dimension-desc">
          Permite expresar emociones sin temor al error, fortaleciendo la seguridad personal y el orgullo genuino por el proceso propio.
        </p>
        <div class="dimension-highlights">
          <div><strong>Aporte clave:</strong> Confianza creativa y gestión emocional saludable.</div>
        </div>
      </article>

      <article class="dimension-card d-cognitiva">
        <div class="dimension-icon-circle" aria-hidden="true">📖</div>
        <h3>Visibilidad real para la familia</h3>
        <p class="dimension-desc">
          Los acudientes comprenden qué ocurrió en el taller más allá del resultado final, nutriendo conversaciones afectivas en casa.
        </p>
        <div class="dimension-highlights">
          <div><strong>Aporte clave:</strong> Puente cercano y transparente entre el taller y el hogar.</div>
        </div>
      </article>

      <article class="dimension-card d-motriz">
        <div class="dimension-icon-circle" aria-hidden="true">🌿</div>
        <h3>Evolución visible en el tiempo</h3>
        <p class="dimension-desc">
          Reunir trazos, fotografías y observaciones en una línea de tiempo permite apreciar avances motrices, sensoriales y de concentración con perspectiva.
        </p>
        <div class="dimension-highlights">
          <div><strong>Aporte clave:</strong> Memoria viva que crece con cada ciclo.</div>
        </div>
      </article>

      <article class="dimension-card d-social">
        <div class="dimension-icon-circle" aria-hidden="true">🤝</div>
        <h3>Acompañamiento respetuoso y a medida</h3>
        <p class="dimension-desc">
          Cada participante tiene su propio ritmo; el registro continuo ayuda a Silvana y al equipo a adaptar materiales y propuestas a cada etapa.
        </p>
        <div class="dimension-highlights">
          <div><strong>Aporte clave:</strong> Observación sensible e individualizada.</div>
        </div>
      </article>
    </div>
  </section>

  <!-- SECCIÓN 3: Cómo funciona -->
  <section class="proceso-section wrap" id="proceso-como-funciona">
    <div class="proceso-section-header">
      <h2>Cómo funciona</h2>
      <p class="proceso-sec-lead">
        Cuatro pasos claros y cuidados que unen lo vivido en el taller con tu bitácora privada.
      </p>
    </div>

    <div class="proceso-timeline-grid">
      <article class="timeline-step-card">
        <div class="step-card-header s-step1">
          <div class="step-num-badge">Paso 01</div>
          <h3>Perfil inicial y su historia</h3>
          <span class="step-time-tag">Bienvenida</span>
        </div>
        <div class="step-card-body">
          <p>
            Al iniciar, abrimos el perfil privado junto a la familia para conocer intereses, sensibilidad y propósito del recorrido.
          </p>
          <ul class="step-bullet-list">
            <li>Conversación cercana con Silvana y la familia.</li>
            <li>Activación de la ficha confidencial del participante.</li>
            <li>Respeto por su momento vital y ritmo particular.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-step-card">
        <div class="step-card-header s-step2">
          <div class="step-num-badge">Paso 02</div>
          <h3>Vivencia sensorial en el taller</h3>
          <span class="step-time-tag">En cada sesión</span>
        </div>
        <div class="step-card-body">
          <p>
            El participante crea libremente con materiales nobles mientras Silvana y los facilitadores acompañan el gesto y la emoción sin imponer modelos.
          </p>
          <ul class="step-bullet-list">
            <li>Exploración táctil con pigmentos, arcilla y lienzo.</li>
            <li>Libertad expresiva sin plantillas ni calificaciones.</li>
            <li>Presencia atenta y contención afectiva del equipo.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-step-card">
        <div class="step-card-header s-step3">
          <div class="step-num-badge">Paso 03</div>
          <h3>Fotografía y notas pedagógicas</h3>
          <span class="step-time-tag">Documentación</span>
        </div>
        <div class="step-card-body">
          <p>
            Al cierre fotografiamos la obra con luz natural y registramos observaciones respetuosas sobre descubrimientos, autonomía y expresión.
          </p>
          <ul class="step-bullet-list">
            <li>Captura cuidada de la obra con luz natural.</li>
            <li>Registro escrito de emociones, gestos y hallazgos.</li>
            <li>Carga directa en la bitácora privada del ciclo.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-step-card">
        <div class="step-card-header s-step4">
          <div class="step-num-badge">Paso 04</div>
          <h3>Consulta en el portal privado</h3>
          <span class="step-time-tag">En familia</span>
        </div>
        <div class="step-card-body">
          <p>
            Ingresas con tus credenciales confidenciales para recorrer la línea de tiempo, la galería cronológica y los resúmenes periódicos.
          </p>
          <ul class="step-bullet-list">
            <li>Acceso seguro desde computador o celular.</li>
            <li>Visualización cronológica de avances y obras.</li>
            <li>Resúmenes integrales al cierre de cada ciclo.</li>
          </ul>
        </div>
      </article>
    </div>
  </section>

  <!-- SECCIÓN 4: Ejemplos visuales -->
  <section class="proceso-section wrap" id="proceso-ejemplos">
    <div class="proceso-section-header">
      <h2>Ejemplos visuales</h2>
      <p class="proceso-sec-lead">
        Así se ve la memoria viva en acción: una vista previa del portal privado y ejemplos de obras documentadas.
      </p>
    </div>

    <!-- Bloque A: Vista previa de la bitácora -->
    <div class="proceso-portal-preview-card">
      <div class="portal-mockup-wrapper">
        <div class="portal-mockup-window">
          <div class="mockup-header-bar">
            <div class="mockup-dots">
              <span></span><span></span><span></span>
            </div>
            <div class="mockup-url-bar">artesensorial.co/portal/familia · Sesión protegida</div>
            <div class="mockup-session-status">En línea ✓</div>
          </div>

          <div class="mockup-body">
            <div class="mockup-child-header">
              <div class="mockup-child-avatar">👧</div>
              <div>
                <h4>Sofía Gómez · 7 años</h4>
                <p>Academia de Pintura Infantil · Facilitadora: Silvana</p>
              </div>
              <div class="mockup-cycle-badge">Ciclo 2026 · Sesión #3 de 12</div>
            </div>

            <div class="mockup-entry-grid">
              <div class="mockup-artwork-preview">
                <div class="mockup-art-canvas">
                  <div class="mockup-art-paint-effect"></div>
                  <span class="mockup-art-tag">Obra terminada · 2026-11-05</span>
                </div>
                <div class="mockup-art-info">
                  <strong>"Mar de colores en calma"</strong>
                  <p>Técnica mixta: Témpera fluida al agua, esponjas marinas y arena vegetal sobre lienzo 30x40 cm.</p>
                </div>
              </div>

              <div class="mockup-notes-box">
                <div class="notes-header-row">
                  <span class="notes-author">📝 Bitácora pedagógica de Silvana</span>
                  <span class="notes-date">05 de Noviembre, 2026</span>
                </div>
                <p class="notes-quote">
                  "Hoy Sofía comenzó explorando con mucha delicadeza las esponjas marinas húmedas. Notamos un avance significativo en su seguridad para realizar trazos circulares amplios sin detenerse a buscar la aprobación visual del adulto. Al terminar me dijo con orgullo: <em>'El mar se sintió tranquilo y yo también'</em>."
                </p>

                <div class="notes-metrics-strip">
                  <div class="metric-pill">
                    <span class="metric-label">Dimensión destacada:</span>
                    <strong>Expresión emocional y autonomía</strong>
                  </div>
                  <div class="metric-pill">
                    <span class="metric-label">Concentración:</span>
                    <strong>50 min de foco continuo</strong>
                  </div>
                </div>

                <div class="notes-footer-action">
                  <span>🔒 Visible exclusivamente para los acudientes autorizados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p class="proceso-mockup-caption">
        Vista ilustrativa de una entrada real dentro del Portal Privado de Familia, accesible desde celular o computador.
      </p>
    </div>

    <!-- Bloque B: Galería de ejemplos de procesos -->
    <h3 class="proceso-sub-heading">Obras y huellas del proceso</h3>
    <div class="proceso-gallery-grid">
      <article class="gallery-proceso-card">
        <div class="gallery-canvas-wrap g-art-1">
          <div class="gallery-canvas-inner">
            <span class="gallery-technique-badge">Témpera & Esponjas</span>
          </div>
        </div>
        <div class="gallery-card-caption">
          <h4>"Mar de colores en calma"</h4>
          <p class="gallery-author">Sofía (7 años) · Academia Infantil</p>
          <p class="gallery-note">"Exploración de ritmos marinos y texturas húmedas superpuestas."</p>
        </div>
      </article>

      <article class="gallery-proceso-card">
        <div class="gallery-canvas-wrap g-art-2">
          <div class="gallery-canvas-inner">
            <span class="gallery-technique-badge">Arcilla & Arena</span>
          </div>
        </div>
        <div class="gallery-card-caption">
          <h4>"Volcán en erupción y fuerza"</h4>
          <p class="gallery-author">Mateo (9 años) · Academia Infantil</p>
          <p class="gallery-note">"Carga de materia densa y experimentación con contrastes cálidos."</p>
        </div>
      </article>

      <article class="gallery-proceso-card">
        <div class="gallery-canvas-wrap g-art-3">
          <div class="gallery-canvas-inner">
            <span class="gallery-technique-badge">Pigmentos Botánicos</span>
          </div>
        </div>
        <div class="gallery-card-caption">
          <h4>"El jardín secreto"</h4>
          <p class="gallery-author">Valentina (6 años) · Academia Infantil</p>
          <p class="gallery-note">"Mezcla intuitiva de verdes y ocres utilizando las yemas de los dedos."</p>
        </div>
      </article>
    </div>
  </section>

  <!-- SECCIÓN 5: Preguntas frecuentes -->
  <section class="proceso-section wrap" id="proceso-faq">
    <div class="proceso-section-header">
      <h2>Preguntas frecuentes</h2>
      <p class="proceso-sec-lead">
        Resolvemos las inquietudes más habituales sobre la bitácora, la privacidad y el acompañamiento.
      </p>
    </div>

    <div class="info-faq-list proceso-faq-list">
      ${PROCESO_FAQ.map((item, idx) => `
        <details class="info-faq-item proceso-faq-item">
          <summary>
            <div class="faq-summary-left">
              <span class="faq-item-num">0${idx + 1}</span>
              <span class="faq-question-text">${item.q}</span>
            </div>
            <span class="faq-item-tag">${item.tag}</span>
          </summary>
          <div class="faq-answer-content">
            <p>${item.a}</p>
          </div>
        </details>
      `).join('')}
    </div>
  </section>

  <!-- SECCIÓN 6: Botón de acceso al portal (privado) -->
  <section class="wrap proceso-cta-wrap" id="proceso-portal">
    <div class="proceso-cta-card proceso-portal-cta-card">
      <div class="proceso-cta-content">
        <span class="proceso-portal-lock-pill">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          Portal privado · Acceso protegido
        </span>
        <h2>Accede a tu portal privado</h2>
        <p>
          Si tu familia ya hace parte de Arte Sensorial, ingresa a tu espacio confidencial para consultar su historia, la línea de tiempo, la galería de obras, las observaciones y los resúmenes de cada ciclo.
        </p>

        <div class="proceso-portal-main-action">
          <a class="btn proceso-portal-btn-primary" href="#/portal/familia">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            Acceder al Portal Privado
          </a>
        </div>

        <div class="proceso-portal-secondary-row">
          <span>¿Eres parte del equipo?</span>
          <a class="proceso-role-link" href="#/portal/facilitador">Portal Facilitador</a>
          <span aria-hidden="true">·</span>
          <a class="proceso-role-link" href="#/portal/admin">Portal Silvana (Admin)</a>
        </div>

        <p class="proceso-portal-helper">
          ¿Aún no tienes acceso o quieres iniciar un proceso?
          <a href="#/contacto">Escríbenos aquí</a> o
          <a href="https://wa.me/${WA}?text=Hola%20Silvana,%20quiero%20conocer%20m%C3%A1s%20sobre%20Mi%20Proceso%20Creativo." target="_blank" rel="noopener noreferrer">conversemos por WhatsApp</a>.
        </p>
      </div>
    </div>
  </section>
</div>
`;

/* ---------- Centro de Información Profesional ---------- */
const INFO_FAQ = [
  {
    cat: 'sesiones',
    catLabel: '🎨 Sesiones & Materiales',
    q: '¿Qué tipo de ropa deben vestir los niños y adultos para asistir?',
    a: 'Recomendamos asistir con ropa cómoda que no genere preocupación si se salpica o mancha con pintura. Aunque en el taller facilitamos delantales de protección de lino y todos nuestros pigmentos son al agua y lavables, pintar con soltura física y sin miedo a mancharse es un pilar fundamental de la desinhibición sensorial y el juego creativo libre.'
  },
  {
    cat: 'sesiones',
    catLabel: '🎨 Sesiones & Materiales',
    q: '¿Debo comprar o llevar algún material especial a las clases?',
    a: 'No, en absoluto. <strong>El 100% de los materiales están incluidos</strong> en todas nuestras experiencias y planes. Proveemos lienzos montados en bastidor, papeles artísticos de alto gramaje, arcillas naturales, témperas al agua, pigmentos ecológicos, esponjas vegetales, pinceles de diversos calibres y elementos de texturización. No solicitamos listas de útiles escolares ni cobros extras por insumos.'
  },
  {
    cat: 'sesiones',
    catLabel: '🎨 Sesiones & Materiales',
    q: '¿Los materiales son seguros para niños con piel sensible o alergias?',
    a: 'Sí. Seleccionamos rigurosamente materiales certificados, 100% no tóxicos, sin plomo, sin olores fuertes ni solventes volátiles derivados del petróleo. Trabajamos con pigmentos minerales y témperas al agua respetuosas con la piel. No obstante, al momento de la matrícula solicitamos reportar cualquier condición dermatológica o alergia específica para adaptar los elementos sensoriales de la sesión.'
  },
  {
    cat: 'edades',
    catLabel: '👧 Edades & Familias',
    q: '¿A partir de qué edad pueden ingresar los niños al taller?',
    a: 'Recibimos niños y niñas desde los <strong>3 años de edad</strong> en sesiones de estimulación sensorial temprana y juego con color. A partir de los 6 y hasta los 14 años se integran a la <em>Academia de Pintura Infantil y Juvenil</em>, divididos en grupos pequeños por rangos de edad compatibles (4–6 años, 7–10 años y 11–14 años) para garantizar dinámicas pedagógicas pertinentes.'
  },
  {
    cat: 'edades',
    catLabel: '👧 Edades & Familias',
    q: '¿Los padres o acudientes pueden ingresar al aula durante la sesión?',
    a: 'Durante la primera sesión de bienvenida y adaptación, los acudientes pueden acompañar al niño durante los primeros 15 a 20 minutos para brindarle confianza y serenidad. Posteriormente, favorecemos la autonomía y concentración de los pequeños junto a los facilitadores. Para las familias disponemos de una cómoda sala de espera con café, té caliente, libros y ventanal al jardín, o pueden regresar a recogerlos al finalizar la clase.'
  },
  {
    cat: 'edades',
    catLabel: '👧 Edades & Familias',
    q: '¿Cómo funciona el seguimiento del proceso y el Portal Privado de Familia?',
    a: 'Cada familia recibe credenciales seguras (usuario y contraseña) para acceder al <strong>Portal de Familia</strong> en nuestra plataforma. Allí podrán consultar la bitácora fotográfica de las obras terminadas, las observaciones pedagógicas y emocionales registradas por Silvana y los facilitadores, y los hitos de evolución motriz y expresiva de su hijo a lo largo del ciclo.'
  },
  {
    cat: 'pagos',
    catLabel: '💳 Tarifas & Pagos',
    q: '¿Qué pasa si mi hijo o yo no podemos asistir a una sesión programada?',
    a: 'Comprendemos que surgen imprevistos de salud o familiares. Si nos avisas con al menos <strong>24 horas de antelación</strong> por WhatsApp, tienes derecho a reprogramar 1 sesión al mes dentro de los siguientes 30 días en los horarios habilitados para reposición, asegurando la continuidad del ciclo creativo.'
  },
  {
    cat: 'pagos',
    catLabel: '💳 Tarifas & Pagos',
    q: '¿Cuáles son los medios de pago disponibles y cómo se formaliza la reserva?',
    a: 'Aceptamos transferencias electrónicas a través de <strong>Bancolombia, Nequi, Daviplata y PSE</strong>, así como pagos en efectivo en la sede. Para formalizar la reserva del cupo, se abona el valor correspondiente al plan elegido y se diligencia el formulario digital de ingreso junto con la autorización de tratamiento de datos.'
  },
  {
    cat: 'adultos',
    catLabel: '🌿 Adultos & Bienestar',
    q: '¿Necesito saber pintar o tener talento previo para los talleres de adultos?',
    a: 'Ninguno en lo absoluto. En Arte Sensorial no buscamos la técnica académica perfecta ni la copia hiperrealista. Nuestras experiencias para adultos están diseñadas como un refugio de autocuidado, calma y desconexión consciente. Te guiaremos paso a paso para explorar colores, texturas y formas de manera orgánica y sin frustración, llevándote a casa tu propio lienzo terminado.'
  },
  {
    cat: 'adultos',
    catLabel: '🌿 Adultos & Bienestar',
    q: '¿Qué diferencia a Arte Sensorial de una academia de arte tradicional?',
    a: 'Nuestra metodología integra el arte como herramienta de bienestar integral, gestión emocional y estimulación multisensorial. En lugar de calificaciones o correcciones impositivas, creamos un ambiente libre de juicios donde cada trazo y elección de color tiene un valor expresivo genuino. Combinamos la práctica artística con un sistema digital de observación y cercanía familiar único en la región.'
  }
];

V.informacion = () => `
<div class="info-page-wrapper">
  <!-- Hero Principal del Centro de Información -->
  <section class="info-hero-banner" aria-label="Información · Detalles útiles">
    <div class="info-hero-bg-blobs" aria-hidden="true">
      <div class="info-blob ib1"></div>
      <div class="info-blob ib2"></div>
      <div class="info-blob ib3"></div>
    </div>
    <div class="wrap info-hero-content">
      <span class="info-eyebrow">Detalles útiles</span>
      <h1>Información</h1>
      <p class="info-hero-subtitle">
        Detalles útiles sobre nuestros horarios y tarifas, la ubicación de nuestra sede en Antioquia, preguntas frecuentes y las políticas que cuidan a cada familia.
      </p>

      <!-- Barra de estado y certezas -->
      <div class="info-status-bar">
        <div class="info-status-item">
          <span class="status-live-dot"></span>
          <span><strong>Inscripciones 2026:</strong> Cupos activos para niños y adultos</span>
        </div>
        <div class="info-status-divider" aria-hidden="true"></div>
        <div class="info-status-item">
          <span class="status-icon">📍</span>
          <span>Sede Campestre · Antioquia, Colombia</span>
        </div>
        <div class="info-status-divider" aria-hidden="true"></div>
        <div class="info-status-item">
          <span class="status-icon">🎨</span>
          <span>100% de materiales nobles incluidos</span>
        </div>
      </div>

      <!-- Barra de Salto Rápido a las 6 Secciones -->
      <div class="info-quick-nav-bar" role="navigation" aria-label="Secciones de información">
        <span class="quick-nav-title">Navegación rápida:</span>
        <div class="quick-nav-buttons">
          <button type="button" class="info-nav-pill" data-jump="info-horarios">
            <span class="pill-icon">⏰</span> Horarios y tarifas
          </button>
          <button type="button" class="info-nav-pill" data-jump="info-ubicacion">
            <span class="pill-icon">📍</span> Ubicación
          </button>
          <button type="button" class="info-nav-pill" data-jump="info-faq">
            <span class="pill-icon">💡</span> Preguntas frecuentes
          </button>
          <button type="button" class="info-nav-pill" data-jump="info-privacidad">
            <span class="pill-icon">🔒</span> Políticas de privacidad
          </button>
          <button type="button" class="info-nav-pill" data-jump="info-terminos">
            <span class="pill-icon">📑</span> Términos y condiciones
          </button>
          <button type="button" class="info-nav-pill" data-jump="info-imagenes">
            <span class="pill-icon">📷</span> Autorización de uso de imágenes
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 1: Horarios y tarifas -->
  <section class="info-section wrap" id="info-horarios">
    <div class="info-section-header">
      <h2>Horarios y tarifas</h2>
      <p class="info-sec-lead">Franjas horarias diseñadas para respetar el descanso escolar y laboral, con tarifas claras en pesos colombianos (COP) y todos los materiales incluidos.</p>
    </div>

    <div class="info-schedule-grid">
      <!-- Tarjeta 1: Niños -->
      <article class="schedule-card">
        <div class="schedule-card-top c-kids">
          <span class="schedule-badge">👶 Niños & Jóvenes (4 a 14 años)</span>
          <h3>Academia de Pintura Infantil</h3>
          <p class="schedule-desc">Sesiones semanales donde el color, la textura y el juego son el lenguaje natural de aprendizaje.</p>
        </div>
        <div class="schedule-card-body">
          <div class="schedule-row">
            <span class="schedule-day-label">Martes a Viernes</span>
            <div class="schedule-times">
              <span class="time-pill">Tarde 1: 2:30 pm – 4:30 pm</span>
              <span class="time-pill">Tarde 2: 4:30 pm – 6:30 pm</span>
            </div>
          </div>
          <div class="schedule-row">
            <span class="schedule-day-label">Sábados (Jornada Mañana)</span>
            <div class="schedule-times">
              <span class="time-pill">Grupo A: 9:00 am – 11:00 am</span>
              <span class="time-pill">Grupo B: 11:15 am – 1:15 pm</span>
            </div>
          </div>
          <ul class="schedule-features">
            <li>✓ Duración: 2 horas con pausa de hidratación natural.</li>
            <li>✓ Grupos reducidos de 6 a 8 participantes por facilitador.</li>
            <li>✓ Delantal de lino de uso exclusivo en taller.</li>
          </ul>
        </div>
        <div class="schedule-card-footer">
          <a class="btn alt btn-sm" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20consultar%20disponibilidad%20de%20cupos%20para%20la%20Academia%20de%20Pintura%20Infantil." target="_blank" rel="noopener noreferrer">Consultar cupos niños</a>
        </div>
      </article>

      <!-- Tarjeta 2: Adultos -->
      <article class="schedule-card">
        <div class="schedule-card-top c-adults">
          <span class="schedule-badge">🌿 Adultos & Creadores</span>
          <h3>Bienestar & Desconexión</h3>
          <p class="schedule-desc">Un respiro guiado para bajar el ritmo de la mente, soltar tensiones y reencontrarse con la pintura.</p>
        </div>
        <div class="schedule-card-body">
          <div class="schedule-row">
            <span class="schedule-day-label">Jueves & Viernes Noches</span>
            <div class="schedule-times">
              <span class="time-pill">Nocturno: 6:00 pm – 8:30 pm</span>
            </div>
          </div>
          <div class="schedule-row">
            <span class="schedule-day-label">Sábados Tardes</span>
            <div class="schedule-times">
              <span class="time-pill">Tarde Relax: 3:00 pm – 5:30 pm</span>
            </div>
          </div>
          <ul class="schedule-features">
            <li>✓ Duración: 2.5 horas de inmersión relajante y aromaterapia.</li>
            <li>✓ Lienzo grande montado en bastidor listo para colgar.</li>
            <li>✓ Copa de bienvenida o infusión botánica de cortesía.</li>
          </ul>
        </div>
        <div class="schedule-card-footer">
          <a class="btn alt btn-sm" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20reservar%20mi%20lugar%20en%20el%20Taller%20de%20Bienestar%20para%20Adultos." target="_blank" rel="noopener noreferrer">Reservar espacio adultos</a>
        </div>
      </article>

      <!-- Tarjeta 3: Personalizado & Eventos -->
      <article class="schedule-card">
        <div class="schedule-card-top c-special">
          <span class="schedule-badge">✨ Sesiones a Medida</span>
          <h3>Individuales & Cumpleaños</h3>
          <p class="schedule-desc">Acompañamiento personalizado 1 a 1 y celebraciones artísticas privadas para ocasiones memorables.</p>
        </div>
        <div class="schedule-card-body">
          <div class="schedule-row">
            <span class="schedule-day-label">Acompañamiento Individual</span>
            <div class="schedule-times">
              <span class="time-pill">Lunes a Viernes (Previa Cita)</span>
              <small style="color:#71625a;display:block;margin-top:4px">Horarios flexibles de 60 a 90 min con Silvana.</small>
            </div>
          </div>
          <div class="schedule-row">
            <span class="schedule-day-label">Cumpleaños Artísticos</span>
            <div class="schedule-times">
              <span class="time-pill">Sábados tarde o Domingos mañana</span>
              <small style="color:#71625a;display:block;margin-top:4px">2 a 3 horas de taller guiado y celebración.</small>
            </div>
          </div>
          <ul class="schedule-features">
            <li>✓ Valoración inicial de intereses y estilo sensorial.</li>
            <li>✓ Cada invitado a la fiesta se lleva su obra terminada.</li>
            <li>✓ Seguimiento pedagógico y confidencial.</li>
          </ul>
        </div>
        <div class="schedule-card-footer">
          <a class="btn ghost btn-sm" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20información%20sobre%20acompañamiento%20individual%20o%20celebraciones%20artísticas." target="_blank" rel="noopener noreferrer">Cotizar sesión a la medida</a>
        </div>
      </article>
    </div>

    <!-- Nota de puntualidad y entrega -->
    <div class="schedule-policy-box">
      <div class="policy-icon">⏱️</div>
      <div class="policy-text">
        <strong>Puntualidad y Recepción de Alumnos:</strong>
        <p>Las puertas del taller se abren 10 minutos antes del inicio de cada turno. Por el bienestar de los grupos y el flujo de trabajo, agradecemos la puntualidad en la llegada y recogida. Los niños son entregados exclusivamente a acudientes registrados en la ficha de inscripción o autorizados formalmente.</p>
      </div>
    </div>

    <!-- Sub-bloque de Tarifas y Planes -->
    <div class="info-tarifas-block" id="info-tarifas">
      <h3 class="info-sub-heading">Planes de inversión y tarifas 2026</h3>
      <div class="info-pricing-grid">
        <!-- Tarjeta 1: Mensual Niños -->
        <div class="pricing-card">
          <div class="pricing-header">
            <span class="pricing-category">INFANTIL & JUVENIL</span>
            <h3>Plan Mensual Academia</h3>
            <p class="pricing-brief">Una sesión semanal de 2 horas continuas con seguimiento integral del proceso.</p>
            <div class="pricing-price-wrap">
              <span class="pricing-currency">$</span>
              <span class="pricing-amount">240.000</span>
              <span class="pricing-period">COP / mes</span>
            </div>
            <span class="pricing-subtext">Equivale a 4 sesiones de 2 horas completas</span>
          </div>
          <ul class="pricing-features">
            <li><strong>100% materiales incluidos:</strong> lienzos, témperas al agua, arcillas y papeles.</li>
            <li><strong>Delantal de lino</strong> en préstamo para cada sesión.</li>
            <li><strong>Portal de Familia:</strong> bitácora digital de obras y notas de observación.</li>
            <li><strong>Merienda ligera</strong> e hidratación natural en la pausa.</li>
            <li><strong>Reposición flexible:</strong> 1 sesión al mes avisando con 24h de antelación.</li>
          </ul>
          <div class="pricing-action">
            <a class="btn alt" style="width:100%;text-align:center" href="https://wa.me/${WA}?text=Hola%20Silvana,%20me%20interesa%20inscribir%20a%20mi%20hijo/a%20en%20el%20Plan%20Mensual%20de%20la%20Academia%20($240.000%20COP)." target="_blank" rel="noopener noreferrer">Inscribirme al Plan Mensual</a>
          </div>
        </div>

        <!-- Tarjeta 2: Trimestral (Destacada) -->
        <div class="pricing-card featured">
          <div class="pricing-badge-popular">⭐ MÁS ELEGIDO POR LAS FAMILIAS</div>
          <div class="pricing-header">
            <span class="pricing-category">INMERSIÓN PEDAGÓGICA</span>
            <h3>Plan Trimestral Inmersivo</h3>
            <p class="pricing-brief">Ciclo continuo de 12 sesiones para profundizar en el desarrollo y soltura creativa.</p>
            <div class="pricing-price-wrap">
              <span class="pricing-currency">$</span>
              <span class="pricing-amount">650.000</span>
              <span class="pricing-period">COP / trimestre</span>
            </div>
            <span class="pricing-subtext"><mark class="pricing-savings">Ahorras $70.000 COP</mark> frente a la mensualidad</span>
          </div>
          <ul class="pricing-features">
            <li><strong>Todo lo del Plan Mensual</strong> durante 3 meses continuos (12 sesiones).</li>
            <li><strong>Informe pedagógico y emocional</strong> al cierre de ciclo firmado por Silvana.</li>
            <li><strong>Muestra colectiva de obras:</strong> exposición final abierta a la familia.</li>
            <li><strong>Kit de bienvenida sensorial:</strong> pincel y cuaderno creativo para el hogar.</li>
            <li><strong>Prioridad de cupo</strong> para el siguiente ciclo lectivo.</li>
          </ul>
          <div class="pricing-action">
            <a class="btn" style="width:100%;text-align:center" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20asegurar%20un%20cupo%20con%20el%20Plan%20Trimestral%20Inmersivo%20($650.000%20COP)." target="_blank" rel="noopener noreferrer">Asegurar Cupo Trimestral</a>
          </div>
        </div>

        <!-- Tarjeta 3: Adultos Sesión Suelta -->
        <div class="pricing-card">
          <div class="pricing-header">
            <span class="pricing-category">ADULTOS & BIENESTAR</span>
            <h3>Taller Vivencial Adultos</h3>
            <p class="pricing-brief">Una jornada de 2.5 horas para reconectar con tus sentidos y disfrutar sin exigencias.</p>
            <div class="pricing-price-wrap">
              <span class="pricing-currency">$</span>
              <span class="pricing-amount">85.000</span>
              <span class="pricing-period">COP / sesión</span>
            </div>
            <span class="pricing-subtext">Reserva individual por sesión o paquetes de 4</span>
          </div>
          <ul class="pricing-features">
            <li><strong>Lienzo grande en bastidor</strong> (30x40 cm) que te llevas terminado a casa.</li>
            <li><strong>Pinturas y texturas ilimitadas:</strong> acrílicos, espátulas y mixtas.</li>
            <li><strong>Ambiente de autocuidado:</strong> aromaterapia y música relajante.</li>
            <li><strong>Copa de infusión botánica</strong> o café orgánico de cortesía.</li>
            <li><strong>No requieres experiencia previa:</strong> acompañamiento cálido y libre de juicio.</li>
          </ul>
          <div class="pricing-action">
            <a class="btn alt" style="width:100%;text-align:center" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quiero%20reservar%20una%20sesión%20individual%20de%20Bienestar%20para%20Adultos%20($85.000%20COP)." target="_blank" rel="noopener noreferrer">Reservar Sesión Adultos</a>
          </div>
        </div>

        <!-- Tarjeta 4: Cumpleaños & Eventos -->
        <div class="pricing-card">
          <div class="pricing-header">
            <span class="pricing-category">CELEBRACIONES CREATIVAS</span>
            <h3>Cumpleaños Artístico</h3>
            <p class="pricing-brief">Una fiesta distinta donde el recuerdo para cada invitado es una obra creada por sus manos.</p>
            <div class="pricing-price-wrap">
              <span class="pricing-currency">Desde $</span>
              <span class="pricing-amount">480.000</span>
              <span class="pricing-period">COP / grupo</span>
            </div>
            <span class="pricing-subtext">Paquete base para hasta 8 niños (2 horas)</span>
          </div>
          <ul class="pricing-features">
            <li><strong>2 horas de experiencia guiada</strong> por 2 facilitadores artísticos.</li>
            <li><strong>Lienzo y materiales completos</strong> para cada invitado al festejo.</li>
            <li><strong>Espacio exclusivo del taller</strong> decorado con estética sensorial.</li>
            <li><strong>Mesa auxiliar habilitada</strong> para torta, refrigerio y fotos de familia.</li>
            <li><strong>Invitado adicional:</strong> $45.000 COP por niño.</li>
          </ul>
          <div class="pricing-action">
            <a class="btn ghost" style="width:100%;text-align:center" href="https://wa.me/${WA}?text=Hola%20Silvana,%20quisiera%20cotizar%20un%20Cumpleaños%20Artístico%20en%20Arte%20Sensorial." target="_blank" rel="noopener noreferrer">Cotizar Cumpleaños</a>
          </div>
        </div>
      </div>

      <!-- Garantías de pago y transparencia -->
      <div class="pricing-guarantees-bar">
        <div class="guarantee-col">
          <span class="guarantee-icon">💳</span>
          <div>
            <strong>Medios de pago flexibles</strong>
            <p>Transferencias Bancolombia, Nequi, Daviplata, PSE y efectivo en recepción.</p>
          </div>
        </div>
        <div class="guarantee-col">
          <span class="guarantee-icon">🌿</span>
          <div>
            <strong>Sin listas de compras</strong>
            <p>Te despreocupas de comprar materiales. Todo está listo al llegar a cada sesión.</p>
          </div>
        </div>
        <div class="guarantee-col">
          <span class="guarantee-icon">🤝</span>
          <div>
            <strong>Cláusula de adaptación</strong>
            <p>Si durante la primera semana el niño no se adapta, reintegrado proporcional garantizado.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 2: Ubicación -->
  <section class="info-section wrap" id="info-ubicacion">
    <div class="info-section-header">
      <h2>Ubicación</h2>
      <p class="info-sec-lead">Nuestra sede campestre en Antioquia: un espacio acogedor, luminoso y rodeado de verde concebido desde el bienestar.</p>
    </div>

    <div class="info-location-card">
      <div class="location-card-content">
        <div class="info-location-top-grid">
          <div>
            <div class="location-badge">🌿 AMBIENTE PROTEGIDO & TRANQUILO</div>
            <h3>Sede Campestre · Antioquia, Colombia</h3>
            <p class="location-desc">
              Nuestra sede está situada en un entorno campestre de fácil acceso con vías totalmente pavimentadas en Antioquia. El contacto con la luz natural, los árboles y la ausencia del ruido metropolitano favorecen que niños y adultos entren en un estado de profunda calma y enfoque sensorial desde el primer instante.
            </p>
          </div>
          <div class="info-location-media">
            <img src="assets/5.png" alt="Ubicación y detalles útiles de Arte Sensorial" loading="lazy">
            <span class="info-location-media-badge">Antioquia · Sede campestre</span>
          </div>
        </div>

        <div class="location-amenities-grid">
          <div class="amenity-item">
            <span class="amenity-icon">🎨</span>
            <div>
              <strong>El Atelier Principal</strong>
              <p>Iluminación cenital natural, caballetes ajustables y mesas adaptadas a diferentes estaturas.</p>
            </div>
          </div>
          <div class="amenity-item">
            <span class="amenity-icon">🌿</span>
            <div>
              <strong>Patio Sensorial Exterior</strong>
              <p>Área verde para pintura gestual al aire libre, huerto aromático y juegos de textura con arcilla.</p>
            </div>
          </div>
          <div class="amenity-item">
            <span class="amenity-icon">☕</span>
            <div>
              <strong>Sala de Espera para Familias</strong>
              <p>Espacio tranquilo con conexión Wi-Fi, infusiones orgánicas calientes y libros de crianza respetuosa.</p>
            </div>
          </div>
          <div class="amenity-item">
            <span class="amenity-icon">🚗</span>
            <div>
              <strong>Parqueadero Propio Gratuito</strong>
              <p>Estacionamiento seguro dentro del predio para acudientes, con acceso vehicular controlado.</p>
            </div>
          </div>
        </div>

        <div class="location-buttons-row">
          <a class="btn alt btn-sm" href="https://maps.google.com/?q=Antioquia,Colombia" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            Abrir en Google Maps
          </a>
          <a class="btn ghost btn-sm" href="https://waze.com/ul?q=Antioquia,Colombia" target="_blank" rel="noopener noreferrer">
            🚗 Abrir en Waze
          </a>
          <a class="btn ghost btn-sm" href="#/contacto">
            Ver formulario y contacto directo
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- SECCIÓN 3: Preguntas frecuentes -->
  <section class="info-section wrap" id="info-faq">
    <div class="info-section-header">
      <h2>Preguntas frecuentes</h2>
      <p class="info-sec-lead">Utiliza el buscador en tiempo real o filtra por categoría para resolver tus inquietudes al instante.</p>
    </div>

    <!-- Controles del FAQ (Buscador + Filtros de Categoría) -->
    <div class="info-faq-controls">
      <div class="faq-search-wrapper">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true" class="faq-search-icon">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="search" id="faqSearchInput" placeholder="Escribe tu duda (ej. materiales, ropa, edades, pagos, faltas)..." aria-label="Buscar preguntas frecuentes">
        <span class="faq-results-counter" id="faqResultsCount">10 preguntas</span>
      </div>

      <div class="faq-filter-pills" role="tablist" aria-label="Categorías de preguntas">
        <button type="button" class="faq-cat-pill on" data-cat="all">Todas</button>
        <button type="button" class="faq-cat-pill" data-cat="sesiones">🎨 Sesiones & Materiales</button>
        <button type="button" class="faq-cat-pill" data-cat="edades">👧 Edades & Familias</button>
        <button type="button" class="faq-cat-pill" data-cat="pagos">💳 Tarifas & Pagos</button>
        <button type="button" class="faq-cat-pill" data-cat="adultos">🌿 Adultos & Bienestar</button>
      </div>

      <div class="faq-actions-bar">
        <button type="button" class="btn ghost btn-xs" id="btnToggleAllFaq">
          <span>Expandir todas</span>
        </button>
      </div>
    </div>

    <!-- Lista de Acordeones Interactivos -->
    <div class="info-faq-list" id="faqAccordionContainer">
      ${INFO_FAQ.map((item, idx) => `
        <details class="info-faq-item" data-cat="${item.cat}">
          <summary>
            <div class="faq-summary-left">
              <span class="faq-item-num">0${idx + 1}</span>
              <span class="faq-question-text">${item.q}</span>
            </div>
            <span class="faq-item-tag">${item.catLabel}</span>
          </summary>
          <div class="faq-answer-content">
            <p>${item.a}</p>
          </div>
        </details>
      `).join('')}
    </div>

    <!-- Mensaje cuando la búsqueda no encuentra coincidencias -->
    <div class="faq-no-results" id="faqNoResults" hidden>
      <div class="no-results-icon">🔍</div>
      <h3>No encontramos preguntas con ese término</h3>
      <p>Intenta con otra palabra clave o escríbenos directamente a WhatsApp para orientarte con gusto.</p>
      <a class="btn alt btn-sm" href="https://wa.me/${WA}?text=Hola%20Silvana,%20tengo%20una%20pregunta%20sobre%20el%20taller:" target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp</a>
    </div>
  </section>

  <!-- SECCIÓN 4: Políticas de privacidad -->
  <section class="info-section wrap" id="info-privacidad">
    <div class="info-section-header">
      <h2>Políticas de privacidad</h2>
      <p class="info-sec-lead">Tratamiento responsable de datos personales en cumplimiento de la Ley Estatutaria 1581 de 2012 y protección reforzada de menores.</p>
    </div>

    <article class="info-doc-card">
      <div class="info-doc-header">
        <span class="info-doc-title">
          <span class="legal-icon">🔒</span>
          Política de Tratamiento de Datos Personales
        </span>
        <span class="legal-toggle-tag">Ley 1581 · Habeas Data</span>
      </div>
      <div class="info-doc-body">
        <p>
          <strong>Arte Sensorial</strong>, con domicilio en Antioquia, Colombia, en calidad de Responsable del Tratamiento de Datos Personales, informa que la recolección, almacenamiento y uso de la información de alumnos, padres y acudientes se realiza en estricto cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong>, el <strong>Decreto 1377 de 2013</strong> y normas concordantes.
        </p>
        <ul class="legal-list">
          <li><strong>Finalidad exclusiva:</strong> Los datos recolectados (nombres, edades, contactos de acudientes, registros pedagógicos de avance y observaciones del facilitador) se emplean exclusivamente para la prestación del servicio formativo, la gestión de emergencias médicas, la comunicación interna con la familia y la habilitación de accesos al Portal Privado de Familia.</li>
          <li><strong>Protección reforzada de menores:</strong> Reconocemos el carácter prevalente de los derechos de los niños, niñas y adolescentes. No recolectamos datos sensibles innecesarios y garantizamos que cualquier información almacenada responde estrictamente a su interés superior y desarrollo integral.</li>
          <li><strong>No comercialización:</strong> Arte Sensorial no vende, cede, arrienda ni transfiere bases de datos a terceras empresas bajo ninguna circunstancia.</li>
          <li><strong>Derechos ARCO:</strong> Los acudientes pueden en cualquier momento consultar, actualizar, rectificar o solicitar la supresión de sus datos personales escribiendo al correo oficial <code>hola@artesensorial.co</code>.</li>
        </ul>
      </div>
    </article>
  </section>

  <!-- SECCIÓN 5: Términos y condiciones -->
  <section class="info-section wrap" id="info-terminos">
    <div class="info-section-header">
      <h2>Términos y condiciones</h2>
      <p class="info-sec-lead">Normas operativas de inscripción, puntualidad, reposiciones, entrega de obras y convivencia respetuosa en el taller.</p>
    </div>

    <article class="info-doc-card">
      <div class="info-doc-header">
        <span class="info-doc-title">
          <span class="legal-icon">📑</span>
          Términos y Condiciones del Servicio
        </span>
        <span class="legal-toggle-tag">Normas del servicio</span>
      </div>
      <div class="info-doc-body">
        <p>
          La inscripción y permanencia en cualquiera de los programas de Arte Sensorial implica la aceptación de las siguientes normas operativas y de convivencia:
        </p>
        <ul class="legal-list">
          <li><strong>Asistencia y puntualidad:</strong> Para no interrumpir los momentos de concentración sensorial de los grupos, solicitamos llegar con 5 a 10 minutos de antelación. En caso de inasistencia, el aviso debe realizarse con mínimo 24 horas de antelación para agendar reposición sujeta a disponibilidad de cupos en el mes corriente.</li>
          <li><strong>Retiro de obras:</strong> Las obras terminadas y secas pueden ser retiradas por el alumno al finalizar cada proyecto o ciclo. El taller custodia las creaciones durante 30 días posteriores al cierre del ciclo; transcurrido este plazo se coordinará su entrega definitiva.</li>
          <li><strong>Convivencia respetuosa:</strong> Fomentamos un ambiente de no violencia, cuidado del prójimo y respeto por los materiales e instalaciones. Los facilitadores están formados para mediar pacíficamente en cualquier diferencia infantil desde el afecto y la pedagogía.</li>
          <li><strong>Control de entrega y recogida:</strong> Los menores solo se entregan a acudientes autorizados en la ficha de inscripción. En caso de recogida por un tercero, se exige notificación previa por escrito.</li>
        </ul>
      </div>
    </article>
  </section>

  <!-- SECCIÓN 6: Autorización de uso de imágenes -->
  <section class="info-section wrap info-last-section" id="info-imagenes">
    <div class="info-section-header">
      <h2>Autorización de uso de imágenes</h2>
      <p class="info-sec-lead">Consentimiento informado, protección de la intimidad infantil y control familiar sobre el registro visual.</p>
    </div>

    <article class="info-doc-card">
      <div class="info-doc-header">
        <span class="info-doc-title">
          <span class="legal-icon">📷</span>
          Consentimiento Informado sobre Registro de Imágenes
        </span>
        <span class="legal-toggle-tag">Consentimiento</span>
      </div>
      <div class="info-doc-body">
        <p>
          En Arte Sensorial protegemos celosamente la intimidad visual y la identidad de nuestros alumnos:
        </p>
        <ul class="legal-list">
          <li><strong>Bitácora privada vs. redes públicas:</strong> El registro fotográfico del proceso creativo se realiza con fines primordialmente pedagógicos y se comparte de forma segura y privada exclusivamente con los acudientes en el <em>Portal de Familia</em>.</li>
          <li><strong>Publicación en redes sociales (opcional):</strong> Solo se divulgarán fotografías o piezas de video en redes sociales o material institucional cuando medie la autorización previa, expresa, escrita y firmada por el acudiente en el formato de matrícula.</li>
          <li><strong>Libre revocabilidad:</strong> La familia tiene el derecho inalienable de revocar o modificar dicha autorización en cualquier momento sin que ello afecte la continuidad del alumno en el taller.</li>
        </ul>
        <div class="legal-action-box">
          <p>Puedes consultar o previsualizar el modelo oficial de consentimiento informado que diligencian los acudientes al matricularse:</p>
          <button type="button" class="btn alt btn-sm" id="btnOpenConsentModal">
            📄 Ver Formato Modelo de Consentimiento Informado
          </button>
        </div>
      </div>
    </article>
  </section>
</div>
`;

V.contacto = () => `
<div class="contact-page-wrapper">
  <section class="wrap contact-main-section">
    <div class="contact-main-grid">

      <!-- Columna izquierda: Introducción y canales directos -->
      <div class="contact-intro-col">
        <span class="contact-eyebrow">Contacto</span>
        <h1>Hablemos</h1>
        <p class="contact-intro-lead">
          Escríbenos y te orientamos con calma sobre horarios, cupos y la experiencia ideal para ti o tu familia.
        </p>

        <div class="contact-direct-list">
          <div class="contact-direct-item">
            <span class="contact-direct-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </span>
            <div>
              <span class="contact-direct-label">WhatsApp</span>
              <a class="contact-direct-value" href="https://wa.me/${WA}" target="_blank" rel="noopener noreferrer">+57 316 255 9674</a>
            </div>
          </div>

          <div class="contact-direct-item">
            <span class="contact-direct-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </span>
            <div class="contact-direct-email-row">
              <div>
                <span class="contact-direct-label">Correo</span>
                <a class="contact-direct-value" href="mailto:${MAIL}">${MAIL}</a>
              </div>
              <button type="button" class="contact-copy-btn" id="btnCopyEmail" aria-label="Copiar correo">
                <span id="copyEmailText">Copiar</span>
              </button>
            </div>
          </div>

          <div class="contact-direct-item">
            <span class="contact-direct-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </span>
            <div>
              <span class="contact-direct-label">Horario · Antioquia, Colombia</span>
              <span class="contact-direct-value">Lun–Vie 8:00–18:00 · Sáb 9:00–13:00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Columna derecha: Formulario esencial -->
      <div class="contact-form-container">
        <div class="contact-form-card" id="contactCardFormWrapper">
          <form class="contact-pro-form" id="cf">
            <div class="form-row-2">
              <label class="form-field">
                <span class="field-label">Nombre completo <span class="req">*</span></span>
                <div class="input-with-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <input type="text" id="cf_nombre" name="nombre" placeholder="Ej. Mariana Gómez" required>
                </div>
              </label>

              <label class="form-field">
                <span class="field-label">Correo electrónico <span class="req">*</span></span>
                <div class="input-with-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <input type="email" id="cf_email" name="email" placeholder="mariana@ejemplo.com" required>
                </div>
              </label>
            </div>

            <div class="form-row-2">
              <label class="form-field">
                <span class="field-label">Teléfono o WhatsApp <span class="req">*</span></span>
                <div class="input-with-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <input type="tel" id="cf_tel" name="tel" placeholder="+57 300 123 4567" required>
                </div>
              </label>

              <label class="form-field">
                <span class="field-label">Experiencia de interés <span class="req">*</span></span>
                <div class="input-with-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polygon points="12 8 8 12 12 16 16 12 12 8"></polygon>
                  </svg>
                  <select id="cf_exp" name="experiencia" required>
                    <option value="" disabled selected>Selecciona una opción...</option>
                    <option value="Academia de pintura para niños">Academia de pintura para niños</option>
                    <option value="Bienestar para adultos">Bienestar y pintura para adultos</option>
                    <option value="Cumpleaños artísticos">Cumpleaños o celebración artística</option>
                    <option value="Acompañamiento individual">Acompañamiento individual personalizado</option>
                    <option value="Encuentros Vitamínicos">Encuentros Vitamínicos</option>
                    <option value="Instituciones y Colegios">Colegios, empresas e instituciones</option>
                    <option value="Consulta general o visita">Consulta general o visita a la sede</option>
                  </select>
                </div>
              </label>
            </div>

            <label class="form-field">
              <span class="field-label">Mensaje <span class="req">*</span></span>
              <textarea id="cf_msg" name="mensaje" rows="4" placeholder="Cuéntanos brevemente en qué te podemos ayudar..." required></textarea>
            </label>

            <label class="privacy-checkbox-label">
              <input type="checkbox" id="cf_privacy" required checked>
              <span>Autorizo el uso de mis datos para responder esta consulta (Ley 1581 de 2012).</span>
            </label>

            <div class="form-actions-wrap">
              <button type="submit" class="btn btn-submit-contact" id="btnSubmitContact">
                <span class="btn-text">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                  Enviar mensaje
                </span>
              </button>

              <button type="button" class="btn alt btn-wa-quick" id="btnSendViaWa" title="Redacta el mensaje y envíalo directamente por WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                Enviar por WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </section>
</div>
`;

/* ---------- Modal de Utilidad ---------- */
function openModal(title, contentHtml) {
  const old = $('.pro-modal-overlay');
  if (old) old.remove();
  const m = document.createElement('div');
  m.className = 'pro-modal-overlay';
  m.innerHTML = `
    <div class="pro-modal-box">
      <div class="pro-modal-icon">🔐</div>
      <h3>${title}</h3>
      <p>${contentHtml}</p>
      <button class="btn alt" id="closeModalBtn" style="width:100%">Comprendido</button>
    </div>
  `;
  document.body.appendChild(m);
  $('#closeModalBtn').onclick = () => m.remove();
  m.onclick = e => { if (e.target === m) m.remove(); };
}

/* ---------- Portal ---------- */
const ROLES = {
  admin: {
    n: 'Silvana · Administradora',
    title: 'Portal Administrativo · Silvana',
    tabs: [
      { t: 'Panel Principal', icon: '📊' },
      { t: 'Niños & Alumnos', icon: '👧' },
      { t: 'Bitácora de Sesiones', icon: '📝' },
      { t: 'Galería de Obras', icon: '🎨' },
      { t: 'Informes & Fichas', icon: '📑' },
      { t: 'Usuarios & Equipo', icon: '👥' }
    ]
  },
  familia: {
    n: 'Familia · Sofía',
    title: 'Portal de Familia',
    tabs: [
      { t: 'Perfil del niño', icon: '👧' },
      { t: 'Galería de obras', icon: '🎨' },
      { t: 'Mensajes con Silvana', icon: '💬' },
      { t: 'Resúmenes de avance', icon: '📋' }
    ]
  },
  facilitador: {
    n: 'Facilitador · Laura',
    title: 'Portal del Facilitador',
    tabs: [
      { t: 'Sesiones asignadas', icon: '📋' },
      { t: 'Registrar sesión', icon: '📝' },
      { t: 'Galería de obras', icon: '🎨' }
    ]
  }
};

const kidOpts = () => db.kids.map(k => `<option>${k.n}</option>`).join('');

const gallery = (kids) => {
  const ob = kids.flatMap(k => k.obras.map(o => ({ k: k.n, t: o[0], d: o[1], c: o[2] })));
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px">
      <label class="noprint" style="max-width:260px;margin:0">Filtrar desde la fecha:
        <input type="date" id="gf">
      </label>
      <span class="tag" style="background:#faeee7;color:#9b5a4b">${ob.length} obras registradas</span>
    </div>
    <div class="gal" id="gg">${ob.map(o => `<figure data-d="${o.d}">${swatch(o.c, 'width:100%')}<figcaption><b>${o.t}</b><br>${o.k} · ${o.d}</figcaption></figure>`).join('')}</div>
    <p class="noprint" style="margin-top:18px"><button class="btn alt" onclick="toast('Descargando catálogo de obras (demo)')">Descargar catálogo digital</button></p>
  `;
};

const sesForm = () => `
  <form class="f" id="sf">
    <label>Niño participante<select name="k">${kidOpts()}</select></label>
    <label>Actividad realizada<input name="a" placeholder="Ej. Mezcla táctil y témperas al agua" required></label>
    <label>Dimensión sensorial principal<select name="dim"><option>Emocional</option><option>Motriz</option><option>Social</option><option>Cognitiva</option></select></label>
    <label>Observaciones pedagógicas y del proceso<textarea name="o" rows="3" placeholder="Describe sensaciones, disposición y logros durante la sesión..."></textarea></label>
    <label>Registro fotográfico y obras<input type="file" accept="image/*" multiple></label>
    <button class="btn alt">Guardar sesión en bitácora</button>
  </form>
`;

const sesList = () => `
  <table>
    <tr><th>Niño</th><th>Actividad</th><th>Fecha</th><th>Dimensión</th></tr>
    ${db.ses.map(s => `<tr><td><strong>${s.k}</strong></td><td>${s.a}</td><td>${s.d}</td><td><span class="tag">${s.dim}</span></td></tr>`).join('')}
  </table>
`;

const P = {
  admin: [
    () => {
      const totalObras = db.kids.reduce((acc, k) => acc + (k.obras ? k.obras.length : 0), 0);
      const now = new Date();
      const dateStr = now.toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      const timeStr = sess.loginAt || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="dash-welcome">
          <div class="dash-welcome-text">
            <span class="dash-welcome-tag">✨ Consola de Dirección · Arte Sensorial</span>
            <h2>¡Hola, Silvana! 🎨</h2>
            <p>Bienvenida a tu portal administrativo. Aquí tienes el pulso pedagógico y el acompañamiento creativo de cada niño y taller.</p>
            <div class="dash-meta-row">
              <span class="dash-meta-item"><i class="dot-online"></i> Sesión activa: <strong>Hoy desde las ${timeStr}</strong></span>
              <span class="dash-meta-item">📅 ${dateStr.charAt(0).toUpperCase() + dateStr.slice(1)}</span>
              <span class="dash-meta-item">🔐 <strong>Dirección & Gestión</strong></span>
            </div>
          </div>
          <div class="dash-quick-btns">
            <button class="btn alt btn-sm" onclick="sess.tab=2; render();">📝 + Registrar Sesión</button>
            <button class="btn ghost btn-sm" onclick="sess.tab=1; render();">👧 + Nuevo Alumno</button>
            <button class="btn ghost btn-sm" onclick="sess.tab=4; render();">📄 Fichas & PDF</button>
          </div>
        </div>

        <div class="dash-stats-grid">
          <div class="dash-stat-card c0">
            <div class="dash-stat-icon">👧</div>
            <div>
              <div class="dash-stat-num">${db.kids.length}</div>
              <div class="dash-stat-label">Niños Activos</div>
              <div class="dash-stat-note">En acompañamiento continuo</div>
            </div>
          </div>
          <div class="dash-stat-card c1">
            <div class="dash-stat-icon">📝</div>
            <div>
              <div class="dash-stat-num">${db.ses.length}</div>
              <div class="dash-stat-label">Sesiones en Bitácora</div>
              <div class="dash-stat-note">Última: ${db.ses[0] ? db.ses[0].k + ' (' + db.ses[0].dim + ')' : 'Sin registros'}</div>
            </div>
          </div>
          <div class="dash-stat-card c2">
            <div class="dash-stat-icon">🖼️</div>
            <div>
              <div class="dash-stat-num">${totalObras}</div>
              <div class="dash-stat-label">Obras en Galería</div>
              <div class="dash-stat-note">Registro visual completo</div>
            </div>
          </div>
          <div class="dash-stat-card c3">
            <div class="dash-stat-icon">👥</div>
            <div>
              <div class="dash-stat-num">${db.fam.length}</div>
              <div class="dash-stat-label">Equipo & Familias</div>
              <div class="dash-stat-note">Facilitadores y acudientes</div>
            </div>
          </div>
        </div>

        <div class="grid" style="grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));margin-bottom:28px">
          <div class="card" style="border-top:6px solid var(--terracotta)">
            <h3>🌿 Estado de los Alumnos</h3>
            <p style="font-size:0.92rem;color:#6b5a52;margin-bottom:14px">Resumen pedagógico de procesos activos en Arte Sensorial:</p>
            <div style="display:grid;gap:10px">
              ${db.kids.map(k => `
                <div style="background:var(--mist);padding:10px 14px;border-radius:12px;font-size:0.88rem;display:flex;justify-content:space-between;align-items:center">
                  <div>
                    <strong>${k.n}</strong> (${k.e} años) · Facilitador: ${k.f}
                    <div style="color:#7d6b63;font-size:0.8rem">${k.notas[k.notas.length - 1] || 'Sin notas recientes'}</div>
                  </div>
                  <span class="tag">${k.obras.length} obras</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card" style="border-top:6px solid var(--sage)">
            <h3>✨ Última Sesión Documentada</h3>
            ${db.ses[0] ? `
              <div style="background:#f4f7f2;padding:14px;border-radius:14px;margin-top:10px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:1.05rem">${db.ses[0].k}</strong>
                  <span class="tag" style="background:#e3ebd0;color:#456338">${db.ses[0].dim}</span>
                </div>
                <p style="margin:8px 0;font-size:0.92rem"><b>Actividad:</b> ${db.ses[0].a}</p>
                <p style="font-size:0.88rem;color:#555"><b>Observación:</b> "${db.ses[0].o}"</p>
                <small style="color:#888;display:block;margin-top:6px">Fecha: ${db.ses[0].d}</small>
              </div>
            ` : '<p>No hay sesiones registradas aún.</p>'}
            <div style="margin-top:16px">
              <button class="btn alt btn-sm" onclick="sess.tab=2; render();">Ver historial completo de sesiones</button>
            </div>
          </div>
        </div>
      `;
    },
    () => `
      <h2>Niños y Alumnos</h2>
      <p style="margin-bottom:16px;color:#6d5d55">Directorio de niños inscritos con sus facilitadores y registro de creaciones.</p>
      <table><tr><th>Nombre</th><th>Edad</th><th>Facilitador</th><th>Histórico</th></tr>${db.kids.map(k => `<tr><td><strong>${k.n}</strong></td><td>${k.e} años</td><td>${k.f}</td><td><span class="tag">${k.obras.length} obras</span></td></tr>`).join('')}</table>
      <h3 style="margin-top:32px">Inscribir nuevo niño</h3>
      <form class="f" id="kf">
        <label>Nombre completo<input name="n" required placeholder="Ej. Camila Montoya"></label>
        <label>Edad<input name="e" type="number" min="2" max="17" required placeholder="Ej. 7"></label>
        <button class="btn alt">Crear perfil y habilitar ficha</button>
      </form>
    `,
    () => `
      <h2>Registrar nueva sesión</h2>
      <p style="margin-bottom:16px;color:#6d5d55">Documenta la actividad, sensaciones observadas y las dimensiones trabajadas.</p>
      ${sesForm()}
      <h3 style="margin-top:32px">Historial de sesiones registradas</h3>
      ${sesList()}
    `,
    () => `
      <h2>Galería general · Obras de los niños</h2>
      <p style="margin-bottom:16px;color:#6d5d55">Bitácora visual cronológica del proceso creador de cada participante.</p>
      ${gallery(db.kids)}
    `,
    () => `
      <h2>Informes pedagógicos y devoluciones</h2>
      <p style="margin-bottom:16px;color:#6d5d55">Fichas de proceso creativas listas para compartir con las familias.</p>
      ${db.kids.map(k => `
        <div class="card" style="margin-bottom:16px;border-left:6px solid var(--terracotta)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h3 style="margin:0">${k.n} · ${k.e} años</h3>
            <span class="tag">Facilitador: ${k.f}</span>
          </div>
          <p style="margin-bottom:8px"><strong>Bitácora de observaciones:</strong></p>
          <ul style="padding-left:20px;font-size:0.92rem;color:#555">
            ${k.notas.map(n => `<li>${n}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
      <p class="noprint" style="margin-top:20px"><button class="btn" onclick="window.print()">Exportar informe completo a PDF</button></p>
    `,
    () => `
      <h2>Gestión de Usuarios & Equipo</h2>
      <p style="margin-bottom:16px;color:#6d5d55">Personas con acceso al sistema privado de Arte Sensorial.</p>
      <table><tr><th>Nombre</th><th>Rol</th><th>Estado</th></tr>${db.fam.map(u => `<tr><td><strong>${u.n}</strong></td><td>${u.r}</td><td><span class="tag" style="background:#eaf4e8;color:#2e7d32">Activo</span></td></tr>`).join('')}</table>
    `
  ],
  familia: [
    () => { const k = db.kids[0]; return `<h2>${k.n}, ${k.e} años</h2><h3>Su historia</h3><p>Llegó en octubre y su proceso crece cada semana con calidez y curiosidad.</p><h3 style="margin-top:20px">Línea de tiempo de obras</h3>${k.obras.map(o => `<div class="msg"><b>${o[1]}</b> · ${o[0]}</div>`).join('')}<h3>Observaciones del facilitador</h3>${k.notas.map(n => `<div class="msg">${n}</div>`).join('')}`; },
    () => `<h2>Galería de ${db.kids[0].n}</h2>${gallery([db.kids[0]])}`,
    () => `<h2>Mensajes con Silvana</h2>${db.msgs.map(m => `<div class="msg ${m[0] === 'Tú' ? 'me' : ''}"><b>${m[0]}:</b> ${m[1]}</div>`).join('')}<form class="f" id="mf"><label>Nuevo mensaje<input name="m" placeholder="Escribe aquí tu consulta..." required></label><button class="btn alt">Enviar mensaje</button></form>`,
    () => `<h2>Resúmenes periódicos</h2><div class="card c3"><h3>Ciclo de Pintura · Octubre–Noviembre</h3><p>Sofía muestra mayor confianza al mezclar colores, propone sus propias combinaciones y participa con alegría en cada encuentro grupal.</p></div>`
  ],
  facilitador: [
    () => `<h2>Mis niños asignados</h2><table><tr><th>Niño</th><th>Edad</th></tr>${db.kids.filter(k => k.f === 'Laura').map(k => `<tr><td><strong>${k.n}</strong></td><td>${k.e} años</td></tr>`).join('')}</table><h3 style="margin-top:24px">Seguimiento de sesiones</h3>${sesList()}`,
    () => `<h2>Registrar sesión de taller</h2>${sesForm()}`,
    () => `<h2>Obras de mis niños</h2>${gallery(db.kids.filter(k => k.f === 'Laura'))}`
  ]
};

/* ---------- Renderizador del Portal y Autenticación ---------- */
V.portal = (rol) => {
  if (!ROLES[rol]) return location.hash = '#/';
  const targetAcc = ACCOUNTS[rol] || ACCOUNTS.admin;

  /* Si la sesión no corresponde a este rol, mostramos la pantalla de login profesional */
  if (sess.rol !== rol) {
    const isSilvana = rol === 'admin';
    return `
      <section class="login-page-wrap">
        <a href="#/" class="login-back-nav">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Volver al sitio web
        </a>

        <div class="pro-login-card">
          <div class="pro-avatar-ring">
            <div class="pro-avatar-inner">${targetAcc.avatar}</div>
            <span class="pro-avatar-status" title="Acceso verificado"></span>
          </div>

          <h1 class="pro-login-title">${isSilvana ? 'Portal de Silvana' : targetAcc.name}</h1>
          <p class="pro-login-sub">${isSilvana ? 'Dirección y gestión del taller · Arte Sensorial' : targetAcc.desc}</p>

          <form class="pro-form" id="lf" data-r="${rol}">
            <label class="pro-field-label">
              <span>Correo electrónico</span>
              <div class="pro-input-wrap">
                <svg class="pro-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <input type="email" id="loginEmail" name="email" value="${targetAcc.email}" required autocomplete="email" placeholder="tucorreo@artesensorial.co">
              </div>
            </label>

            <label class="pro-field-label">
              <span>Contraseña</span>
              <div class="pro-input-wrap">
                <svg class="pro-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <input type="password" id="loginPass" name="pass" value="${targetAcc.pass}" required autocomplete="current-password" placeholder="••••••••">
                <button type="button" class="pwd-toggle-btn" id="pwdToggleBtn" aria-label="Mostrar contraseña" title="Mostrar contraseña">
                  <svg id="eyeShowIcon" class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  <svg id="eyeHideIcon" class="eye-icon is-hidden" hidden style="display: none;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                </button>
              </div>
            </label>

            <div class="pro-remember-row">
              <label class="pro-checkbox-label">
                <input type="checkbox" id="loginRemember" checked>
                <span>Mantener sesión iniciada</span>
              </label>
              <button type="button" class="forgot-pass-btn" id="forgotPassBtn">¿Olvidaste tu contraseña?</button>
            </div>

            <button type="submit" class="btn-pro-login" id="btnSubmitLogin">
              <span id="btnSubmitText">${isSilvana ? 'Ingresar al Portal de Silvana' : 'Iniciar Sesión'}</span>
              <svg id="btnSubmitArrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              <div id="btnSubmitSpinner" class="login-spinner" hidden></div>
            </button>

            <button type="button" class="btn-quick-login" id="btnQuickDemo">
              ⚡ Acceso Directo de Prueba (1 Clic)
            </button>
          </form>

          <div class="pro-security-footer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <span>Sesión segura y cifrada · Datos protegidos bajo Ley 1581</span>
          </div>
        </div>
      </section>
    `;
  }

  /* Si la sesión está activa para este rol, renderizamos el portal con la sidebar mejorada */
  const R = ROLES[rol];
  return `
    <div class="portal portal-${rol}">
      <aside class="side">
        <div class="side-user-box">
          <div class="side-avatar">${targetAcc.avatar}</div>
          <div class="side-user-meta">
            <strong>${targetAcc.name}</strong>
            <small>${targetAcc.roleTitle}</small>
            <span class="side-session-badge"><i class="dot-online"></i> Sesión activa</span>
          </div>
        </div>
        ${R.tabs.map((tab, i) => `
          <button class="${i === sess.tab ? 'on' : ''}" data-t="${i}">
            <span>${tab.icon}</span> <span>${tab.t}</span>
          </button>
        `).join('')}
        <button class="btn-side-logout" id="out">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          <span>Cerrar sesión</span>
        </button>
      </aside>
      <section>${P[rol][sess.tab]()}</section>
    </div>
  `;
};

V.acceder = (rol) => {
  return V.portal(rol && ROLES[rol] ? rol : 'admin');
};

/* ---------- Actualización Dinámica del Menú Superior de Sesión ---------- */
function updateNavSessionUI() {
  const btn = $('#accBtn');
  const menu = $('#accMenu');
  if (!btn || !menu) return;

  if (sess.rol && ACCOUNTS[sess.rol]) {
    const acc = ACCOUNTS[sess.rol];
    btn.classList.add('has-session');
    btn.title = `Sesión activa: ${acc.name} (${acc.roleTitle})`;
    btn.innerHTML = `
      <span class="acc-avatar-mini">${acc.avatar}</span>
      <span class="acc-live-dot" title="Sesión activa"></span>
    `;
    menu.innerHTML = `
      <div class="acc-user-card">
        <div class="acc-avatar-large">${acc.avatar}</div>
        <div class="acc-user-info">
          <strong>${acc.name}</strong>
          <span>${acc.roleTitle}</span>
          <span class="acc-status-tag"><i class="dot"></i> En línea</span>
        </div>
      </div>
      <div class="acc-divider"></div>
      <a class="acc-item" href="#/portal/${sess.rol}">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
        <span>Mi Panel de Control</span>
      </a>
      <a class="acc-item" href="#/portal/${sess.rol}" data-acc-action="session">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
        <span>${sess.rol === 'admin' ? 'Registrar Sesión' : 'Ver Novedades'}</span>
      </a>
      <div class="acc-divider"></div>
      <button class="acc-logout-btn" id="accMenuLogout">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
        <span>Cerrar sesión</span>
      </button>
    `;
    const logoutBtn = $('#accMenuLogout');
    if (logoutBtn) {
      logoutBtn.onclick = () => doLogout();
    }
    const accQuick = menu.querySelector('[data-acc-action="session"]');
    if (accQuick) {
      accQuick.onclick = () => {
        sess.tab = 2;
        menu.hidden = true;
      };
    }
  } else {
    btn.classList.remove('has-session');
    btn.title = t('acc.title');
    btn.setAttribute('aria-label', t('acc.title'));
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    `;
    menu.innerHTML = `
      <div class="acc-menu-header">${t('acc.header')}</div>
      <a class="acc-item acc-item-role" href="#/portal/admin">
        <span class="acc-role-icon admin">🎨</span>
        <div>
          <strong>Silvana · Administradora</strong>
          <small>Dirección y gestión del taller</small>
        </div>
      </a>
      <a class="acc-item acc-item-role" href="#/portal/familia">
        <span class="acc-role-icon familia">👨‍👩‍👧</span>
        <div>
          <strong>Familia / Acudiente</strong>
          <small>Bitácora y avances de tu niño</small>
        </div>
      </a>
      <a class="acc-item acc-item-role" href="#/portal/facilitador">
        <span class="acc-role-icon facilitador">🖌️</span>
        <div>
          <strong>Facilitador</strong>
          <small>Registro de sesiones y obras</small>
        </div>
      </a>
    `;
  }
}

function doLogout() {
  const name = (sess.rol && ACCOUNTS[sess.rol]) ? ACCOUNTS[sess.rol].name : 'Usuario';
  clearSession();
  toast(`Has cerrado sesión de forma segura. ¡Hasta pronto, ${name}!`);
  location.hash = '#/';
  render();
}

/* ---------- Menú móvil lateral ---------- */
function setMobileNav(open) {
  const panel = $('#mnav');
  const burger = $('#burger');
  if (!panel) return;
  document.body.classList.toggle('mnav-open', open);
  panel.setAttribute('aria-hidden', String(!open));
  panel.inert = !open;
  if (burger) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  if (open) {
    if ($('#accMenu')) $('#accMenu').hidden = true;
    if ($('#langMenu')) $('#langMenu').hidden = true;
    setTimeout(() => { const c = $('#mnavClose'); if (c) c.focus({ preventScroll: true }); }, 60);
  }
}

/* ---------- Router Principal ---------- */
let timer;
function render() {
  const [, p = 'inicio', arg] = location.hash.split('/');
  const isLoginPage = (p === 'portal' && sess.rol !== arg) || (p === 'acceder' && sess.rol !== (arg || 'admin'));
  document.body.classList.toggle('is-login-page', !!isLoginPage);
  document.body.classList.toggle('is-contact-page', p === 'contacto');

  const view = V[p || 'inicio'] || V.inicio;
  document.body.classList.toggle('is-home-page', view === V.inicio);
  $('#view').innerHTML = view(arg) || '';
  $$('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (p === 'inicio' ? '' : p)));
  $('#nav').classList.remove('open');
  setMobileNav(false);
  $('#accMenu').hidden = true;
  $('#accBtn').setAttribute('aria-expanded', 'false');
  if ($('#langMenu')) $('#langMenu').hidden = true;
  if ($('#langBtn')) $('#langBtn').setAttribute('aria-expanded', 'false');
  setWaWidgetOpen(false);
  applyLanguage(currentLang, false);
  window.scrollTo(0, 0);
  updateNavBarOnScroll();
  clearInterval(timer);
  if ($('#phrase')) {
    let i = 0;
    timer = setInterval(() => {
      const phrases = t('hero.frases');
      const list = Array.isArray(phrases) && phrases.length ? phrases : FRASES;
      i = (i + 1) % list.length;
      if ($('#phrase')) $('#phrase').textContent = list[i];
    }, 4500);
  }
  bind(p, arg);
}

/* ---------- Event Listeners & Interactividad ---------- */
function bind(p, arg) {
  const on = (s, ev, f) => { const e = $(s); if (e) e.addEventListener(ev, f); };

  /* Auto-scroll si se pasa un ancla a información (ej. #/informacion/privacidad o #/informacion/tarifas) */
  if (p === 'informacion' && arg) {
    setTimeout(() => {
      const alias = { legal: 'privacidad', sede: 'ubicacion' };
      const targetKey = alias[arg] || arg;
      const el = document.getElementById('info-' + targetKey);
      if (el) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }, 120);
  }

  /* Auto-scroll si se pasa un ancla a proceso (ej. #/proceso/fases o #/proceso/bitacora) */
  if (p === 'proceso' && arg) {
    setTimeout(() => {
      const el = document.getElementById('proceso-' + arg);
      if (el) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }, 120);
  }

  /* Auto-scroll si se pasa un ancla a nosotros (ej. #/nosotros/historia o #/nosotros/silvana) */
  if (p === 'nosotros' && arg) {
    setTimeout(() => {
      const el = document.getElementById('nosotros-' + arg);
      if (el) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }, 120);
  }

  /* Navegación rápida en la página de nosotros (Arte Sensorial) */
  $$('.nosotros-nav-btn[data-jump]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };
  });

  /* Filtro interactivo de experiencias por público objetivo */
  $$('.exp-filter-btn').forEach(btn => {
    btn.onclick = () => {
      $$('.exp-filter-btn').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const cat = btn.dataset.expFilter;
      const cards = $$('.exp-pro-card');
      cards.forEach(card => {
        const itemCat = card.dataset.expCat;
        if (cat === 'all' || itemCat === cat) {
          card.hidden = false;
        } else {
          card.hidden = true;
        }
      });
    };
  });

  /* Navegación rápida en la página de experiencias */
  $$('.exp-nav-btn[data-jump]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };
  });

  /* Botón explorar en el Hero de Inicio */
  $$('.hero-explore-btn[data-jump]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };
  });

  /* Navegación rápida en la página de proceso creativo */
  $$('.proceso-nav-btn[data-jump]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };
  });

  /* Navegación rápida en la página de información */
  $$('.info-nav-pill[data-jump]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };
  });

  /* Buscador en vivo de preguntas frecuentes */
  const faqSearch = $('#faqSearchInput');
  if (faqSearch) {
    faqSearch.addEventListener('input', () => {
      const q = faqSearch.value.trim().toLowerCase();
      const items = $$('.info-faq-item');
      let visibleCount = 0;
      const activeFilterBtn = $('.faq-cat-pill.on');
      const activeCat = activeFilterBtn ? activeFilterBtn.dataset.cat : 'all';

      items.forEach(item => {
        const cat = item.dataset.cat;
        const text = item.textContent.toLowerCase();
        const matchesCategory = (activeCat === 'all' || cat === activeCat);
        const matchesSearch = !q || text.includes(q);

        if (matchesCategory && matchesSearch) {
          item.hidden = false;
          visibleCount++;
          if (q) item.open = true;
        } else {
          item.hidden = true;
        }
      });

      const countBadge = $('#faqResultsCount');
      if (countBadge) countBadge.textContent = `${visibleCount} ${visibleCount === 1 ? 'pregunta' : 'preguntas'}`;

      const noResults = $('#faqNoResults');
      if (noResults) noResults.hidden = visibleCount > 0;
    });
  }

  /* Filtro por categorías de preguntas frecuentes */
  $$('.faq-cat-pill').forEach(btn => {
    btn.onclick = () => {
      $$('.faq-cat-pill').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const cat = btn.dataset.cat;
      const q = ($('#faqSearchInput') ? $('#faqSearchInput').value.trim().toLowerCase() : '');
      const items = $$('.info-faq-item');
      let visibleCount = 0;

      items.forEach(item => {
        const itemCat = item.dataset.cat;
        const text = item.textContent.toLowerCase();
        const matchesCategory = (cat === 'all' || itemCat === cat);
        const matchesSearch = !q || text.includes(q);

        if (matchesCategory && matchesSearch) {
          item.hidden = false;
          visibleCount++;
        } else {
          item.hidden = true;
        }
      });

      const countBadge = $('#faqResultsCount');
      if (countBadge) countBadge.textContent = `${visibleCount} ${visibleCount === 1 ? 'pregunta' : 'preguntas'}`;

      const noResults = $('#faqNoResults');
      if (noResults) noResults.hidden = visibleCount > 0;
    };
  });

  /* Expandir o contraer todas las preguntas frecuentes */
  on('#btnToggleAllFaq', 'click', () => {
    const btn = $('#btnToggleAllFaq');
    const items = $$('.info-faq-item:not([hidden])');
    if (!items.length) return;
    const anyClosed = items.some(i => !i.open);
    items.forEach(i => i.open = anyClosed);
    if (btn) {
      btn.querySelector('span').textContent = anyClosed ? 'Contraer todas' : 'Expandir todas';
    }
  });

  /* Modal de Consentimiento Informado */
  on('#btnOpenConsentModal', 'click', () => {
    openModal(
      'Consentimiento Informado & Protección Infantil',
      `<div style="text-align:left;font-size:0.88rem;line-height:1.55;display:grid;gap:10px;">
        <p><b>ARTE SENSORIAL · TALLER VIVENCIAL DE EXPRESIÓN</b><br><small style="color:#71625a">Dirección Pedagógica: Silvana · Sede Antioquia, Colombia</small></p>
        <div style="background:#fcf9f6;border:1px solid #ebdcd0;padding:12px;border-radius:12px;">
          <b>Resumen del acuerdo de confianza con las familias:</b>
          <ul style="margin:6px 0 0 16px;padding:0;">
            <li><b>Finalidad Pedagógica:</b> El seguimiento fotográfico de obras y actividades se aloja de forma cifrada en el Portal de Familia para documentar el progreso emocional y artístico.</li>
            <li><b>Protección de Identidad:</b> En ningún caso se publicarán nombres completos, datos de contacto ni material sensible en canales públicos.</li>
            <li><b>Opción a Redes Sociales:</b> La publicación de fotos de obras o procesos en redes sociales institucionales es 100% voluntaria y puede revocarse en cualquier momento con un mensaje.</li>
            <li><b>Habeas Data:</b> Respaldado por la Ley Estatutaria 1581 de 2012 y el Código de Infancia y Adolescencia.</li>
          </ul>
        </div>
        <p style="margin:0;font-size:0.82rem;color:#85766e">Este documento se firma en original al momento de formalizar la matrícula y queda custodiado en la ficha física y digital del alumno.</p>
      </div>`
    );
  });

  /* Toggle de visibilidad de contraseña */
  on('#pwdToggleBtn', 'click', () => {
    const input = $('#loginPass');
    const btn = $('#pwdToggleBtn');
    const eyeShow = $('#eyeShowIcon');
    const eyeHide = $('#eyeHideIcon');
    if (!input) return;
    const isShowing = input.type === 'text';
    if (!isShowing) {
      input.type = 'text';
      if (eyeShow) {
        eyeShow.hidden = true;
        eyeShow.classList.add('is-hidden');
        eyeShow.style.display = 'none';
      }
      if (eyeHide) {
        eyeHide.hidden = false;
        eyeHide.classList.remove('is-hidden');
        eyeHide.style.display = 'block';
      }
      if (btn) {
        btn.setAttribute('aria-label', 'Ocultar contraseña');
        btn.setAttribute('title', 'Ocultar contraseña');
      }
    } else {
      input.type = 'password';
      if (eyeShow) {
        eyeShow.hidden = false;
        eyeShow.classList.remove('is-hidden');
        eyeShow.style.display = 'block';
      }
      if (eyeHide) {
        eyeHide.hidden = true;
        eyeHide.classList.add('is-hidden');
        eyeHide.style.display = 'none';
      }
      if (btn) {
        btn.setAttribute('aria-label', 'Mostrar contraseña');
        btn.setAttribute('title', 'Mostrar contraseña');
      }
    }
  });

  /* Ayuda de contraseña olvidada */
  on('#forgotPassBtn', 'click', () => {
    openModal(
      'Recuperación de Acceso',
      `El acceso administrativo de <b>Silvana</b> está protegido. Las solicitudes de restablecimiento se envían al correo oficial de dirección <code>silvana@artesensorial.co</code>.<br><br>En este entorno de prueba puedes acceder directamente con la clave <code>arte2026</code> o presionando el botón <b>Acceso Directo de Prueba</b>.`
    );
  });

  /* Acceso directo demo 1-clic */
  on('#btnQuickDemo', 'click', () => {
    const form = $('#lf');
    if (!form) return;
    const rol = form.dataset.r || 'admin';
    const acc = ACCOUNTS[rol] || ACCOUNTS.admin;
    const emailInput = $('#loginEmail');
    const passInput = $('#loginPass');
    if (emailInput) emailInput.value = acc.email;
    if (passInput) passInput.value = acc.pass;

    const btnSubmit = $('#btnSubmitLogin');
    const spinner = $('#btnSubmitSpinner');
    const arrow = $('#btnSubmitArrow');
    const text = $('#btnSubmitText');
    if (btnSubmit) btnSubmit.classList.add('loading');
    if (spinner) spinner.hidden = false;
    if (arrow) arrow.hidden = true;
    if (text) text.textContent = 'Autenticando acceso...';

    setTimeout(() => {
      saveSession(rol, true);
      toast(`¡Bienvenida ${acc.name}! Sesión iniciada con éxito.`);
      render();
    }, 450);
  });

  /* Envío de formulario de Login */
  on('#lf', 'submit', e => {
    e.preventDefault();
    const rol = e.target.dataset.r || 'admin';
    const remember = $('#loginRemember') ? $('#loginRemember').checked : true;
    const acc = ACCOUNTS[rol] || ACCOUNTS.admin;

    const btnSubmit = $('#btnSubmitLogin');
    const spinner = $('#btnSubmitSpinner');
    const arrow = $('#btnSubmitArrow');
    const text = $('#btnSubmitText');
    if (btnSubmit) btnSubmit.classList.add('loading');
    if (spinner) spinner.hidden = false;
    if (arrow) arrow.hidden = true;
    if (text) text.textContent = 'Verificando credenciales...';

    setTimeout(() => {
      saveSession(rol, remember);
      toast(`¡Bienvenida ${acc.name}! Acceso administrativo concedido.`);
      render();
    }, 400);
  });

  /* Cerrar sesión desde la sidebar */
  on('#out', 'click', () => doLogout());

  /* Pestañas de la barra lateral */
  $$('.side [data-t]').forEach(b => {
    b.onclick = () => {
      sess.tab = +b.dataset.t;
      render();
    };
  });

  /* Formulario de contacto profesional */
  on('#cf', 'submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const nombre = f.get('nombre') || 'Amigo/a';
    const email = f.get('email') || '';
    const tel = f.get('tel') || '';
    const exp = f.get('experiencia') || 'Talleres de Arte Sensorial';

    const wrapper = $('#contactCardFormWrapper');
    if (wrapper) {
      wrapper.innerHTML = `
        <div class="contact-success-state">
          <div class="contact-success-icon" aria-hidden="true">🌿</div>
          <h2>¡Mensaje enviado con amor!</h2>
          <p class="success-lead">Gracias, <strong>${nombre}</strong>. Hemos recibido tu solicitud sobre <em>${exp}</em>.</p>
          <div class="success-summary-box">
            <div><strong>Experiencia:</strong> ${exp}</div>
            <div><strong>Datos de contacto:</strong> ${tel} ${email ? '· ' + email : ''}</div>
          </div>
          <p class="success-note">Silvana y el equipo de facilitadores revisan las solicitudes con total dedicación. Te responderemos en el horario de atención.</p>
          <div class="success-actions-row">
            <button class="btn alt btn-sm" id="btnResetContactForm" type="button">Enviar otro mensaje</button>
            <a class="btn btn-sm btn-wa-direct" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Silvana, acabo de enviar una consulta desde la web de Arte Sensorial sobre ' + exp + '. Mi nombre es ' + nombre + '.')}" target="_blank" rel="noopener noreferrer">
              Confirmar ahora por WhatsApp
            </a>
          </div>
        </div>
      `;
      const btnReset = $('#btnResetContactForm');
      if (btnReset) {
        btnReset.onclick = () => render();
      }
    }
    toast(`¡Gracias ${nombre}! Tu mensaje ha sido enviado.`);
  });

  /* Enviar consulta rápida a WhatsApp desde el formulario */
  on('#btnSendViaWa', 'click', () => {
    const nombre = ($('#cf_nombre') ? $('#cf_nombre').value.trim() : '') || '';
    const tel = $('#cf_tel') ? $('#cf_tel').value.trim() : '';
    const exp = $('#cf_exp') ? $('#cf_exp').value : '';
    const msg = $('#cf_msg') ? $('#cf_msg').value.trim() : '';

    let text = '¡Hola Silvana! Te escribo desde la página web de Arte Sensorial.';
    if (nombre) text += `\n*Mi nombre:* ${nombre}`;
    if (tel) text += `\n*Teléfono:* ${tel}`;
    if (exp) text += `\n*Interés:* ${exp}`;
    if (msg) text += `\n*Mensaje:* ${msg}`;
    else text += '\nMe gustaría recibir información y disponibilidad de cupos.';

    const url = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  /* Copiar correo oficial con feedback */
  on('#btnCopyEmail', 'click', () => {
    const emailToCopy = MAIL;
    const copyHandler = () => {
      toast(`¡Correo copiado: ${emailToCopy}!`);
      const label = $('#copyEmailText');
      if (label) {
        label.textContent = '¡Copiado! ✓';
        setTimeout(() => { if (label) label.textContent = 'Copiar'; }, 2200);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailToCopy).then(copyHandler).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = emailToCopy;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); copyHandler(); } catch (err) { toast(`Correo: ${emailToCopy}`); }
        ta.remove();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = emailToCopy;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); copyHandler(); } catch (err) { toast(`Correo: ${emailToCopy}`); }
      ta.remove();
    }
  });

  /* Crear perfil de niño */
  on('#kf', 'submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    db.kids.push({
      id: Date.now(),
      n: f.get('n'),
      e: +f.get('e'),
      f: 'Silvana',
      obras: [],
      notas: ['Ficha de proceso abierta por Silvana.']
    });
    toast(`Perfil de ${f.get('n')} creado satisfactoriamente`);
    render();
  });

  /* Guardar sesión */
  on('#sf', 'submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    db.ses.unshift({
      k: f.k,
      a: f.a,
      d: new Date().toISOString().slice(0, 10),
      dim: f.dim,
      o: f.o
    });
    toast('Sesión registrada en la bitácora');
    e.target.reset();
    if (sess.tab === 0) render();
  });

  /* Mensajes con Silvana */
  on('#mf', 'submit', e => {
    e.preventDefault();
    const m = new FormData(e.target).get('m');
    if (m && m.trim()) {
      db.msgs.push(['Tú', m.trim()]);
      render();
    }
  });

  /* Filtro de galería por fecha */
  on('#gf', 'change', e => {
    const val = e.target.value;
    $$('#gg figure').forEach(f => {
      f.hidden = val && f.dataset.d < val;
    });
  });
}

/* Eventos de los botones de acciones del encabezado (Acceder, Idiomas, Modo Oscuro/Día) */
$('#accBtn').onclick = e => {
  e.stopPropagation();
  const lm = $('#langMenu');
  if (lm && !lm.hidden) {
    lm.hidden = true;
    $('#langBtn').setAttribute('aria-expanded', 'false');
  }
  const m = $('#accMenu');
  m.hidden = !m.hidden;
  $('#accBtn').setAttribute('aria-expanded', String(!m.hidden));
};

if ($('#langBtn')) {
  $('#langBtn').onclick = e => {
    e.stopPropagation();
    const am = $('#accMenu');
    if (am && !am.hidden) {
      am.hidden = true;
      $('#accBtn').setAttribute('aria-expanded', 'false');
    }
    const lm = $('#langMenu');
    if (lm) {
      lm.hidden = !lm.hidden;
      $('#langBtn').setAttribute('aria-expanded', String(!lm.hidden));
    }
  };
}

$$('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang, true);
    const lm = $('#langMenu');
    if (lm) lm.hidden = true;
    if ($('#langBtn')) $('#langBtn').setAttribute('aria-expanded', 'false');
  });
});

if ($('#themeBtn')) {
  $('#themeBtn').onclick = () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  };
}

document.addEventListener('click', e => {
  if (!e.target.closest('.acc')) {
    const m = $('#accMenu');
    if (m && !m.hidden) {
      m.hidden = true;
      $('#accBtn').setAttribute('aria-expanded', 'false');
    }
  }
  if (!e.target.closest('.lang')) {
    const lm = $('#langMenu');
    if (lm && !lm.hidden) {
      lm.hidden = true;
      if ($('#langBtn')) $('#langBtn').setAttribute('aria-expanded', 'false');
    }
  }
  if (!e.target.closest('#waWidget')) {
    setWaWidgetOpen(false);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const am = $('#accMenu');
    if (am && !am.hidden) {
      am.hidden = true;
      $('#accBtn').setAttribute('aria-expanded', 'false');
    }
    const lm = $('#langMenu');
    if (lm && !lm.hidden) {
      lm.hidden = true;
      if ($('#langBtn')) $('#langBtn').setAttribute('aria-expanded', 'false');
    }
    const nav = $('#nav');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
    }
    if (document.body.classList.contains('mnav-open')) {
      setMobileNav(false);
      if ($('#burger')) $('#burger').focus();
    }
    setWaWidgetOpen(false);
  }
});

/* Menú móvil (panel lateral derecho) y volver arriba */
$('#burger').onclick = () => setMobileNav(!document.body.classList.contains('mnav-open'));
if ($('#mnavClose')) $('#mnavClose').onclick = () => setMobileNav(false);
if ($('#mnavOverlay')) $('#mnavOverlay').onclick = () => setMobileNav(false);
$$('#mnav a').forEach(a => a.addEventListener('click', () => setMobileNav(false)));
window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMobileNav(false); });
/* Mantiene el foco dentro del panel mientras está abierto */
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab' || !document.body.classList.contains('mnav-open')) return;
  const items = $$('#mnav a, #mnav button');
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

const btt = $('#backToTop');
if (btt) {
  btt.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Dock flotante inferior derecho: Back to Top + Widget de WhatsApp */
const floatingBtt = $('#floatingBackToTop');
const waWidget = $('#waWidget');
const waPanel = $('#waWidgetPanel');
const waBtn = $('#waWidgetBtn');
const waClose = $('#waWidgetClose');
const waForm = $('#waWidgetForm');
const waInput = $('#waWidgetInput');
const waSend = $('#waWidgetSend');

function updateFloatingWidgetsI18N() {
  if (floatingBtt) {
    const bttLabel = t('btt.aria');
    floatingBtt.setAttribute('aria-label', bttLabel);
    floatingBtt.title = bttLabel;
  }
  if (waBtn && waPanel) {
    const label = waPanel.hidden ? t('wa.ariaOpen') : t('wa.ariaClose');
    waBtn.setAttribute('aria-label', label);
    waBtn.title = label;
  }
  if (waClose) {
    waClose.setAttribute('aria-label', t('wa.ariaClose'));
  }
  if (waInput) {
    waInput.placeholder = t('wa.placeholder');
  }
  if (waSend) {
    const sendLabel = t('wa.sendAria');
    waSend.setAttribute('aria-label', sendLabel);
    waSend.title = sendLabel;
  }
}

function setWaWidgetOpen(open) {
  if (!waWidget || !waPanel || !waBtn) return;
  waPanel.hidden = !open;
  waWidget.classList.toggle('is-open', open);
  waBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    waWidget.classList.add('has-opened');
    const am = $('#accMenu');
    if (am && !am.hidden) {
      am.hidden = true;
      $('#accBtn').setAttribute('aria-expanded', 'false');
    }
    const lm = $('#langMenu');
    if (lm && !lm.hidden) {
      lm.hidden = true;
      if ($('#langBtn')) $('#langBtn').setAttribute('aria-expanded', 'false');
    }
    if (waInput) setTimeout(() => waInput.focus(), 40);
  }
  updateFloatingWidgetsI18N();
}

if (floatingBtt) {
  floatingBtt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (waBtn && waPanel) {
  waBtn.addEventListener('click', e => {
    e.stopPropagation();
    setWaWidgetOpen(waPanel.hidden);
  });
}

if (waClose) {
  waClose.addEventListener('click', () => setWaWidgetOpen(false));
}

$$('.wa-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.wa-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    if (waInput) {
      waInput.value = t('wa.chip' + chip.dataset.chip + 'Msg');
      waInput.focus();
    }
  });
});

if (waForm) {
  waForm.addEventListener('submit', e => {
    e.preventDefault();
    const msg = (waInput ? waInput.value : '').trim() || t('wa.defaultMsg');
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (waInput) waInput.value = '';
    $$('.wa-chip').forEach(c => c.classList.remove('active'));
    setWaWidgetOpen(false);
  });
}

/* Barra de navegación: transparente al inicio y sólida al hacer scroll */
const bar = $('.bar');
function updateNavBarOnScroll() {
  if (bar) {
    bar.classList.toggle('scrolled', window.scrollY > 20);
  }
  if (floatingBtt) {
    floatingBtt.classList.toggle('is-visible', window.scrollY > 240);
  }
}
window.addEventListener('scroll', updateNavBarOnScroll, { passive: true });

function initSitePreloader() {
  const preloader = $('#sitePreloader');
  if (!preloader) return;

  if (!document.documentElement.classList.contains('as-preloader-active')) {
    preloader.remove();
    return;
  }

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minDisplayMs = reduceMotion ? 650 : 1850;
  const maxWaitMs = 3200;
  const startedAt = performance.now();
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;

    document.documentElement.classList.add('as-preloader-leaving');
    preloader.classList.add('is-leaving');
    preloader.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
      document.documentElement.classList.remove('as-preloader-active', 'as-preloader-leaving');
      preloader.remove();
    }, reduceMotion ? 280 : 860);
  };

  const scheduleDismiss = () => {
    const elapsed = performance.now() - startedAt;
    const remaining = Math.max(0, minDisplayMs - elapsed);
    setTimeout(dismiss, remaining);
  };

  if (document.readyState === 'complete') {
    scheduleDismiss();
  } else {
    window.addEventListener('load', scheduleDismiss, { once: true });
  }

  setTimeout(dismiss, maxWaitMs);
}

applyTheme(currentTheme, false);
applyLanguage(currentLang, false);
initSitePreloader();
addEventListener('hashchange', render);
render();
