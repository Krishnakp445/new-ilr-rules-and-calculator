/*!
 * UK ILR Changes 2027 – Rules comparison & ILR date calculator
 * Author & Owner: Krishan
 * © 2026 Krishan. All rights reserved.
 * Signature-ID: KRISHAN-ILR-2026-7F3A9C
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
   * Ownership signature (Krishan). Do not remove.
   * ------------------------------------------------------------------ */
  var __KRISHAN_SIG__ = Object.freeze({
    owner: 'Krishan',
    id: 'KRISHAN-ILR-2026-7F3A9C',
    b64: 'S1JJU0hBTi1JTFItMjAyNi03RjNBOUM=',
    year: 2026
  });

  // Invisible watermark: "Krishan" encoded as zero-width characters
  // (U+200B = 0, U+200C = 1, wrapped in U+2060 word joiners).
  function zwEncode(text) {
    var bits = '';
    for (var i = 0; i < text.length; i++) {
      bits += text.charCodeAt(i).toString(2).padStart(8, '0');
    }
    return '⁠' + bits.replace(/0/g, '​').replace(/1/g, '‌') + '⁠';
  }
  function zwDecode(str) {
    var m = str.match(/⁠([​‌]+)⁠/);
    if (!m) return null;
    var bits = m[1].replace(/​/g, '0').replace(/‌/g, '1');
    var out = '';
    for (var i = 0; i < bits.length; i += 8) out += String.fromCharCode(parseInt(bits.slice(i, i + 8), 2));
    return out;
  }

  function stampSignature() {
    var line = document.getElementById('sigLine');
    if (line) line.insertAdjacentText('beforeend', zwEncode(__KRISHAN_SIG__.owner + ':' + __KRISHAN_SIG__.id));
    document.documentElement.setAttribute('data-k-sig', __KRISHAN_SIG__.b64);
    try {
      console.log('%c Built by Krishan %c ' + __KRISHAN_SIG__.id + ' ',
        'background:#012169;color:#fff;padding:4px 8px;border-radius:4px 0 0 4px;font-weight:700',
        'background:#c8102e;color:#fff;padding:4px 8px;border-radius:0 4px 4px 0');
    } catch (e) { /* ignore */ }
  }

  // Ownership check you can run in the browser console: whoBuiltThis()
  window.whoBuiltThis = function () {
    var footer = document.getElementById('sigLine');
    return {
      owner: __KRISHAN_SIG__.owner,
      signatureId: __KRISHAN_SIG__.id,
      decodedFromB64: atob(__KRISHAN_SIG__.b64),
      hiddenWatermark: footer ? zwDecode(footer.textContent) : null
    };
  };

  /* ------------------------------------------------------------------
   * Key dates and thresholds
   * ------------------------------------------------------------------ */
  var RULE_DATE = d('2027-01-27');       // Earned Settlement phase 1 (HC 791)
  var LAST_OLD_DAY = d('2027-01-26');    // last day to apply under current rules
  var B2_DATE = d('2027-03-26');         // B2 English for Skilled Worker settlement
  var WHITE_PAPER = d('2025-05-12');     // care / health / education cut-off
  var PRE_APRIL_2024 = d('2024-04-04'); // transitional cohort (lower going rates)
  var HIGH_SALARY = 50271;
  var PUBLIC_SALARY = 25000;
  var DAY = 86400000;

  var ROUTES = {
    sw:       { label: 'Skilled Worker',                      current: 5,  sw: true },
    care:     { label: 'Care / senior care worker',           current: 5,  sw: true },
    health:   { label: 'Health or education role (Table 3a)', current: 5,  sw: true },
    public:   { label: 'Public service role (RQF 6+)',        current: 5,  sw: true },
    gt:       { label: 'Global Talent',                       current: 3,  sw: false },
    partner:  { label: 'Spouse / Partner',                    current: 5,  sw: false },
    bno:      { label: 'British National (Overseas)',         current: 5,  sw: false },
    ancestry: { label: 'UK Ancestry',                         current: 5,  sw: false },
    longres:  { label: 'Long Residence',                      current: 10, sw: false }
  };

  /* ------------------------------------------------------------------
   * Rules comparison data (upper half)
   * ------------------------------------------------------------------ */
  var RULES = [
    { icon: '⏳', title: 'Skilled Worker qualifying period', src: 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026', tag: 'changed',
      now: '<strong>5 years</strong> continuous residence.',
      next: '<strong>10 years</strong> by default. 5 years only for the groups below.' },
    { icon: '💷', title: 'Five-year exceptions (Skilled Worker)', src: 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026', tag: 'changed',
      now: 'Everyone on the route qualifies after 5 years.',
      next: '<ul><li>Salary ≥ <strong>£50,271</strong> + going rate</li><li>Care / senior care workers first granted before <strong>12 May 2025</strong>, earning ≥ £25,000</li><li>Health &amp; education roles (Table 3a) before 12 May 2025, ≥ £25,000</li><li>Public service roles at RQF 6+ (Table 3)</li></ul>' },
    { icon: '🗣️', title: 'English language', src: 'https://www.gov.uk/english-language', tag: 'changed',
      now: '<strong>B1</strong> (speaking, listening, reading, writing).',
      next: '<strong>B2</strong> speaking &amp; listening for Skilled Worker settlement applications from <strong>26 March 2027</strong>.' },
    { icon: '📆', title: 'When you must apply', src: 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026', tag: 'changed',
      now: 'Any time after 5 years (up to 28 days early).',
      next: 'Five-year applicants must generally apply <strong>within 28 days</strong> of reaching 5 years. A refused five-year application can close that route.' },
    { icon: '🏢', title: 'Sponsor at decision', src: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-worker', tag: 'changed',
      now: 'Sponsor confirms you are still needed and paid the required salary.',
      next: 'Sponsor must <strong>hold a licence at decision</strong> and confirm continued need and future pay at the required level.' },
    { icon: '🛡️', title: 'Transitional protection', src: 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026', tag: 'changed',
      now: '—',
      next: 'Applications made <strong>before 27 Jan 2027</strong> use the old rules. If you reach 5 years during the permission you hold on 27 Jan 2027, you may apply on 5 years until it expires.' },
    { icon: '📋', title: 'Shortage list', src: 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026', tag: 'changed',
      now: 'Immigration Salary List (ISL).',
      next: 'ISL removed 1 Jan 2027; <strong>Temporary Shortage List</strong> until 31 July 2028.' },
    { icon: '✈️', title: 'Absences (continuous residence)', src: 'https://www.gov.uk/indefinite-leave-to-remain', tag: 'same',
      now: 'No more than <strong>180 days</strong> outside the UK in any 12 months.',
      next: 'Unchanged.' },
    { icon: '🇬🇧', title: 'Life in the UK test', src: 'https://www.gov.uk/life-in-the-uk-test', tag: 'same',
      now: 'Required (with age/disability exemptions).',
      next: 'Unchanged.' },
    { icon: '🌐', title: 'Other routes (Global Talent, Partner, BN(O), Ancestry, Long Residence)', src: 'https://www.gov.uk/indefinite-leave-to-remain', tag: 'same',
      now: 'Global Talent 3 yrs · Partner, BN(O), Ancestry 5 yrs · Long Residence 10 yrs.',
      next: 'Not changed by phase 1. Later phases are expected during 2027.' },
    { icon: '🔮', title: 'Earned Settlement – later phases', src: 'https://www.gov.uk/government/consultations/earned-settlement', tag: 'proposed',
      now: 'Not in the rules yet.',
      next: '<ul><li>3-year route for very high earners (~£125,140)</li><li>Contribution test (~£12,571/yr earnings)</li><li>No unpaid government debts; stricter criminality</li><li>Longer routes (up to 20 yrs) for public-funds use or breaches</li></ul>', prop: true }
  ];

  function renderRules() {
    var grid = document.getElementById('rulesGrid');
    var tagText = { changed: 'Changing', same: 'No change', proposed: 'Proposed' };
    grid.innerHTML = RULES.map(function (r) {
      return '<article class="rule">' +
        '<h3><span>' + r.icon + '</span>' + r.title + '<span class="tag ' + r.tag + '">' + tagText[r.tag] + '</span></h3>' +
        '<div class="compare">' +
          '<div class="box now"><span class="lbl">Now</span>' + r.now + '</div>' +
          '<div class="mid">→</div>' +
          '<div class="box new' + (r.prop ? ' prop' : '') + '"><span class="lbl">' + (r.prop ? 'Proposed' : 'From 27 Jan 2027') + '</span>' + r.next + '</div>' +
        '</div>' + (r.src ? '<a class="rule-src" href="' + r.src + '" target="_blank" rel="noopener">Official source ↗</a>' : '') + '</article>';
    }).join('');
  }

  function renderCountdown() {
    var el = document.getElementById('countdown');
    var days = Math.ceil((RULE_DATE - today()) / DAY);
    if (days > 0) {
      el.textContent = days + ' day' + (days === 1 ? '' : 's') + ' until the new rules start';
    } else {
      el.textContent = 'New rules in force since 27 Jan 2027';
      el.classList.add('live');
    }
  }

  /* ------------------------------------------------------------------
   * Date helpers (all UTC to avoid timezone drift)
   * ------------------------------------------------------------------ */
  function d(iso) {
    var p = iso.split('-').map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2]));
  }
  function today() {
    var n = new Date();
    return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }
  function addYears(date, y) {
    var r = new Date(date.getTime());
    r.setUTCFullYear(r.getUTCFullYear() + y);
    if (r.getUTCDate() !== date.getUTCDate()) r.setUTCDate(0); // 29 Feb → 28 Feb
    return r;
  }
  function addDays(date, n) { return new Date(date.getTime() + n * DAY); }
  function fmt(date) {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function diffText(from, to) {
    var days = Math.round((to - from) / DAY);
    if (days === 0) return 'today';
    var abs = Math.abs(days);
    var y = Math.floor(abs / 365.25);
    var m = Math.floor((abs - y * 365.25) / 30.44);
    var parts = [];
    if (y) parts.push(y + ' yr' + (y > 1 ? 's' : ''));
    if (m) parts.push(m + ' mo');
    if (!parts.length) parts.push(abs + ' day' + (abs > 1 ? 's' : ''));
    return days > 0 ? 'in ' + parts.join(' ') : parts.join(' ') + ' ago';
  }
  function money(n) { return '£' + Number(n).toLocaleString('en-GB'); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------
   * Core calculation
   * ------------------------------------------------------------------ */
  function calculate(input) {
    var route = ROUTES[input.route];
    var now = today();
    var res = { input: input, route: route, now: now };

    res.currentDate = addYears(input.start, route.current);
    res.currentEarliest = route.sw || input.route === 'partner' ? addDays(res.currentDate, -28) : res.currentDate;
    res.tenYear = addYears(input.start, 10);

    if (!route.sw) {
      res.newYears = route.current;
      res.newDate = res.currentDate;
      res.finalDate = res.currentDate;
      res.applyFrom = res.currentEarliest;
      res.scenario = 'unchanged';
      return res;
    }

    // Which new-rules period applies to this Skilled Worker-type person?
    var s = input.salary || 0;
    res.salaryUnknown = input.salary === null;
    res.preApril2024 = input.start < PRE_APRIL_2024;
    var basis = null;
    if (input.route === 'care' && input.pre2025 && s >= PUBLIC_SALARY) basis = 'care';
    else if (input.route === 'health' && input.pre2025 && s >= PUBLIC_SALARY) basis = 'health';
    else if (input.route === 'public' && s >= PUBLIC_SALARY) basis = 'public';
    else if (s >= HIGH_SALARY) basis = 'salary';
    res.fiveBasis = basis;
    res.newYears = basis ? 5 : 10;
    res.newDate = addYears(input.start, res.newYears);

    if (res.currentEarliest <= LAST_OLD_DAY) {
      // Can apply under the current rules before they change.
      res.scenario = 'apply-now';
      res.applyFrom = res.currentEarliest;
      res.applyBy = LAST_OLD_DAY;
      res.finalDate = res.currentDate;
    } else if (input.expiry && input.expiry >= RULE_DATE && res.currentDate <= input.expiry) {
      // Reaches 5 years within permission held on 27 Jan 2027.
      res.scenario = 'transitional';
      res.applyFrom = res.currentEarliest;
      res.applyBy = input.expiry;
      res.finalDate = res.currentDate;
    } else if (res.newYears === 5) {
      res.scenario = 'five';
      res.applyFrom = addDays(res.newDate, -28);
      res.applyBy = basis === 'public' ? null : addDays(res.newDate, 28);
      res.finalDate = res.newDate;
    } else {
      res.scenario = 'ten';
      res.applyFrom = addDays(res.newDate, -28);
      res.finalDate = res.newDate;
    }
    return res;
  }

  /* ------------------------------------------------------------------
   * Rendering the result
   * ------------------------------------------------------------------ */
  function renderResult(r) {
    var who = r.input.name ? esc(r.input.name) + ', your' : 'Your';
    var vClass = 'good', head = '', body = '';

    switch (r.scenario) {
      case 'apply-now':
        vClass = r.applyBy < r.now ? 'bad' : 'warn';
        head = 'Apply under the CURRENT rules';
        body = 'You can apply from <strong>' + fmt(r.applyFrom) + '</strong>. Submit by <strong>' + fmt(r.applyBy) +
          '</strong> to keep the 5-year route under the rules in force on 26 Jan 2027.';
        break;
      case 'transitional':
        vClass = 'warn';
        head = 'Likely protected by transitional rules';
        body = 'You reach 5 years during the permission you hold on 27 Jan 2027. You should be able to apply on the 5-year basis from <strong>' +
          fmt(r.applyFrom) + '</strong> until your visa expires on <strong>' + fmt(r.applyBy) + '</strong>.';
        break;
      case 'five':
        head = '5-year route still available under the new rules';
        body = 'Qualifies via: <strong>' + basisLabel(r.fiveBasis) + '</strong>. Apply from <strong>' + fmt(r.applyFrom) + '</strong>' +
          (r.applyBy ? ' and no later than <strong>' + fmt(r.applyBy) + '</strong> (28-day window).' : '.');
        break;
      case 'ten':
        vClass = 'bad';
        head = 'New rules: 10-year qualifying period';
        body = 'Under Earned Settlement you would need 10 years on the route. Earliest application: <strong>' + fmt(r.applyFrom) + '</strong>.' +
          (r.salaryUnknown ? ' <em>This assumes your salary is under £50,271. Enter your salary – at £50,271+ you would keep a 5-year route (ILR ' + fmt(addYears(r.input.start, 5)) + ').</em>' : '');
        break;
      default:
        head = r.route.label + ' – not changed by phase 1';
        body = 'Your route keeps its ' + r.route.current + '-year period for now. Later Earned Settlement phases may change this.';
    }

    var total = r.finalDate - r.input.start;
    var done = Math.max(0, Math.min(1, (r.now - r.input.start) / total));

    var html = '' +
      '<h3>' + who + ' estimated ILR date</h3>' +
      '<div class="muted">' + esc(r.route.label) + ' · started ' + fmt(r.input.start) + '</div>' +
      '<div class="verdict ' + vClass + '">' +
        '<div>' + head + '</div>' +
        '<span class="date">' + fmt(r.finalDate) + '</span>' +
        '<div class="progress-txt">' + diffText(r.now, r.finalDate) + ' · ' + Math.round(done * 100) + '% of qualifying period completed</div>' +
        '<p style="margin:8px 0 0">' + body + '</p>' +
      '</div>' +
      '<div class="dates-grid">' +
        '<div class="date-card now"><div class="lbl">Under current rules</div><div class="val">' + fmt(r.currentDate) + '</div>' +
          '<div class="sub">' + r.route.current + ' years · can apply from ' + fmt(r.currentEarliest) + '</div></div>' +
        '<div class="date-card new"><div class="lbl">Under new rules (27 Jan 2027+)</div><div class="val">' + fmt(r.newDate) + '</div>' +
          '<div class="sub">' + r.newYears + ' years' + (r.route.sw && r.newYears === 10 ? ' · +5 years vs today' : '') + '</div></div>' +
      '</div>' +
      timeline(r);

    document.getElementById('result').innerHTML = html;
  }

  function basisLabel(b) {
    return {
      care: 'care worker granted before 12 May 2025, salary ≥ £25,000',
      health: 'health/education role granted before 12 May 2025, salary ≥ £25,000',
      public: 'public service occupation (RQF 6+)',
      salary: 'salary ≥ £50,271'
    }[b] || '';
  }

  function timeline(r) {
    var start = r.input.start.getTime();
    var end = Math.max(r.finalDate.getTime(), r.newDate.getTime(), RULE_DATE.getTime(), r.now.getTime()) + 120 * DAY;
    var span = end - start;
    function pct(t) { return Math.max(0, Math.min(100, ((t - start) / span) * 100)).toFixed(2) + '%'; }
    var nowP = pct(r.now.getTime());
    return '<div class="timeline">' +
      '<div class="bar">' +
        '<div class="seg todo" style="left:0;width:' + pct(r.finalDate.getTime()) + '"></div>' +
        '<div class="seg done" style="left:0;width:' + nowP + '"></div>' +
        '<div class="mark m-rule" style="left:' + pct(RULE_DATE.getTime()) + '" title="27 Jan 2027"></div>' +
        '<div class="mark today" style="left:' + nowP + '" title="Today"></div>' +
        '<div class="mark ilr" style="left:' + pct(r.finalDate.getTime()) + '" title="ILR"></div>' +
      '</div>' +
      '<div class="labels">' +
        '<span><i style="background:#012169"></i>Time completed</span>' +
        '<span><i style="background:#8fa5d9"></i>Remaining</span>' +
        '<span><i style="background:#111"></i>Today</span>' +
        '<span><i style="background:#c8102e"></i>Rules change (27 Jan 2027)</span>' +
        '<span><i style="background:#0a7d55"></i>Estimated ILR</span>' +
      '</div></div>';
  }

  /* ------------------------------------------------------------------
   * Visa renewal plan (sponsor renewal: when and for how many years)
   * ------------------------------------------------------------------ */
  var IHS_PER_YEAR = 1035;            // Immigration Health Surcharge per adult per year
  var NON_SW_LENGTH = { partner: 2.5, gt: 5, bno: 5, ancestry: 5 };

  function addMonths(date, m) {
    var r = new Date(date.getTime());
    r.setUTCMonth(r.getUTCMonth() + m);
    if (r.getUTCDate() !== date.getUTCDate()) r.setUTCDate(0);
    return r;
  }

  function renewalPlan(r) {
    var i = r.input;
    var key = i.route;
    if (key === 'longres') return { type: 'na' };
    if (!i.expiry) return { type: 'noexpiry' };

    var ilrApply = r.applyFrom || r.finalDate;
    var plan = { ilrApply: ilrApply, expiry: i.expiry, sponsored: r.route.sw };

    if (i.expiry < r.now) { plan.type = 'expired'; return plan; }
    if (ilrApply <= i.expiry) {
      plan.type = 'covered';
      plan.margin = Math.round((i.expiry - ilrApply) / DAY);
      return plan;
    }

    var maxLen = r.route.sw ? 5 : NON_SW_LENGTH[key];
    var fixed = key === 'partner';                     // partner extensions are 2.5 years
    var chosen = (i.renewYears === 'auto' || fixed) ? null : Math.min(Number(i.renewYears), maxLen);
    var rows = [];
    var cur = i.expiry;

    while (cur < ilrApply && rows.length < 10) {
      var applyFrom = addDays(cur, -90);               // CoS / application within 3 months of expiry
      var appDate = (rows.length === 0 && i.planned) ? i.planned : applyFrom;
      var len = chosen;
      if (!len) {
        var needYears = (addDays(ilrApply, 60) - appDate) / (365.25 * DAY);
        len = fixed ? maxLen : Math.min(maxLen, Math.max(1, Math.ceil(needYears)));
      }
      var newExpiry = addMonths(appDate, Math.round(len * 12));
      rows.push({
        sponsorStart: (rows.length === 0 && i.planned) ? addDays(i.planned, -30) : addDays(cur, -120),
        applyFrom: applyFrom,
        applyBy: addDays(cur, -1),
        planned: rows.length === 0 && i.planned ? i.planned : null,
        years: len,
        validUntil: newExpiry
      });
      cur = newExpiry;
    }

    plan.type = 'plan';
    plan.rows = rows;
    plan.totalYears = rows.reduce(function (s, x) { return s + x.years; }, 0);
    plan.ihs = Math.round(plan.totalYears * IHS_PER_YEAR);
    // What a single renewal would need, to compare against a user-chosen length.
    var single = Math.ceil((addDays(ilrApply, 60) - addDays(i.expiry, -90)) / (365.25 * DAY));
    plan.singleNeeded = single;
    plan.daysToStart = Math.round((rows[0].sponsorStart - r.now) / DAY);
    plan.daysToWindow = Math.round((rows[0].applyFrom - r.now) / DAY);
    if (i.planned) {
      var f0 = rows[0];
      plan.planned = i.planned;
      plan.plannedStatus = i.planned > f0.applyBy ? 'late'
        : i.planned < f0.applyFrom ? 'early'
        : Math.round((f0.applyBy - i.planned) / DAY) < 21 ? 'tight' : 'ok';
      plan.plannedMargin = Math.round((f0.applyBy - i.planned) / DAY);
    }
    return plan;
  }

  function yrs(n) { return (n % 1 ? n.toFixed(1) : n) + ' year' + (n === 1 ? '' : 's'); }

  function renderRenewal(r, p) {
    var box = document.getElementById('renewalBox');
    var i = r.input;
    var html = '';

    if (p.type === 'na') {
      html = '<p>Long Residence is not a renewable visa route. Your ILR depends on 10 years of continuous lawful residence, so make sure each visa you hold is renewed or switched <strong>before</strong> it expires.</p>';
    } else if (p.type === 'noexpiry') {
      html = '<p class="muted">Add your <strong>current visa expiry date</strong> in the calculator to see when your sponsor needs to renew and for how many years.</p>';
    } else if (p.type === 'expired') {
      html = '<div class="verdict bad"><strong>Your visa expiry date (' + fmt(p.expiry) + ') has passed.</strong>' +
        '<p style="margin:6px 0 0">If you applied to extend before it expired you are covered while the application is pending. If not, get urgent advice: overstaying breaks continuous residence.</p></div>';
    } else if (p.type === 'covered') {
      html = '<div class="renew-head">' +
        stat('ok', 'Visa expires', fmt(p.expiry), diffText(r.now, p.expiry)) +
        stat('ok', 'ILR application from', fmt(p.ilrApply), 'before your visa ends') +
        stat('ok', 'Renewal needed?', 'No', p.margin + ' days of spare cover') +
        '</div>' +
        '<p>You can apply for ILR before your current visa expires, so <strong>no sponsor renewal should be needed</strong>. ' +
        'Apply for ILR while this visa is still valid.' +
        (p.margin < 60 ? ' <strong>The margin is tight</strong>: if anything delays your ILR application, ask your sponsor about a short extension as a back-up.' : '') + '</p>';
    } else {
      var first = p.rows[0];
      var hot = p.daysToWindow <= 30;
      var lenTxt = p.rows.length === 1 ? yrs(first.years) : p.rows.map(function (x) { return yrs(x.years); }).join(' + ');
      html = '<div class="renew-head">' +
        stat(hot ? 'hot' : '', 'Visa expires', fmt(p.expiry), diffText(r.now, p.expiry)) +
        (p.planned ? stat(p.plannedStatus === 'ok' ? 'ok' : 'hot', 'Planned renewal', fmt(p.planned),
          { ok: 'inside your window (' + fmt(first.applyFrom) + ' – ' + fmt(first.applyBy) + ')',
            tight: 'inside window but only ' + p.plannedMargin + ' days before expiry',
            early: 'before the window opens on ' + fmt(first.applyFrom),
            late: 'AFTER your visa expires – too late' }[p.plannedStatus]) :
        stat(hot ? 'hot' : '', 'Renewal window opens', fmt(first.applyFrom),
          (p.daysToWindow <= 0 ? 'open now – apply by ' + fmt(first.applyBy) : diffText(r.now, first.applyFrom) + ' · apply by ' + fmt(first.applyBy)) +
          (p.sponsored ? '<br>Ask your sponsor to prepare the CoS from ' + fmt(first.sponsorStart) : ''))) +
        stat('ok', 'Renew for', lenTxt, p.rows.length === 1 ? 'covers you until ILR' : p.rows.length + ' renewals before ILR') +
        stat('', 'Est. health surcharge', money(p.ihs), money(IHS_PER_YEAR) + '/year per adult (check current rate)') +
        '</div>' +
        '<table class="renew-table"><thead><tr><th>#</th><th>' + (p.sponsored ? 'Sponsor assigns CoS' : 'Prepare from') + '</th><th>Apply between</th><th>Length</th><th>New visa until (approx.)</th></tr></thead><tbody>' +
        p.rows.map(function (x, n) {
          return '<tr><td>' + (n + 1) + '</td><td>' + fmt(x.sponsorStart) + '</td><td>' + (x.planned ? '<strong>Planned ' + fmt(x.planned) + '</strong><br><small>window ' + fmt(x.applyFrom) + ' – ' + fmt(x.applyBy) + '</small>' : fmt(x.applyFrom) + ' – ' + fmt(x.applyBy)) +
            '</td><td>' + yrs(x.years) + '</td><td>' + fmt(x.validUntil) + '</td></tr>';
        }).join('') +
        '<tr class="ilr-row"><td>✓</td><td colspan="2">Apply for ILR from ' + fmt(p.ilrApply) + '</td><td colspan="2">Estimated ILR: ' + fmt(r.finalDate) + '</td></tr>' +
        '</tbody></table>' +
        '<ul class="renew-notes">' +
        (p.sponsored
          ? '<li>A Skilled Worker extension can be granted for up to <strong>5 years</strong> (plus 14 days) at a time. The length follows the Certificate of Sponsorship (CoS) your sponsor issues.</li>' +
            '<li>Apply within 3 months of the CoS start date and <strong>before</strong> your current visa expires. You keep your rights while the application is pending.</li>' +
            '<li>Each renewal must meet the salary and job rules in force at that time (including the new Temporary Shortage List from 1 Jan 2027).</li>'
          : '<li>' + (i.route === 'partner' ? 'Partner visa extensions are granted for 2.5 years (33 months from outside the UK).' : 'This route is not employer-sponsored – you apply for the renewal yourself.') + '</li>' +
            '<li>Always apply before your current visa expires.</li>') +
        '<li>A longer renewal means fewer applications and fees, but the health surcharge is paid upfront for the whole period.</li>' +
        '</ul>';
    }
    box.innerHTML = html;
  }

  function stat(cls, lbl, val, sub) {
    return '<div class="renew-stat ' + cls + '"><div class="lbl">' + lbl + '</div><div class="val">' + val + '</div><div class="sub">' + sub + '</div></div>';
  }

  /* ------------------------------------------------------------------
   * Advice engine (bottom section)
   * ------------------------------------------------------------------ */
  function buildAdvice(r) {
    var tips = [];
    var i = r.input;
    function add(type, title, text) { tips.push({ type: type, title: title, text: text }); }

    if (r.scenario === 'apply-now') {
      if (r.applyBy < r.now) {
        add('urgent', 'The old-rules deadline has passed',
          'Applications from 27 Jan 2027 use the new rules. Check whether transitional protection or a five-year exception applies to you, and get advice quickly.');
      } else {
        add('urgent', 'Act before 27 January 2027',
          'Your window under the current rules is ' + fmt(r.applyFrom) + ' to ' + fmt(r.applyBy) +
          '. Book Life in the UK and English tests and gather documents now – the online form must be submitted (and fee paid) by 26 Jan 2027.');
      }
    }
    if (r.scenario === 'transitional') {
      add('info', 'Keep your current permission valid',
        'Your protection depends on the permission you hold on 27 Jan 2027. Do not let it lapse or switch routes before applying, and apply well before ' + fmt(r.applyBy) + '.');
    }
    if (r.scenario === 'five' && r.applyBy) {
      add('urgent', 'Use the 28-day window',
        'Under the new rules five-year applicants generally must apply within 28 days of reaching 5 years. Put ' + fmt(r.applyFrom) + ' – ' + fmt(r.applyBy) + ' in your calendar.');
    }
    if (r.scenario === 'ten') {
      var gap = HIGH_SALARY - (i.salary || 0);
      if (r.salaryUnknown) {
        add('urgent', 'Enter your salary for an accurate result',
          'You left salary blank, so this assumes under £50,271. If you earn £50,271 or more (and the going rate for your job), you keep a 5-year route with ILR around ' + fmt(addYears(i.start, 5)) + ' instead of ' + fmt(r.finalDate) + '.');
      } else if (gap > 0) {
        add('info', 'Salary could cut 5 years off',
          'Reaching ' + money(HIGH_SALARY) + ' (plus the going rate for your job) could restore a 5-year route. You are ' + money(gap) + ' short. Discuss pay progression or a role change with your employer.');
      }
      add('info', 'Plan for extensions',
        'A 10-year route means more Skilled Worker extensions, each needing a new Certificate of Sponsorship and meeting the salary rules in force at the time. Budget for fees and the Immigration Health Surcharge.');
      if (i.route === 'care' && !i.pre2025) {
        add('info', 'Care worker cut-off',
          'The 5-year protection for care workers only covers people first granted on an application made before 12 May 2025.');
      }
      add('info', 'Check other routes',
        'A partner visa with a British/settled partner, Global Talent, or a public-service role at RQF 6+ may offer a faster path. Take advice before switching – switching can reset your clock.');
    }
    // Visa renewal
    var p = r.renew || {};
    if (p.type === 'plan') {
      var f = p.rows[0];
      if (r.route.sw && i.sponsorRenew === 'no') {
        add('urgent', 'Secure a new sponsor before ' + fmt(p.expiry),
          'Your current sponsor will not renew. You need a new employer with a sponsor licence to assign a CoS and apply before your visa expires. Time with different sponsors still counts towards ILR, but a gap without a valid visa does not.');
      } else if (r.route.sw && i.sponsorRenew === 'notsure') {
        add('urgent', 'Get renewal confirmed in writing',
          'Ask HR to confirm by ' + fmt(addDays(f.sponsorStart, -30)) + ' that they will assign a new CoS for ' + yrs(f.years) +
          '. If they won\'t, you will have time to find another sponsor.');
      }
      if (p.planned) {
        var pm = {
          ok: ['good', 'Your planned renewal date works',
            'Applying on ' + fmt(p.planned) + ' is inside your window (' + fmt(f.applyFrom) + ' – ' + fmt(f.applyBy) + '), with ' + p.plannedMargin + ' days to spare before your visa expires. Ask your sponsor to assign the CoS shortly before, and keep a back-up date in case of delays.'],
          tight: ['urgent', 'Planned renewal is close to expiry',
            'Applying on ' + fmt(p.planned) + ' leaves only ' + p.plannedMargin + ' days before your visa expires. Any delay (CoS, flights, documents) could make you an overstayer. Try to apply earlier.'],
          early: ['urgent', 'Planned date is before your window',
            'Your window opens on ' + fmt(f.applyFrom) + '. The CoS start date must be within 3 months of the application, so check the date with your sponsor.'],
          late: ['urgent', 'Planned date is AFTER your visa expires',
            'Your visa ends on ' + fmt(p.expiry) + '. The extension must be submitted by ' + fmt(f.applyBy) + ' or you will be an overstayer and break your continuous residence.']
        }[p.plannedStatus];
        add(pm[0], pm[1], pm[2]);
        add('info', 'Be in the UK when you apply – and stay until decided',
          'An extension must be made from inside the UK, so you must be back before ' + fmt(p.planned) + '. Once it is submitted, do not travel outside the UK/Ireland (Common Travel Area) until you get a decision: leaving withdraws the application. Book any trips (e.g. to India) before you apply or after approval, and count the days towards your 180-day absence limit.');
      } else if (p.daysToWindow <= 30) {
        add('urgent', p.daysToWindow <= 0 ? 'Your renewal window is open' : 'Renewal window opens soon',
          'Apply between ' + fmt(f.applyFrom) + ' and ' + fmt(f.applyBy) + '. Your visa must not expire before you submit.' +
          (p.sponsored ? ' Make sure your sponsor has assigned the CoS.' : ''));
      } else {
        add('info', 'Renewal: ' + yrs(f.years) + ' from ' + fmt(f.applyFrom),
          'Your next renewal falls between ' + fmt(f.applyFrom) + ' and ' + fmt(f.applyBy) + '. Put a reminder for ' + fmt(f.sponsorStart) + ' to start the CoS with your sponsor.');
      }
      if (i.renewYears !== 'auto' && p.rows.length > 1 && p.singleNeeded <= 5 && r.route.sw) {
        add('info', 'Consider a ' + yrs(p.singleNeeded) + ' renewal',
          'With ' + yrs(Number(i.renewYears)) + ' you would need ' + p.rows.length + ' renewals before ILR. A single ' + yrs(p.singleNeeded) + ' CoS would cover you to your ILR date in one application.');
      }
    } else if (p.type === 'expired') {
      add('urgent', 'Visa expiry date has passed', 'Check whether an extension was submitted before the expiry date. If not, get urgent advice from a regulated adviser.');
    } else if (p.type === 'covered') {
      add('good', 'No renewal needed', 'You can apply for ILR on ' + fmt(p.ilrApply) + ', before your visa ends on ' + fmt(p.expiry) + '.');
    }

    if (r.route.sw && !r.salaryUnknown && i.salary < PUBLIC_SALARY) {
      add('urgent', 'Salary below £25,000',
        'Your salary looks below most Skilled Worker thresholds. Check that you still meet the minimum salary for your occupation code, or your extension and settlement could be refused.');
    }

    if (r.route.sw && r.preApril2024 && (r.scenario === 'ten' || r.scenario === 'five')) {
      add('info', 'You started before 4 April 2024',
        'You are in the transitional group: for the £50,271 five-year option you can use the lower transitional going rates for your occupation, not the higher post-April 2024 rates (reported to apply to settlement applications made before 4 April 2035). Check your occupation code\'s transitional rate with your sponsor.');
    }

    // English
    var applyDate = r.applyFrom || r.finalDate;
    if (r.route.sw && applyDate >= B2_DATE && (i.english === 'B1' || i.english === 'none')) {
      add('urgent', 'You will need B2 English',
        'Skilled Worker settlement applications from 26 March 2027 need B2 speaking & listening. Book a Home Office approved SELT (e.g. IELTS for UKVI, LanguageCert SELT, PSI Skills for English) at B2 or higher – a C1 result also counts – and check it is still valid (generally 2 years) when you apply.');
    } else if (i.english === 'none') {
      add('info', 'Book your English test', 'Most ILR applicants need an approved English test (B1, or B2 for Skilled Worker from 26 March 2027) unless exempt.');
    } else if (i.english === 'C1') {
      add('good', 'Strong English', 'C1 meets both the B1 and the new B2 requirement, as long as it is from a Home Office approved SELT taken at an approved centre and is still valid (generally 2 years) when you apply.');
    }

    if (i.litu === 'no') {
      add('info', 'Pass Life in the UK',
        'Book the Life in the UK test well before your application. It costs £50 and results stay valid indefinitely.');
    }
    if (i.absence > 180) {
      add('urgent', 'Absences over 180 days',
        'More than 180 days outside the UK in any 12-month period normally breaks continuous residence and can reset your qualifying period. Get advice – limited exceptions exist (e.g. serious illness, crisis).');
    } else if (i.absence > 120) {
      add('info', 'Watch your travel',
        'You are close to the 180-day limit. Keep a dated travel log with passport stamps and tickets.');
    }
    if (i.publicFunds) {
      add('urgent', 'Public funds may count against you',
        'Proposed Earned Settlement phases would lengthen the route (up to 20 years) for people who have claimed certain benefits. Check whether what you received counts as "public funds" and get advice.');
    }
    if (i.debts) {
      add('urgent', 'Clear government debts',
        'NHS charges of £500+ unpaid for 2 months can already lead to refusal, and future rules are expected to require no outstanding government debts. Pay or agree a plan now.');
    }
    if (i.sponsorRisk && r.route.sw) {
      add('urgent', 'Sponsor risk',
        'Under the new rules your sponsor must hold a licence when your ILR is decided. If you change job, get a new CoS before leaving; time with several sponsors still counts.');
    }
    if (!r.route.sw) {
      add('info', 'Your route may change later',
        'Phase 1 only changes Skilled Worker settlement. Future phases may affect ' + r.route.label + '. If you are already eligible, applying sooner is usually safer.');
    }
    if (r.finalDate <= r.now && r.scenario !== 'apply-now') {
      add('good', 'You may already be eligible', 'Your qualifying date has passed. Gather documents and apply while your current visa is valid.');
    }
    add('good', 'Your document checklist',
      'Passports & BRP/eVisa, P60s/payslips, employer letter, travel history, English & Life in the UK certificates, and fee (£3,029 in 2025/26 – check current fee).');

    var order = { urgent: 0, info: 1, good: 2 };
    tips.sort(function (a, b) { return order[a.type] - order[b.type]; });

    document.getElementById('adviceList').innerHTML = tips.map(function (t) {
      return '<div class="tip ' + t.type + '"><h4>' + t.title + '</h4><p>' + t.text + '</p></div>';
    }).join('');
  }

  /* ------------------------------------------------------------------
   * Form handling
   * ------------------------------------------------------------------ */
  function readForm() {
    function v(id) { return document.getElementById(id).value; }
    function c(id) { return document.getElementById(id).checked; }
    return {
      name: v('name').trim(),
      route: v('route'),
      start: v('startDate') ? d(v('startDate')) : null,
      expiry: v('expiryDate') ? d(v('expiryDate')) : null,
      salary: v('salary') === '' ? null : (Number(v('salary')) || 0),
      english: v('english'),
      absence: Number(v('absence')) || 0,
      litu: v('litu'),
      pre2025: c('firstGrantPre2025'),
      publicFunds: c('publicFunds'),
      debts: c('debts'),
      sponsorRisk: c('sponsorRisk'),
      sponsorRenew: v('sponsorRenew'),
      renewYears: v('renewYears'),
      planned: v('plannedRenew') ? d(v('plannedRenew')) : null
    };
  }

  function onSubmit(e) {
    e.preventDefault();
    var input = readForm();
    var startEl = document.getElementById('startDate');
    startEl.classList.toggle('field-error', !input.start);
    if (!input.start) { startEl.focus(); return; }
    if (input.start > today()) {
      startEl.classList.add('field-error');
      alert('Route start date cannot be in the future.');
      return;
    }
    // Auto-tick the pre-12 May 2025 box when the start date makes it obvious.
    if (input.start < WHITE_PAPER) input.pre2025 = true;

    var r = calculate(input);
    r.renew = renewalPlan(r);
    renderResult(r);
    renderRenewal(r, r.renew);
    buildAdvice(r);
    if (window.innerWidth < 860) document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
  }

  function init() {
    stampSignature();
    renderRules();
    renderCountdown();
    document.getElementById('year').textContent = String(Math.max(2026, new Date().getFullYear()));
    document.getElementById('ilrForm').addEventListener('submit', onSubmit);
    document.getElementById('startDate').max = new Date().toISOString().slice(0, 10);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
