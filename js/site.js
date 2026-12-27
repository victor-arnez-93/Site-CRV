// Boas festas e logos de fim de ano — horário de Brasília (UTC-03:00).
(() => {
    const end = Date.parse('2027-01-01T00:00:00-03:00');
    const logos = Array.from(document.querySelectorAll('img[data-seasonal-logo]'), image => ({
        image,
        regular: image.getAttribute('src'),
        seasonal: image.dataset.seasonalLogo
    }));
    const dialog = document.getElementById('holidayDialog');
    const snow = dialog.querySelector('.holiday-snow');
    const sessionKey = 'crv-boas-festas-2026';
    let shown = false;
    let timer;

    function hasSeenGreeting() {
        try {
            return sessionStorage.getItem(sessionKey) === '1';
        } catch {
            return false;
        }
    }

    function showGreeting() {
        if (shown || hasSeenGreeting()) {
            return;
        }

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            for (let index = 0; index < 24; index += 1) {
                const flake = document.createElement('span');
                flake.textContent = index % 4 === 0 ? '❄' : index % 4 === 2 ? '✧' : '•';
                flake.style.setProperty('--flake-x', `${(index * 37 % 97) + 1}%`);
                flake.style.setProperty('--flake-time', `${8 + index % 7}s`);
                flake.style.setProperty('--flake-delay', `-${index * 1.73 % 12}s`);
                flake.style.setProperty('--flake-size', `${index % 2 === 0 ? 11 + index % 5 : 6}px`);
                snow.append(flake);
            }
        }

        dialog.showModal();
        shown = true;
        try {
            sessionStorage.setItem(sessionKey, '1');
        } catch {
            // The greeting remains limited to one display on this page.
        }
    }

    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    dialog.addEventListener('close', () => snow.replaceChildren());

    function updateSeasonalContent() {
        clearTimeout(timer);
        const remaining = end - Date.now();

        for (const { image, regular, seasonal } of logos) {
            const source = remaining > 0 ? seasonal : regular;
            if (image.getAttribute('src') !== source) {
                image.src = source;
            }
        }

        if (remaining > 0) {
            timer = setTimeout(updateSeasonalContent, Math.min(remaining, 2_147_483_647));
            showGreeting();
        } else if (dialog.open) {
            dialog.close();
        }
    }

    updateSeasonalContent();
    window.addEventListener('pageshow', updateSeasonalContent);
    document.addEventListener('visibilitychange', updateSeasonalContent);
})();


document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Topo e menu do celular
const topo = $('#header'), menu = $('#menuToggle');
function abreMenu(v) { topo.classList.toggle('aberto', v); document.body.classList.toggle('preso', v); menu.setAttribute('aria-expanded', v); }
menu.addEventListener('click', () => abreMenu(!topo.classList.contains('aberto')));
$$('.nav a').forEach(a => a.addEventListener('click', () => abreMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { abreMenu(false); fechaModal(); } });
const sobe = $('.sobe');
function rolou() { topo.classList.toggle('solido', scrollY > 60); sobe.classList.toggle('ok', scrollY > 500); }
addEventListener('scroll', rolou, { passive: true }); rolou();
sobe.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
const secoes = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('aqui', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => secoes.observe(s));

// Cubo dos serviços: cada serviço é uma face
const cubo = $('.cubo'), itens = $$('.item');
const giro = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const i = itens.indexOf(e.target);
  itens.forEach(x => x.classList.toggle('ativo', x === e.target));
  cubo.style.setProperty('--ry', (-34 - 90 * i) + 'deg');
}), { rootMargin: '-50% 0px -49% 0px' });
itens.forEach(x => giro.observe(x));

// Parede de projetos: arrastar, setas, teclado ou miniaturas
const proj = $('#projetos'), sala = $('.sala'), obras = $$('.obra'), fichas = $$('.ficha'), botoes = $$('.lista button'), N = obras.length;
const semMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
let atual = -1, posi = 0, meta = 0, rodando = false;
const volta = d => ((d % N) + N + N / 2) % N - N / 2;
function arruma() {
  const est = innerWidth < 761;
  obras.forEach((o, i) => {
    const d = volta(i - posi), a = Math.abs(d), s = Math.sign(d), k = Math.min(a, 1), r = Math.max(a - 1, 0);
    const x = s * (k * (est ? 88 : 79) + r * (est ? 60 : 46)), z = -k * 330 - r * 300, g = -s * (k * 46 + Math.min(r, 1) * 8);
    o.style.transform = `translateX(${x}%) translateZ(${z}px) rotateY(${g}deg)`;
    o.style.opacity = a > 2.9 ? 0 : 1; o.style.visibility = a > 2.95 ? 'hidden' : 'visible'; o.style.zIndex = 20 - Math.round(a * 4);
  });
}
function mostra(i) {
  i = ((i % N) + N) % N; if (i === atual) return; atual = i;
  proj.style.setProperty('--cor', obras[i].dataset.cor);
  obras.forEach((o, k) => { o.classList.toggle('ativo', k === i); });
  fichas.forEach((f, k) => f.classList.toggle('ativo', k === i));
  botoes.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  $('.conta').textContent = `${i + 1} de ${N}`;
}
function anda() {
  posi += (meta - posi) * (semMov ? 1 : .11); arruma();
  if (Math.abs(meta - posi) > .001 || puxando) requestAnimationFrame(anda); else { posi = meta; arruma(); rodando = false; }
}
function vai(m) { meta = m; mostra(Math.round(m)); if (!rodando) { rodando = true; requestAnimationFrame(anda); } }
const para = i => vai(meta + volta(i - Math.round(meta)));
$('.seta.volta').addEventListener('click', () => vai(Math.round(meta) - 1));
$('.seta.vai').addEventListener('click', () => vai(Math.round(meta) + 1));
botoes.forEach((b, i) => {
  b.addEventListener('click', () => para(i));
  b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); vai(Math.round(meta) + d); botoes[atual].focus(); } });
});
let puxando = false, x0 = 0, m0 = 0, andou = 0;
sala.addEventListener('pointerdown', e => { if (e.button) return; puxando = true; x0 = e.clientX; m0 = meta; andou = 0; });
addEventListener('pointermove', e => { if (!puxando) return; andou = e.clientX - x0; if (Math.abs(andou) > 6) { sala.classList.add('puxa'); vai(m0 - andou / (sala.clientWidth * .5)); } });
const solta = () => { if (!puxando) return; puxando = false; sala.classList.remove('puxa'); if (Math.abs(andou) > 6) { const p = Math.abs(andou) > 40 && Math.round(meta) === m0 ? m0 - Math.sign(andou) : Math.round(meta); vai(p); } };
addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
sala.addEventListener('dragstart', e => e.preventDefault());
sala.addEventListener('click', e => { const o = e.target.closest('.obra'); if (!o) return; if (Math.abs(andou) > 6) return e.preventDefault(); const i = obras.indexOf(o); if (i !== atual) { e.preventDefault(); para(i); } });
new IntersectionObserver(([e]) => obras.forEach(o => o.classList.toggle('pronta', e.isIntersecting)), { threshold: .25 }).observe(sala);
mostra(0); arruma();

// Celular: hora de verdade, entrada das redes e inclinação
const mao = $('.mao'), fone = $('.fone');
function relogio() {
  const d = new Date(), z = { timeZone: 'America/Sao_Paulo' }, h = d.toLocaleTimeString('pt-BR', { ...z, hour: '2-digit', minute: '2-digit' });
  $$('.agora').forEach(t => t.textContent = h); $('.data').textContent = d.toLocaleDateString('pt-BR', { ...z, weekday: 'long', day: 'numeric', month: 'long' });
}
relogio(); setInterval(relogio, 10000);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { mao.classList.add('viu'); o.disconnect(); } }, { threshold: .35 }).observe(mao);
if (!semMov) {
  const inclina = (x, y) => { fone.style.setProperty('--gy', (-17 + x * 20) + 'deg'); fone.style.setProperty('--rx', (5 - y * 11) + 'deg'); fone.style.setProperty('--bx', (x * 60) + '%'); };
  if (matchMedia('(hover: hover)').matches) $('#contato').addEventListener('pointermove', e => { const r = mao.getBoundingClientRect(); inclina(Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))), Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / innerHeight))); });
  else addEventListener('scroll', () => { const r = mao.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const k = (r.top + r.height / 2) / innerHeight - .5; inclina(k * 1.5, k * .6); } }, { passive: true });
}

// Formulários do Google
const modal = $('#modalServico');
let voltaFoco;
// Configuração dos serviços com LINKS CORRETOS
const servicosConfig = {
    sites: {
        title: 'Solicitar Desenvolvimento de Site',
        desc: 'Preencha o formulário abaixo e entraremos em contato para entender melhor suas necessidades.',
        formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScVxF39BEje1NBU2yalgMrf0zCat1Sl2CcP2ym8MD33NeEX9A/viewform?embedded=true'
    },
    hardware: {
        title: 'Solicitar Serviço de Manutenção/Hardware',
        desc: 'Descreva o problema ou serviço desejado e nossa equipe técnica entrará em contato.',
        formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe2O3IaADfGTmBCjgzOBxYDsRI8d8mWCi5dsr7xmY3lX-gc8A/viewform?embedded=true'
    },
    sistemas: {
        title: 'Solicitar Desenvolvimento de Sistema',
        desc: 'Conte-nos sobre seu projeto e desenvolveremos uma solução personalizada.',
        formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScKn8GEV_FVCq7et7Zxvoe-LI9pD31O6Jo8-hAOfTET83Cduw/viewform?embedded=true'
    }
};


$$('.btn-servico').forEach(b => b.addEventListener('click', () => {
  const s = servicosConfig[b.dataset.servico]; voltaFoco = b;
  $('#modalTitle').textContent = s.title; $('#modalDesc').textContent = s.desc;
  const f = document.createElement('iframe'); f.src = s.formUrl; f.title = s.title;
  $('.google-form-container').replaceChildren(f);
  modal.classList.add('active'); document.body.classList.add('preso'); $('#modalClose').focus();
}));
function fechaModal() {
  if (!modal.classList.contains('active')) return;
  modal.classList.remove('active'); document.body.classList.remove('preso'); $('.google-form-container').replaceChildren(); voltaFoco?.focus();
}
$('#modalClose').addEventListener('click', fechaModal);
modal.addEventListener('click', e => { if (e.target === modal) fechaModal(); });

// Contato
const form = $('#contatoForm'), aviso = $('.aviso'), tel = $('#telefone');
tel.addEventListener('input', () => {
  const v = tel.value.replace(/\D/g, '').slice(0, 11), c = v.length > 10 ? 7 : 6;
  tel.value = v.length > 6 ? `(${v.slice(0, 2)}) ${v.slice(2, c)}-${v.slice(c)}` : v.length > 2 ? `(${v.slice(0, 2)}) ${v.slice(2)}` : v;
});
const email = $('#email');
email.addEventListener('blur', () => email.classList.toggle('ruim', !!email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)));
form.addEventListener('submit', async e => {
  e.preventDefault(); const b = $('button', form); b.disabled = true; aviso.className = 'aviso'; aviso.textContent = 'Enviando…';
  try {
    const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0; form.reset(); aviso.textContent = 'Mensagem enviada com sucesso! Em breve entraremos em contato.';
  } catch { aviso.classList.add('erro'); aviso.textContent = 'Não foi possível enviar agora. Tente de novo ou chame no WhatsApp.'; }
  b.disabled = false;
});
$('.copia').addEventListener('click', async e => {
  const s = $('span span', e.currentTarget), antes = 'Clique para copiar o e-mail';
  try { await navigator.clipboard.writeText('crv.solucoesti@gmail.com'); s.textContent = 'E-mail copiado!'; } catch { location.href = 'mailto:crv.solucoesti@gmail.com'; }
  setTimeout(() => s.textContent = antes, 2200);
});
