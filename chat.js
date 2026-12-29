/* Chat del asistente de Wintour Club */
(function () {
  if (window.__wtcChat) return; window.__wtcChat = 1;
  var URL_BOT = 'https://curson8n-n8n.u6akas.easypanel.host/webhook/wintour-web';
  var WA = 'https://wa.me/573137376061?text=';
  var sid = null, ocupado = false, log = [];
  try { sid = sessionStorage.getItem('wtcSid'); log = JSON.parse(sessionStorage.getItem('wtcLog') || '[]'); } catch (e) {}
  if (!sid) { sid = Array.from(crypto.getRandomValues(new Uint8Array(12)), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  function guardar() { try { sessionStorage.setItem('wtcSid', sid); sessionStorage.setItem('wtcLog', JSON.stringify(log.slice(-40))); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '#wtcB{position:fixed;right:16px;bottom:86px;z-index:61;border:0;border-radius:29px;background:#14497A;color:#fff;font:700 15px/1 inherit;font-family:inherit;padding:0 18px;height:52px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 20px rgba(0,0,0,.25);cursor:pointer}' +
    '#wtcB svg{width:22px;height:22px}' +
    '#wtcP{position:fixed;right:16px;bottom:16px;z-index:90;width:370px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100dvh - 32px);background:#fff;color:#14263a;border-radius:18px;box-shadow:0 16px 50px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-size:15px;line-height:1.45}' +
    '#wtcP[hidden]{display:none}' +
    '#wtcP header{position:static;background:#14497A;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '#wtcP header div{flex:1}#wtcP header b{display:block;font-size:16px}#wtcP header small{opacity:.85}' +
    '#wtcX{border:0;background:none;color:#fff;font-size:26px;line-height:1;width:44px;height:44px;cursor:pointer}' +
    '#wtcM{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f2f7fa}' +
    '#wtcM .m{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '#wtcM .b{background:#fff;border:1px solid #dbe6ee;align-self:flex-start}' +
    '#wtcM .u{background:#14497A;color:#fff;align-self:flex-end}' +
    '#wtcM a.w{align-self:flex-start;background:#167a3e;color:#fff;font-weight:700;text-decoration:none;padding:12px 16px;border-radius:24px}' +
    '#wtcF{display:flex;gap:8px;padding:10px;border-top:1px solid #dbe6ee;margin:0}' +
    '#wtcF input{flex:1;min-width:0;border:1px solid #9db3c4;border-radius:22px;padding:0 14px;height:44px;font:inherit;font-size:16px;color:#14263a;background:#fff}' +
    '#wtcF button{border:0;border-radius:22px;background:#14497A;color:#fff;font:inherit;font-weight:700;padding:0 16px;height:44px;cursor:pointer}' +
    '#wtcF button:disabled{opacity:.5}' +
    '#wtcL{display:block;text-align:center;font-size:13px;padding:0 10px 10px;color:#14497A}' +
    '@media(max-width:480px){#wtcP{right:0;bottom:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border-radius:0}}';
  document.head.appendChild(css);

  function el(t, a, x) { var e = document.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); if (x != null) e.textContent = x; return e; }
  function formato(t) {
    var s = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    return s.replace(/\*\*?([^*\n]+)\*\*?/g, '<b>$1</b>').replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s).,!?])/gm, '$1<i>$2</i>');
  }

  var btn = el('button', { id: 'wtcB', type: 'button', 'aria-haspopup': 'dialog' });
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z"/></svg>Cotiza aquí';
  var p = el('section', { id: 'wtcP', role: 'dialog', 'aria-label': 'Chat de Wintour Club' }); p.hidden = true;
  var h = el('header'), d = el('div');
  d.appendChild(el('b', {}, 'Wintour Club')); d.appendChild(el('small', {}, 'Asistente virtual'));
  var x = el('button', { id: 'wtcX', type: 'button', 'aria-label': 'Cerrar chat' }, '×');
  h.appendChild(d); h.appendChild(x);
  var M = el('div', { id: 'wtcM', 'aria-live': 'polite' });
  var F = el('form', { id: 'wtcF' });
  var I = el('input', { type: 'text', maxlength: '600', placeholder: 'Escribe tu mensaje', 'aria-label': 'Escribe tu mensaje', autocomplete: 'off' });
  var E = el('button', { type: 'submit' }, 'Enviar');
  F.appendChild(I); F.appendChild(E);
  var L = el('a', { id: 'wtcL', target: '_blank', rel: 'noopener', href: WA + encodeURIComponent('Hola Wintour Club, quiero cotizar') }, 'Prefiero hablar con un asesor por WhatsApp');
  [h, M, F, L].forEach(function (n) { p.appendChild(n); });
  document.body.appendChild(btn); document.body.appendChild(p);

  function pinta(m) {
    var n = el('div', { class: 'm ' + (m.u ? 'u' : 'b') });
    if (m.u) n.textContent = m.t; else n.innerHTML = formato(m.t);
    M.appendChild(n);
    if (m.a) M.appendChild(el('a', { class: 'w', target: '_blank', rel: 'noopener', href: WA + encodeURIComponent('Hola Wintour Club, vengo del chat de la página.' + (m.r ? ' Necesito: ' + m.r : ' Quiero cotizar.')) }, 'Seguir por WhatsApp'));
    M.scrollTop = M.scrollHeight;
  }
  function agrega(m) { log.push(m); guardar(); pinta(m); }
  function abrir() {
    if (!M.childNodes.length) {
      if (log.length) log.forEach(pinta);
      else agrega({ t: '¡Hola! 👋 Bienvenido a *Wintour Club* 🌴 _Tu guía en el Caribe colombiano_\n¿Qué te gustaría planear? Traslados, tours u hospedaje. Cuéntame destino, fecha y cuántas personas.' });
    }
    p.hidden = false; btn.style.display = 'none'; M.scrollTop = M.scrollHeight; I.focus();
  }
  function cerrar() { p.hidden = true; btn.style.display = ''; btn.focus(); }
  btn.addEventListener('click', abrir); x.addEventListener('click', cerrar);
  p.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });

  F.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = I.value.trim(); if (!t || ocupado) return;
    ocupado = true; E.disabled = true; I.value = '';
    agrega({ u: 1, t: t });
    var w = el('div', { class: 'm b' }, 'Escribiendo…'); M.appendChild(w); M.scrollTop = M.scrollHeight;
    var c = new AbortController(), to = setTimeout(function () { c.abort(); }, 45000);
    fetch(URL_BOT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto: t, sesion: sid }), signal: c.signal })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { if (!j || !j.respuesta) throw 0; w.remove(); agrega({ t: j.respuesta, a: !!j.asesor, r: j.resumen || '' }); })
      .catch(function () { w.remove(); agrega({ t: 'No pude responder en este momento. Un asesor te atiende por WhatsApp.', a: true, r: t.slice(0, 200) }); })
      .then(function () { clearTimeout(to); ocupado = false; E.disabled = false; I.focus(); });
  });
})();
