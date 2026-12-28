// Ejecutar: node --test tests/
const test = require('node:test'), ok = require('node:assert');
const { crear, _ } = require('../js/ayudante.js'), D = require('../js/datos.js');
const di = t => crear().responder(t).texto;
const casos = [
 ['no se oye nada', /encontrar la falla/], ['mi abuela no eskucha nada', /encontrar la falla/], ['nose olle nda no fucniona', /encontrar la falla/],
 ['qe filrto compro', /Cerustop/], ['como cmabiar flirtor', /punta vacía/], ['como lipralo', /siempre lo primero/], ['komo lo linpio', /siempre lo primero/],
 ['q pila uza', /312/], ['cuanto dura la bateria', /3 a 10 días/], ['se carga con cable', /no se carga/i], ['como cargarlo', /no se carga/],
 ['se trago la pila', /emergencia/], ['le sale sangre', /médico hoy/], ['tiene mucho mareo', /médico hoy/], ['la gomita se quedo adentro del oido', /pinzas/],
 ['le duele el oido', /Quítenselo/], ['silva mucho', /encontrar la falla/], ['no conecta al cel', /encontrar la falla/], ['necesita bluetooth?', /amplifica solo/],
 ['para que es el boton', /cambia de programa/], ['que aplicasion descargo', /Smart 3D/], ['donde lo llevo a la clinica', /2278-9160/], ['se mojo', /saca la pila/],
 ['es del oido derecho?', /derecho/], ['puedo ponermelo yo', /No te lo pongas/], ['oye pero no entiende', /Speech|limpiaron/], ['lo puedo lavar con alcohol', /No uses agua/],
 ['ya le canbie la pila y no se olle', /encontrar la falla/], ['otra vez no funciona', /encontrar la falla/], ['suena feo', /cera, humedad/], ['se callo al suelo', /enteros/], ['me trajo la pila nueva', /^(?!.*emergencia)/s], ['no le duele pero no oye', /encontrar la falla/],
 ['gracias', /gusto/], ['eres una persona?', /programa/], ['quien gano el partido', /No te entendí/]];
for (const [q, r] of casos) test(q, () => ok.match(di(q), r));
test('sigue la conversación hasta la clínica', () => {
  const a = crear(); let r = a.responder('no oye nada');
  ok.match(r.texto, /limpiaron/); r = a.responder('no'); ok.match(r.texto, /Límpialo primero/); ok.equal(r.animacion, 'limpiar');
  r = a.responder('sigue igual'); ok.match(r.texto, /pila es nueva/); r = a.responder('si'); ok.match(r.texto, /Global/);
  r = a.responder('no se'); ok.match(r.texto, /Revisa la app/); r = a.responder('todavia no'); ok.match(r.texto, /al ras/);
  r = a.responder('sí'); ok.match(r.texto, /café o amarillo/); r = a.responder('si'); ok.match(r.texto, /cambia el filtro/);
  r = a.responder('no funciona'); ok.match(r.texto, /2278-9160/); ok.ok(r.clinica);
});
test('termina cuando ya funciona', () => { const a = crear(); a.responder('no oye nada'); a.responder('no'); ok.match(a.responder('ya funciona').texto, /Qué bueno/); });
test('contesta una duda y vuelve a la pregunta', () => { const a = crear(); a.responder('no oye nada'); a.responder('si'); const r = a.responder('que pila compro'); ok.match(r.texto, /312/); ok.match(r.texto, /menos de una semana/); });
test('una emergencia interrumpe todo', () => { const a = crear(); a.responder('silba'); ok.ok(a.responder('ahora tiene mareo').urgente); });
test('no entiendo explica distinto', () => { const a = crear(); a.responder('no oye nada'); a.responder('no'); ok.match(a.responder('no entiendo').texto, /Con calma/); });
test('todos los botones se entienden', () => { const b = new Set(); D.TEMAS.forEach(t => (t.b || []).forEach(x => b.add(x))); for (const x of b) ok.doesNotMatch(di(x), /No te entendí/, x); });
test('cada problema llega a un final', () => { for (const k in D.PROBLEMAS) { const a = crear(); let r = a.responder(D.PROBLEMAS[k][0]), n = 0; while (!r.clinica && n++ < 20) r = a.responder(r.botones.includes('Sigue igual') ? 'Sigue igual' : 'No'); ok.ok(r.clinica, k); } });
