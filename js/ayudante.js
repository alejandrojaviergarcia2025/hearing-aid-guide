/* Ayudante local: responde dudas del audífono sin internet, sin cuenta y sin IA externa.
   1) normaliza el texto  2) busca el tema  3) sigue una conversación con preguntas.
   Funciona en el navegador (window.Ayudante) y en Node (pruebas). */
(function (raiz) {
'use strict';
const D = typeof module === 'object' ? require('./datos.js') : raiz.DATOS;

/* ---------- Texto con faltas de ortografía ---------- */
const CORTAS = {q:'que',k:'que',xq:'porque',pq:'porque',pk:'porque',x:'por',d:'de',tmb:'tambien',cel:'celular',cell:'celular',telefono:'celular',iphone:'iphone',bateria:'pila',baterias:'pila',pilas:'pila',filtros:'filtro',goma:'gomita',domo:'gomita',domos:'gomita',cerilla:'cera',cerumen:'cera',cerote:'cera',ollo:'oye',escucho:'escucha',oigo:'oye',oir:'oye',oyo:'oye',olle:'oye',olles:'oye',oie:'oye',oyie:'oye',oygo:'oye',escuchar:'escucha',escuchan:'escucha',oyen:'oye'};
const VACIAS = new Set('para pero como este esta esto esos esas ella ellos cuando donde porque sobre todo toda nada algo bien mal mas muy que con del los las una uno por favor abuela abuelo mama papa quiero puede puedo hacer hace tiene tengo'.split(' '));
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
  if (distancia(a, b) <= (b.length > 6 ? 2 : 1)) return .8;
  return Math.min(a.length, b.length) >= 6 && bolsa(a, b) >= .85 ? .6 : 0;
}
/* Un patrón es una frase; deben aparecer todas sus palabras */
function puntos(ws, patron) {
  let s = 0;
  for (const p of patron.split(' ')) { let m = 0; for (const w of ws) m = Math.max(m, parecido(w, p)); if (!m) return 0; s += m; }
  return s;
}
function tema(ws) {
  const l = limpio(ws.join(' '));
  return D.TEMAS.map(t => {
    const base = (t.no || []).some(n => l.includes(n)) ? 0 : Math.max(...t.si.map(p => puntos(ws, p)));
    return { t, s: base ? base + (t.extra || 0) : 0 };
  })
    .filter(x => x.s >= .6).sort((a, b) => b.s - a.s);
}

/* ---------- Conversación ---------- */
function crear() {
  let e = null, perdido = 0, lio = 0;           // e = {modo, k: problema, i: paso}
  const INICIO = ['No oye nada', 'Oye muy bajito', 'Silba', 'No conecta al celular', 'Otra duda'];
  const msg = (texto, botones, x) => ({ texto, botones: botones || INICIO, animacion: null, foto: null, clinica: false, ...x });
  const listo = k => k === 'cel' ? '¿Ya conectó?' : k === 'duele' ? '¿Ya no le molesta?' : '¿Ya funciona bien?';
  const PROBAR = ['Ya funciona', 'Sigue igual', 'No entiendo'];
  const id = () => D.PROBLEMAS[e.k][1][e.i];

  function fin(k) {
    e = null;
    const t = k === 'duele' ? 'Que no lo use hasta que lo revisen. Si hay dolor, vayan al médico hoy.'
      : k === 'nada' ? 'Ya revisamos todo lo que se puede en casa. Puede ser el altavoz de la punta o los micrófonos. Se cambia la pieza, no todo el audífono, y eso lo hace la clínica.'
      : k === 'cel' ? 'Sin celular el audífono igual amplifica, así que pueden usarlo. Para la conexión, pidan ayuda en la clínica.'
      : 'Puede tener cera dentro del oído o necesitar un reajuste. Eso lo revisa el audiólogo.';
    return msg(t + '\n\nAudire: 2278-9160 o 3998-1976. Abajo hay un mensaje listo para copiar.', ['Empezar otra vez', 'Otra duda'], { clinica: true });
  }
  function paso() {
    const s = D.PASOS[id()]; e.modo = 'prueba'; lio = 0;
    return msg(s[0] + '.\n' + s[1] + '\n\n' + listo(e.k), PROBAR, { animacion: D.ANIMACION[id()] || null, foto: D.FOTO[id()] || null });
  }
  function avanza(k, i) {
    if (i >= D.PROBLEMAS[k][1].length) return fin(k);
    e = { k, i, modo: 'pregunta' };
    const p = D.PREGUNTAS[id()];
    return p ? msg(p.q, ['Sí', 'No', 'No sé']) : paso();
  }
  function repite() {
    if (!e) return null;
    return e.modo === 'pregunta' ? { q: D.PREGUNTAS[id()].q, b: ['Sí', 'No', 'No sé'] } : { q: 'Volviendo a lo de antes: ' + listo(e.k), b: PROBAR };
  }
  function empieza(k) {
    const r = avanza(k, 0);
    const intro = k === 'duele' ? 'Quítenselo ya. Si hay dolor fuerte, sangre, secreción o mareo, vayan al médico hoy.\n\n' : 'Vamos a encontrar la falla, una cosa a la vez.\n\n';
    r.texto = intro + r.texto; return r;
  }
  const bien = () => { e = null; return msg('¡Qué bueno! Esta noche límpialo, deja la tapita abierta y guárdalo en su estuche.', ['Otra duda']); };

  function responder(texto) {
    const ws = palabras(texto), l = ws.join(' ');
    if (!ws.length) return msg('Escríbeme qué está pasando con el audífono.');
    const ts = tema(ws), t = ts[0] && ts[0].t;

    // La seguridad siempre va primero
    const urge = ts.find(x => x.t.urgente);
    if (urge) { e = null; perdido = 0; return msg(urge.t.a, urge.t.b || ['Ya fue al médico', 'Otra duda'], { urgente: true }); }
    if (/^(empezar.*|reiniciar|otra vez|de nuevo|volver al inicio|inicio)$/.test(l)) { e = null; perdido = 0; return msg(D.HOLA); }
    if (/^(ya (funciona|oye|escucha|suena|sirve|conecto|esta bien|quedo)|si (funciona|oye|escucha|ya)|funciono|quedo bien|arreglado)/.test(l) && !/\bno\b/.test(l)) return bien();

    if (e) {
      const nose = /^(no se|no sabe|ni idea|quien sabe|tal vez|creo|no estoy segur)/.test(l);
      const nope = /^(no entiend|no compren|como|explica|cual|que es|ayuda|no puedo)/.test(l);
      const si = /^(si|sip|simon|claro|correcto|ya|ya lo hice|listo|ok|exacto|cabal|afirmativo)\b/.test(l);
      const no = /^(no|nop|nel|nada|todavia|aun|sigue|igual|tampoco|falso|negativo)\b/.test(l);
      const fuerte = t && !t.problema && ts[0].s >= (ws.length <= 3 ? 1.8 : 1.5) && !si;
      if (!fuerte || (nope && ws.length <= 2) || nose) {
        if (e.modo === 'pregunta') {
          const inv = D.PREGUNTAS[id()].inv;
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
      const v = repite(), r = msg(t.a + (v ? '\n\n' + v.q : ''), v ? v.b : t.b, { animacion: t.v || null, foto: t.f || null, clinica: !!t.clinica });
      return r;
    }
    if (/^(si|no|ok|ya)$/.test(l)) return msg('Dime qué pasa con el audífono y empezamos.');
    if (perdido++) { return msg('Perdón, no te entendí. Solo sé de este audífono. Toca una opción o llama a la clínica: 2278-9160.', INICIO, { clinica: true }); }
    return msg('No te entendí bien. ¿Me lo dices con otras palabras, o es algo de esto?');
  }
  return { responder, inicio: () => msg(D.HOLA) };
}
const api = { crear, _: { palabras, parecido, tema, distancia, bolsa } };
if (typeof module === 'object') module.exports = api; else raiz.Ayudante = api;
})(typeof window === 'object' ? window : this);
