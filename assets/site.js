/* Shared rendering + behavior for service and case pages (needs work.js first) */
function esc(s){ return String(s).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'); }

function cardHTML(w, svc){
  var tags = w.svc.map(function(s){ return '<i' + (s === svc ? ' class="here"' : '') + '>' + SERVICES[s].short + '</i>'; }).join('');
  return '<a class="c rv" href="' + caseUrl(w, svc) + '" data-id="' + w.id + '">' +
    '<div class="cov"><img loading="lazy" src="' + w.cover + '" alt="' + esc(w.title) + '"></div>' +
    '<div class="cb"><div><small>' + w.client + (w.kind === 'concept' ? ' · Concept' : '') + '</small><h3>' + w.title + '</h3></div><b class="go">→</b>' +
    '<div class="svcs">' + tags + '</div></div></a>';
}

function doorsHTML(current){
  return SERVICE_ORDER.map(function(s){
    var n = workIn(s).length;
    return '<a class="door' + (s === current ? ' on' : '') + '" href="/' + s + '"><b>' + SERVICES[s].name + '</b><span>' + n + ' project' + (n > 1 ? 's' : '') + '<i>→</i></span></a>';
  }).join('');
}

function sectionHTML(sec, anchor){
  var h = (sec.t ? '<h4' + (anchor ? ' id="' + anchor + '"' : '') + '>' + sec.t + '</h4>' : '') + (sec.why ? '<p class="why"><b>Why</b>' + sec.why + '</p>' : '');
  var AR = '<button class="ar l off" aria-label="Previous">←</button><button class="ar r" aria-label="Next">→</button>';
  if (sec.type === 'pair') {
    /* two blocks side by side (stacked on small screens), e.g. desktop + mobile versions */
    h += '<div class="pair">' + [sec.a, sec.b].map(function(s){
      return '<div class="pi pi-' + s.type.split(' ')[0] + '"' + (s.grow ? ' style="flex-grow:' + s.grow + '"' : '') + '>' + sectionHTML(s) + '</div>';
    }).join('') + '</div>';
  } else if (sec.type === 'phones') {
    h += '<div class="phones">' + sec.items.map(function(x){
      var what = /email/i.test(sec.t + x[1]) ? 'email' : 'page';
      return '<div class="phone"><div class="fr"><div class="screen"><img loading="lazy" src="' + x[0] + '" alt="' + esc(x[1]) + '"></div><span class="hint"><i class="mouse"></i>Scroll to see<br>the full ' + what + '</span></div><p class="cap">' + x[1] + '</p></div>';
    }).join('') + '</div>';
  } else if (sec.type === 'desks') {
    h += '<div class="desks">' + sec.items.map(function(x){
      return '<div class="desk"><div class="fr"><div class="screen"><img loading="lazy" src="' + x[0] + '" alt="' + esc(x[1]) + '"></div><span class="hint"><i class="mouse"></i>Scroll to see<br>the full page</span></div><p class="cap">' + x[1] + ' · <a href="' + x[0] + '" data-z="' + x[0] + '">open full size</a></p></div>';
    }).join('') + '</div>';
  } else if (sec.type === 'ba') {
    h += '<div class="gr ba">' + sec.items.map(function(x, i){
      return '<figure><div><span class="tag">' + (i === 0 ? 'Before' : 'After') + '</span><img loading="lazy" src="' + x[0] + '" alt="' + esc(x[1]) + '"></div><figcaption>' + x[1] + '</figcaption></figure>';
    }).join('<span class="arrow" aria-hidden="true">→</span>') + '</div>';
  } else if (sec.type.indexOf('row') === 0) {
    h += '<div class="scr"><div class="' + sec.type + '">' + sec.items.map(function(x){ return '<img loading="lazy" src="' + x[0] + '" alt="' + esc(sec.t || '') + '">'; }).join('') + '</div>' + AR + '</div>';
  } else {
    h += '<div class="gr ' + sec.type + '">' + sec.items.map(function(x){
      return '<figure' + (x[2] === 1 ? ' class="before"' : '') + '><div><img loading="lazy" src="' + x[0] + '" alt="' + esc(x[1] || sec.t || '') + '"></div>' + (x[1] ? '<figcaption>' + x[1] + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
  }
  return h;
}

/* horizontal scrollers + scroll hints inside phones/desktops */
function wireScrollers(root){
  root.querySelectorAll('.scr').forEach(function(w){
    var sc = w.firstElementChild, l = w.querySelector('.ar.l'), r = w.querySelector('.ar.r');
    function up(){ var end = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 8; w.classList.toggle('end', end); w.classList.toggle('start', sc.scrollLeft < 8); if (r) r.classList.toggle('off', end); if (l) l.classList.toggle('off', sc.scrollLeft < 8); }
    sc.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); setTimeout(up, 300);
    if (r) r.onclick = function(){ sc.scrollBy({ left: sc.clientWidth * .8, behavior: 'smooth' }); };
    if (l) l.onclick = function(){ sc.scrollBy({ left: -sc.clientWidth * .8, behavior: 'smooth' }); };
  });
  root.querySelectorAll('.screen').forEach(function(sc){
    sc.addEventListener('scroll', function(){ var hn = sc.parentNode.querySelector('.hint'); if (hn) hn.classList.toggle('gone', sc.scrollTop > 40); }, { passive: true });
  });
}

/* side-by-side pairs: make both blocks end at exactly the same height.
   Phone and desktop frames scroll inside, so their frame height is adjusted;
   two image grids share the row width so their natural heights match. */
function alignPairs(root){
  var pairs = [].slice.call(root.querySelectorAll('.pair'));
  if (!pairs.length) return;
  function fit(){
    pairs.forEach(function(p){
      var a = p.children[0], b = p.children[1];
      var frs = p.querySelectorAll('.fr'); frs.forEach(function(f){ f.style.height = ''; });
      p.querySelectorAll('.phone').forEach(function(ph){ ph.style.width = ''; });
      a.style.flex = ''; b.style.flex = '';
      if (getComputedStyle(p).flexDirection === 'column') return;
      var flexA = a.querySelector('.phone, .desk'), flexB = b.querySelector('.phone, .desk');
      var h = function(el){ return el.getBoundingClientRect().height; };
      var phone = p.querySelector('.phone'), grid = p.querySelector('.gr');
      if (phone && grid && !p.querySelector('.desk')) {
        /* phone + image grid: resize the phone (keeping its proportions) until both sides are equally tall */
        var fr = phone.querySelector('.fr'), ratio = h(fr) / phone.getBoundingClientRect().width;
        var pc = phone.closest('.pi'), gc = grid.closest('.pi'), lo = 150, hi = 340, pw;
        for (var j = 0; j < 18; j++) {
          pw = (lo + hi) / 2; phone.style.width = pw + 'px'; fr.style.height = (pw * ratio) + 'px';
          if (h(pc) > h(gc)) hi = pw; else lo = pw;
        }
        var diff = h(gc) - h(pc); fr.style.height = (h(fr) + diff) + 'px';
      } else if (flexA || flexB) {
        /* one side has a scrollable frame: stretch/shrink that frame to the other side's height */
        var fixed = flexA && flexB ? (h(a) >= h(b) ? a : b) : (flexA ? b : a);
        var adj = fixed === a ? b : a, target = h(fixed);
        adj.querySelectorAll('.fr').forEach(function(f){ f.style.height = Math.max(240, h(f) + target - h(adj)) + 'px'; });
      } else {
        /* two grids: find the width split where both columns are equally tall */
        var total = p.clientWidth - parseFloat(getComputedStyle(p).columnGap || 24), lo = total * .2, hi = total * .8, w;
        for (var i = 0; i < 18; i++) {
          w = (lo + hi) / 2; a.style.flex = '0 0 ' + w + 'px'; b.style.flex = '1 1 0';
          if (h(a) > h(b)) hi = w; else lo = w;
        }
      }
    });
  }
  var t; function later(){ clearTimeout(t); t = setTimeout(fit, 60); }
  root.querySelectorAll('.pair img').forEach(function(im){ if (!im.complete) im.addEventListener('load', later); });
  addEventListener('resize', later); fit();
}

/* lightbox with prev/next, keyboard and swipe */
function wireLightbox(scope){
  var lb = document.createElement('div');
  lb.className = 'lb'; lb.innerHTML = '<button class="lbx" aria-label="Close image">×</button><img alt=""><button class="nv pv" aria-label="Previous image">←</button><button class="nv n" aria-label="Next image">→</button><span class="ct"></span>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), bp = lb.querySelector('.pv'), bn = lb.querySelector('.n'), ct = lb.querySelector('.ct'), set = [], i = 0;
  function show(k){ if (k < 0 || k >= set.length) return; i = k; img.style.opacity = 0; setTimeout(function(){ img.src = set[i]; img.style.opacity = 1; }, 90);
    ct.textContent = (i + 1) + ' / ' + set.length; ct.style.display = set.length > 1 ? '' : 'none'; bp.classList.toggle('off', i === 0); bn.classList.toggle('off', i === set.length - 1); }
  function open(list, src){ set = list; i = Math.max(0, set.indexOf(src)); lb.classList.add('on'); if (!(history.state && history.state.l === 'lb')) history.pushState({ l: 'lb' }, '', location.href); show(i); }
  function close(){ if (!lb.classList.contains('on')) return; if (history.state && history.state.l === 'lb') history.back(); else lb.classList.remove('on'); }
  addEventListener('popstate', function(){ lb.classList.remove('on'); });
  bp.onclick = function(e){ e.stopPropagation(); show(i - 1); }; bn.onclick = function(e){ e.stopPropagation(); show(i + 1); };
  img.onclick = function(e){ e.stopPropagation(); };
  lb.onclick = function(e){ if (!e.target.closest('.nv')) close(); };
  document.addEventListener('keydown', function(e){ if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  var x0 = null;
  lb.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function(e){ if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1); x0 = null; }, { passive: true });
  scope.addEventListener('click', function(e){
    var t = e.target;
    if (t.dataset.z){ e.preventDefault(); open([t.dataset.z], t.dataset.z); return; }
    if (t.tagName === 'IMG' && !t.closest('.screen') && !t.closest('.c') && !t.closest('a')){
      var list = [].slice.call(scope.querySelectorAll('.gr img, .row img')).map(function(x){ return x.src; });
      open(list, t.src);
    }
  });
}

function wireReveal(){
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach(function(e){ e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .08 });
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  /* touch screens: mini zoom on the card in the middle of the screen */
  if (matchMedia('(hover:none)').matches) {
    var mo = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('live', e.isIntersecting); }); }, { rootMargin: '-40% 0px -40% 0px' });
    document.querySelectorAll('.c').forEach(function(c){ mo.observe(c); });
  }
}

/* visit tracking -> /central (same endpoint as the home page) */
var ev = (function(){
  var q = new URLSearchParams(location.search);
  var ativo = location.protocol.indexOf('http') === 0 && !/localhost|127\.0\.0\.1|claude/.test(location.hostname);
  try { if (q.get('eu') === '1') localStorage.setItem('ms-eu', '1'); if (localStorage.getItem('ms-eu')) ativo = false; } catch(e){}
  var vid, ref;
  try { vid = sessionStorage.getItem('ms-vid'); if (!vid){ vid = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); sessionStorage.setItem('ms-vid', vid); } ref = sessionStorage.getItem('ms-ref'); } catch(e){ vid = Date.now().toString(36); }
  var ua = navigator.userAgent, page = location.pathname.replace(/^\/|\/$|\.html$/g, '');
  var info = { id: vid + 'p', ref: (q.get('ref') || ref || page || 'link direto').toLowerCase().slice(0, 60),
    veioDe: document.referrer ? new URL(document.referrer).hostname : 'acesso direto / app',
    aparelho: /iPad|Tablet/i.test(ua) ? 'Tablet' : (/Mobi|Android|iPhone/i.test(ua) ? 'Celular' : 'Computador'),
    navegador: /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Outro',
    tela: screen.width + 'x' + screen.height };
  var acoes = [], t0 = Date.now();
  function enviar(d){ if (!ativo) return; var body = JSON.stringify(Object.assign({}, info, d));
    try { if (navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([body], { type: 'text/plain' }))) return; fetch('/api/track', { method: 'POST', keepalive: true, body: body }); } catch(e){} }
  document.addEventListener('click', function(e){ var a = e.target.closest('a'); if (!a) return; var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) go('WhatsApp'); else if (h.indexOf('mailto:') === 0) go('E-mail'); else if (h.indexOf('linkedin') > -1) go('LinkedIn'); else if (/\.pdf$/.test(h)) go('PDF ' + h.split('/').pop()); }, true);
  function go(n){ try { if (window.clarity) clarity('event', n.replace(/[^\wÀ-ú ]+/g, ' ').trim().slice(0, 60)); } catch(e){} acoes.push(n + ' (' + Math.round((Date.now() - t0) / 1000) + 's)'); enviar({ tipo: 'acao', tempo: Math.round((Date.now() - t0) / 1000), acoes: acoes.join(' | ') }); }
  return go;
})();
