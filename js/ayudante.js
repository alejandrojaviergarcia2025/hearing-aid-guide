/* Ayudante local: responde dudas del audífono sin internet, sin cuenta y sin IA externa.
   1) normaliza el texto  2) busca el tema  3) sigue una conversación con preguntas.
   Funciona en el navegador (window.Ayudante) y en Node (pruebas). */
(function (raiz) {
'use strict';
const D = typeof module === 'object' ? require('./datos.js') : raiz.DATOS;

/* ---------- Texto con faltas de ortografía ---------- */
const CORTAS = {sangrando:'sangre',sangro:'sangre',sangrado:'sangre',sangrita:'sangre',mareando:'mareo',mareos:'mareo',mareadita:'mareo',marea:'mareo',supurando:'secrecion',supuracion:'secrecion',liquido:'liquido',tragado:'trago',tragada:'trago',trague:'trago',tragaron:'trago',comido:'comio',pite:'pita',pitando:'pita',silbando:'silba',silbe:'silba',chillando:'chilla',doliendo:'duele',dolio:'duele',duela:'duele',molestando:'molesta',q:'que',ke:'que',ago:'hago',ase:'hace',aser:'hacer',ay:'hay',k:'que',xq:'porque',pq:'porque',pk:'porque',x:'por',d:'de',tmb:'tambien',cel:'celular',cell:'celular',telefono:'celular',iphone:'iphone',bateria:'pila',baterias:'pila',pilas:'pila',filtros:'filtro',goma:'gomita',domo:'gomita',domos:'gomita',cerilla:'cera',cerumen:'cera',cerote:'cera',ollo:'oye',escucho:'escucha',oigo:'oye',oir:'oye',oyo:'oye',olle:'oye',olles:'oye',oie:'oye',oyie:'oye',oygo:'oye',escuchar:'escucha',escuchan:'escucha',oyen:'oye',oia:'oye',oira:'oye',oido:'oido',oidos:'oido',oreja:'oido',orejas:'oido',escuche:'escucha',escuchaba:'escucha',escuchado:'escucha',tapa:'tapita',tapadera:'tapita',compuerta:'tapita',puerta:'tapita',hule:'gomita',hulito:'gomita',gomilla:'gomita',silicon:'gomita',silicona:'gomita',capuchon:'gomita',plastiquito:'gomita',gomitas:'gomita',aparato:'audifono',aparatito:'audifono',audifonos:'audifono',auricular:'altavoz',bocinita:'altavoz',parlante:'altavoz',bocina:'altavoz',movil:'celular',fono:'celular',doctor:'medico',especialista:'audiologo',otorrino:'medico',limpie:'limpio',limpia:'limpio',cambie:'cambio',cambia:'cambio',cambiarle:'cambiar',limpiarle:'limpiar',ponerle:'poner',pongo:'pongo',sirvio:'sirve',funcionaba:'funciona',suenan:'suena',sonaba:'suena',sonido:'sonido',volumenes:'volumen',costo:'precio',cobran:'cuesta',valor:'precio',oyen:'oye'};
const VACIAS = new Set('audifono hago primero suena sirve cambie cambio tambien para pero como este esta esto esos esas ella ellos cuando donde porque sobre todo toda nada algo bien mal mas muy que con del los las una uno por favor abuela abuelo mama papa quiero puede puedo hacer hace tiene tengo'.split(' '));
const limpio = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ+ ]/g,' ').replace(/(.)\1{2,}/g,'$1').replace(/\s+/g,' ').trim();
const palabras = t => limpio(t).split(' ').filter(Boolean).map(w => CORTAS[w] || w);
const suena = w => w.replace(/h/g,'').replace(/qu/g,'k').replace(/c(?=[ei])/g,'s').replace(/c/g,'k').replace(/z/g,'s').replace(/v/g,'b').replace(/ll/g,'y').replace(/g(?=[ei])/g,'j');
/* Distancia de Damerau-Levenshtein: letras de más, de menos, cambiadas o volteadas */
function distancia(a, b) {
  const m = [];
  for (let i = 0; i <= a.length; i++) { m[i] = [i]; for (let j = 1; j <= b.length; j++) m[i][j] = i ? 0 : j; }
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const c = a[i-1] === b[j-1] ? 0 : 1;
    m[i][j] = Math.min(m[i-1][j] + 1, m[i][j-1] + 1, m[i-1][j-1] + c);
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) m[i][j] = Math.min(m[i][j], m[i-2][j-2] + 1);
  }
  return m[a.length][b.length];
}
/* Letras en común sin importar el orden: "flirtor" y "filtro" */
function bolsa(a, b) { const r = [...b]; let n = 0; for (const c of a) { const i = r.indexOf(c); if (i >= 0) { r.splice(i, 1); n++; } } return 2 * n / (a.length + b.length); }
function parecido(w, clave) {
  if (w === clave) return 1;
  if (w.length < 4 || clave.length < 4 || VACIAS.has(w)) return 0;
  const a = suena(w), b = suena(clave);
  if (a === b) return .95;
  if (w[0] !== clave[0] && a[0] !== b[0]) return 0;
  const d = distancia(a, b);
  // En palabras de 4 letras cambiar una letra da otra palabra (gano, gato): solo letras de más, de menos o volteadas
  if (b.length <= 4 && a.length === b.length && [...a].sort().join('') !== [...b].sort().join('')) return 0;
  if (d <= (b.length > 6 ? 2 : 1)) return .8;
  return Math.min(a.length, b.length) >= 6 && bolsa(a, b) >= .85 ? .6 : 0;
}
/* Un patrón es una frase; deben aparecer todas sus palabras */
function puntos(ws, patron) {
  let s = 0;
  for (const p of palabras(patron)) { let m = 0; for (const w of ws) m = Math.max(m, parecido(w, p)); if (!m) return 0; s += m; }
  return s;
}
function tema(ws, texto) {
  const l = limpio(ws.join(' ')), exacto = limpio(texto || '');
  return D.TEMAS.map(t => {
    const base = (t.no || []).some(n => l.includes(n)) ? 0 : Math.max(...t.si.map(p => puntos(ws, p)));
    return { t, s: t.p && limpio(t.p) === exacto ? 50 : base ? base + (t.extra || 0) : 0 };
  })
    .filter(x => x.s >= .6).sort((a, b) => b.s - a.s);
}

/* Si no hay un tema claro, busca las preguntas del menú que más se parecen */
function sugiere(ws) {
  const utiles = ws.filter(w => w.length > 2 && !VACIAS.has(w)), l = [];
  for (const c in D.MENU) for (const q of D.MENU[c]) {
    const qs = palabras(q).filter(w => w.length > 2 && !VACIAS.has(w));
    let s = 0; for (const w of utiles) s += Math.max(0, ...qs.map(k => parecido(w, k)));
    if (s >= .8) l.push([s / Math.sqrt(qs.length || 1), q]);
  }
  return l.sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => x[1]);
}

/* Guarda el tema de cada pregunta del menú para no calcularlo cada vez */
const memoria = new Map();
const temaDe = q => { if (!memoria.has(q)) memoria.set(q, (tema(palabras(q), q)[0] || {}).t); return memoria.get(q); };
const categoria = t => Object.keys(D.MENU).find(c => D.MENU[c].some(q => temaDe(q) === t));

/* ---------- Conversación ---------- */
function crear() {
  let e = null, perdido = 0, lio = 0;           // e = {modo, k: problema, i: paso}
  const INICIO = ['No oye nada', 'Oye muy bajito', 'Silba', 'No conecta al celular', 'Otra duda'];
  const MENU = Object.keys(D.MENU);
  const msg = (texto, botones, x) => ({ texto, botones: botones || INICIO, animacion: null, foto: null, clinica: false, ...x });
  const listo = k => k === 'cel' ? '¿Ya conectó?' : k === 'duele' ? '¿Ya no le molesta?' : '¿Ya funciona bien?';
  const PROBAR = ['Ya funciona', 'Sigue igual', 'No entiendo'];
  const id = () => D.PROBLEMAS[e.k][1][e.i];

  function fin(k) {
    const e0 = e; e = null;
    const salta = (e0 && e0.salta) || [];
    const t = k === 'duele' ? 'Que no lo use hasta que lo revisen. Si hay dolor, vayan al médico hoy.'
      : k === 'nada' ? 'Ya revisamos todo lo que se puede en casa. ' + (salta.includes('filtro') ? 'Como sí suenan los pitidos, el altavoz sirve. Puede fallar un micrófono o el ajuste.' : salta.includes('mic') ? 'Como no salen ni pitidos, lo más probable es el altavoz de la punta: auricular SureFit 3, talla 2H, derecho.' : 'Puede ser el altavoz de la punta o los micrófonos.') + ' Se cambia la pieza, no todo el audífono, y eso lo hace la clínica.'
      : k === 'cel' ? 'Sin celular el audífono igual amplifica, así que pueden usarlo. Para la conexión, pidan ayuda en la clínica.'
      : 'Puede tener cera dentro del oído o necesitar un reajuste. Eso lo revisa el audiólogo.';
    return msg(t + '\n\nAudire: 2278-9160 o 3998-1976. Abajo hay un mensaje listo para copiar.', ['Empezar otra vez', 'Otra duda'], { clinica: true });
  }
  function paso() {
    const s = D.PASOS[id()]; e.modo = 'prueba'; lio = 0;
    return msg(s[0] + '.\n' + s[1] + '\n\n' + listo(e.k), PROBAR, { animacion: D.ANIMACION[id()] || null, foto: D.FOTO[id()] || null });
  }
  function avanza(k, i) {
    const salta = (e && e.k === k && e.salta) || [];
    while (salta.includes(D.PROBLEMAS[k][1][i])) i++;
    if (i >= D.PROBLEMAS[k][1].length) return fin(k);
    e = { k, i, salta, modo: 'pregunta' };
    const p = D.PREGUNTAS[id()];
    return p ? msg(p.q, ['Sí', 'No', 'No sé']) : paso();
  }
  function repite() {
    if (!e) return null;
    return e.modo === 'pregunta' ? { q: D.PREGUNTAS[id()].q, b: ['Sí', 'No', 'No sé'] } : { q: 'Volviendo a lo de antes: ' + listo(e.k), b: PROBAR };
  }
  function empieza(k) {
    e = null;
    const r = avanza(k, 0);
    const intro = k === 'duele' ? 'Quítenselo ya. Si hay dolor fuerte, sangre, secreción o mareo, vayan al médico hoy.\n\n' : 'Vamos a encontrar la falla, una cosa a la vez.\n\n';
    r.texto = intro + r.texto; return r;
  }
  const bien = () => { e = null; return msg('¡Qué bueno! Esta noche límpialo, deja la tapita abierta y guárdalo en su estuche.', ['Otra duda']); };

  function responder(texto) {
    const ws = palabras(texto), l = ws.join(' ');
    if (!ws.length) return msg('Escríbeme qué está pasando con el audífono.');
    const ts = tema(ws, texto), t = ts[0] && ts[0].t;

    // La seguridad siempre va primero
    const urge = ts.find(x => x.t.urgente);
    if (urge) { e = null; perdido = 0; return msg(urge.t.a, urge.t.b || ['Ya fue al médico', 'Otra duda'], { urgente: true }); }
    if (/^(empezar.*|reiniciar|otra vez|de nuevo|volver al inicio|inicio)$/.test(l)) { e = null; perdido = 0; return msg(D.HOLA); }
    if (/^(ya (funciona|oye|escucha|suena|sirve|conecto|esta bien|quedo)|si (funciona|oye|escucha|ya)|funciono|quedo bien|arreglado)/.test(l) && !/\bno\b/.test(l)) return bien();

    const cat = MENU.find(m => limpio(m) === limpio(texto));
    if (cat) { e = null; perdido = 0; return msg('¿Qué quieres saber de ' + cat.toLowerCase() + '?', D.MENU[cat].concat('Otro tema')); }
    if (limpio(texto) === 'otro tema') { e = null; return msg('Elige un tema o escríbeme tu pregunta.', MENU); }
    if (ts[0] && ts[0].s >= 50) e = null;

    if (e) {
      const nose = /^(no se|no sabe|ni idea|quien sabe|tal vez|creo|no estoy segur)/.test(l);
      const nope = /^(no entiend|no compren|como$|como hago|explica|cual|que es|ayuda|no puedo)/.test(l);
      const si = /^(si|sip|simon|claro|correcto|ya|ya lo hice|listo|ok|exacto|cabal|afirmativo)\b/.test(l);
      const no = /^(no|nop|nel|nada|todavia|aun|sigue|igual|tampoco|falso|negativo)\b/.test(l);
      const fuerte = t && !t.problema && ts[0].s >= (ws.length <= 3 ? 1.8 : 1.5) && !si;
      if (!fuerte || (nope && ws.length <= 2) || nose) {
        if (e.modo === 'pregunta') {
          const pq = D.PREGUNTAS[id()], inv = pq.inv;
          if (pq.info && (si || no)) {
            e.salta = e.salta.concat((si ? pq.siSalta : pq.noSalta) || []);
            const r = avanza(e.k, e.i + 1); r.texto = (si ? pq.si : pq.no) + '\n\n' + r.texto; return r;
          }
          if (nose || nope) return paso();
          if (si) return inv ? paso() : avanza(e.k, e.i + 1);
          if (no) return inv ? avanza(e.k, e.i + 1) : paso();
        } else {
          if (nope || nose) {
            if (lio++) return msg('No te preocupes, no lo fuerces. Pide ayuda a alguien de la familia o pasamos a otra cosa.', ['Siguiente paso', 'Llamar a la clínica'], { animacion: D.ANIMACION[id()] || null });
            const s = D.PASOS[id()];
            return msg('Con calma. ' + s[2] + ' Mira la foto o la animación y hazlo despacio. Si algo no cede, no lo fuerces.\n\n' + listo(e.k), PROBAR.concat('Siguiente paso'), { animacion: D.ANIMACION[id()] || null, foto: D.FOTO[id()] || null });
          }
          if (/^siguiente/.test(l) || no || (t && t.problema === e.k)) return avanza(e.k, e.i + 1);
          if (si) return ws.length > 1 && /hice|limpi|cambi|revis/.test(l) ? msg('Bien. ' + listo(e.k), PROBAR) : bien();
        }
      }
    }
    if (t) {
      perdido = 0;
      if (t.problema) return empieza(t.problema);
      if (t.menu) return msg(t.a, MENU);
      const v = repite();
      const suCat = categoria(t);
      const r = msg(t.a + (v ? '\n\n' + v.q : ''), v ? v.b : t.b || (suCat ? D.MENU[suCat].filter(q => temaDe(q) !== t).slice(0, 4).concat('Otro tema') : null), { animacion: t.v || null, foto: t.f || null, clinica: !!t.clinica });
      return r;
    }
    if (/^(si|no|ok|ya)$/.test(l)) return msg('Dime qué pasa con el audífono y empezamos.');
    const cerca = sugiere(ws);
    if (cerca.length) { perdido = 0; return msg('No estoy seguro de haber entendido. ¿Quisiste decir algo de esto?', cerca.concat('Otro tema')); }
    if (perdido++) { return msg('Perdón, no te entendí. Solo sé de este audífono. Toca una opción o llama a la clínica: 2278-9160.', MENU, { clinica: true }); }
    return msg('No te entendí bien. ¿Me lo dices con otras palabras, o eliges un tema?', MENU);
  }
  return { responder, inicio: () => msg(D.HOLA) };
}
const api = { crear, _: { sugiere, palabras, parecido, tema, distancia, bolsa } };
if (typeof module === 'object') module.exports = api; else raiz.Ayudante = api;
})(typeof window === 'object' ? window : this);
