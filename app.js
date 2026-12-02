/* Tekk – App-Logik (Vanilla JS, alle Daten lokal in localStorage) */
(function () {
  'use strict';

  var D = window.TEKK_DATA;
  var EX = {};
  D.EXERCISES.forEach(function (e) { EX[e.id] = e; });
  var AREA = {};
  D.AREAS.forEach(function (a) { AREA[a.id] = a; });

  var KEY = 'tekk.data.v1';
  var UIKEY = 'tekk.ui.v1';
  var STATUSES = ['geplant', 'erledigt', 'verschoben', 'ausgelassen'];
  var STATUS_LABEL = { geplant: 'Geplant', erledigt: 'Erledigt', verschoben: 'Verschoben', ausgelassen: 'Ausgelassen' };
  var INTENSITIES = ['leicht', 'mittel', 'hoch'];
  var INT_LABEL = { leicht: 'Leicht', mittel: 'Mittel', hoch: 'Hoch' };
  var VARIANTS = ['leicht', 'standard', 'schwer'];
  var VAR_LABEL = { leicht: 'Leichter', standard: 'Standard', schwer: 'Schwieriger' };
  var WD_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var WD_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var MONTHS_SHORT = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Icons ---------- */
  var I = {
    chev: '<svg class="chev" viewBox="0 0 9 15" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M9 4.5L12.5 8 9 11.5"/></svg>',
    dash: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>',
    up: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3.5M4 7l4-4 4 4"/></svg>',
    down: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v9.5M4 9l4 4 4-4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h9l4 4v12H6z"/><path d="M9 12h7M9 16h5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    team: '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 3.8 1.5 4.3 4"/></svg>',
    ball: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 8.2l3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/></svg>',
    share: '<svg class="share-glyph" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5v9M5 4.2L8 1.5l3 2.7"/><path d="M5 7H3.5v7.5h9V7H11"/></svg>'
  };

  /* ---------- Datum ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO() { return isoOf(new Date()); }
  function toDate(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function addDays(iso, n) { return D.addDays(iso, n); }
  function diffDays(a, b) { return Math.round((toDate(b) - toDate(a)) / 86400000); }
  function wdOf(iso) { return toDate(iso).getDay(); }
  function isISO(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = toDate(s);
    return isoOf(d) === s;
  }
  function fmtShort(iso) { var d = toDate(iso); return WD_SHORT[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '.'; }
  function fmtLong(iso) { var d = toDate(iso); return WD_LONG[d.getDay()] + ', ' + d.getDate() + '. ' + MONTHS[d.getMonth()]; }
  function fmtDay(iso) { var d = toDate(iso); return d.getDate() + '. ' + MONTHS_SHORT[d.getMonth()]; }
  function mondayOf(iso) { var wd = wdOf(iso); return addDays(iso, wd === 0 ? -6 : 1 - wd); }

  /* ---------- Hilfen ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  var NF = new Intl.NumberFormat('de-CH');
  function fmtInt(n) { return NF.format(n); }
  function fmtNum(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Speicher ---------- */
  var state;
  var ui = { bannerDismissed: false };

  function newState() {
    var start = todayISO();
    var s = { app: 'tekk', version: 1, startDate: start, sessions: D.buildPlan(start), logs: [], matchDays: [], weaknesses: [], teamDays: [1, 2, 3, 4], teamOverrides: {} };
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var v = validateData(JSON.parse(raw));
        if (v.ok) return v.data;
      }
    } catch (e) { /* ignorieren, neuer Plan */ }
    return null;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      toast('Speichern nicht möglich. Ist der Speicher voll?', true);
      return false;
    }
  }

  function loadUI() {
    try { var raw = localStorage.getItem(UIKEY); if (raw) ui = Object.assign(ui, JSON.parse(raw)); } catch (e) {}
  }
  function saveUI() { try { localStorage.setItem(UIKEY, JSON.stringify(ui)); } catch (e) {} }

  /* ---------- Plan-Logik ---------- */
  function isTeam(date) {
    var o = state.teamOverrides[date];
    if (typeof o === 'boolean') return o;
    return state.teamDays.indexOf(wdOf(date)) !== -1;
  }
  function autoIntensity(date) {
    var md = state.matchDays;
    if (md.indexOf(date) !== -1) return 'leicht';            // Spieltag: kurz und leicht
    if (md.indexOf(addDays(date, -1)) !== -1) return 'leicht'; // Tag nach dem Spiel
    if (isTeam(date)) return 'leicht';                        // Mannschaftstraining: wenig Laufarbeit
    if (isWeekend(date)) return 'mittel';                     // Wochenende ohne Spiel
    return 'hoch';                                            // Wochentag ohne Team (z. B. Freitag)
  }
  function refreshAuto() {
    state.sessions.forEach(function (s) { if (s.intensityAuto) s.intensity = autoIntensity(s.date); });
  }
  function sessionById(id) { for (var i = 0; i < state.sessions.length; i++) if (state.sessions[i].id === id) return state.sessions[i]; return null; }
  function logFor(id) { for (var i = 0; i < state.logs.length; i++) if (state.logs[i].sessionId === id) return state.logs[i]; return null; }
  function sorted() {
    return state.sessions.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.day - b.day; });
  }
  function sessionsOn(date) { return sorted().filter(function (s) { return s.date === date; }); }
  function isOpen(s) { return s.status === 'geplant' || s.status === 'verschoben'; }
  function upcoming() {
    var t = todayISO();
    return sorted().filter(function (s) { return isOpen(s) && s.date >= t; });
  }
  function plannedMinutes(s) { return s.exercises.reduce(function (sum, b) { return sum + b.minutes; }, 0); }
  function focusOf(s) {
    if (s.isTest) return 'Standortbestimmung';
    var count = {}, best = null;
    s.exercises.forEach(function (b) {
      var a = EX[b.exId].area;
      count[a] = (count[a] || 0) + 1;
      if (!best || count[a] > count[best]) best = a;
    });
    return AREA[best].name;
  }
  function isMatch(date) { return state.matchDays.indexOf(date) !== -1; }
  function isWeekend(date) { var w = wdOf(date); return w === 0 || w === 6; }
  function doneCount() { return state.sessions.filter(function (s) { return s.status === 'erledigt'; }).length; }
  function minutesTrained() {
    return state.logs.reduce(function (sum, l) { return sum + (typeof l.duration === 'number' ? l.duration : 0); }, 0);
  }
  function instructionFor(b) {
    var e = EX[b.exId];
    return b.variant === 'standard' ? e.cue : e.variants[b.variant];
  }

  /* ---------- Messwerte / Vergleich ---------- */
  function numericValue(ex, v) {
    if (v == null) return null;
    if (ex.measure.type === 'ratio') return v.att > 0 ? Math.round(v.hits / v.att * 100) : null;
    return v;
  }
  function formatValue(ex, v) {
    if (v == null) return '–';
    var m = ex.measure;
    if (m.type === 'ratio') return v.hits + '/' + v.att + ' · ' + Math.round(v.hits / v.att * 100) + ' %';
    if (m.type === 'scale') return v + ' / 5';
    if (m.type === 'seconds') return fmtNum(v) + ' s';
    return v + (m.unit ? ' ' + m.unit : '');
  }
  function valueHTML(ex, v) {
    if (v == null) return '–';
    var m = ex.measure;
    if (m.type === 'ratio') return Math.round(v.hits / v.att * 100) + '<small> % · ' + v.hits + '/' + v.att + '</small>';
    if (m.type === 'scale') return v + '<small> / 5</small>';
    if (m.type === 'seconds') return esc(fmtNum(v)) + '<small> s</small>';
    return v + (m.unit ? '<small> ' + esc(m.unit) + '</small>' : '');
  }
  function formatValueShort(ex, v) {
    if (v == null) return '–';
    var m = ex.measure;
    if (m.type === 'ratio') return Math.round(v.hits / v.att * 100) + ' %';
    if (m.type === 'scale') return v + '/5';
    if (m.type === 'seconds') return fmtNum(v) + ' s';
    return String(v);
  }
  function history(exId, variant) {
    var ex = EX[exId], out = [];
    state.logs.forEach(function (l) {
      (l.entries || []).forEach(function (en, i) {
        if (en.exId === exId && en.variant === variant && en.value != null) {
          out.push({ date: l.date, created: l.createdAt || '', i: i, raw: en.value, num: numericValue(ex, en.value) });
        }
      });
    });
    out.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      if (a.created !== b.created) return a.created < b.created ? -1 : 1;
      return a.i - b.i;
    });
    return out;
  }
  function compare(exId, variant) {
    var ex = EX[exId], h = history(exId, variant);
    if (!h.length) return null;
    var lower = ex.measure.better === 'lower';
    var cur = h[h.length - 1], prev = h.length > 1 ? h[h.length - 2] : null;
    var best = h.reduce(function (b, x) { return (lower ? x.num < b.num : x.num > b.num) ? x : b; }, h[0]);
    var delta = prev ? Math.round((cur.num - prev.num) * 10) / 10 : null;
    var trend = null;
    if (prev) trend = delta === 0 ? 'same' : ((lower ? delta < 0 : delta > 0) ? 'up' : 'down');
    return { ex: ex, cur: cur, prev: prev, best: best, delta: delta, trend: trend, count: h.length };
  }
  function deltaHTML(c) {
    if (!c.prev) return '<span class="delta base">Ausgangswert</span>';
    var m = c.ex.measure, d = c.delta;
    var sign = d > 0 ? '+' : d < 0 ? '−' : '±';
    var abs = Math.abs(d);
    var txt = m.type === 'ratio' ? sign + abs + ' %' : m.type === 'seconds' ? sign + fmtNum(abs) + ' s' : sign + abs;
    var icon = c.trend === 'up' ? (m.better === 'lower' ? I.down : I.up) : '';
    var label = c.trend === 'up' ? 'Verbesserung' : c.trend === 'down' ? 'Verschlechterung' : 'Unverändert';
    return '<span class="delta ' + c.trend + '" aria-label="' + label + ' ' + esc(txt) + '">' + icon + esc(txt) + '</span>';
  }

  /* ---------- UI-Zustand ---------- */
  var currentTab = 'cockpit';
  var weekOffset = 0;
  var libFilter = 'all';
  var entered = { cockpit: false, plan: false };
  var scrollPos = {};
  var flashBadge = null;

  /* ---------- Bausteine ---------- */
  function statusBadge(s, extra) {
    var icon = s.status === 'erledigt' ? I.check : s.status === 'verschoben' ? I.arrow : '';
    var flash = flashBadge && flashBadge.id === s.id && extra;
    var cls = 'badge ' + s.status + (flash ? ' changed' : '');
    return '<span class="' + cls + '"' + (flash && flashBadge.delay ? ' style="--pop-delay:' + flashBadge.delay + 'ms"' : '') + '>' + icon + '<span>' + STATUS_LABEL[s.status] + '</span></span>';
  }
  function statusDot(s) {
    var icon = s.status === 'erledigt' ? I.check : s.status === 'verschoben' ? I.arrow : s.status === 'ausgelassen' ? I.dash : '';
    return '<span class="sdot ' + s.status + '" title="' + STATUS_LABEL[s.status] + '">' + icon + '</span>';
  }
  function sessionRow(s, opts) {
    opts = opts || {};
    var t = todayISO();
    var sub = fmtShort(s.date) + ' · ' + plannedMinutes(s) + ' Min. · ' + INT_LABEL[s.intensity];
    if (isMatch(s.date)) sub += ' · Spieltag';
    if (opts.exercises) sub = fmtShort(s.date) + ' · ' + s.exercises.map(function (b) { return EX[b.exId].name; }).join(', ');
    return '<button class="row' + (s.date === t ? ' is-today' : '') + (opts.cls ? ' ' + opts.cls : '') + '" data-action="open-session" data-id="' + s.id + '"' + (opts.d != null ? ' style="--d:' + opts.d + 'ms;--rise:8px;--dur:200ms"' : '') + '>' +
      '<span class="day-badge' + (s.isTest ? ' test' : '') + '"><span class="k">' + (s.isTest ? 'Test' : 'Tag') + '</span><span class="v">' + s.day + '</span></span>' +
      '<span class="row-main"><span class="row-title">' + esc(focusOf(s)) + '</span><span class="row-sub">' + esc(sub) + '</span>' +
      (opts.noBadge || opts.exercises ? '' : '<span class="row-badge">' + statusBadge(s) + '</span>') + '</span>' + I.chev + '</button>';
  }
  function seg(action, value, current, label, extra) {
    return '<button class="seg' + (extra || '') + '" data-action="' + action + '" data-value="' + value + '" aria-pressed="' + (value === current) + '">' + label + '</button>';
  }
  function emptyState(text, withButton) {
    return '<div class="card empty"><div class="icon">' + I.note + '</div><p>' + esc(text) + '</p>' +
      (withButton ? '<button class="btn btn-primary" style="margin-top:14px" data-action="log-next">Einheit erfassen</button>' : '') + '</div>';
  }

  /* ---------- Animierte Übungsskizzen (Draufsicht) ---------- */
  function bpos(f) { var h = f[3] || 0; return 'translate(' + f[1] + 'px,' + (f[2] - 9 * h) + 'px) scale(' + (1 + 0.55 * h) + ')'; }
  function fpos(f) { return 'translate(' + f[1] + 'px,' + f[2] + 'px)'; }
  function attrPos(f, ball) { var h = ball ? (f[3] || 0) : 0; return 'translate(' + f[1] + ' ' + (f[2] - 9 * h) + ')' + (ball ? ' scale(' + (1 + 0.55 * h) + ')' : ''); }
  function exAnimSVG(ex, mode) {
    var a = ex.anim;
    if (!a) return '';
    var hasH = a.ball.some(function (f) { return f[3]; });
    // Ausschnitt auf den Bewegungsbereich zoomen, damit Ball und Füsse gross genug sind
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    function inc(x, y, m) { x0 = Math.min(x0, x - m); y0 = Math.min(y0, y - m); x1 = Math.max(x1, x + m); y1 = Math.max(y1, y + m); }
    a.ball.forEach(function (f) { inc(f[1], f[2] - 9 * (f[3] || 0), 10 + 4 * (f[3] || 0)); });
    ['L', 'R', 'P'].forEach(function (k) { (a[k] || []).forEach(function (f) { inc(f[1], f[2], 11); }); });
    (a.cones || []).forEach(function (c) { inc(c[0], c[1], 8); });
    if (a.marker) inc(a.marker[0], a.marker[1], 7);
    var cues = mode === 'guide';
    if (cues) {
      (a.arrows || []).forEach(function (ar) { ar.p.forEach(function (q) { inc(q[0], q[1], 4); }); });
      (a.labels || []).forEach(function (lb) { var hw = lb.t.length * 1.4 + 2; x0 = Math.min(x0, lb.x - hw); x1 = Math.max(x1, lb.x + hw); y0 = Math.min(y0, lb.y - 6); y1 = Math.max(y1, lb.y + 3); });
    }
    if (a.wall) inc(60, 0, 2);
    var size = Math.max(52, x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var vb = (cx - size / 2).toFixed(1) + ' ' + (cy - size / 2).toFixed(1) + ' ' + size.toFixed(1) + ' ' + size.toFixed(1);
    var g = '<rect x="-200" y="-200" width="520" height="520" fill="#EAF4E4"/>';
    if (a.wall) g += '<rect x="-200" y="-200" width="520" height="208" fill="#C5D1C9"/><path d="M-200 8.5H320" stroke="#8FA096" stroke-width="1"/>';
    if (a.target) g += '<rect class="a-target" x="48" y="3" width="24" height="5" rx="1" fill="#7ED957" fill-opacity="0.35" stroke="#2A7A18" stroke-width="1.2"/>';
    if (a.line) g += '<path d="M44 ' + a.line + 'H76" stroke="#0F3D2A" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 2"/>';
    (a.cones || []).forEach(function (c) {
      g += '<path d="M' + (c[0] - 4) + ' ' + (c[1] + 4) + 'L' + c[0] + ' ' + (c[1] - 5) + 'L' + (c[0] + 4) + ' ' + (c[1] + 4) + 'Z" fill="#7ED957" stroke="#0F3D2A" stroke-width="0.9" stroke-linejoin="round"/>';
    });
    if (a.marker) g += '<ellipse cx="' + a.marker[0] + '" cy="' + a.marker[1] + '" rx="5.5" ry="3" fill="#7ED957" stroke="#0F3D2A" stroke-width="0.8"/>';
    var cut = a.fade ? a.fade[0] : 1;
    var pts = a.ball.filter(function (f) { return f[0] <= cut; }).map(function (f) { return f[1] + ',' + f[2]; }).join(' ');
    if (!a.nopath) g += '<polyline points="' + pts + '" fill="none" stroke="#0F3D2A" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="2 3" stroke-linecap="round" stroke-linejoin="round"/>';
    // Richtungspfeile mit Spitze und kurze Beschriftungen
    // In der Anleitung erscheinen sie synchron zum Schritt; im Standbild nur die erste Hälfte
    var still = reduceMotion.matches, top = '';
    (cues ? a.arrows || [] : []).forEach(function (cue) {
      if (still && cue.alt) return;
      var ar = cue.p, e = ar[ar.length - 1], q = ar[ar.length - 2];
      var dx = e[0] - q[0], dy = e[1] - q[1], ln = Math.sqrt(dx * dx + dy * dy) || 1;
      dx /= ln; dy /= ln;
      var hx = e[0] - dx * 3.4, hy = e[1] - dy * 3.4;
      top += '<g class="a-cue" data-on="' + cue.on.join(',') + '"' + (still ? '' : ' opacity="0"') + '>' +
        '<polyline points="' + ar.map(function (q) { return q[0] + ',' + q[1]; }).join(' ') + '" fill="none" stroke="#2A7A18" stroke-opacity="0.75" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + e[0] + ' ' + e[1] + 'L' + (hx - dy * 2.2).toFixed(1) + ' ' + (hy + dx * 2.2).toFixed(1) + 'L' + (hx + dy * 2.2).toFixed(1) + ' ' + (hy - dx * 2.2).toFixed(1) + 'Z" fill="#2A7A18" fill-opacity="0.85"/></g>';
    });
    (cues ? a.labels || [] : []).forEach(function (lb) {
      if (still && lb.alt) return;
      top += '<text class="a-cue" data-on="' + lb.on.join(',') + '"' + (still ? '' : ' opacity="0"') + ' x="' + lb.x + '" y="' + lb.y + '" text-anchor="middle" font-size="4.6" font-weight="700" fill="#2A7A18" font-family="-apple-system, system-ui, sans-serif">' + esc(lb.t) + '</text>';
    });
    var scene = '';
    if (a.P) scene += '<g class="a-P" transform="' + attrPos(a.P[0]) + '"><circle r="7" fill="#0F3D2A"/><circle r="3" fill="#3B7A5B"/></g>';
    if (hasH) scene += '<ellipse class="a-sh" rx="5" ry="2" fill="#000" opacity="0.22" transform="' + attrPos(a.ball[0]) + '"/>';
    scene += '<g class="a-ball" transform="' + attrPos(a.ball[0], true) + '"><circle class="a-hit" r="8.5" fill="none" stroke="#2A7A18" stroke-width="1.6" opacity="0"/><circle r="5.5" fill="#fff" stroke="#0F3D2A" stroke-width="1.2"/><path d="M0 -2.2L2.1 -0.7L1.3 1.8H-1.3L-2.1 -0.7Z" fill="#0F3D2A"/></g>';
    ['L', 'R'].forEach(function (k) {
      if (!a[k]) return;
      scene += '<g class="a-' + k + '" transform="' + attrPos(a[k][0]) + '"><rect x="-3.8" y="-8" width="7.6" height="16" rx="3.8" fill="' + (k === 'R' ? '#0F3D2A' : '#3B7A5B') + '" fill-opacity="0.9"/>' +
        '<text y="2" text-anchor="middle" font-size="5.5" font-weight="700" fill="#fff" font-family="-apple-system, system-ui, sans-serif">' + k + '</text></g>';
    });
    return '<svg class="ex-anim' + (mode === 'static' ? ' static' : '') + '" data-ex="' + ex.id + '" viewBox="' + vb + '" role="img" aria-label="Skizze: ' + esc(ex.name) + '">' + g + '<g class="a-scene">' + scene + '</g>' + top + '</svg>';
  }
  // Fliessende Bewegung: durch Zwischenpunkte ohne Abbremsen, gebremst nur bei Halt oder starkem Richtungswechsel
  function segEasings(fr) {
    var n = fr.length, segs = [];
    for (var i = 0; i < n - 1; i++) {
      segs.push([fr[i + 1][1] - fr[i][1], fr[i + 1][2] - fr[i][2], ((fr[i + 1][3] || 0) - (fr[i][3] || 0)) * 30]);
    }
    var loop = n > 2 && fr[0][1] === fr[n - 1][1] && fr[0][2] === fr[n - 1][2] && (fr[0][3] || 0) === (fr[n - 1][3] || 0);
    function len(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }
    function flows(u, v) {
      // fliesst die Bewegung von Segment u in Segment v weiter?
      if (!u || !v) return false;
      var lu = len(u), lv = len(v);
      if (lu < 0.6 || lv < 0.6) return false;
      return (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (lu * lv) > 0.3; // Richtungswechsel unter ~72°
    }
    return segs.map(function (sg, i) {
      if (len(sg) < 0.6) return 'linear';
      var prev = i > 0 ? segs[i - 1] : (loop ? segs[segs.length - 1] : null);
      var next = i < segs.length - 1 ? segs[i + 1] : (loop ? segs[0] : null);
      var inFlow = flows(prev, sg), outFlow = flows(sg, next);
      if (inFlow && outFlow) return 'linear';
      if (inFlow) return 'cubic-bezier(0.2, 0, 0.4, 1)';   // läuft aus
      if (outFlow) return 'cubic-bezier(0.6, 0, 0.8, 1)';  // läuft an
      return 'cubic-bezier(0.45, 0, 0.55, 1)';             // aus dem Stand in den Stand
    });
  }
  function keyframes(fr, fn) {
    var e = segEasings(fr);
    return fr.map(function (f, i) { var k = fn(f); k.offset = f[0]; k.easing = e[i] || 'linear'; return k; });
  }

  function pulseFrames(times, peak) {
    var pts = [[0, times.indexOf(0) !== -1 ? peak : 0], [1, times.indexOf(0) !== -1 ? peak : 0]];
    times.forEach(function (t) { if (t > 0.03) pts.push([t - 0.03, 0]); pts.push([t, peak]); if (t + 0.14 < 1) pts.push([t + 0.14, 0]); });
    pts.sort(function (x, y) { return x[0] - y[0]; });
    var out = [];
    pts.forEach(function (p) { if (!out.length || p[0] > out[out.length - 1].offset + 0.0005) out.push({ offset: p[0], opacity: p[1] }); });
    return out;
  }
  var animIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      (en.target._anims || []).forEach(function (an) { if (en.isIntersecting) an.play(); else an.pause(); });
    });
  }) : null;
  function startAnims(root) {
    if (reduceMotion.matches || !root) return; // Bewegung reduzieren: Standbild mit Ballspur
    $all('svg.ex-anim:not(.static):not([data-started])', root).forEach(function (svg) {
      svg.setAttribute('data-started', '');
      var a = EX[svg.dataset.ex].anim, o = { duration: a.dur, iterations: Infinity };
      var list = [];
      function run(sel, kfs) { var el = $(sel, svg); if (el) list.push(el.animate(kfs, o)); }
      run('.a-ball', keyframes(a.ball, function (f) { return { transform: bpos(f) }; }));
      if ($('.a-sh', svg)) run('.a-sh', keyframes(a.ball, function (f) { var h = f[3] || 0; return { transform: fpos(f) + ' scale(' + (1 - 0.4 * h) + ')', opacity: 0.22 - 0.12 * h }; }));
      ['L', 'R', 'P'].forEach(function (k) { if (a[k]) run('.a-' + k, keyframes(a[k], function (f) { return { transform: fpos(f) }; })); });
      if (a.hits) run('.a-hit', pulseFrames(a.hits, 0.9));
      if (a.target) run('.a-target', [{ offset: 0, opacity: 1 }, { offset: Math.max(0.01, a.target - 0.02), opacity: 1 }, { offset: a.target, opacity: 0.3 }, { offset: Math.min(0.99, a.target + 0.12), opacity: 1 }, { offset: 1, opacity: 1 }]);
      $all('.a-cue', svg).forEach(function (el) {
        var on = el.getAttribute('data-on').split(',').map(Number);
        var k = [{ offset: 0, opacity: 0 }];
        if (on[0] > 0.04) k.push({ offset: on[0] - 0.04, opacity: 0 });
        k.push({ offset: on[0], opacity: 1 }, { offset: on[1], opacity: 1 });
        if (on[1] + 0.05 < 1) k.push({ offset: on[1] + 0.05, opacity: 0 });
        k.push({ offset: 1, opacity: 0 });
        list.push(el.animate(k, o));
      });
      if (a.fade) run('.a-scene', [{ offset: 0, opacity: 1 }, { offset: a.fade[0], opacity: 1 }, { offset: (a.fade[0] + a.fade[1]) / 2, opacity: 0 }, { offset: a.fade[1], opacity: 0 }, { offset: 1, opacity: 1 }]);
      svg._anims = list;
      if (animIO) { list.forEach(function (an) { an.pause(); }); animIO.observe(svg); }
    });
  }

  /* ---------- Hero-Grafik ---------- */
  function heroSVG() {
    var stripes = '';
    for (var i = 0; i < 8; i++) stripes += '<rect x="' + (i * 43) + '" y="0" width="21.5" height="150" fill="#ffffff" opacity="0.035"/>';
    function cone(x, y) {
      return '<g><ellipse cx="' + x + '" cy="' + (y + 9) + '" rx="10" ry="2.6" fill="#000" opacity="0.25"/>' +
        '<path d="M' + (x - 8) + ' ' + (y + 8) + 'L' + x + ' ' + (y - 11) + 'L' + (x + 8) + ' ' + (y + 8) + 'Z" fill="#7ED957"/>' +
        '<path d="M' + (x - 4.4) + ' ' + (y - 0.5) + 'H' + (x + 4.4) + '" stroke="#ffffff" stroke-width="2.2" opacity="0.85"/></g>';
    }
    var cones = cone(250, 50) + cone(272, 78) + cone(294, 50) + cone(316, 78);
    return '<svg viewBox="0 0 343 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16573B"/><stop offset="1" stop-color="#0F3D2A"/></linearGradient></defs>' +
      '<rect width="343" height="150" fill="url(#hg)"/>' + stripes +
      '<g fill="none" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5">' +
      '<rect x="12" y="12" width="319" height="126" rx="3"/><path d="M171.5 12v126"/><circle cx="171.5" cy="75" r="24"/>' +
      '<rect x="279" y="42" width="52" height="66"/><rect x="12" y="42" width="52" height="66"/></g>' +
      '<circle cx="171.5" cy="75" r="2.5" fill="#ffffff" fill-opacity="0.35"/>' +
      cones +
      '<path d="M248 104 C 256 98, 262 98, 270 92" fill="none" stroke="#7ED957" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>' +
      '<g><ellipse cx="236" cy="115" rx="11" ry="3" fill="#000" opacity="0.25"/><circle cx="236" cy="104" r="10.5" fill="#ffffff"/>' +
      '<path d="M236 99.2l4.5 3.3-1.7 5.3h-5.6l-1.7-5.3z" fill="#0F3D2A"/></g>' +
      '</svg>';
  }


  /* ---------- Intensität: was sie für die Einheit bedeutet ---------- */
  var INT_HINT = {
    leicht: 'Lockeres Tempo, Fokus auf saubere Technik. Messen ist heute freiwillig.',
    mittel: 'Zügiges Tempo mit kurzen Pausen.',
    hoch: 'Volles Tempo, heute darfst du Bestwerte jagen.'
  };
  // Vorschlag für die Variante eines Blocks, abhängig von der geplanten Intensität.
  // Wird nur vorgeschlagen, nie automatisch gesetzt, damit Messwerte vergleichbar bleiben.
  function variantSuggestion(s, b) {
    if (s.intensity === 'hoch' && b.variant === 'standard') {
      var c = compare(b.exId, 'standard');
      var ready = c && c.count >= 2 && (EX[b.exId].measure.type !== 'scale' || c.cur.num >= 4);
      if (ready) return { v: 'schwer', why: 'Standard sitzt, heute ist ein harter Tag.' };
    }
    if (s.intensity === 'leicht' && b.variant === 'schwer') return { v: 'standard', why: 'Heute ist ein leichter Tag.' };
    return null;
  }
  // Fühlten sich leicht geplante Einheiten zuletzt hart an?
  function intensityWarning() {
    var light = state.logs.filter(function (l) {
      var s = sessionById(l.sessionId), plan = l.planned || (s && s.intensity);
      return plan === 'leicht' && l.intensity;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 3);
    return light.filter(function (l) { return l.intensity === 'hoch'; }).length >= 2;
  }

  /* ---------- Cockpit ---------- */
  function renderCockpit() {
    var el = $('#view-cockpit');
    var anim = !entered.cockpit;
    entered.cockpit = true;
    var t = todayISO();
    var dayIdx = diffDays(state.startDate, t) + 1;
    var heroLabel = dayIdx >= 1 && dayIdx <= 30
      ? '<div class="small">Planwoche ' + Math.ceil(dayIdx / 7) + '</div><div class="big">Tag ' + dayIdx + ' von 30</div>'
      : dayIdx > 30 ? '<div class="small">30-Tage-Plan</div><div class="big">Plan beendet</div>'
      : '<div class="small">30-Tage-Plan</div><div class="big">Start ' + fmtDay(state.startDate) + '</div>';

    function e(d, rise, dur, fadeOnly) {
      if (!anim) return '';
      return ' enter' + (fadeOnly ? ' fade-only' : '') + '" style="--d:' + d + 'ms;--rise:' + rise + 'px;--dur:' + dur + 'ms';
    }

    var up = upcoming();
    var s = up[0] || null;
    var html = '';
    html += '<p class="eyebrow">' + esc(fmtLong(t)) + '</p><h1 class="large-title">Cockpit</h1>';
    html += '<div class="hero' + e(0, 0, 260, true) + '">' + heroSVG() + '<div class="hero-label">' + heroLabel + '</div></div>';

    // Heute
    if (s) {
      var isToday = s.date === t;
      var todayDone = !isToday && sessionsOn(t).some(function (x) { return x.status === 'erledigt'; });
      var eyebrow = isToday ? 'Heute' : (todayDone ? 'Heute erledigt · Als Nächstes' : 'Nächste Einheit');
      var others = sessionsOn(s.date).filter(function (x) { return x.id !== s.id && isOpen(x); }).length;
      html += '<div class="card today' + e(0, 12, 280) + '">' +
        '<div class="today-top"><div><p class="caption">' + esc(eyebrow) + '</p>' +
        '<h2>' + esc(focusOf(s)) + '</h2>' +
        '<p class="subhead">' + esc(fmtLong(s.date)) + ' · Tag ' + s.day + ' von 30</p></div></div>' +
        '<div class="meta-row">' + (s.status === 'verschoben' ? statusBadge(s) : '') + (s.isTest ? '<span class="badge test">Test</span>' : '') + '<span class="meta">' + plannedMinutes(s) + ' Min. geplant</span><span class="meta accent">' + INT_LABEL[s.intensity] + ' geplant</span>' +
        (isMatch(s.date) ? '<span class="meta warn">Spieltag</span>' : '') + '</div>' +
        (isMatch(s.date) ? '<p class="helper">Heute ist Spieltag. Halte die Einheit kurz und locker oder lass sie aus.</p>' : '<p class="helper">' + esc(INT_HINT[s.intensity]) + '</p>') +
        '<ul class="ex-list">' + s.exercises.map(function (b, i) {
          return '<li><span class="ex-index">' + (i + 1) + '</span><span class="ex-name">' + esc(EX[b.exId].name) +
            (b.variant !== 'standard' ? '<small>' + VAR_LABEL[b.variant] + '</small>' : '') + '</span><span class="ex-min">' + b.minutes + ' Min.</span></li>';
        }).join('') + '</ul>' +
        (others ? '<p class="helper">' + (others === 1 ? 'An diesem Tag ist noch eine weitere Einheit geplant.' : 'An diesem Tag sind noch ' + others + ' weitere Einheiten geplant.') + '</p>' : '') +
        '<button class="btn btn-primary btn-block btn-start" data-action="live-start" data-id="' + s.id + '">' + I.play + (live ? 'Training fortsetzen' : 'Training starten') + '</button>' +
        '<div class="btn-row" style="margin-top:10px"><button class="btn btn-secondary" data-action="open-session" data-id="' + s.id + '">Details ansehen</button>' +
        '<button class="btn btn-secondary" data-action="open-log" data-id="' + s.id + '">Nachtragen</button></div>' +
        '</div>';
    } else {
      html += '<div class="card today' + e(0, 12, 280) + '"><p class="caption">Heute</p><h2>Keine offene Einheit</h2>' +
        '<p class="subhead">Alle Einheiten sind erledigt, ausgelassen oder liegen in der Vergangenheit. Im Trainingsplan kannst du eine Einheit auf ein neues Datum verschieben.</p>' +
        '<div class="btn-row" style="grid-template-columns:1fr"><button class="btn btn-secondary" data-action="tab" data-tab="plan">Zum Trainingsplan</button></div></div>';
    }

    if (intensityWarning()) {
      html += '<div class="card suggest-card"><p class="subhead"><strong>Achtung, Belastung:</strong> Deine leicht geplanten Einheiten haben sich zuletzt hart angefühlt. Nimm an Teamtagen bewusst Tempo raus oder wähle die leichtere Variante.</p></div>';
    }

    // Woche
    html += '<div class="' + (anim ? 'enter" style="--d:50ms;--rise:8px;--dur:240ms' : '') + '" id="weekBlock">' + weekHTML() + '</div>';

    // Kennzahlen
    html += '<h2 class="section-title' + e(80, 6, 220) + '">Kennzahlen</h2>';
    html += '<div class="stats' + e(80, 6, 220) + '">' +
      '<div class="stat"><div class="label">Erledigte Einheiten</div><div class="value">' + doneCount() + '<small> / 30</small></div></div>' +
      '<div class="stat"><div class="label">Trainierte Minuten</div><div class="value">' + fmtInt(minutesTrained()) + '</div></div></div>';

    // Nächste Übungen
    var next = up.slice(s ? 1 : 0, (s ? 1 : 0) + 3);
    if (next.length) {
      html += '<h2 class="section-title' + e(100, 4, 200) + '">Als Nächstes</h2>' +
        '<div class="card-group next-list' + e(100, 4, 200) + '">' + next.map(function (x) { return sessionRow(x, { exercises: true }); }).join('') + '</div>';
    }

    html += '<p class="hint-line' + e(100, 0, 200, true) + '">' + I.lock.replace('<svg', '<svg') + 'Deine Daten sind nur auf diesem Gerät gespeichert.</p>';
    el.innerHTML = html;
  }

  function weekHTML() {
    var t = todayISO();
    var mon = addDays(mondayOf(t), weekOffset * 7);
    var sun = addDays(mon, 6);
    var label = weekOffset === 0 ? 'Diese Woche' : weekOffset === 1 ? 'Nächste Woche' : weekOffset === -1 ? 'Letzte Woche' : 'Woche';
    var planEnd = addDays(state.startDate, 29);
    var cells = '';
    for (var i = 0; i < 7; i++) {
      var d = addDays(mon, i), w = wdOf(d);
      var ss = sessionsOn(d);
      var inPlan = d >= state.startDate && d <= planEnd;
      var team = isTeam(d);
      var desc = fmtLong(d) + (ss.length ? ', ' + ss.map(function (x) { return 'Tag ' + x.day + ' ' + STATUS_LABEL[x.status]; }).join(', ') : ', keine Kellereinheit') + (team ? ', Mannschaftstraining' : '') + (isMatch(d) ? ', Spieltag' : '');
      cells += '<button class="week-day' + (d === t ? ' is-today' : '') + (!ss.length && !inPlan ? ' outside' : '') + '" data-action="day" data-date="' + d + '" aria-label="' + esc(desc) + '">' +
        '<span class="wd">' + WD_SHORT[w] + '</span><span class="dn">' + toDate(d).getDate() + '</span>' +
        '<span class="dots">' + (ss.length > 2 ? statusDot(ss[0]) + '<span class="more">+' + (ss.length - 1) + '</span>' : ss.map(statusDot).join('')) + '</span>' +
        (team ? '<span class="tag team">Team</span>' : '') + (isMatch(d) ? '<span class="tag match">Spiel</span>' : '') +
        '</button>';
    }
    return '<div class="week-head"><h2 class="section-title">' + label + '</h2><div class="week-nav">' +
      '<button class="icon-btn" data-action="week" data-dir="-1" aria-label="Vorherige Woche">' + I.left + '</button>' +
      '<button class="icon-btn" data-action="week" data-dir="1" aria-label="Nächste Woche">' + I.right + '</button></div></div>' +
      '<p class="week-range" id="weekRange">' + fmtDay(mon) + ' – ' + fmtDay(sun) + '</p>' +
      '<div class="card week-card"><div class="week-grid" id="weekGrid">' + cells + '</div>' +
      '<div class="legend"><span><span class="sdot geplant"></span>Geplant</span><span><span class="sdot erledigt">' + I.check + '</span>Erledigt</span>' +
      '<span><span class="sdot verschoben">' + I.arrow + '</span>Verschoben</span><span><span class="sdot ausgelassen">' + I.dash + '</span>Ausgelassen</span>' +
      '<span><span class="tag team">Team</span>Mannschaftstraining</span><span><span class="tag match">Spiel</span>Spieltag</span></div></div>';
  }

  var lastWeekNav = 0;
  function changeWeek(dir) {
    weekOffset += dir;
    var now = Date.now(), rapid = now - lastWeekNav < 260;
    lastWeekNav = now;
    var block = $('#weekBlock');
    if (!block) return;
    block.innerHTML = weekHTML();
    var grid = $('#weekGrid'), range = $('#weekRange');
    var easing = 'cubic-bezier(0.23, 1, 0.32, 1)';
    if (rapid) return; // wiederholtes Tippen: sofort, ohne Aufbau
    if (reduceMotion.matches) {
      grid.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 160, easing: 'ease' });
    } else {
      grid.animate([{ opacity: 0, transform: 'translateX(' + (dir * 16) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: easing });
      range.animate([{ opacity: 0, transform: 'translateX(' + (dir * 6) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: easing });
    }
  }

  /* ---------- Trainingsplan ---------- */
  function renderPlan() {
    var el = $('#view-plan');
    var anim = !entered.plan;
    entered.plan = true;
    var list = sorted();
    var open = list.filter(isOpen).length;
    var delays = [0, 25, 45, 60, 70, 78, 80];
    var html = '<p class="eyebrow">30 Tage · Start ' + esc(fmtShort(state.startDate)) + '</p><h1 class="large-title">Trainingsplan</h1>' +
      '<p class="subhead" style="margin:-8px 0 16px">' + doneCount() + ' erledigt · ' + open + ' offen · Tippe auf eine Einheit, um sie anzupassen.</p>' +
      '<div class="card-group" style="margin-bottom:16px"><button class="row" data-action="start-date"><span class="lib-icon">' + I.cal + '</span>' +
      '<span class="row-main"><span class="row-title">Startdatum</span><span class="row-sub">' + esc(fmtLong(state.startDate)) + ' · Tag 30 am ' + esc(fmtShort(addDays(state.startDate, 29))) + '</span></span>' + I.chev + '</button>' +
      '<button class="row" data-action="team-settings"><span class="lib-icon">' + I.team + '</span>' +
      '<span class="row-main"><span class="row-title">Mannschaftstraining</span><span class="row-sub">' + esc(teamDaysText()) + '</span></span>' + I.chev + '</button></div>' +
      '<div class="card-group">' + list.map(function (s, i) {
        return sessionRow(s, anim ? { cls: 'enter', d: delays[Math.min(i, delays.length - 1)] } : {});
      }).join('') + '</div>';
    el.innerHTML = html;
  }

  var WD_ORDER = [1, 2, 3, 4, 5, 6, 0];
  function teamDaysText() {
    var ds = WD_ORDER.filter(function (w) { return state.teamDays.indexOf(w) !== -1; });
    var n = Object.keys(state.teamOverrides).length;
    var txt = ds.length ? ds.map(function (w) { return WD_SHORT[w]; }).join(', ') : 'Keine festen Tage';
    return txt + (n ? ' · ' + n + (n === 1 ? ' Ausnahme' : ' Ausnahmen') : '');
  }
  function openStartDate() {
    openSheet({
      static: true,
      compact: true,
      render: function () {
        return {
          title: 'Startdatum ändern',
          body: '<p class="subhead">Der Plan startet am ' + esc(fmtLong(state.startDate)) + '. Wähle ein neues Startdatum. Alle 30 Einheiten werden um gleich viele Tage verschoben. Übungen, Status und dein Protokoll bleiben erhalten.</p>' +
            '<div class="field"><label for="start-date">Neues Startdatum</label><input class="input" type="date" id="start-date" value="' + todayISO() + '"></div>' +
            '<p class="helper" id="start-info"></p>',
          foot: '<button class="btn btn-primary btn-block" data-action="start-date-confirm">Startdatum übernehmen</button>',
          after: function (root) {
            var inp = $('#start-date', root), info = $('#start-info', root);
            function upd() {
              var v = inp.value;
              if (!isISO(v)) { info.textContent = ''; return; }
              var dd = diffDays(state.startDate, v);
              info.textContent = dd === 0 ? 'Das ist das aktuelle Startdatum.'
                : 'Alle Einheiten rücken ' + Math.abs(dd) + (Math.abs(dd) === 1 ? ' Tag ' : ' Tage ') + (dd > 0 ? 'nach hinten' : 'nach vorne') + '. Tag 1 ist dann ' + fmtLong(v) + ', Tag 30 ' + fmtLong(addDays(v, 29)) + '.';
            }
            inp.addEventListener('input', upd);
            inp.addEventListener('change', upd);
            upd();
          }
        };
      }
    });
  }
  function confirmStartDate() {
    var inp = $('#start-date'), v = inp && inp.value;
    if (!isISO(v)) { inp.classList.add('invalid'); toast('Bitte wähle ein gültiges Datum.', true); return; }
    var dd = diffDays(state.startDate, v);
    if (dd === 0) { toast('Wähle ein anderes Datum.', true); return; }
    state.startDate = v;
    state.sessions.forEach(function (s) { s.date = addDays(s.date, dd); });
    refreshAuto();
    save();
    weekOffset = 0;
    closeSheet();
    refresh();
    toast('Plan startet jetzt am ' + fmtShort(v));
  }

  function openTeamSettings() {
    openSheet({ compact: true, render: function () {
      var body = '<p class="subhead">Wähle die Wochentage mit Mannschaftstraining. An diesen Tagen planen wir die Kellereinheit leicht, mit engem Ballkontakt und wenig Laufarbeit.</p>' +
        '<div class="field"><span class="label">Feste Trainingstage</span><div class="weekday-pick">' +
        WD_ORDER.map(function (w) { var on = state.teamDays.indexOf(w) !== -1; return '<button class="seg" data-action="team-wd" data-value="' + w + '" aria-pressed="' + on + '" aria-label="' + WD_LONG[w] + '">' + WD_SHORT[w] + '</button>'; }).join('') +
        '</div></div>' +
        '<p class="helper">Fällt ein Training aus oder kommt eines dazu, trag es direkt beim Tag ein: in der Wochenübersicht oder in der Einheit.</p>';
      var ex = Object.keys(state.teamOverrides).sort();
      if (ex.length) {
        body += '<h3 class="section-title" style="font-size:20px">Ausnahmen</h3><div class="card-group">' + ex.map(function (dt) {
          return '<div class="row"><span class="row-main"><span class="row-title">' + esc(fmtShort(dt)) + '</span><span class="row-sub">' + (state.teamOverrides[dt] ? 'Zusätzliches Training' : 'Kein Training') + '</span></span>' +
            '<button class="link-btn" data-action="team-reset" data-date="' + dt + '">Zurücksetzen</button></div>';
        }).join('') + '</div>';
      }
      return { title: 'Mannschaftstraining', body: body };
    } });
  }

  /* ---------- Übungen ---------- */
  function renderLibrary() {
    var el = $('#view-uebungen');
    var chips = '<button class="chip" data-action="filter" data-value="all" aria-pressed="' + (libFilter === 'all') + '">Alle</button>' +
      D.AREAS.map(function (a) { return '<button class="chip" data-action="filter" data-value="' + a.id + '" aria-pressed="' + (libFilter === a.id) + '">' + a.name + '</button>'; }).join('');
    var list = D.EXERCISES.filter(function (e) { return libFilter === 'all' || e.area === libFilter; });
    el.innerHTML = '<p class="eyebrow">Bibliothek</p><h1 class="large-title">Übungen</h1>' +
      '<p class="subhead" style="margin:-8px 0 14px">' + D.EXERCISES.length + ' Übungen für 3 × 4 m und eine Wand.</p>' +
      '<div class="chips" role="group" aria-label="Nach Technikbereich filtern">' + chips + '</div>' +
      '<div class="card-group">' + list.map(function (e) {
        return '<button class="row" data-action="open-ex" data-id="' + e.id + '"><span class="lib-thumb">' + exAnimSVG(e, 'static') + '</span>' +
          '<span class="row-main"><span class="row-title">' + esc(e.name) + '</span><span class="row-sub">' + esc(AREA[e.area].name + ' · ' + e.measure.label) + '</span></span>' + I.chev + '</button>';
      }).join('') + '</div>';
  }

  /* ---------- Fortschritt ---------- */
  function renderProgress() {
    var el = $('#view-fortschritt');
    var html = '<p class="eyebrow">Dein Protokoll</p><h1 class="large-title">Fortschritt</h1>';
    html += '<div class="stats"><div class="stat"><div class="label">Erledigte Einheiten</div><div class="value">' + doneCount() + '<small> / 30</small></div></div>' +
      '<div class="stat"><div class="label">Trainierte Minuten</div><div class="value">' + fmtInt(minutesTrained()) + '</div></div></div>';

    // Skill-Schwerpunkte
    var mins = {}, total = 0;
    D.AREAS.forEach(function (a) { mins[a.id] = 0; });
    state.sessions.forEach(function (s) {
      if (s.status !== 'erledigt') return;
      s.exercises.forEach(function (b) { mins[EX[b.exId].area] += b.minutes; total += b.minutes; });
    });
    html += '<h2 class="section-title">Trainierte Schwerpunkte<span class="sub">Minuten pro Bereich aus erledigten Einheiten (laut Blockplanung)</span></h2>';
    if (!total) {
      html += emptyState('Noch keine erledigte Einheit.');
    } else {
      var max = Math.max.apply(null, D.AREAS.map(function (a) { return mins[a.id]; }));
      html += '<div class="card area-bars">' + D.AREAS.map(function (a) {
        var f = max ? mins[a.id] / max : 0;
        return '<div class="area-bar"><div class="top"><span>' + a.name + '</span><span>' + mins[a.id] + ' Min.</span></div>' +
          '<div class="track"><div class="fill" style="transform:scaleX(' + f.toFixed(3) + ')"></div></div></div>';
      }).join('') + '</div>';
    }

    // Messwerte und Bestwerte
    html += '<h2 class="section-title">Messwerte und Bestwerte<span class="sub">Verglichen wird nur dieselbe Übung mit derselben Variante.</span></h2>';
    if (!state.logs.length) {
      html += emptyState('Noch keine Einträge. Erfasse deine erste Einheit.', upcoming().length > 0);
    } else {
      var cards = [];
      D.EXERCISES.forEach(function (ex) {
        VARIANTS.forEach(function (v) {
          var c = compare(ex.id, v);
          if (c) cards.push(cmpCard(c, v));
        });
      });
      html += cards.length ? cards.join('') : emptyState('Noch keine Messwerte erfasst. Du kannst sie beim Erfassen einer Einheit eintragen.');
    }

    // Offene Schwächen
    html += '<h2 class="section-title">Offene Schwächen<span class="sub">Deine eigene Liste. Lege Punkte mit «Diese Übung vertiefen» an.</span></h2>';
    var openW = state.weaknesses.filter(function (w) { return !w.done; });
    var doneW = state.weaknesses.filter(function (w) { return w.done; });
    if (!state.weaknesses.length) {
      html += '<div class="card"><p class="subhead">Noch keine Punkte. Tippe bei einer Übung oder einem Messwert auf «Diese Übung vertiefen».</p></div>';
    } else {
      html += '<div class="card-group">' + (openW.length ? openW.map(weakRow).join('') : '<div class="row"><span class="row-main"><span class="row-sub">Alle Punkte sind abgehakt.</span></span></div>') + '</div>';
      if (doneW.length) html += '<p class="caption" style="margin:16px 2px 8px">Abgehakt</p><div class="card-group">' + doneW.map(weakRow).join('') + '</div>';
    }

    // Nächste Übungen
    var nx = upcoming().slice(0, 3);
    html += '<h2 class="section-title">Nächste Übungen</h2>';
    html += nx.length ? '<div class="card-group">' + nx.map(function (s) { return sessionRow(s, { exercises: true }); }).join('') + '</div>'
      : '<div class="card"><p class="subhead">Keine offene Einheit mehr geplant.</p></div>';

    // Protokoll
    html += '<h2 class="section-title">Protokoll</h2>';
    if (!state.logs.length) {
      html += emptyState('Noch keine Einträge. Erfasse deine erste Einheit.');
    } else {
      var logs = state.logs.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.createdAt < b.createdAt ? 1 : -1); });
      html += '<div class="card-group">' + logs.map(function (l) {
        var s = sessionById(l.sessionId);
        var sub = (l.duration != null ? l.duration + ' Min.' : 'Dauer –') + ' · ' + (l.intensity ? INT_LABEL[l.intensity] : 'Intensität –') + (l.note ? ' · Notiz' : '');
        return '<button class="row" data-action="open-session" data-id="' + l.sessionId + '"><span class="day-badge"><span class="k">Tag</span><span class="v">' + (s ? s.day : '–') + '</span></span>' +
          '<span class="row-main"><span class="row-title">' + esc(fmtShort(l.date) + (s ? ' · ' + focusOf(s) : '')) + '</span><span class="row-sub">' + esc(sub) + '</span></span>' + I.chev + '</button>';
      }).join('') + '</div>';
    }

    // Daten
    html += '<h2 class="section-title">Daten</h2>' +
      '<div class="card data-card"><p class="subhead">Deine Daten bleiben auf diesem Gerät. Nutze Tekk immer vom Home-Bildschirm aus, denn Safari und die Home-Bildschirm-App speichern getrennt.</p>' +
      '<p class="footnote">Sichere deine Daten ab und zu mit einem Export, zum Beispiel in der App «Dateien».</p>' +
      '<div class="btn-row"><button class="btn btn-secondary" data-action="export">Daten exportieren</button>' +
      '<button class="btn btn-secondary" data-action="import">Daten importieren</button></div>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden></div>';

    el.innerHTML = html;
  }

  function cmpCard(c, v) {
    var ex = c.ex;
    var dirTxt = ex.measure.better === 'lower' ? 'Kürzer ist besser' : (ex.measure.type === 'seconds' ? 'Länger ist besser' : 'Höher ist besser');
    return '<div class="card">' +
      '<div class="block-title"><span class="caption">' + VAR_LABEL[v] + ' · ' + esc(ex.measure.label) + '</span><span class="headline">' + esc(ex.name) + '</span></div>' +
      '<div class="cmp-grid">' +
      '<div><div class="k">Aktuell</div><div class="v">' + valueHTML(ex, c.cur.raw) + '</div><div class="footnote">' + esc(fmtShort(c.cur.date)) + '</div></div>' +
      '<div><div class="k">Vorher</div><div class="v">' + (c.prev ? valueHTML(ex, c.prev.raw) : '–') + '</div><div class="footnote">' + (c.prev ? esc(fmtShort(c.prev.date)) : 'Noch kein Vergleich') + '</div></div>' +
      '<div><div class="k">Veränderung</div><div class="v">' + deltaHTML(c) + '</div></div>' +
      '<div><div class="k">Bestwert</div><div class="v">' + valueHTML(ex, c.best.raw) + '</div><div class="footnote">' + esc(dirTxt) + ' · ' + c.count + (c.count === 1 ? ' Messung' : ' Messungen') + '</div></div>' +
      '</div>' + deepenBtn(ex.id, true) + '</div>';
  }

  function deepenBtn(exId, link) {
    var has = state.weaknesses.some(function (w) { return w.exId === exId && !w.done; });
    if (link) return has ? '<p class="footnote" style="margin-top:12px">Steht auf deiner Liste «Offene Schwächen».</p>'
      : '<button class="link-btn" style="margin-top:6px" data-action="deepen" data-id="' + exId + '">Diese Übung vertiefen</button>';
    return has ? '<button class="btn btn-secondary btn-block" disabled>Steht auf deiner Liste</button>'
      : '<button class="btn btn-secondary btn-block" data-action="deepen" data-id="' + exId + '">Diese Übung vertiefen</button>';
  }

  function weakRow(w) {
    var ex = EX[w.exId];
    return '<div class="row' + (w.done ? ' weak-done' : '') + '">' +
      '<button class="check" role="checkbox" aria-checked="' + w.done + '" aria-label="' + esc(ex.name) + ' abhaken" data-action="weak-toggle" data-id="' + w.id + '"><span class="box">' + I.check + '</span></button>' +
      '<span class="row-main" data-action="open-ex" data-id="' + ex.id + '" role="button"><span class="row-title">' + esc(ex.name) + '</span>' +
      '<span class="row-sub">Leichtere Variante: ' + esc(ex.variants.leicht) + '</span></span>' +
      '<button class="icon-btn" data-action="open-ex" data-id="' + ex.id + '" aria-label="Anleitung öffnen">' + I.chev + '</button></div>';
  }

  /* ---------- Navigation ---------- */
  var renderers = { cockpit: renderCockpit, plan: renderPlan, uebungen: renderLibrary, fortschritt: renderProgress };

  function switchTab(tab) {
    var sc = $('#scroller');
    if (tab === currentTab) {
      sc.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }
    scrollPos[currentTab] = sc.scrollTop;
    currentTab = tab;
    $all('.view').forEach(function (v) { v.hidden = v.dataset.view !== tab; });
    $all('.tabbar > .tab').forEach(function (b) { if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    renderers[tab]();
    sc.scrollTop = scrollPos[tab] || 0;
    if (tabLens) tabLens.follow(tab);
  }

  function refresh() {
    renderers[currentTab]();
    renderBanner();
    sheets.forEach(function (l) { if (!l.static) renderLayer(l); });
    flashBadge = null;
  }

  /* ---------- Sheets ---------- */
  var sheets = [];

  function openSheet(opts) {
    var layer = document.createElement('div');
    layer.className = 'sheet-layer';
    layer.innerHTML = '<div class="scrim" data-action="close-sheet"></div><div class="sheet' + (opts.compact ? ' compact' : '') + '" role="dialog" aria-modal="true"><div class="sheet-bar"></div><div class="sheet-body"></div><div class="sheet-foot" hidden></div></div>';
    var l = { el: layer, render: opts.render, static: !!opts.static, title: opts.title };
    $('#sheets').appendChild(layer);
    if (sheets.length) sheets[sheets.length - 1].el.classList.add('under');
    sheets.push(l);
    renderLayer(l);
    layer.getBoundingClientRect(); // Startzustand festhalten
    layer.classList.add('open');
    attachSheetDrag(l);
    return l;
  }

  // Der Griff oben sieht ziehbar aus, also ist er es auch: 1:1 nach unten, Wurf oder halbe Strecke schliesst
  function attachSheetDrag(l) {
    var bar = $('.sheet-bar', l.el), sheet = $('.sheet', l.el), scrim = $('.scrim', l.el);
    var pid = null, y0 = 0, t0 = 0, dy = 0, h = 1, hist = [];
    bar.addEventListener('pointerdown', function (e) {
      if (pid !== null || e.target.closest('button') || sheets[sheets.length - 1] !== l) return;
      pid = e.pointerId; y0 = e.clientY; t0 = performance.now(); dy = 0; hist = [{ t: t0, y: 0 }];
      h = sheet.getBoundingClientRect().height || 1;
      try { bar.setPointerCapture(pid); } catch (err) {}
      sheet.style.transition = 'none';
      scrim.style.transition = 'none';
    });
    bar.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pid) return;
      var raw = e.clientY - y0;
      dy = raw >= 0 ? raw : -rubber(-raw, 80); // nach oben nur mit Widerstand
      sheet.style.transform = 'translateY(' + dy + 'px)';
      scrim.style.opacity = String(Math.max(0, 1 - Math.max(0, dy) / h));
      var now = performance.now();
      hist.push({ t: now, y: dy });
      while (hist.length > 2 && now - hist[0].t > 80) hist.shift();
    });
    function end(e) {
      if (e.pointerId !== pid) return;
      pid = null;
      var a = hist[0], b = hist[hist.length - 1];
      var v = b.t > a.t ? (b.y - a.y) / (b.t - a.t) : 0; // px/ms
      if (performance.now() - b.t > 60) v = 0;
      var dismiss = dy > h * 0.35 || (dy > 24 && v > 0.45);
      // Inline-Werte lösen: die CSS-Transition läuft vom aktuellen Bildschirmwert weiter
      sheet.style.transition = ''; scrim.style.transition = '';
      sheet.style.transform = ''; scrim.style.opacity = '';
      if (dismiss) closeSheet();
    }
    bar.addEventListener('pointerup', end);
    bar.addEventListener('pointercancel', end);
  }

  function renderLayer(l) {
    var r = l.render();
    var body = $('.sheet-body', l.el), foot = $('.sheet-foot', l.el), bar = $('.sheet-bar', l.el);
    var st = body.scrollTop;
    bar.innerHTML = '<span class="t">' + esc(r.title || '') + '</span><button class="icon-btn close" data-action="close-sheet" aria-label="Schliessen">' + I.close + '</button>';
    body.innerHTML = r.body;
    if (r.foot) { foot.innerHTML = r.foot; foot.hidden = false; } else { foot.innerHTML = ''; foot.hidden = true; }
    body.scrollTop = st;
    $('.sheet', l.el).setAttribute('aria-label', r.title || 'Details');
    if (r.after) r.after(l.el);
    startAnims(l.el);
  }

  function closeSheet() {
    var l = sheets.pop();
    if (!l) return;
    l.el.classList.remove('open');
    if (sheets.length) sheets[sheets.length - 1].el.classList.remove('under');
    setTimeout(function () { l.el.remove(); }, reduceMotion.matches ? 220 : 260);
  }
  function closeAllSheets() { while (sheets.length) closeSheet(); }

  /* ---------- Dialog ---------- */
  function confirmDialog(o) {
    return new Promise(function (resolve) {
      var layer = document.createElement('div');
      layer.className = 'dialog-layer';
      layer.innerHTML = '<div class="scrim"></div><div class="dialog" role="alertdialog" aria-modal="true"><h3>' + esc(o.title) + '</h3><p>' + esc(o.text) + '</p>' +
        '<div class="btn-row"><button class="btn btn-secondary" data-r="0">' + esc(o.cancel || 'Abbrechen') + '</button>' +
        '<button class="btn ' + (o.danger ? 'btn-danger' : 'btn-primary') + '" data-r="1">' + esc(o.ok) + '</button></div></div>';
      document.body.appendChild(layer);
      layer.getBoundingClientRect();
      layer.classList.add('open');
      function done(v) {
        layer.classList.remove('open');
        setTimeout(function () { layer.remove(); }, 200);
        resolve(v);
      }
      layer.addEventListener('click', function (e) {
        var b = e.target.closest('[data-r]');
        if (b) done(b.dataset.r === '1');
        else if (e.target.classList.contains('scrim')) done(false);
      });
    });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg, isError) {
    var t = $('#toast');
    t.className = 'toast' + (isError ? ' error' : '');
    t.innerHTML = '<span class="ok">' + (isError ? I.close.replace('viewBox="0 0 24 24"', 'viewBox="0 0 24 24" style="stroke-width:3"') : I.check) + '</span><span>' + esc(msg) + '</span>';
    t.getBoundingClientRect();
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  /* ---------- Sheet: Einheit ---------- */
  function openSession(id) {
    openSheet({ render: function () { return sessionSheet(id); } });
  }

  function sessionSheet(id) {
    var s = sessionById(id);
    if (!s) return { title: '', body: '<p class="subhead">Diese Einheit gibt es nicht mehr.</p>' };
    var log = logFor(id);
    var body = '<p class="eyebrow">' + esc(fmtLong(s.date)) + '</p><h2 class="sheet-title">' + esc(focusOf(s)) + '</h2>' +
      '<div class="meta-row" style="margin-top:8px">' + statusBadge(s, true) + (s.isTest ? '<span class="badge test">Testeinheit</span>' : '') + (isMatch(s.date) ? '<span class="badge geplant">Spieltag</span>' : '') + '</div>';
    if (s.isTest) body += '<p class="helper">Tag 1, 10, 20 und 30 sind identische Testeinheiten. Miss immer mit demselben Aufbau, dann sind die Werte vergleichbar.</p>';
    if (isMatch(s.date)) body += '<div class="card" style="margin-top:14px;background:#FFF8E5"><p class="subhead"><strong>Spieltag:</strong> Halte die Einheit kurz und locker oder lass sie aus.</p>' +
      (s.status !== 'ausgelassen' && s.status !== 'erledigt' ? '<button class="btn btn-secondary btn-block" style="margin-top:12px" data-action="status" data-id="' + id + '" data-value="ausgelassen">Heute auslassen</button>' : '') + '</div>';
    else if (isMatch(addDays(s.date, -1))) body += '<p class="helper">Tag nach dem Spiel: Die Einheit ist als «Leicht» geplant.</p>';

    if (s.status !== 'erledigt' || live) body += '<button class="btn btn-primary btn-block btn-start" data-action="live-start" data-id="' + id + '">' + I.play + (live ? 'Training fortsetzen' : 'Training starten') + '</button>';

    // Status
    body += '<div class="field"><span class="label">Status</span><div class="seg-group wrap">' + STATUSES.map(function (st) {
      return seg('status', st, s.status, STATUS_LABEL[st], st === 'erledigt' ? ' status-erledigt' : '');
    }).join('').replace(/data-action="status"/g, 'data-action="status" data-id="' + id + '"') + '</div>' +
      (s.status === 'verschoben' ? '<p class="helper">Neues Datum: ' + esc(fmtLong(s.date)) + '. Tippe nochmals auf «Verschoben», um ein anderes Datum zu wählen.</p>' : '') + '</div>';

    // Geplant
    body += '<h3 class="section-title" style="font-size:20px">Geplant</h3><div class="card">' +
      '<div class="block-head"><div class="block-title"><span class="caption">Dauer</span><span class="headline">' + plannedMinutes(s) + ' Min.</span></div></div>' +
      '<div class="field" style="margin-top:14px"><span class="label">Intensität' + (s.intensityAuto ? ' · automatisch' : '') + '</span><div class="seg-group">' +
      INTENSITIES.map(function (it) { return seg('intensity', it, s.intensity, INT_LABEL[it]).replace('data-action="intensity"', 'data-action="intensity" data-id="' + id + '"'); }).join('') + '</div>' +
      (!s.intensityAuto ? '<button class="link-btn" data-action="intensity-auto" data-id="' + id + '">Automatisch nach Wochentag planen</button>' : '') + '</div>' +
      '<p class="helper">' + esc(INT_HINT[s.intensity]) + '</p>' +
      s.exercises.map(function (b, i) {
        var sg = variantSuggestion(s, b);
        return sg ? '<div class="suggest"><span>Vorschlag für Block ' + (i + 1) + ' (' + esc(EX[b.exId].name) + '): <strong>' + VAR_LABEL[sg.v] + '</strong>. ' + esc(sg.why) + '</span>' +
          '<button class="link-btn" data-action="variant" data-id="' + id + '" data-i="' + i + '" data-value="' + sg.v + '">Übernehmen</button></div>' : '';
      }).join('') + '</div>';

    // Tatsächlich
    body += '<h3 class="section-title" style="font-size:20px">Tatsächlich</h3>';
    if (log) {
      body += '<div class="card"><div class="cmp-grid" style="margin-top:0">' +
        '<div><div class="k">Datum</div><div class="v" style="font-size:17px">' + esc(fmtShort(log.date)) + '</div></div>' +
        '<div><div class="k">Dauer</div><div class="v" style="font-size:17px">' + (log.duration != null ? log.duration + ' Min.' : '–') + '</div></div>' +
        '<div><div class="k">Intensität</div><div class="v" style="font-size:17px">' + (log.intensity ? INT_LABEL[log.intensity] : '–') + '</div></div></div>' +
        (log.entries || []).map(function (en) {
          var ex = EX[en.exId];
          return '<div class="block-head" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><div class="block-title"><span class="caption">' + VAR_LABEL[en.variant] + '</span><span class="headline">' + esc(ex.name) + '</span></div><span class="num" style="font-weight:600">' + esc(en.value != null ? formatValue(ex, en.value) + (en.attempts && en.attempts.length > 1 ? ' (bester von ' + en.attempts.length + ')' : '') : 'kein Messwert') + '</span></div>';
        }).join('') +
        (log.note ? '<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><span class="caption">Notiz</span><p class="note-text">' + esc(log.note) + '</p></div>' : '') +
        '</div>';
    } else {
      body += '<div class="card"><p class="subhead">Noch nicht erfasst. Tippe nach dem Training auf «Einheit erfassen».</p></div>';
    }

    // Ablauf
    body += '<h3 class="section-title" style="font-size:20px">Ablauf</h3>';
    body += s.exercises.map(function (b, i) {
      var ex = EX[b.exId];
      return '<div class="block"><div class="block-head"><div class="block-title"><span class="caption">Block ' + (i + 1) + ' · ' + esc(AREA[ex.area].name) + '</span><span class="headline">' + esc(ex.name) + '</span></div>' +
        '<button class="link-btn" data-action="open-ex" data-id="' + ex.id + '">Anleitung</button></div>' +
        '<p class="instruction">' + esc(instructionFor(b)) + '</p>' +
        '<div class="block-controls">' +
        '<div><span class="label">Minuten</span><div class="stepper"><button class="icon-btn" data-action="minutes" data-id="' + id + '" data-i="' + i + '" data-dir="-5" aria-label="5 Minuten weniger"' + (b.minutes <= 5 ? ' disabled style="opacity:.35"' : '') + '>' + I.minus + '</button>' +
        '<span class="val">' + b.minutes + ' Min.</span><button class="icon-btn" data-action="minutes" data-id="' + id + '" data-i="' + i + '" data-dir="5" aria-label="5 Minuten mehr"' + (b.minutes >= 60 ? ' disabled style="opacity:.35"' : '') + '>' + I.plus + '</button></div></div>' +
        '<div><span class="label">Empfohlene Variante</span><div class="seg-group">' + VARIANTS.map(function (v) {
          return '<button class="seg" data-action="variant" data-id="' + id + '" data-i="' + i + '" data-value="' + v + '" aria-pressed="' + (b.variant === v) + '">' + VAR_LABEL[v] + '</button>';
        }).join('') + '</div></div>' +
        '<div><span class="label">Übung tauschen</span><button class="picker-btn" data-action="pick-ex" data-id="' + id + '" data-i="' + i + '">' +
        '<span class="pb-thumb">' + exAnimSVG(ex, 'static') + '</span><span class="pb-main"><span class="pb-title">' + esc(ex.name) + '</span><span class="pb-sub">Andere Übung wählen</span></span>' + I.chev + '</button></div></div></div>';
    }).join('');

    // Spieltag
    body += '<h3 class="section-title" style="font-size:20px">Mannschaftstraining</h3>' + teamToggle(s.date);
    if (isWeekend(s.date)) {
      body += '<h3 class="section-title" style="font-size:20px">Spieltag</h3>' + matchToggle(s.date);
    }

    var foot = '<div class="btn-row">' +
      (s.status !== 'erledigt' ? '<button class="btn btn-secondary" data-action="move" data-id="' + id + '">Verschieben</button>' : '<span></span>') +
      '<button class="btn btn-primary" data-action="open-log" data-id="' + id + '">' + (log ? 'Eintrag bearbeiten' : 'Einheit erfassen') + '</button></div>';
    if (s.status === 'erledigt') foot = '<button class="btn btn-primary btn-block" data-action="open-log" data-id="' + id + '">' + (log ? 'Eintrag bearbeiten' : 'Einheit erfassen') + '</button>';
    return { title: 'Tag ' + s.day + ' von 30', body: body, foot: foot };
  }

  function matchToggle(date) {
    var on = isMatch(date);
    return '<div class="card-group"><div class="row"><span class="row-main"><span class="row-title">' + esc(fmtShort(date)) + ' ist Spieltag</span>' +
      '<span class="row-sub">' + (on ? 'Die Einheit ist leicht geplant, der Tag danach auch.' : 'Trag dein Spiel ein, dann planen wir leichter.') + '</span></span>' +
      '<button class="btn ' + (on ? 'btn-dark' : 'btn-secondary') + '" style="min-height:44px;padding:0 16px" data-action="match" data-date="' + date + '" aria-pressed="' + on + '">' + (on ? 'Spiel ✓' : 'Eintragen') + '</button></div></div>';
  }

  function teamToggle(date) {
    var on = isTeam(date);
    var sub = on ? 'Die Kellereinheit ist leicht geplant.' : 'Kein Mannschaftstraining an diesem Tag.';
    if (typeof state.teamOverrides[date] === 'boolean') sub += ' Nur für diesen Tag geändert.';
    return '<div class="card-group"><div class="row"><span class="row-main"><span class="row-title">Mannschaftstraining am ' + esc(fmtShort(date)) + '</span>' +
      '<span class="row-sub">' + esc(sub) + '</span></span>' +
      '<button class="btn ' + (on ? 'btn-dark' : 'btn-secondary') + '" style="min-height:44px;padding:0 16px" data-action="team-day" data-date="' + date + '" aria-pressed="' + on + '">' + (on ? 'Team ✓' : 'Eintragen') + '</button></div></div>';
  }

  /* ---------- Sheet: Tag (Wochenübersicht) ---------- */
  function openDay(date) {
    var ss = sessionsOn(date);
    if (ss.length === 1) return openSession(ss[0].id);
    openSheet({ render: function () {
      var list = sessionsOn(date), w = wdOf(date);
      var body = '<p class="eyebrow">' + (isTeam(date) ? 'Mannschaftstraining' : isWeekend(date) ? 'Wochenende' : 'Ohne Mannschaftstraining') + '</p><h2 class="sheet-title">' + esc(fmtLong(date)) + '</h2>';
      body += list.length ? '<p class="subhead" style="margin:4px 0 12px">' + (list.length > 1 ? list.length + ' Einheiten an diesem Tag.' : 'Eine Einheit an diesem Tag.') + '</p><div class="card-group">' + list.map(function (s) { return sessionRow(s); }).join('') + '</div>'
        : '<div class="card" style="margin-top:12px"><p class="subhead">An diesem Tag ist keine Kellereinheit geplant.</p></div>';
      body += '<h3 class="section-title" style="font-size:20px">Mannschaftstraining</h3>' + teamToggle(date);
      if (isWeekend(date)) body += '<h3 class="section-title" style="font-size:20px">Spieltag</h3>' + matchToggle(date);
      return { title: fmtShort(date), body: body };
    } });
  }

  /* ---------- Sheet: Verschieben ---------- */
  function openMove(id) {
    var s = sessionById(id);
    openSheet({
      static: true,
      compact: true,
      render: function () {
        return {
          title: 'Einheit verschieben',
          body: '<p class="subhead">Wähle ein neues Datum. Die Einheit behält «Tag ' + s.day + '» und wird nur einmal gezählt.</p>' +
            '<div class="field"><label for="move-date">Neues Datum</label><input class="input" type="date" id="move-date" value="' + s.date + '"></div>' +
            '<p class="helper" id="move-info"></p>',
          foot: '<button class="btn btn-primary btn-block" data-action="move-confirm" data-id="' + id + '">Verschieben</button>',
          after: function (root) {
            var inp = $('#move-date', root), info = $('#move-info', root);
            function upd() {
              var v = inp.value;
              if (!isISO(v)) { info.textContent = ''; return; }
              var other = sessionsOn(v).filter(function (x) { return x.id !== id; });
              info.textContent = v === s.date ? 'Das ist das aktuelle Datum.' : other.length ? 'An diesem Tag ist schon eine Einheit (Tag ' + other.map(function (x) { return x.day; }).join(', ') + '). Beide werden angezeigt.' : fmtLong(v);
            }
            inp.addEventListener('input', upd);
            inp.addEventListener('change', upd);
            upd();
          }
        };
      }
    });
  }

  function confirmMove(id) {
    var s = sessionById(id), inp = $('#move-date');
    var v = inp && inp.value;
    if (!isISO(v)) { inp.classList.add('invalid'); toast('Bitte wähle ein gültiges Datum.', true); return; }
    if (v === s.date) { toast('Wähle ein anderes Datum.', true); return; }
    s.date = v;
    s.status = 'verschoben';
    refreshAuto();
    flashBadge = { id: id, delay: 0 };
    save();
    closeSheet();
    refresh();
    toast('Auf ' + fmtShort(v) + ' verschoben');
  }

  /* ---------- Sheet: Übung wählen ---------- */
  var pickFilter = 'all';
  function openPicker(id, i) {
    pickFilter = 'all';
    openSheet({ render: function () { return pickerSheet(id, i); } });
  }
  function pickerSheet(id, i) {
    var s = sessionById(id), cur = s.exercises[i].exId;
    var chips = '<button class="chip" data-action="pick-filter" data-value="all" aria-pressed="' + (pickFilter === 'all') + '">Alle</button>' +
      D.AREAS.map(function (a) { return '<button class="chip" data-action="pick-filter" data-value="' + a.id + '" aria-pressed="' + (pickFilter === a.id) + '">' + a.name + '</button>'; }).join('');
    var list = D.EXERCISES.filter(function (e) { return pickFilter === 'all' || e.area === pickFilter; });
    var body = '<p class="eyebrow">Block ' + (i + 1) + ' · Tag ' + s.day + '</p><h2 class="sheet-title">Übung wählen</h2>' +
      '<p class="subhead" style="margin:4px 0 14px">Tippe auf eine Übung, um sie für diesen Block zu übernehmen.</p>' +
      '<div class="chips" role="group" aria-label="Nach Technikbereich filtern">' + chips + '</div>' +
      list.map(function (e) {
        var isCur = e.id === cur;
        return '<div class="pick-card' + (isCur ? ' current' : '') + '">' +
          '<button class="pick-main" data-action="pick-choose" data-id="' + id + '" data-i="' + i + '" data-ex="' + e.id + '"' + (isCur ? ' aria-current="true"' : '') + '>' +
          '<span class="pick-anim">' + exAnimSVG(e) + '</span>' +
          '<span class="pick-text"><span class="caption">' + esc(AREA[e.area].name) + '</span><span class="pick-title">' + esc(e.name) + '</span>' +
          '<span class="pick-cue">' + esc(e.cue) + '</span><span class="pick-measure">Messung: ' + esc(e.measure.label) + '</span></span></button>' +
          '<div class="pick-foot">' + (isCur ? '<span class="badge erledigt">' + I.check + '<span>Aktuell gewählt</span></span>' : '<span></span>') +
          '<button class="link-btn" data-action="open-ex" data-id="' + e.id + '">Anleitung</button></div></div>';
      }).join('');
    return { title: 'Block ' + (i + 1), body: body };
  }

  /* ---------- Sheet: Übung ---------- */
  function openExercise(exId) {
    openSheet({ render: function () {
      var ex = EX[exId];
      var m = ex.measure;
      var dirTxt = m.better === 'lower' ? 'Kürzer ist besser.' : m.type === 'seconds' ? 'Länger ist besser.' : 'Höher ist besser.';
      var body = '<p class="eyebrow">' + esc(AREA[ex.area].name) + '</p><h2 class="sheet-title">' + esc(ex.name) + '</h2>' +
        '<p class="subhead" style="margin-top:6px">' + esc(ex.cue) + '</p>' +
        '<div class="card anim-hero">' + exAnimSVG(ex, 'guide') + '<p class="footnote">Draufsicht · R = rechter Fuss, L = linker Fuss · gestrichelt = Weg des Balls</p></div>' +
        '<h3 class="section-title" style="font-size:20px">Anleitung</h3><div class="card"><ol class="steps">' + ex.steps.map(function (st) { return '<li><span>' + esc(st) + '</span></li>'; }).join('') + '</ol></div>' +
        '<h3 class="section-title" style="font-size:20px">Varianten</h3><div class="card">' +
        '<div class="variant"><span class="caption">Leichter</span><p>' + esc(ex.variants.leicht) + '</p></div>' +
        '<div class="variant"><span class="caption">Standard</span><p>' + esc(ex.cue) + '</p></div>' +
        '<div class="variant"><span class="caption">Schwieriger</span><p>' + esc(ex.variants.schwer) + '</p></div></div>' +
        '<h3 class="section-title" style="font-size:20px">Messen<span class="sub">' + esc(m.label) + ' · ' + esc(dirTxt) + '</span></h3>' +
        '<div class="card"><p class="subhead">' + esc(m.how) + '</p></div>';
      var cards = VARIANTS.map(function (v) { var c = compare(exId, v); return c ? cmpCard(c, v) : ''; }).join('');
      if (cards) body += '<h3 class="section-title" style="font-size:20px">Deine Werte</h3>' + cards;
      body += '<div style="margin-top:20px">' + deepenBtn(exId) + '</div>';
      return { title: ex.name, body: body };
    } });
  }

  /* ---------- Sheet: Protokoll ---------- */
  function measureInput(ex, i, val) {
    var m = ex.measure;
    if (m.type === 'scale') {
      var b = '';
      for (var n = 1; n <= 5; n++) b += '<button type="button" data-action="scale" data-i="' + i + '" data-value="' + n + '" aria-pressed="' + (val === n) + '" aria-label="Sicherheit ' + n + '">' + n + '</button>';
      return '<div class="scale" id="m-' + i + '" data-type="scale">' + b + '</div><div class="scale-legend"><span>1 = unsicher</span><span>5 = sehr sicher</span></div>';
    }
    if (m.type === 'ratio') {
      return '<div class="ratio-grid" id="m-' + i + '" data-type="ratio"><div><small>Treffer</small><input class="input num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" data-part="hits" value="' + (val ? val.hits : '') + '" aria-label="Treffer"></div>' +
        '<span class="slash">/</span><div><small>Versuche</small><input class="input num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" data-part="att" value="' + (val ? val.att : '') + '" aria-label="Versuche"></div></div>';
    }
    if (m.type === 'seconds') {
      return '<div class="input-unit"><input class="input num" id="m-' + i + '" data-type="seconds" type="text" inputmode="decimal" maxlength="5" value="' + (val != null ? fmtNum(val) : '') + '" placeholder="leer lassen, wenn nicht gemessen" aria-label="' + esc(m.label) + ' in Sekunden"><span class="unit">Sek.</span></div>';
    }
    return '<div class="input-unit"><input class="input num" id="m-' + i + '" data-type="count" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" value="' + (val != null ? val : '') + '" placeholder="leer lassen, wenn nicht gemessen" aria-label="' + esc(m.label) + '"><span class="unit">' + esc(m.unit) + '</span></div>';
  }

  function lastValText(exId, variant) {
    var c = compare(exId, variant);
    if (!c) return 'Noch kein Wert für «' + VAR_LABEL[variant] + '».';
    return 'Letzter Wert (' + VAR_LABEL[variant] + '): ' + formatValue(c.ex, c.cur.raw) + ' · Bestwert: ' + formatValue(c.ex, c.best.raw);
  }

  function openLog(id) {
    var s = sessionById(id);
    var log = logFor(id);
    openSheet({
      static: true,
      render: function () {
        var body = '<p class="eyebrow">Tag ' + s.day + ' · ' + esc(focusOf(s)) + '</p><h2 class="sheet-title">' + (log ? 'Eintrag bearbeiten' : 'Einheit erfassen') + '</h2>' +
          '<p class="subhead" style="margin-top:4px">Geplant: ' + plannedMinutes(s) + ' Min., ' + INT_LABEL[s.intensity] + '. Trag hier ein, was du wirklich gemacht hast.</p>' +
          '<div class="field"><label for="f-date">Tatsächliches Datum</label><input class="input" type="date" id="f-date" value="' + (log ? log.date : todayISO()) + '"></div>' +
          '<div class="field"><label for="f-dur">Dauer</label><div class="input-unit"><input class="input num" id="f-dur" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" placeholder="z. B. 30" value="' + (log && log.duration != null ? log.duration : '') + '"><span class="unit">Minuten</span></div><p class="error" id="e-dur" hidden></p></div>' +
          '<div class="field"><span class="label">Wie anstrengend war es? (optional)</span><div class="seg-group" id="f-int">' + INTENSITIES.map(function (it) {
            return '<button type="button" class="seg" data-action="f-int" data-value="' + it + '" aria-pressed="' + (log ? log.intensity === it : false) + '">' + INT_LABEL[it] + '</button>';
          }).join('') + '</div><p class="error" id="e-int" hidden></p></div>';

        body += '<h3 class="section-title" style="font-size:20px">Übungen<span class="sub">Messwerte sind freiwillig. Lass sie leer, wenn du nicht gemessen hast.</span></h3>';
        body += s.exercises.map(function (b, i) {
          var ex = EX[b.exId];
          var en = log && log.entries && log.entries[i] && log.entries[i].exId === b.exId ? log.entries[i] : null;
          var v = en ? en.variant : b.variant;
          return '<div class="block" data-block="' + i + '" data-ex="' + ex.id + '"><div class="block-head"><div class="block-title"><span class="caption">Block ' + (i + 1) + ' · Geplant: ' + VAR_LABEL[b.variant] + ', ' + b.minutes + ' Min.</span><span class="headline">' + esc(ex.name) + '</span></div>' +
            '<button class="link-btn" type="button" data-action="open-ex" data-id="' + ex.id + '">Messen</button></div>' +
            '<div class="block-controls"><div><span class="label">Ausgeführte Variante</span><div class="seg-group" data-variant-group="' + i + '">' + VARIANTS.map(function (vv) {
              return '<button type="button" class="seg" data-action="f-var" data-i="' + i + '" data-value="' + vv + '" aria-pressed="' + (v === vv) + '">' + VAR_LABEL[vv] + '</button>';
            }).join('') + '</div></div>' +
            '<div><span class="label">' + esc(ex.measure.label) + ' (optional)</span>' + measureInput(ex, i, en ? en.value : null) +
            '<p class="error" id="e-m-' + i + '" hidden></p><p class="last-val" id="lv-' + i + '">' + esc(lastValText(ex.id, v)) + '</p></div></div></div>';
        }).join('');

        body += '<div class="field"><label for="f-note">Notiz (optional)</label><textarea class="input" id="f-note" maxlength="2000" rows="3" placeholder="Was lief gut? Was willst du üben?">' + esc(log ? log.note : '') + '</textarea></div>';

        return {
          title: 'Tag ' + s.day + ' von 30',
          body: body,
          foot: '<button class="btn btn-primary btn-block" data-action="save-log" data-id="' + id + '">Speichern</button>'
        };
      }
    });
  }

  function parseCount(str) {
    str = str.trim();
    if (str === '') return { empty: true };
    if (!/^\d{1,3}$/.test(str)) return { error: 'Gib eine ganze Zahl von 0 bis 999 ein.' };
    return { value: parseInt(str, 10) };
  }

  function showFieldError(root, elId, inputs, msg) {
    var p = $('#' + elId, root);
    if (!p) return;
    if (msg) { p.textContent = msg; p.hidden = false; } else { p.hidden = true; }
    (inputs || []).forEach(function (inp) { inp.classList.toggle('invalid', !!msg); });
  }
  function checkDur(root) {
    var durIn = $('#f-dur', root), dur = durIn.value.trim();
    if (dur === '') return { value: null, inputs: [durIn], msg: 'Trag ein, wie viele Minuten du trainiert hast.' };
    if (!/^\d{1,3}$/.test(dur) || +dur < 1 || +dur > 600) return { value: null, inputs: [durIn], msg: 'Gib eine Zahl von 1 bis 600 ein.' };
    return { value: parseInt(dur, 10), inputs: [durIn], msg: null };
  }
  function checkMeasure(root, exId, i) {
    var ex = EX[exId];
    var m = $('#m-' + i, root), value = null, msg = null, inputs = [];
    var type = ex.measure.type;
    if (type === 'scale') {
      var sb = $('[aria-pressed="true"]', m);
      value = sb ? parseInt(sb.dataset.value, 10) : null;
    } else if (type === 'ratio') {
      var hIn = $('[data-part="hits"]', m), aIn = $('[data-part="att"]', m);
      inputs = [hIn, aIn];
      var h = parseCount(hIn.value), a = parseCount(aIn.value);
      if (h.empty && a.empty) value = null;
      else if (h.error || a.error) msg = h.error || a.error;
      else if (h.empty || a.empty) msg = 'Trag Treffer und Versuche ein oder lass beide leer.';
      else if (a.value === 0) msg = 'Versuche müssen mindestens 1 sein. Lass beide Felder leer, wenn du nicht gemessen hast.';
      else if (h.value > a.value) msg = 'Es kann nicht mehr Treffer als Versuche geben.';
      else value = { hits: h.value, att: a.value };
    } else if (type === 'seconds') {
      inputs = [m];
      var str = m.value.trim().replace(',', '.');
      if (str === '') value = null;
      else if (!/^\d{1,3}(\.\d)?$/.test(str)) msg = 'Gib Sekunden ein, zum Beispiel 18 oder 18,5 (höchstens 999).';
      else if (ex.measure.better === 'lower' && parseFloat(str) === 0) msg = 'Die Zeit muss grösser als 0 sein.';
      else value = parseFloat(str);
    } else {
      inputs = [m];
      var c = parseCount(m.value);
      if (c.error) msg = c.error; else if (!c.empty) value = c.value;
    }
    return { value: value, msg: msg, inputs: inputs };
  }

  function saveLog(id) {
    var s = sessionById(id);
    var root = sheets[sheets.length - 1].el;
    var errors = 0, firstErr = null;
    function setErr(elId, inputs, msg) {
      var p = $('#' + elId, root);
      if (msg) { p.textContent = msg; p.hidden = false; errors++; if (!firstErr) firstErr = p; }
      else { p.hidden = true; }
      (inputs || []).forEach(function (inp) { inp.classList.toggle('invalid', !!msg); });
    }

    var date = $('#f-date', root).value;
    if (!isISO(date)) { $('#f-date', root).classList.add('invalid'); errors++; firstErr = firstErr || $('#f-date', root); }
    else $('#f-date', root).classList.remove('invalid');

    var rd = checkDur(root);
    setErr('e-dur', rd.inputs, rd.msg);
    var duration = rd.value;

    var intBtn = $('#f-int [aria-pressed="true"]', root);
    var intensity = intBtn ? intBtn.dataset.value : null;
    // Intensität ist freiwillig

    var entries = s.exercises.map(function (b, i) {
      var vb = $('[data-variant-group="' + i + '"] [aria-pressed="true"]', root);
      var variant = vb ? vb.dataset.value : b.variant;
      var r = checkMeasure(root, b.exId, i);
      setErr('e-m-' + i, r.inputs, r.msg);
      var old = logFor(id) && logFor(id).entries[i], en = { exId: b.exId, variant: variant, value: r.value };
      if (old && old.attempts && old.exId === b.exId && old.variant === variant && JSON.stringify(old.value) === JSON.stringify(r.value)) en.attempts = old.attempts;
      return en;
    });

    if (errors) {
      toast('Bitte prüf die markierten Felder.', true);
      if (firstErr) firstErr.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }

    var note = $('#f-note', root).value.trim();
    var existing = logFor(id);
    var now = new Date().toISOString();
    var log = {
      id: existing ? existing.id : uid('l'),
      sessionId: id,
      date: date,
      duration: duration,
      intensity: intensity,
      planned: s.intensity,
      note: note,
      entries: entries,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };
    if (existing) state.logs[state.logs.indexOf(existing)] = log; else state.logs.push(log);
    s.status = 'erledigt';
    flashBadge = { id: id, delay: 140 }; // erst sichtbar, wenn das Formular-Sheet weggleitet
    if (!save()) return;
    haptic();
    closeSheet();
    refresh();
    toast(existing ? 'Eintrag aktualisiert' : 'Einheit gespeichert');
  }

  /* ---------- Aktionen ---------- */
  function setStatus(id, st) {
    var s = sessionById(id);
    if (!s || s.status === st && st !== 'verschoben') return;
    if (st === 'verschoben') return openMove(id);
    var log = logFor(id);
    var apply = function () {
      s.status = st;
      save();
      refresh();
    };
    if (s.status === 'erledigt' && log) {
      confirmDialog({ title: 'Protokolleintrag löschen?', text: 'Diese Einheit hat einen Protokolleintrag. Wenn du den Status änderst, wird der Eintrag gelöscht.', ok: 'Löschen', danger: true })
        .then(function (ok) {
          if (!ok) return;
          state.logs.splice(state.logs.indexOf(log), 1);
          apply();
          toast('Status geändert, Eintrag gelöscht');
        });
      return;
    }
    apply();
  }

  function toggleMatch(date) {
    var i = state.matchDays.indexOf(date);
    if (i === -1) state.matchDays.push(date); else state.matchDays.splice(i, 1);
    state.matchDays.sort();
    refreshAuto();
    save();
    refresh();
    toast(i === -1 ? 'Spieltag eingetragen' : 'Spieltag entfernt');
  }

  function deepen(exId) {
    if (state.weaknesses.some(function (w) { return w.exId === exId && !w.done; })) return;
    state.weaknesses.push({ id: uid('w'), exId: exId, done: false, createdAt: new Date().toISOString() });
    save();
    refresh();
    toast('Zu «Offene Schwächen» hinzugefügt');
  }

  function logNext() {
    var s = upcoming()[0];
    if (s) openLog(s.id);
  }

  /* ---------- Export / Import ---------- */
  function exportData() {
    var payload = { app: 'tekk', format: 1, exportedAt: new Date().toISOString(), data: state };
    var json = JSON.stringify(payload, null, 2);
    var name = 'tekk-daten-' + todayISO() + '.json';
    var blob = new Blob([json], { type: 'application/json' });
    try {
      var file = new File([blob], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && window.matchMedia('(pointer: coarse)').matches) {
        navigator.share({ files: [file], title: 'Tekk-Daten' }).catch(function () {});
        return;
      }
    } catch (e) { /* weiter mit Download */ }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast('Export erstellt');
  }

  function validateData(d) {
    function fail(msg) { return { ok: false, error: msg }; }
    if (!d || typeof d !== 'object') return fail('Keine gültigen Daten.');
    if (!isISO(d.startDate)) return fail('Startdatum fehlt oder ist ungültig.');
    if (!Array.isArray(d.sessions) || d.sessions.length < 1 || d.sessions.length > 60) return fail('Der Trainingsplan fehlt.');
    var ids = {};
    for (var i = 0; i < d.sessions.length; i++) {
      var s = d.sessions[i];
      if (!s || typeof s.id !== 'string' || ids[s.id]) return fail('Eine Einheit ist ungültig.');
      ids[s.id] = true;
      if (!(s.day >= 1 && s.day <= 30 && Math.floor(s.day) === s.day)) return fail('Eine Tagesnummer ist ungültig.');
      if (!isISO(s.date)) return fail('Ein Datum im Plan ist ungültig.');
      if (STATUSES.indexOf(s.status) === -1) return fail('Ein Status ist ungültig.');
      if (s.intensity != null && INTENSITIES.indexOf(s.intensity) === -1) return fail('Eine Intensität ist ungültig.');
      if (!Array.isArray(s.exercises) || !s.exercises.length || s.exercises.length > 6) return fail('Die Übungen einer Einheit fehlen.');
      for (var j = 0; j < s.exercises.length; j++) {
        var b = s.exercises[j];
        if (!b || !EX[b.exId] || VARIANTS.indexOf(b.variant) === -1 || !(b.minutes >= 1 && b.minutes <= 120)) return fail('Ein Übungsblock ist ungültig.');
      }
      s.isTest = !!s.isTest;
      s.intensityAuto = s.intensityAuto !== false;
    }
    if (!Array.isArray(d.logs)) d.logs = [];
    for (i = 0; i < d.logs.length; i++) {
      var l = d.logs[i];
      if (!l || typeof l.id !== 'string' || !ids[l.sessionId]) return fail('Ein Protokolleintrag passt zu keiner Einheit.');
      if (!isISO(l.date)) return fail('Ein Protokolldatum ist ungültig.');
      if (l.duration != null && !(typeof l.duration === 'number' && l.duration >= 0 && l.duration <= 600)) return fail('Eine Dauer ist ungültig.');
      if (l.intensity != null && INTENSITIES.indexOf(l.intensity) === -1) return fail('Eine Intensität im Protokoll ist ungültig.');
      if (l.planned != null && INTENSITIES.indexOf(l.planned) === -1) delete l.planned;
      if (l.note != null && typeof l.note !== 'string') return fail('Eine Notiz ist ungültig.');
      l.note = l.note || '';
      if (!Array.isArray(l.entries)) l.entries = [];
      for (j = 0; j < l.entries.length; j++) {
        var en = l.entries[j];
        if (!en || !EX[en.exId] || VARIANTS.indexOf(en.variant) === -1) return fail('Ein Messwert ist ungültig.');
        var t = EX[en.exId].measure.type, v = en.value;
        if (v == null) { en.value = null; continue; }
        if (t === 'ratio') { if (typeof v !== 'object' || !(v.att >= 1) || !(v.hits >= 0) || v.hits > v.att) return fail('Ein Trefferwert ist ungültig.'); }
        else if (typeof v !== 'number' || v < 0 || v > 999) return fail('Ein Messwert ist ungültig.');
        if (en.attempts != null) {
          if (!Array.isArray(en.attempts) || en.attempts.length > 50) return fail('Messversuche sind ungültig.');
          for (var q = 0; q < en.attempts.length; q++) {
            var av = en.attempts[q];
            if (t === 'ratio' ? (typeof av !== 'object' || !av || !(av.att >= 1) || !(av.hits >= 0) || av.hits > av.att) : (typeof av !== 'number' || av < 0 || av > 999)) return fail('Ein Messversuch ist ungültig.');
          }
        }
      }
    }
    if (!Array.isArray(d.matchDays)) d.matchDays = [];
    d.matchDays = d.matchDays.filter(isISO);
    // Mannschaftstraining: feste Wochentage (0 = So) und Ausnahmen pro Datum; ältere Daten bekommen Mo–Do
    if (!Array.isArray(d.teamDays)) d.teamDays = [1, 2, 3, 4];
    d.teamDays = d.teamDays.filter(function (x, i, arr) { return x === Math.floor(x) && x >= 0 && x <= 6 && arr.indexOf(x) === i; }).sort();
    if (!d.teamOverrides || typeof d.teamOverrides !== 'object' || Array.isArray(d.teamOverrides)) d.teamOverrides = {};
    Object.keys(d.teamOverrides).forEach(function (k) { if (!isISO(k) || typeof d.teamOverrides[k] !== 'boolean') delete d.teamOverrides[k]; });
    if (!Array.isArray(d.weaknesses)) d.weaknesses = [];
    for (i = 0; i < d.weaknesses.length; i++) {
      var w = d.weaknesses[i];
      if (!w || typeof w.id !== 'string' || !EX[w.exId]) return fail('Ein Eintrag bei «Offene Schwächen» ist ungültig.');
      w.done = !!w.done;
    }
    d.app = 'tekk'; d.version = 1;
    return { ok: true, data: d };
  }

  function importFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast('Die Datei ist zu gross.', true); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var obj;
      try { obj = JSON.parse(reader.result); } catch (e) { toast('Die Datei ist keine gültige JSON-Datei.', true); return; }
      if (!obj || obj.app !== 'tekk' || !obj.data) { toast('Das ist keine Tekk-Datensicherung.', true); return; }
      var v = validateData(obj.data);
      if (!v.ok) { toast('Import nicht möglich: ' + v.error, true); return; }
      var n = v.data.logs.length;
      confirmDialog({
        title: 'Daten überschreiben?',
        text: 'Alle aktuellen Daten auf diesem Gerät werden durch die Datei ersetzt (' + n + (n === 1 ? ' Protokolleintrag' : ' Protokolleinträge') + ', Start ' + fmtShort(v.data.startDate) + ').',
        ok: 'Überschreiben',
        danger: true
      }).then(function (ok) {
        if (!ok) return;
        state = v.data;
        refreshAuto();
        save();
        weekOffset = 0;
        closeAllSheets();
        refresh();
        toast('Daten importiert');
      });
    };
    reader.onerror = function () { toast('Die Datei konnte nicht gelesen werden.', true); };
    reader.readAsText(file);
  }

  /* ---------- Installationshinweis ---------- */
  function isStandalone() {
    return window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  }
  function renderBanner() {
    var el = $('#installBanner');
    if (isStandalone() || ui.bannerDismissed) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="banner" role="note"><p>Tippe auf Teilen ' + I.share + ' und dann auf «Zum Home-Bildschirm», um Tekk wie eine App zu nutzen.</p>' +
      '<button class="icon-btn" data-action="banner-close" aria-label="Hinweis schliessen">' + I.close + '</button></div>';
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-action]');
    if (!t || t.disabled) return;
    var a = t.dataset.action, id = t.dataset.id;
    if (a === 'live-start') { startTraining(live ? live.sid : id); return; }
    if (liveAction(a, t)) return;
    switch (a) {
      case 'tab': closeAllSheets(); switchTab(t.dataset.tab); break;
      case 'open-session': openSession(id); break;
      case 'open-log': openLog(id); break;
      case 'log-next': logNext(); break;
      case 'open-ex': openExercise(id); break;
      case 'close-sheet': closeSheet(); break;
      case 'day': openDay(t.dataset.date); break;
      case 'week': changeWeek(parseInt(t.dataset.dir, 10)); break;
      case 'filter':
        libFilter = t.dataset.value;
        renderLibrary();
        break;
      case 'status': setStatus(id, t.dataset.value); break;
      case 'intensity': {
        var s = sessionById(id);
        s.intensity = t.dataset.value; s.intensityAuto = false;
        save(); refresh();
        break;
      }
      case 'intensity-auto': {
        var s2 = sessionById(id);
        s2.intensityAuto = true; refreshAuto(); save(); refresh();
        break;
      }
      case 'minutes': {
        var s3 = sessionById(id), b = s3.exercises[+t.dataset.i];
        b.minutes = Math.max(5, Math.min(60, b.minutes + parseInt(t.dataset.dir, 10)));
        save(); refresh();
        break;
      }
      case 'variant': {
        var s4 = sessionById(id);
        s4.exercises[+t.dataset.i].variant = t.dataset.value;
        save(); refresh();
        break;
      }
      case 'move': openMove(id); break;
      case 'pick-ex': openPicker(id, +t.dataset.i); break;
      case 'pick-filter':
        pickFilter = t.dataset.value;
        renderLayer(sheets[sheets.length - 1]);
        break;
      case 'pick-choose': {
        var sp = sessionById(id), blk = sp.exercises[+t.dataset.i];
        var changed = blk.exId !== t.dataset.ex;
        blk.exId = t.dataset.ex;
        if (changed) save();
        closeSheet();
        refresh();
        if (changed) toast(EX[t.dataset.ex].name + ' übernommen');
        break;
      }
      case 'move-confirm': confirmMove(id); break;
      case 'match': toggleMatch(t.dataset.date); break;
      case 'team-settings': openTeamSettings(); break;
      case 'start-date': openStartDate(); break;
      case 'start-date-confirm': confirmStartDate(); break;
      case 'team-wd': {
        var w = +t.dataset.value, ix = state.teamDays.indexOf(w);
        if (ix === -1) state.teamDays.push(w); else state.teamDays.splice(ix, 1);
        state.teamDays.sort();
        refreshAuto(); save(); refresh();
        break;
      }
      case 'team-day': {
        var dt = t.dataset.date, now = isTeam(dt), def = state.teamDays.indexOf(wdOf(dt)) !== -1;
        if (!now === def) delete state.teamOverrides[dt]; else state.teamOverrides[dt] = !now;
        refreshAuto(); save(); refresh();
        toast(!now ? 'Mannschaftstraining eingetragen' : 'Mannschaftstraining entfernt');
        break;
      }
      case 'team-reset':
        delete state.teamOverrides[t.dataset.date];
        refreshAuto(); save(); refresh();
        break;
      case 'deepen': deepen(id); break;
      case 'weak-toggle': {
        var w = state.weaknesses.filter(function (x) { return x.id === id; })[0];
        if (w) { w.done = !w.done; save(); refresh(); }
        break;
      }
      case 'f-int':
      case 'f-var': {
        var wasOn = t.getAttribute('aria-pressed') === 'true';
        $all('.seg', t.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
        if (a === 'f-int' && wasOn) t.setAttribute('aria-pressed', 'false');
        if (a === 'f-int') { var ei = $('#e-int'); if (ei) ei.hidden = true; }
        if (a === 'f-var') {
          var blk = t.closest('[data-block]');
          $('#lv-' + t.dataset.i).textContent = lastValText(blk.dataset.ex, t.dataset.value);
        }
        break;
      }
      case 'scale': {
        var on = t.getAttribute('aria-pressed') === 'true';
        $all('button', t.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        if (!on) t.setAttribute('aria-pressed', 'true'); // nochmals tippen = leer
        break;
      }
      case 'save-log': saveLog(id); break;
      case 'export': exportData(); break;
      case 'import': $('#importFile').value = ''; $('#importFile').click(); break;
      case 'banner-close': ui.bannerDismissed = true; saveUI(); renderBanner(); break;
    }
  });

  $all('.tabbar > .tab').forEach(function (b) {
    b.addEventListener('click', function () { closeAllSheets(); switchTab(b.dataset.tab); });
  });

  /* ---------- Haptik: Taptic-Impuls für Einrasten und Erfolg ---------- */
  function haptic() {
    try {
      var hi = $('.haptic input');
      if (navigator.vibrate) navigator.vibrate(8);
      else if (hi) hi.click(); // iOS 18+: Schalter-Klick löst einen leichten Taptic-Impuls aus
    } catch (e) {}
  }


  /* ---------- Training live: geführte Einheit mit Timer und Messungen ---------- */
  var LKEY = 'tekk.live.v1';
  var live = null;          // laufende Einheit (bleibt beim Schliessen der App erhalten)
  var lm = null;            // Messung im aktuellen Block (nur im Speicher)
  var liveTimer = 0, wakeLock = null, audioCtx = null;

  function loadLive() {
    try { var r = localStorage.getItem(LKEY); if (r) { var l = JSON.parse(r); if (l && sessionById(l.sid) && Array.isArray(l.blocks)) return l; } } catch (e) {}
    return null;
  }
  function saveLive() {
    try { if (live) localStorage.setItem(LKEY, JSON.stringify(live)); else localStorage.removeItem(LKEY); } catch (e) {}
  }
  function lvNow() { return live.pausedAt || Date.now(); }
  function totalMs() { return Math.max(0, lvNow() - live.t0 - live.pAcc); }
  function blockMs() { return Math.max(0, lvNow() - live.bt0 - live.bAcc); }
  function clock(ms) { var s = Math.floor(Math.abs(ms) / 1000); return Math.floor(s / 60) + ':' + pad(s % 60); }

  // Ton (nur im Vordergrund) und Bildschirm wach halten
  function ensureAudio() {
    try {
      if (!audioCtx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
  }
  function beep(freq, dur) {
    if (!audioCtx || document.hidden) return;
    try {
      var t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = freq || 880;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.3, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.15));
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + (dur || 0.15) + 0.03);
    } catch (e) {}
  }
  function lockScreen() {
    try {
      if ('wakeLock' in navigator && !wakeLock && !document.hidden) {
        navigator.wakeLock.request('screen').then(function (w) { wakeLock = w; w.addEventListener('release', function () { wakeLock = null; }); }).catch(function () {});
      }
    } catch (e) {}
  }
  function unlockScreen() { try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }

  function mKind(ex) {
    var m = ex.measure;
    if (m.type === 'ratio') return 'ratio';
    if (m.type === 'seconds') return 'stopwatch';
    if (m.type === 'scale') return 'scale';
    return m.timer ? 'timed' : 'series';
  }
  function pct(v) { return v.hits / v.att; }
  function bestOf(ex, list) {
    if (!list || !list.length) return null;
    var lower = ex.measure.better === 'lower', ratio = ex.measure.type === 'ratio';
    return list.reduce(function (b, x) {
      var bx = ratio ? pct(x) : x, bb = ratio ? pct(b) : b;
      if (ratio && bx === bb) return x.att > b.att ? x : b;
      return (lower ? bx < bb : bx > bb) ? x : b;
    }, list[0]);
  }
  function isRecord(ex, variant, v) {
    var c = compare(ex.id, variant);
    if (!c || v == null) return false;
    var n = numericValue(ex, v), b = c.best.num;
    return ex.measure.better === 'lower' ? n < b : n > b;
  }
  function syncBlocks(s) {
    while (live.blocks.length < s.exercises.length) live.blocks.push({ variant: s.exercises[live.blocks.length].variant, attempts: [] });
    if (live.blocks.length > s.exercises.length) live.blocks.length = s.exercises.length;
  }

  function startTraining(sid) {
    ensureAudio();
    if (!live) {
      var s = sessionById(sid), t = Date.now();
      live = { sid: sid, t0: t, pAcc: 0, pausedAt: null, i: 0, ret: 0, bt0: t, bAcc: 0, beeped: false,
        blocks: s.exercises.map(function (b) { return { variant: b.variant, attempts: [] }; }) };
      saveLive();
    }
    lm = null;
    closeAllSheets();
    openLive();
  }
  function openLive() {
    var el = $('#live');
    el.hidden = false;
    renderLive();
    lockScreen();
    clearInterval(liveTimer);
    liveTimer = setInterval(liveTick, 100);
    el.getBoundingClientRect();
    el.classList.add('open');
    document.documentElement.classList.add('live-on');
  }
  function closeLive() {
    var el = $('#live');
    clearInterval(liveTimer);
    unlockScreen();
    el.classList.remove('open');
    document.documentElement.classList.remove('live-on');
    setTimeout(function () { if (!live) { el.hidden = true; el.innerHTML = ''; } }, 260);
  }
  function goBlock(i) {
    live.i = i;
    live.bt0 = lvNow(); live.bAcc = 0; live.beeped = false;
    lm = null;
    saveLive();
    renderLive();
    var b = $('#live .live-body'); if (b) b.scrollTop = 0;
  }

  function attemptsHTML(ex, blk) {
    if (!blk.attempts.length) return '';
    var best = bestOf(ex, blk.attempts);
    return '<div class="lm-attempts">' + blk.attempts.map(function (v, k) {
      return '<span class="lm-chip' + (v === best ? ' best' : '') + '">' + (k + 1) + '. ' + esc(ex.measure.type === 'ratio' ? v.hits + '/' + v.att : formatValueShort(ex, v)) + (v === best && blk.attempts.length > 1 ? ' ★' : '') + '</span>';
    }).join('') + '<button class="link-btn" data-action="lm-del">Letzten löschen</button></div>';
  }

  function measureHTML(ex, blk) {
    var m = ex.measure, kind = mKind(ex), c = compare(ex.id, blk.variant);
    var head = '<div class="lm-head"><div><span class="caption">Messen · ' + VAR_LABEL[blk.variant] + '</span><span class="headline">' + esc(m.label) + '</span></div>' +
      '<button class="link-btn" data-action="open-ex" data-id="' + ex.id + '">Messanleitung</button></div>' +
      '<p class="footnote">' + (c ? 'Bisher bester Wert: ' + esc(formatValue(ex, c.best.raw)) : 'Noch kein Wert für diese Variante.') + '</p>' +
      attemptsHTML(ex, blk);
    var again = blk.attempts.length ? 'Weiterer Versuch' : '';
    var ui = '';
    if (kind === 'ratio') {
      var seq = (lm && lm.kind === 'ratio') ? lm.seq : [], hits = seq.filter(Boolean).length, target = m.attempts || 10;
      ui = '<div class="lm-big num" id="lm-big">' + hits + '<small> / ' + seq.length + '</small></div>' +
        '<p class="lm-sub">Versuch ' + Math.min(seq.length + 1, target) + ' von ' + target + (again && !seq.length ? ' · ' + again : '') + '</p>' +
        '<div class="lm-hitrow"><button class="btn lm-hit" data-action="lm-hit">Treffer</button><button class="btn lm-miss" data-action="lm-miss">Daneben</button></div>' +
        (seq.length ? '<div class="btn-row"><button class="btn btn-ghost" data-action="lm-undo">Rückgängig</button><button class="btn btn-secondary" data-action="lm-ratio-save">Jetzt übernehmen</button></div>' : '');
    } else if (kind === 'stopwatch') {
      if (lm && lm.kind === 'sw' && lm.phase === 'run') {
        ui = '<div class="lm-big num" id="lm-big">0,0<small> s</small></div><button class="lm-round stop" data-action="lm-sw-stop">Stopp</button>';
      } else if (lm && lm.kind === 'sw' && lm.phase === 'done') {
        ui = '<p class="lm-sub">Gestoppte Zeit, bei Bedarf korrigieren:</p>' + numInput('decimal', fmtNum(lm.val), 's') +
          '<div class="btn-row"><button class="btn btn-ghost" data-action="lm-cancel">Verwerfen</button><button class="btn btn-primary" data-action="lm-save">Übernehmen</button></div>';
      } else {
        ui = '<p class="lm-sub">' + (again ? again + ': ' : '') + 'Tippe auf Start, sobald du loslegst, und auf Stopp am Ende.</p><button class="lm-round" data-action="lm-sw-start">Start</button>';
      }
    } else if (kind === 'timed' || kind === 'scale') {
      var label = kind === 'scale' ? 'Testminute starten (' + m.timer + ' s)' : 'Messung starten (' + m.timer + ' s)';
      if (lm && lm.kind === 'timed' && lm.phase === 'count') {
        ui = '<div class="lm-big num" id="lm-big">3</div><p class="lm-sub">Bereit machen …</p><button class="btn btn-ghost btn-block" data-action="lm-cancel">Abbrechen</button>';
      } else if (lm && lm.kind === 'timed' && lm.phase === 'run') {
        ui = '<div class="lm-big num" id="lm-big">' + m.timer + '</div><p class="lm-sub" id="lm-sub">' + (kind === 'scale' ? 'Mach die Übung im Tempo der Variante.' : 'Los! Zähl mit.') + '</p><button class="btn btn-ghost btn-block" data-action="lm-cancel">Abbrechen</button>';
      } else if (kind === 'timed' && lm && lm.kind === 'timed' && lm.phase === 'enter') {
        ui = '<p class="lm-sub">Zeit um! Wie viele ' + esc(m.unit) + '?</p>' + numInput('numeric', '', m.unit) +
          '<div class="btn-row"><button class="btn btn-ghost" data-action="lm-cancel">Verwerfen</button><button class="btn btn-primary" data-action="lm-save">Übernehmen</button></div>';
      } else if (kind === 'scale') {
        var cur = blk.attempts[blk.attempts.length - 1];
        ui = '<button class="btn btn-secondary btn-block" data-action="lm-start">' + label + '</button>' +
          '<p class="lm-sub">' + (lm && lm.kind === 'timed' && lm.phase === 'enter' ? 'Zeit um! ' : '') + 'Wie sicher warst du?</p>' +
          '<div class="scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button data-action="lm-scale" data-value="' + n + '" aria-pressed="' + (cur === n) + '">' + n + '</button>'; }).join('') + '</div>' +
          '<div class="scale-legend"><span>1 = unsicher</span><span>5 = sehr sicher</span></div>';
      } else {
        ui = '<button class="btn btn-primary btn-block lm-go" data-action="lm-start">' + (again ? again + ' · ' : '') + label + '</button>';
      }
    } else { // längste Serie
      ui = '<p class="lm-sub">' + (again ? again + ': ' : 'Versuch 1: ') + 'Wie viele Kontakte waren es?</p>' + numInput('numeric', '', m.unit) +
        '<button class="btn btn-primary btn-block" data-action="lm-save">Übernehmen</button>' +
        (m.tries ? '<p class="footnote" style="margin-top:8px">Empfohlen: ' + m.tries + ' Versuche, der beste zählt.</p>' : '');
    }
    if (kind === 'stopwatch' && m.tries && !(lm && lm.kind === 'sw')) ui += '<p class="footnote" style="margin-top:8px;text-align:center">Empfohlen: ' + m.tries + ' Versuche, der beste zählt.</p>';
    return '<div class="card live-measure">' + head + '<div class="lm-ui">' + ui + '</div></div>';
  }
  function numInput(mode, val, unit) {
    return '<div class="lm-num"><button class="icon-btn" data-action="lm-step" data-dir="-1" aria-label="weniger">' + I.minus + '</button>' +
      '<div class="input-unit"><input class="input num lm-in" id="lm-in" type="text" inputmode="' + mode + '" maxlength="5" value="' + esc(val) + '" placeholder="0"><span class="unit">' + esc(unit) + '</span></div>' +
      '<button class="icon-btn" data-action="lm-step" data-dir="1" aria-label="mehr">' + I.plus + '</button></div><p class="error" id="lm-err" hidden></p>';
  }

  function renderLive() {
    var el = $('#live'), s = sessionById(live.sid);
    syncBlocks(s);
    var n = s.exercises.length, body, foot;
    var head = '<div class="live-head"><div class="lh-main"><span class="caption">Tag ' + s.day + ' · Training läuft</span><span class="lh-total num" id="lv-total">0:00</span></div>' +
      '<div class="lh-steps">' + s.exercises.map(function (b, k) { return '<span class="lh-dot' + (k < live.i ? ' done' : k === live.i ? ' cur' : '') + '"></span>'; }).join('') + '<span class="lh-dot' + (live.i >= n ? ' cur' : '') + '"></span></div>' +
      (live.i < n ? '<button class="btn btn-ghost lh-end" data-action="live-end">Beenden</button>' : '<span></span>') + '</div>';
    if (live.i < n) {
      var b = s.exercises[live.i], ex = EX[b.exId], blk = live.blocks[live.i];
      var instr = blk.variant === 'standard' ? ex.cue : ex.variants[blk.variant];
      body = '<p class="caption">Block ' + (live.i + 1) + ' von ' + n + ' · ' + esc(AREA[ex.area].name) + '</p>' +
        '<h2 class="sheet-title">' + esc(ex.name) + '</h2>' +
        '<div class="live-ex"><div class="live-anim">' + exAnimSVG(ex) + '</div><div><p class="instruction" style="margin-top:0">' + esc(instr) + '</p>' +
        '<button class="link-btn" data-action="open-ex" data-id="' + ex.id + '">Anleitung</button></div></div>' +
        (function () {
          var sg = variantSuggestion(s, { exId: b.exId, variant: blk.variant });
          return sg ? '<div class="suggest" style="margin-top:12px"><span>Vorschlag: <strong>' + VAR_LABEL[sg.v] + '</strong>. ' + esc(sg.why) + '</span><button class="link-btn" data-action="live-var" data-value="' + sg.v + '">Übernehmen</button></div>' : '';
        })() +
        '<div class="seg-group" style="margin-top:12px">' + VARIANTS.map(function (v) { return '<button class="seg" data-action="live-var" data-value="' + v + '" aria-pressed="' + (blk.variant === v) + '">' + VAR_LABEL[v] + '</button>'; }).join('') + '</div>' +
        '<div class="card live-timer"><div class="lt-row"><div><span class="caption" id="lv-blabel">Noch</span><span class="lt-time num" id="lv-block">' + b.minutes + ':00</span></div>' +
        '<button class="btn btn-secondary lt-pause" data-action="live-pause">' + (live.pausedAt ? 'Weiter' : 'Pause') + '</button></div>' +
        '<div class="lv-track"><div class="lv-fill" id="lv-bar"></div></div></div>' +
        measureHTML(ex, blk);
      foot = '<div class="btn-row"' + (live.i === 0 ? ' style="grid-template-columns:1fr"' : '') + '>' + (live.i > 0 ? '<button class="btn btn-secondary" data-action="live-prev">Zurück</button>' : '') +
        '<button class="btn btn-primary" data-action="live-next">' + (live.i === n - 1 ? 'Zum Abschluss' : 'Nächste Übung') + '</button></div>';
    } else {
      var mins = Math.max(1, Math.round(totalMs() / 60000));
      body = '<p class="caption">Abschluss</p><h2 class="sheet-title">Stark, fertig!</h2>' +
        '<p class="subhead">Kontrollier die Werte und speichere die Einheit. Erst dann zählt sie als erledigt.</p>' +
        '<div class="card-group" style="margin-top:14px">' + s.exercises.map(function (b, k) {
          var ex = EX[b.exId], blk = live.blocks[k], best = bestOf(ex, blk.attempts), rec = best != null && isRecord(ex, blk.variant, best);
          return '<div class="row"><span class="row-main"><span class="row-title">' + esc(ex.name) + '</span><span class="row-sub">' + VAR_LABEL[blk.variant] +
            (blk.attempts.length > 1 ? ' · ' + blk.attempts.length + ' Versuche, bester zählt' : '') + '</span>' + (rec ? '<span class="row-badge"><span class="badge erledigt">' + I.check + '<span>Neuer Bestwert</span></span></span>' : '') + '</span>' +
            '<span class="num" style="font-weight:700;flex:none">' + (best != null ? esc(formatValue(ex, best)) : '<span class="muted" style="font-weight:500">kein Messwert</span>') + '</span></div>';
        }).join('') + '</div>' +
        '<div class="field"><label for="lv-date">Datum</label><input class="input" type="date" id="lv-date" value="' + todayISO() + '"></div>' +
        '<div class="field"><label for="lv-dur">Dauer (gemessen)</label><div class="input-unit"><input class="input num" id="lv-dur" type="text" inputmode="numeric" maxlength="3" value="' + mins + '"><span class="unit">Minuten</span></div><p class="error" id="lv-e-dur" hidden></p></div>' +
        '<div class="field"><span class="label">Wie anstrengend war es? (optional)</span><div class="seg-group" id="lv-int">' + INTENSITIES.map(function (it) { return '<button type="button" class="seg" data-action="lv-int" data-value="' + it + '" aria-pressed="false">' + INT_LABEL[it] + '</button>'; }).join('') + '</div><p class="error" id="lv-e-int" hidden></p></div>' +
        '<div class="field"><label for="lv-note">Notiz (optional)</label><textarea class="input" id="lv-note" maxlength="2000" rows="3" placeholder="Was lief gut? Was willst du üben?"></textarea></div>' +
        '<button class="link-btn" style="margin-top:16px" data-action="live-discard">Training verwerfen</button>';
      foot = '<div class="btn-row"><button class="btn btn-secondary" data-action="live-back">Zurück</button><button class="btn btn-primary" data-action="live-save">Einheit speichern</button></div>';
    }
    // Eingaben im Abschluss beim Neuzeichnen behalten
    var keep = {};
    ['lv-date', 'lv-dur', 'lv-note'].forEach(function (id) { var x = document.getElementById(id); if (x) keep[id] = x.value; });
    var keepInt = $('#lv-int [aria-pressed="true"]');
    var oldBody = $('.live-body', el), keepScroll = oldBody && oldBody.dataset.view === String(live.i) ? oldBody.scrollTop : 0;
    el.innerHTML = head + '<div class="live-body" data-view="' + live.i + '">' + body + '</div><div class="live-foot">' + foot + '</div>';
    $('.live-body', el).scrollTop = keepScroll;
    Object.keys(keep).forEach(function (id) { var x = document.getElementById(id); if (x) x.value = keep[id]; });
    if (keepInt) { var kb = $('#lv-int [data-value="' + keepInt.dataset.value + '"]'); if (kb) kb.setAttribute('aria-pressed', 'true'); }
    startAnims(el);
    liveTick();
  }

  function liveTick() {
    if (!live) return;
    var s = sessionById(live.sid), now = Date.now();
    var tot = $('#lv-total'); if (tot) tot.textContent = clock(totalMs());
    if (live.i < s.exercises.length) {
      var plan = s.exercises[live.i].minutes * 60000, rem = plan - blockMs();
      var bt = $('#lv-block'), bl = $('#lv-blabel'), bar = $('#lv-bar');
      if (bt) { bt.textContent = (rem < 0 ? '+' : '') + clock(rem); bt.classList.toggle('over', rem < 0); }
      if (bl) bl.textContent = live.pausedAt ? 'Pausiert' : rem < 0 ? 'Zeit um, weiter, wenn du bereit bist' : 'Noch';
      if (bar) bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, 1 - rem / plan)).toFixed(4) + ')';
      if (rem <= 0 && !live.beeped && !live.pausedAt) { live.beeped = true; saveLive(); beep(660, 0.25); setTimeout(function () { beep(880, 0.4); }, 280); }
    }
    if (!lm) return;
    var big = $('#lm-big');
    if (lm.kind === 'timed' && lm.phase === 'count') {
      var left = 3 - Math.floor((now - lm.t0) / 1000);
      if (left !== lm.last) { lm.last = left; if (left > 0) beep(600, 0.1); }
      if (left <= 0) { lm.phase = 'run'; lm.t0 = now; lm.switched = false; beep(1000, 0.25); renderLive(); return; }
      if (big) big.textContent = left;
    } else if (lm.kind === 'timed' && lm.phase === 'run') {
      var ex = EX[sessionById(live.sid).exercises[live.i].exId], T = ex.measure.timer, r = T - (now - lm.t0) / 1000;
      if (ex.measure.switchAt && !lm.switched && T - r >= ex.measure.switchAt) {
        lm.switched = true; beep(900, 0.2); setTimeout(function () { beep(900, 0.2); }, 250);
        var sub = $('#lm-sub'); if (sub) sub.textContent = 'Fuss wechseln!';
      }
      if (r <= 0) { lm.phase = 'enter'; beep(880, 0.6); renderLive(); var inp = $('#lm-in'); if (inp) inp.focus(); return; }
      if (big) big.textContent = Math.ceil(r);
    } else if (lm.kind === 'sw' && lm.phase === 'run') {
      if (big) big.innerHTML = fmtNum((now - lm.t0) / 1000) + '<small> s</small>';
    }
  }

  function addAttempt(v) {
    var s = sessionById(live.sid), ex = EX[s.exercises[live.i].exId], blk = live.blocks[live.i];
    if (ex.measure.type === 'scale') blk.attempts = [v]; else blk.attempts.push(v);
    if (blk.attempts.length > 20) blk.attempts.shift();
    lm = null;
    saveLive();
    renderLive();
    haptic();
    toast(isRecord(ex, blk.variant, v) ? 'Neuer Bestwert: ' + formatValue(ex, v) : 'Gespeichert: ' + formatValue(ex, v));
  }
  function readLmInput(ex) {
    var inp = $('#lm-in'), err = $('#lm-err'), raw = inp ? inp.value.trim() : '', msg = null, v = null;
    if (ex.measure.type === 'seconds') {
      var st = raw.replace(',', '.');
      if (!/^\d{1,3}(\.\d)?$/.test(st)) msg = 'Gib Sekunden ein, zum Beispiel 18 oder 18,5.';
      else if (ex.measure.better === 'lower' && parseFloat(st) === 0) msg = 'Die Zeit muss grösser als 0 sein.';
      else v = parseFloat(st);
    } else {
      if (!/^\d{1,3}$/.test(raw)) msg = 'Gib eine ganze Zahl von 0 bis 999 ein.'; else v = parseInt(raw, 10);
    }
    if (err) { err.textContent = msg || ''; err.hidden = !msg; }
    if (inp) inp.classList.toggle('invalid', !!msg);
    return msg ? null : v;
  }

  function liveAction(a, t) {
    if (!live) return false;
    var s = sessionById(live.sid), n = s.exercises.length;
    var ex = live.i < n ? EX[s.exercises[live.i].exId] : null, blk = live.blocks[live.i];
    switch (a) {
      case 'live-pause':
        if (live.pausedAt) { var d = Date.now() - live.pausedAt; live.pAcc += d; live.bAcc += d; live.pausedAt = null; }
        else live.pausedAt = Date.now();
        saveLive(); renderLive(); return true;
      case 'live-var': blk.variant = t.dataset.value; lm = null; saveLive(); renderLive(); return true;
      case 'live-next': goBlock(live.i + 1); return true;
      case 'live-prev': goBlock(live.i - 1); return true;
      case 'live-end': live.ret = live.i; goBlock(n); return true;
      case 'live-back': goBlock(Math.min(live.ret || 0, n - 1)); return true;
      case 'lv-int':
        var lvOn = t.getAttribute('aria-pressed') === 'true';
        $all('#lv-int .seg').forEach(function (x) { x.setAttribute('aria-pressed', String(!lvOn && x === t)); });
        var ei = $('#lv-e-int'); if (ei) ei.hidden = true;
        return true;
      case 'live-discard':
        confirmDialog({ title: 'Training verwerfen?', text: 'Die Zeit und alle Messungen dieser Einheit gehen verloren.', ok: 'Verwerfen', danger: true }).then(function (ok) {
          if (!ok) return;
          live = null; lm = null; saveLive(); closeLive(); refresh();
        });
        return true;
      case 'live-save': saveLive2(); return true;
      case 'lm-start': ensureAudio(); lm = { kind: 'timed', phase: 'count', t0: Date.now(), last: 4 }; renderLive(); return true;
      case 'lm-cancel': lm = null; renderLive(); return true;
      case 'lm-sw-start': ensureAudio(); beep(1000, 0.12); lm = { kind: 'sw', phase: 'run', t0: Date.now() }; renderLive(); return true;
      case 'lm-sw-stop':
        lm.val = Math.round((Date.now() - lm.t0) / 100) / 10; lm.phase = 'done'; beep(700, 0.12);
        if (lm.val > 999) lm.val = 999;
        renderLive(); return true;
      case 'lm-save': { var v = readLmInput(ex); if (v != null) addAttempt(v); return true; }
      case 'lm-step': {
        var inp = $('#lm-in'); if (!inp) return true;
        var cur = parseFloat(inp.value.replace(',', '.')) || 0, step = ex.measure.type === 'seconds' ? 0.1 : 1;
        var nv = Math.max(0, Math.min(999, Math.round((cur + step * +t.dataset.dir) * 10) / 10));
        inp.value = ex.measure.type === 'seconds' ? fmtNum(nv) : String(Math.round(nv));
        return true;
      }
      case 'lm-hit': case 'lm-miss': {
        if (!lm || lm.kind !== 'ratio') lm = { kind: 'ratio', seq: [] };
        lm.seq.push(a === 'lm-hit');
        if (lm.seq.length >= (ex.measure.attempts || 10)) {
          var h = lm.seq.filter(Boolean).length, at = lm.seq.length;
          addAttempt({ hits: h, att: at });
        } else renderLive();
        return true;
      }
      case 'lm-undo': if (lm && lm.seq) lm.seq.pop(); renderLive(); return true;
      case 'lm-ratio-save':
        if (lm && lm.seq && lm.seq.length) addAttempt({ hits: lm.seq.filter(Boolean).length, att: lm.seq.length });
        return true;
      case 'lm-scale': addAttempt(+t.dataset.value); return true;
      case 'lm-del': blk.attempts.pop(); saveLive(); renderLive(); return true;
    }
    return false;
  }

  function saveLive2() {
    var s = sessionById(live.sid), root = $('#live');
    var date = $('#lv-date', root).value, durIn = $('#lv-dur', root), dur = durIn.value.trim();
    var errs = 0;
    if (!isISO(date)) { $('#lv-date', root).classList.add('invalid'); errs++; }
    var eDur = $('#lv-e-dur', root);
    if (!/^\d{1,3}$/.test(dur) || +dur < 1 || +dur > 600) { eDur.textContent = 'Gib eine Zahl von 1 bis 600 ein.'; eDur.hidden = false; durIn.classList.add('invalid'); errs++; }
    else { eDur.hidden = true; durIn.classList.remove('invalid'); }
    var ib = $('#lv-int [aria-pressed="true"]', root), eInt = $('#lv-e-int', root);
    // Intensität ist freiwillig
    if (errs) { toast('Bitte prüf die markierten Felder.', true); return; }
    var entries = s.exercises.map(function (b, k) {
      var ex = EX[b.exId], blk = live.blocks[k], best = bestOf(ex, blk.attempts);
      var en = { exId: b.exId, variant: blk.variant, value: best };
      if (blk.attempts.length) en.attempts = blk.attempts.slice();
      return en;
    });
    var write = function () {
      var existing = logFor(s.id), now = new Date().toISOString();
      var log = { id: existing ? existing.id : uid('l'), sessionId: s.id, date: date, duration: parseInt(dur, 10), intensity: ib ? ib.dataset.value : null, planned: s.intensity,
        note: $('#lv-note', root).value.trim(), entries: entries, createdAt: existing ? existing.createdAt : now, updatedAt: now };
      if (existing) state.logs[state.logs.indexOf(existing)] = log; else state.logs.push(log);
      s.status = 'erledigt';
      if (!save()) return;
      haptic();
      live = null; lm = null; saveLive();
      closeLive();
      refresh();
      toast('Einheit gespeichert');
    };
    if (logFor(s.id)) {
      confirmDialog({ title: 'Eintrag ersetzen?', text: 'Für diese Einheit gibt es schon einen Protokolleintrag. Er wird durch dieses Training ersetzt.', ok: 'Ersetzen' }).then(function (ok) { if (ok) write(); });
    } else write();
  }

  /* ---------- Tab-Leiste: Ruhe-Pille und Glaslinse ---------- */
  // Feder nach Apple-Parametern: response (s) und Dämpfungsverhältnis
  function Spring(x) { this.x = x; this.v = 0; this.to = x; this.set(0.3, 1); }
  Spring.prototype.set = function (response, damping) {
    this.k = Math.pow(2 * Math.PI / response, 2);
    this.c = 4 * Math.PI * damping / response;
  };
  Spring.prototype.step = function (dt) {
    var n = Math.ceil(dt / (1 / 240)), h = dt / n;
    for (var i = 0; i < n; i++) {
      var a = -this.k * (this.x - this.to) - this.c * this.v;
      this.v += a * h;
      this.x += this.v * h;
    }
  };
  Spring.prototype.done = function (eps) { return Math.abs(this.x - this.to) < eps && Math.abs(this.v) < eps * 10; };
  Spring.prototype.jump = function (x) { this.x = this.to = x; this.v = 0; };

  function rubber(over, dim) { var c = 0.55; return (over * dim * c) / (dim + c * Math.abs(over)); }

  var tabLens = (function () {
    var bar = $('.tabbar');
    var tabs = $all('.tabbar > .tab');
    var pill = $('.tab-pill'), lens = $('.tab-lens'), row = $('.lens-row'), shine = $('.lens-shine');
    var LIFT = 1.18, LIFTY = 1.3, MAG = 1.2;
    var centers = [], lefts = [], cy = 0, pw = 0, ph = 0, masked = false;
    var xs = new Spring(0), lift = new Spring(0);
    // Gummi: Dehnung folgt der Geschwindigkeit, schwach gedämpft -> Rückstoss beim Stoppen
    var st = new Spring(0); st.set(0.34, 0.42);
    var dir = 1, fingerV = 0;
    // Versatz zwischen Finger und Linse: startet beim aktuellen Bildschirmwert und gleitet auf 0
    var off = new Spring(0); off.set(0.28, 1);
    var fingerX = 0;
    var raf = 0, last = 0;
    var mode = 'idle'; // idle | pending | tracking
    var pid = null, startX = 0, startY = 0, holdTimer = 0, samples = [], hover = -1, suppressClick = false;

    row.innerHTML = tabs.map(function (t) { return '<span class="tab">' + t.innerHTML + '</span>'; }).join('');
    var clones = $all('.tab', row);

    function idxOf(name) { for (var i = 0; i < tabs.length; i++) if (tabs[i].dataset.tab === name) return i; return 0; }
    function measure() {
      var br = bar.getBoundingClientRect();
      centers = tabs.map(function (t) { var r = t.getBoundingClientRect(); return r.left - br.left + r.width / 2; });
      lefts = tabs.map(function (t) { return t.getBoundingClientRect().left - br.left; });
      var r0 = tabs[0].getBoundingClientRect();
      cy = r0.top - br.top + r0.height / 2;
      pw = Math.max(56, r0.width - 6); ph = Math.min(54, r0.height - 8);
      pill.style.width = pw + 'px'; pill.style.height = ph + 'px';
      lens.style.width = pw * LIFT + 'px'; lens.style.height = ph * LIFTY + 'px';
      var cs = getComputedStyle(bar);
      row.style.width = br.width + 'px';
      row.style.height = br.height + 'px';
      row.style.padding = cs.padding;
    }
    function nearest(x) {
      var best = 0;
      for (var i = 1; i < centers.length; i++) if (Math.abs(centers[i] - x) < Math.abs(centers[best] - x)) best = i;
      return best;
    }
    function render() {
      var x = xs.x, p = Math.max(0, Math.min(1.2, lift.x));
      var reduce = reduceMotion.matches;
      var restScale = reduce ? 1 : 1 + (LIFT - 1) * p;
      var lensScale = reduce ? 1 : 1 / LIFT + (1 - 1 / LIFT) * p;
      var lensScaleY = reduce ? 1 : 1 / LIFTY + (1 - 1 / LIFTY) * p;
      var k = reduce ? 0 : st.x;
      var sx = 1 + k, sy = 1 - k * 0.55;           // lang und flach in Bewegung, gestaucht beim Rückstoss
      var rk = 0.5 * (1 - Math.min(1, p));          // Ruhe-Pille dehnt sich halb so stark
      pill.style.transform = 'translate(' + (x - pw / 2) + 'px,' + (cy - ph / 2) + 'px) scale(' + restScale * (1 + k * rk) + ',' + restScale * (1 - k * 0.55 * rk) + ')';
      pill.style.opacity = String(Math.max(0, 1 - p * 1.6));
      var lw = pw * LIFT, lh = ph * LIFTY, L = x - lw / 2, T = cy - lh / 2;
      lens.style.transform = 'translate(' + L + 'px,' + T + 'px) scale(' + lensScale * sx + ',' + lensScaleY * sy + ')';
      shine.style.transform = 'translateX(' + (-dir * k * 60) + 'px)'; // Glanz bleibt zurück wie eine feste Lichtquelle
      lens.style.opacity = String(Math.min(1, p));
      // Originale Symbole unter der Linse ausblenden, damit kein Geisterbild entsteht
      if (p > 0.02) {
        var half = lw * lensScale * sx / 2, a = x - half, b = x + half, hole = 'rgba(0,0,0,' + Math.max(0, 1 - p).toFixed(3) + ')';
        tabs.forEach(function (t, i) {
          var l = a - lefts[i], r = b - lefts[i];
          var m = 'linear-gradient(to right, #000 ' + (l - 2) + 'px, ' + hole + ' ' + (l + 4) + 'px, ' + hole + ' ' + (r - 4) + 'px, #000 ' + (r + 2) + 'px)';
          t.style.webkitMaskImage = m; t.style.maskImage = m;
        });
        masked = true;
      } else if (masked) {
        tabs.forEach(function (t) { t.style.webkitMaskImage = ''; t.style.maskImage = ''; });
        masked = false;
      }
      // Vergrösserte Kopie der Leiste, ausgerichtet auf die Mitte der Linse
      row.style.transformOrigin = x + 'px ' + cy + 'px';
      // Inhalt bleibt weitgehend formstabil, nur das Glas verformt sich
      row.style.transform = 'translate(' + (-L) + 'px,' + (-T) + 'px) scale(' + (MAG / Math.pow(sx, 0.75)) + ',' + (MAG / Math.pow(sy, 0.75)) + ')';
    }
    function tick(now) {
      var dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      if (mode !== 'tracking') { xs.step(dt); fingerV = xs.v; }
      else {
        off.step(dt);
        xs.jump(clampX(fingerX + off.x));
        checkHover();
        // Finger steht still, wenn seit 40 ms keine Bewegung kam
        var lastS = samples[samples.length - 1];
        if (!lastS || performance.now() - lastS.t > 40) fingerV = 0;
      }
      if (Math.abs(fingerV) > 30) dir = fingerV > 0 ? 1 : -1;
      st.to = Math.min(0.14, Math.abs(fingerV) / 3500);
      st.step(dt);
      lift.step(dt);
      render();
      if (mode === 'tracking' || !xs.done(0.3) || !lift.done(0.002) || !st.done(0.002)) raf = requestAnimationFrame(tick);
      else { raf = 0; xs.jump(xs.to); lift.jump(lift.to); st.jump(0); render(); }
    }
    function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

    function setHover(i) {
      if (i === hover) return;
      hover = i;
      clones.forEach(function (c, k) { if (k === i) c.setAttribute('aria-current', 'page'); else c.removeAttribute('aria-current'); });
    }
    function clampX(x) {
      var a = centers[0], b = centers[centers.length - 1];
      if (x < a) return a - rubber(a - x, 60);
      if (x > b) return b + rubber(x - b, 60);
      return x;
    }
    function localX(e) { return e.clientX - bar.getBoundingClientRect().left; }

    function activate(e) {
      clearTimeout(holdTimer);
      if (mode !== 'pending') return;
      mode = 'tracking';
      suppressClick = true;
      bar.classList.add('scrubbing');
      try { bar.setPointerCapture(pid); } catch (err) {}
      measure();
      // Vom aktuellen Bildschirmwert aus starten: die Linse gleitet unter den Finger, statt zu springen
      fingerX = startX;
      off.jump(xs.x - startX);
      off.to = 0;
      xs.v = 0;
      var under = nearest(startX);
      if (tabs[under].dataset.tab !== currentTab) switchTab(tabs[under].dataset.tab);
      lift.set(reduceMotion.matches ? 0.2 : 0.32, reduceMotion.matches ? 1 : 0.78);
      lift.to = 1;
      setHover(under);
      haptic();
      run();
    }
    function checkHover() {
      if (Math.abs(off.x) > pw / 2) return; // während die Linse noch zum Finger gleitet, nicht durchschalten
      var i = nearest(xs.x);
      if (i !== hover) {
        setHover(i);
        haptic();
        switchTab(tabs[i].dataset.tab); // Seite wechselt sofort, ohne Animation
      }
    }

    bar.addEventListener('pointerdown', function (e) {
      if (mode !== 'idle' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      pid = e.pointerId; startX = localX(e); startY = e.clientY; samples = [{ t: performance.now(), x: startX }];
      mode = 'pending';
      suppressClick = false;
      holdTimer = setTimeout(activate, 260);
    });
    bar.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pid) return;
      var x = localX(e);
      if (mode === 'pending') {
        var dx = Math.abs(x - startX), dy = Math.abs(e.clientY - startY);
        if (dx > 10 && dx > dy) { startX = x; activate(e); }
        else if (dy > 14) { mode = 'idle'; clearTimeout(holdTimer); }
        return;
      }
      if (mode !== 'tracking') return;
      // Spurphase: die Linse ist der Finger (1:1, keine Feder)
      fingerX = x;
      xs.jump(clampX(x + off.x));
      samples.push({ t: performance.now(), x: x });
      while (samples.length > 2 && samples[samples.length - 1].t - samples[0].t > 80) samples.shift();
      var s0 = samples[0], s1 = samples[samples.length - 1];
      if (s1.t > s0.t) fingerV = (s1.x - s0.x) / ((s1.t - s0.t) / 1000);
      checkHover();
    });
    function end(e) {
      if (e.pointerId !== pid) return;
      clearTimeout(holdTimer);
      if (mode !== 'tracking') { mode = 'idle'; pid = null; return; }
      mode = 'idle'; pid = null;
      bar.classList.remove('scrubbing');
      // Loslassphase: Schwung mitnehmen, auf den nächsten Tab einrasten
      var a = samples[0], b = samples[samples.length - 1];
      var vel = b && a && b.t > a.t ? (b.x - a.x) / ((b.t - a.t) / 1000) : 0;
      if (!b || performance.now() - b.t > 60) vel = 0; // Finger stand vor dem Loslassen still
      var d = 0.97, projected = xs.x + (vel / 1000) * d / (1 - d);
      var target = nearest(projected);
      var reduce = reduceMotion.matches;
      xs.set(reduce ? 0.2 : 0.36, reduce ? 1 : 0.8);
      xs.v = reduce ? 0 : vel;
      xs.to = centers[target];
      lift.set(reduce ? 0.2 : 0.3, 1);
      lift.to = 0;
      setHover(target);
      if (tabs[target].dataset.tab !== currentTab) { haptic(); switchTab(tabs[target].dataset.tab); }
      run();
      setTimeout(function () { suppressClick = false; }, 0);
    }
    bar.addEventListener('pointerup', end);
    bar.addEventListener('pointercancel', end);
    bar.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    // Nach einer Linsen-Geste keinen zusätzlichen Tipp auslösen
    bar.addEventListener('click', function (e) { if (suppressClick) { e.stopPropagation(); e.preventDefault(); } }, true);

    window.addEventListener('resize', function () { measure(); xs.jump(centers[idxOf(currentTab)]); render(); });

    measure();
    xs.jump(centers[idxOf(currentTab)]);
    render();

    return {
      // Ruhe-Pille folgt dem aktiven Tab (Tipp oder Linse)
      follow: function (name) {
        if (mode === 'tracking') return;
        measure();
        var i = idxOf(name);
        setHover(i);
        xs.set(reduceMotion.matches ? 0.18 : 0.3, 1);
        xs.to = centers[i];
        run();
      }
    };
  })();

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.action === 'swap') {
      var s = sessionById(t.dataset.id);
      s.exercises[+t.dataset.i].exId = t.value;
      save(); refresh();
    } else if (t.id === 'importFile') {
      importFile(t.files && t.files[0]);
    }
  });

  // Eingaben direkt beim Verlassen eines Felds prüfen, nicht erst beim Speichern
  document.addEventListener('focusout', function (e) {
    var t = e.target, root = t.closest && t.closest('.sheet-layer');
    if (!root || !$('#f-dur', root)) return;
    if (t.id === 'f-dur' && t.value.trim() !== '') { var r = checkDur(root); showFieldError(root, 'e-dur', r.inputs, r.msg); }
    var blk = t.closest('[data-block]');
    if (blk && !(e.relatedTarget && blk.contains(e.relatedTarget))) {
      var i = +blk.dataset.block, rm = checkMeasure(root, blk.dataset.ex, i);
      showFieldError(root, 'e-m-' + i, rm.inputs, rm.msg);
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('invalid')) e.target.classList.remove('invalid');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sheets.length && !document.querySelector('.dialog-layer')) closeSheet();
  });

  // Datumswechsel (App bleibt über Mitternacht offen)
  var lastDay = todayISO();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && live) { lockScreen(); liveTick(); }
    if (document.visibilityState === 'visible' && todayISO() !== lastDay) { lastDay = todayISO(); weekOffset = 0; refresh(); }
  });

  /* ---------- Start ---------- */
  loadUI();
  state = load();
  if (!state) { state = newState(); }
  refreshAuto();
  save();
  renderBanner();
  live = loadLive();
  renderCockpit();
  if (live) openLive();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(function () {});
  }

})();
