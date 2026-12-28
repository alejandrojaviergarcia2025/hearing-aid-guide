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
  r = a.responder('sigue igual'); ok.match(r.texto, /pila es nueva/); r = a.responder('si'); ok.match(r.texto, /melodía/);
  r = a.responder('no'); ok.match(r.texto, /no está saliendo/); ok.match(r.texto, /Global/);
  r = a.responder('no se'); ok.match(r.texto, /Revisa la app/); r = a.responder('todavia no'); ok.match(r.texto, /al ras/);
  r = a.responder('sí'); ok.match(r.texto, /café o amarillo/); r = a.responder('si'); ok.match(r.texto, /cambia el filtro/);
  r = a.responder('no funciona'); ok.match(r.texto, /6 meses/); r = a.responder('si'); ok.match(r.texto, /talla 2H/); ok.match(r.texto, /2278-9160/); ok.ok(r.clinica);
});
test('termina cuando ya funciona', () => { const a = crear(); a.responder('no oye nada'); a.responder('no'); ok.match(a.responder('ya funciona').texto, /Qué bueno/); });
test('contesta una duda y vuelve a la pregunta', () => { const a = crear(); a.responder('no oye nada'); a.responder('si'); const r = a.responder('que pila compro'); ok.match(r.texto, /312/); ok.match(r.texto, /menos de una semana/); });
test('una emergencia interrumpe todo', () => { const a = crear(); a.responder('silba'); ok.ok(a.responder('ahora tiene mareo').urgente); });
test('no entiendo explica distinto', () => { const a = crear(); a.responder('no oye nada'); a.responder('no'); ok.match(a.responder('no entiendo').texto, /Con calma/); });
test('todos los botones se entienden', () => { const b = new Set(); D.TEMAS.forEach(t => (t.b || []).forEach(x => b.add(x))); for (const x of b) ok.doesNotMatch(di(x), /No te entendí/, x); });
test('cada problema llega a un final', () => { for (const k in D.PROBLEMAS) { const a = crear(); let r = a.responder(D.PROBLEMAS[k][0]), n = 0; while (!r.clinica && n++ < 20) r = a.responder(r.botones.includes('Sigue igual') ? 'Sigue igual' : 'No'); ok.ok(r.clinica, k); } });
test('si suenan pitidos, revisa micrófonos y no el filtro', () => {
  const a = crear(); let r = a.responder('no oye nada'), todo = '';
  for (const x of ['si', 'si', 'si', 'si', 'no', 'sigue igual', 'si']) { r = a.responder(x); todo += r.texto; }
  ok.match(todo, /agujeritos/); ok.doesNotMatch(todo, /café o amarillo/); ok.match(r.texto, /micrófono o el ajuste/);
});
test('cada pregunta del menú tiene su propia respuesta', () => {
  const vistas = new Map();
  for (const c in D.MENU) { ok.deepEqual(crear().responder(c).botones.slice(0, -1), D.MENU[c]);
    for (const q of D.MENU[c]) { const r = di(q); ok.doesNotMatch(r, /No te entendí/, q);
      if (!/encontrar la falla/.test(r)) { ok.ok(!vistas.has(r), q + ' = ' + vistas.get(r)); vistas.set(r, q); } } }
});
const libres = [['ya cambie todo y nada', /no queda más/], ['la pila esta nueva y no prende', /encontrar la falla/], ['suena un bip', /avisos/], ['no aparece en la app', /encontrar la falla/], ['k ago', /más fácil/], ['hay que quitar la pila de noche', /tapita abierta/], ['esta caliente la pila', /No es normal/], ['no oye por el telefono', /altavoz del celular/], ['ella oye como en un tambor', /propia|Al principio/], ['no oye cuando ablan todos juntos', /reunión/],
 ['se le salio el hulito del oido', /talla|jala derecho/], ['el aparato no sirve', /encontrar la falla/], ['la tapadera no cierra', /dale vuelta/], ['mi abuelita ya no olle', /encontrar la falla/], ['se puede curar la sordera', /Depende de la causa/], ['le grito y no me entiende', /entiende|gritar/], ['tiene un sumbido en el oido', /médico/], ['algo de las gomitas', /gomita/], ['me compro uno en amazon', /No es lo mismo/], ['el estuche negro', /entend/], ['cuantos anos dura el audifono', /5 años/],
 ['cada quanto lo linpio', /Todos los días/], ['el filtro no kiere salir no sale', /punta vacía del palito/], ['se le sale del oido', /talla/], ['tiene cera en el oido', /hisopos/],
 ['como lo conecto a mi ifone iphone', /Dispositivos auditivos/], ['tengo samsung', /Android/], ['toca una melodia', /cada 15 minutos/], ['la tapita no sierra', /dale vuelta/], ['le hacen una resonancia', /quite antes/],
 ['como abla por telefono', /altavoz del celular/], ['puede banarse con el', /bañarse/], ['se escucha a ratos', /tapita bien cerrada/], ['usa lentes', /Primero los lentes/], ['que le digo a la clinica', /Diles/], ['no lo quiere usar no quiere usarlo', /paciencia/]];
for (const [q, x] of libres) test(q, () => ok.match(di(q), x));
for (const q of ['esta sangrando', 'le salio sangrita', 'se esta mareando', 'tiene mareos', 'le sale liquido del oido', 'se quedo sorda ayer', 'dejo de oir de repente', 'ya no olle de repente', 'mi nieto se a tragado una pila', 'el nene se comio la bateria', 'tiene el oido inflamado', 'le sale pus', 'se le quedo atorada la gomita en el oido'])
  test('urgente: ' + q, () => ok.ok(crear().responder(q).urgente, di(q)));
for (const q of ['como cambio la pila', 'no tiene mareo', 'la gomita va adentro del oido', 'que marca es', 'no le sale sangre', 'puse la pila', 'suena feo', 'no se oye nada', 'cera en el oido'])
  test('no es urgente: ' + q, () => ok.ok(!crear().responder(q).urgente, di(q)));
