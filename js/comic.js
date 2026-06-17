/* Comic page: render panels from window.COMIC, scroll-reveal, progress bar,
   and a live "Agile Maturity" HUD that updates per act (the running gag). */
(function () {
  var C = window.COMIC;
  if (!C) return;

  var charById = {};
  C.characters.forEach(function (c) { charById[c.id] = c; });

  // Render a dialogue line, italicising (parentheticals).
  function renderSaid(text) {
    return text.replace(/\(([^)]+)\)/g, '<em>($1)</em>');
  }

  function makePanel(p) {
    var fig = document.createElement('article');
    fig.className = 'panel';
    fig.id = p.id;
    fig.setAttribute('data-act', p.act);

    var dlg = (p.dialogue || []).map(function (d) {
      var ch = charById[d.speaker] || { name: d.speaker, color: '#1F2A44' };
      return '<div class="line parsed">' +
        '<span class="who" style="color:' + ch.color + '">' + ch.name + '</span>' +
        '<span class="said">' + renderSaid(d.line) + '</span>' +
        '</div>';
    }).join('');

    fig.innerHTML =
      '<div class="frame">' +
        '<span class="seq">' + String(p.seq).padStart(2, '0') + ' / 28</span>' +
        '<img loading="lazy" src="' + p.image + '" alt="Panel ' + p.seq + ': ' +
          (p.setting || '').replace(/"/g, '') + '">' +
      '</div>' +
      '<div class="below">' +
        (p.caption ? '<div class="caption">' + p.caption + '</div>' : '') +
        (dlg ? '<div class="dialogue">' + dlg + '</div>' : '') +
      '</div>';
    return fig;
  }

  function actDivider(act) {
    var d = document.createElement('div');
    d.className = 'act-divider';
    d.setAttribute('data-act-divider', act.act);
    d.innerHTML = '<div class="num">ACT ' + act.act + '</div><h2>' + act.title + '</h2>';
    return d;
  }

  // ---- build the DOM ----
  var root = document.getElementById('panels');
  var lastAct = null;
  C.panels.forEach(function (p) {
    if (p.act !== lastAct) {
      var actMeta = C.acts.find(function (a) { return a.act === p.act; });
      root.appendChild(actDivider(actMeta));
      lastAct = p.act;
    }
    root.appendChild(makePanel(p));
  });

  // ---- scroll reveal ----
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.panel').forEach(function (el) { io.observe(el); });

  // ---- progress bar ----
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    if (bar) bar.style.width = (pct * 100) + '%';
  }
  // pick the panel nearest the viewport centre — deterministic, matches the reader
  var panelEls = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  function currentAct() {
    var mid = window.innerHeight / 2, best = 1, bestDist = Infinity;
    panelEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var d = Math.abs((r.top + r.height / 2) - mid);
      if (d < bestDist) { bestDist = d; best = parseInt(el.getAttribute('data-act'), 10); }
    });
    return best;
  }

  window.addEventListener('scroll', function () { onScroll(); setHud(currentAct()); }, { passive: true });
  onScroll();

  // ---- HUD: update per act ----
  var hud = {
    act: document.getElementById('hud-act'),
    maturity: document.getElementById('hud-maturity'),
    throughput: document.getElementById('hud-throughput'),
    invoice: document.getElementById('hud-invoice')
  };
  var curAct = 0;
  function setHud(act) {
    if (act === curAct) return;
    curAct = act;
    var d = C.actHud[act];
    if (!d) return;
    if (hud.act) hud.act.textContent = 'Act ' + act + ' — ' + d.note;
    flash(hud.maturity, d.maturity);
    flash(hud.throughput, d.throughput);
    flash(hud.invoice, d.invoice);
  }
  function flash(el, val) {
    if (!el) return;
    el.textContent = val;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }
  setHud(1); // initial; updates happen in the scroll handler via currentAct()
})();
