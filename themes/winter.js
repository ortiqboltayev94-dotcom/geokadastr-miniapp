/**
 * GeoKadastr Pro — Isolated Winter / New Year Theme Module
 *
 * Barcha qishgi matnlar (uz-Latn), mavzu almashtirish, banner fallback
 * va ixtiyoriy qor effekti shu yerda jamlangan.
 *
 * O'chirish: config.js da SEASONAL_THEME = 'default' qilib o'zgartiring.
 */
(function (global) {
  'use strict';

  const STORAGE_THEME_KEY = 'gkp_seasonal_theme';
  const STORAGE_SNOW_KEY = 'gkp_winter_snow';

  /**
   * Barcha foydalanuvchiga ko'rinadigan asosiy matnlar (bitta joyda).
   * Emoji chegarasi: xabarga ko'pi bilan 1–2 ta (❄️ ⛄ 🎄 🎁 ✨).
   */
  const SEASONAL_TEXTS = {
    default: {
      brandSubtitle: 'GIS_OLAMI · Spatial Suite',
      footer: 'GeoKadastr Pro v3.2 · GIS_OLAMI',
      bannerTitle: '',
      bannerSub: '',
      bannerBadge: '',
      dashTitle: 'Geospatial Control Center',
      dashSubtitle: 'GeoKadastr Pro · GIS_OLAMI platformasi',
      dashWorkspaceBtn: '🗺 Workspace ochish',
      dashBotBtn: '🚀 Botga',
      dashNotice: 'GeoKadastr Pro v3.2 — Leaflet, Turf.js va offline GX Export Engine (GeoJSON, Shapefile, KML, GPX, DXF, CSV, WKT).',
      wsTitle: 'GIS Workspace',
      wsSubtitle: 'Vektor chizish, qatlamlar, basemap va eksport',
      learnTitle: 'Learning Center',
      learnSubtitle: 'GIS engineering darsliklari va amaliy yo‘l xaritasi',
      settingsTitle: 'Settings & data',
      settingsSubtitle: 'Browser local data, backup and app info',
      nav: {
        home: 'Dashboard',
        map: 'GIS Workspace',
        projects: 'Loyihalar',
        analysis: 'Fazoviy tahlil',
        cadastre: 'Kadastr',
        topology: 'Topologiya',
        geodesy: 'Geodeziya',
        ai: 'AI GIS Assistant',
        learn: 'Learning Center',
        settings: 'Settings'
      },
      toast: {
        botSent: 'Ma’lumot botga yuborildi',
        botError: 'Botga yuborib bo‘lmadi: {err}',
        pointAdded: 'Nuqta qo‘shildi',
        lineCreated: 'Chiziq yaratildi',
        polygonCreated: 'Poligon yaratildi',
        attrsSaved: 'Atributlar saqlandi',
        projectSaved: 'Loyiha saqlandi',
        projectLoaded: 'Loyiha yuklandi',
        backupRestored: 'Backup tiklandi',
        backupInvalid: 'Backup fayli yaroqsiz',
        importSuccess: '{count} geometriya import qilindi',
        importError: 'Import xatosi: {err}',
        importTypeError: 'Faqat .geojson yoki .json fayl qabul qilinadi',
        exportError: 'Export xatosi: {err}',
        layerEmpty: 'Qatlam allaqachon bo‘sh',
        noFeatures: 'Xaritada ko‘rinadigan obyekt yo‘q',
        noExportFeatures: 'Eksport qilish uchun geometriya yo‘q'
      }
    },

    winter: {
      brandSubtitle: 'GIS_OLAMI · Qishgi mavsum ✨',
      footer: 'GeoKadastr Pro v3.2 · Yangi yil nashri ❄️',
      bannerTitle: 'Yangi yil bilan! ❄️ GeoKadastr Pro ga xush kelibsiz',
      bannerSub: 'Aniq kadastr va geodeziya hisob-kitoblari uchun sokin qishgi ish muhiti.',
      bannerBadge: '✨ 2027 mavsumi',
      dashTitle: 'Yangi yil bilan! ❄️ GeoKadastr Pro',
      dashSubtitle: 'Qishgi mavsum · GIS_OLAMI platformasi',
      dashWorkspaceBtn: '🗺 Workspace ochish',
      dashBotBtn: '🚀 Botga',
      dashNotice: 'GeoKadastr Pro v3.2 · Qishgi mavsum — Leaflet, Turf.js va offline GX Export Engine. Xarita aniqligi va kadastr ma’lumotlari to‘liq saqlanadi.',
      wsTitle: 'GIS Workspace ❄️',
      wsSubtitle: 'Vektor chizish, atributlar, basemap va eksport',
      learnTitle: 'Learning Center ✨',
      learnSubtitle: 'GIS engineering darsliklari va amaliy yo‘l xaritasi',
      settingsTitle: 'Sozlamalar va mavsumiy mavzu',
      settingsSubtitle: 'Mavzu, lokal ma’lumotlar, backup va ilova haqida',
      nav: {
        home: 'Bosh sahifa',
        map: 'GIS Workspace',
        projects: 'Loyihalar',
        analysis: 'Fazoviy tahlil',
        cadastre: 'Kadastr',
        topology: 'Topologiya',
        geodesy: 'Geodeziya',
        ai: 'AI GIS Assistant',
        learn: 'Learning Center',
        settings: 'Sozlamalar'
      },
      toast: {
        botSent: 'Ma’lumot botga yuborildi ✨',
        botError: 'Botga yuborib bo‘lmadi: {err}',
        pointAdded: 'Nuqta qo‘shildi ❄️',
        lineCreated: 'Chiziq yaratildi ❄️',
        polygonCreated: 'Poligon yaratildi ❄️',
        attrsSaved: 'Atributlar saqlandi ✨',
        projectSaved: 'Loyiha muvaffaqiyatli saqlandi ✨',
        projectLoaded: 'Loyiha yuklandi ❄️',
        backupRestored: 'Zaxira nusxa tiklandi ✨',
        backupInvalid: 'Zaxira fayli yaroqsiz',
        importSuccess: '{count} ta geometriya yuklandi ✨',
        importError: 'Import xatosi: {err}',
        importTypeError: 'Faqat .geojson yoki .json fayl qabul qilinadi',
        exportError: 'Eksport xatosi: {err}',
        layerEmpty: 'Qatlam allaqachon bo‘sh',
        noFeatures: 'Xaritada ko‘rinadigan obyekt yo‘q',
        noExportFeatures: 'Eksport qilish uchun geometriya yo‘q'
      }
    }
  };

  function getConfig() {
    return global.GKP_CONFIG || { SEASONAL_THEME: 'default', WINTER_SNOW: false, ASSETS: { bgDefault: './fon.webp' } };
  }

  function safeStorageGet(k) {
    try { return global.localStorage ? global.localStorage.getItem(k) : null; } catch (_) { return null; }
  }

  function safeStorageSet(k, v) {
    try { if (global.localStorage) global.localStorage.setItem(k, v); } catch (_) {}
  }

  function getThemeFromUrl() {
    try {
      const params = new URLSearchParams(global.location ? global.location.search : '');
      const val = (params.get('theme') || '').toLowerCase();
      if (val === 'winter' || val === 'default') return val;
    } catch (_) {}
    return null;
  }

  function getActiveTheme() {
    const fromUrl = getThemeFromUrl();
    if (fromUrl) return fromUrl;
    const saved = safeStorageGet(STORAGE_THEME_KEY);
    if (saved === 'winter' || saved === 'default') return saved;
    const cfg = (getConfig().SEASONAL_THEME || 'default').toLowerCase();
    return cfg === 'winter' ? 'winter' : 'default';
  }

  function isSnowEnabled() {
    const saved = safeStorageGet(STORAGE_SNOW_KEY);
    if (saved === '1') return true;
    if (saved === '0') return false;
    return Boolean(getConfig().WINTER_SNOW);
  }

  function reducedMotionPreferred() {
    try {
      return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function t(key, vars) {
    const theme = getActiveTheme();
    const parts = String(key).split('.');
    let val = SEASONAL_TEXTS[theme];
    for (const p of parts) val = val && val[p];
    if (val === undefined || val === null) {
      val = SEASONAL_TEXTS.default;
      for (const p of parts) val = val && val[p];
    }
    if (typeof val !== 'string') return '';
    if (vars) {
      return val.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
    }
    return val;
  }

  function mapPalette() {
    if (getActiveTheme() === 'winter') {
      return {
        line: '#7dd3fc',
        fill: '#5ea89b',
        pointBorder: '#e0f2fe',
        pointFill: '#7dd3fc',
        selected: '#e0f2fe',
        inspected: '#bae6fd',
        inspectedFill: '#7dd3fc',
        qash: '#5ea89b'
      };
    }
    return {
      line: '#38bdf8',
      fill: '#0ea5e9',
      pointBorder: '#f8fafc',
      pointFill: '#38bdf8',
      selected: '#ffffff',
      inspected: '#bae6fd',
      inspectedFill: '#38bdf8',
      qash: '#64748b'
    };
  }

  function bannerHTML() {
    if (getActiveTheme() !== 'winter') return '';
    const cfg = getConfig();
    const src = (cfg.ASSETS && cfg.ASSETS.bannerWinter) || '';
    const img = src
      ? `<img class="winter-banner-bg" src="${src}" alt="" aria-hidden="true" onerror="this.style.display='none'">`
      : '';
    return `<div class="winter-banner" role="note">${img}<div><p class="winter-banner-title">${t('bannerTitle')}</p><p class="winter-banner-sub">${t('bannerSub')}</p></div><span class="winter-pill">${t('bannerBadge')}</span></div>`;
  }

  function resolveBackground() {
    const bgEl = document.querySelector('.gis-bg');
    if (!bgEl) return;
    const assets = getConfig().ASSETS || {};
    const fallback = assets.bgDefault || './fon.webp';
    const overlay = getActiveTheme() === 'winter' ? 'rgba(11,15,25,0.78)' : 'rgba(8,12,26,0.72)';
    bgEl.style.background = `linear-gradient(${overlay},${overlay}),url("${fallback}") center/cover no-repeat,var(--bg)`;

    if (getActiveTheme() === 'winter' && assets.bgWinter && typeof Image !== 'undefined') {
      const probe = new Image();
      probe.onload = () => {
        if (getActiveTheme() === 'winter') {
          bgEl.style.background = `linear-gradient(${overlay},${overlay}),url("${assets.bgWinter}") center/cover no-repeat,var(--bg)`;
        }
      };
      probe.src = assets.bgWinter;
    }
  }

  function clearSnow() {
    const host = document.getElementById('gkSnow');
    if (host) host.innerHTML = '';
  }

  function initSnow() {
    const host = document.getElementById('gkSnow');
    if (!host) return;
    if (getActiveTheme() !== 'winter' || !isSnowEnabled() || reducedMotionPreferred()) {
      clearSnow();
      return;
    }
    if (host.childElementCount > 0) return;
    const count = 24;
    const frag = document.createDocumentFragment ? document.createDocumentFragment() : null;
    for (let i = 0; i < count; i++) {
      const f = document.createElement('span');
      f.className = 'gk-flake';
      const size = (2 + (i % 3) * 1.1).toFixed(1);
      const left = ((i * 37) % 98) + 1;
      const dur = 14 + (i % 9) * 2.1;
      const delay = -((i * 1.7) % 18);
      const drift = (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6);
      const op = (0.20 + (i % 4) * 0.07).toFixed(2);
      f.style.width = size + 'px';
      f.style.height = size + 'px';
      f.style.left = left + '%';
      f.style.setProperty('--dur', dur.toFixed(1) + 's');
      f.style.setProperty('--delay', delay.toFixed(1) + 's');
      f.style.setProperty('--drift', drift + 'px');
      f.style.setProperty('--op', op);
      if (frag) frag.appendChild(f); else host.appendChild(f);
    }
    if (frag) host.appendChild(frag);
  }

  function syncChrome() {
    const sub = document.querySelector('.brand small');
    if (sub) sub.textContent = t('brandSubtitle');
    const foot = document.querySelector('.side .footer');
    if (foot) foot.textContent = t('footer');
    document.querySelectorAll('.nav[data-page]').forEach(btn => {
      const key = btn.dataset.page;
      const label = t('nav.' + key);
      const ico = btn.querySelector('.ico');
      if (label && ico) {
        btn.innerHTML = '';
        btn.appendChild(ico);
        btn.appendChild(document.createTextNode(label));
      }
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', getActiveTheme() === 'winter' ? '#0b0f19' : '#0f172a');
  }

  function applyTheme(mode) {
    const active = mode === 'winter' || mode === 'default' ? mode : getActiveTheme();
    document.documentElement.setAttribute('data-theme', active);
    syncChrome();
    resolveBackground();
    initSnow();
    return active;
  }

  function setSeasonalTheme(mode) {
    const next = mode === 'winter' ? 'winter' : 'default';
    safeStorageSet(STORAGE_THEME_KEY, next);
    applyTheme(next);
    if (typeof global._gkOnThemeChange === 'function') global._gkOnThemeChange();
    else if (typeof global.render === 'function') global.render();
    if (typeof global.toast === 'function') {
      global.toast(next === 'winter' ? 'Qishgi mavzu yoqildi ❄️' : 'Standart mavzu yoqildi');
    }
  }

  function setWinterSnow(enabled) {
    safeStorageSet(STORAGE_SNOW_KEY, enabled ? '1' : '0');
    initSnow();
    if (typeof global.toast === 'function') {
      global.toast(enabled ? 'Qor effekti yoqildi ❄️' : 'Qor effekti o‘chirildi');
    }
  }

  global.gkTheme = {
    TEXTS: SEASONAL_TEXTS,
    getActiveTheme,
    isSnowEnabled,
    t,
    mapPalette,
    bannerHTML,
    applyTheme,
    syncChrome,
    setSeasonalTheme,
    setWinterSnow,
    initSnow,
    clearSnow
  };

  // Initial synchronous attribute so there is no flash of wrong theme
  try {
    document.documentElement.setAttribute('data-theme', getActiveTheme());
  } catch (_) {}
})(window);
