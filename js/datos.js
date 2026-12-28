/* Todo el contenido del sitio y del ayudante. Para cambiar un texto, edita este archivo. */
(function(raiz){
const D={};
D.HOLA='Hola. Te ayudo a revisar el audífono. ¿Qué está pasando?';
/* PASOS: título, qué hacer, por qué, pieza que se marca en el dibujo */
D.PASOS={
limpiar:['Límpialo primero','Abre la tapita para apagarlo. Limpia el cuerpo con un paño seco. Saca la gomita y cepilla la punta mirando hacia abajo, unas 10 veces, con un cepillo suave y seco. Pon la gomita firme y pruébalo.','La cera y el polvo tapan el sonido. Muchas veces con limpiarlo basta.','punta'],
pila:['Revisa la pila','Abre la tapita. La pila debe tener el signo + hacia arriba. Ciérrala hasta sentir el clic y espera 15 segundos. Si la pila tiene más de una semana, pon una 312 nueva: quítale la lámina y espera 2 minutos antes de meterla.','Sin una pila buena, no enciende. Abrir y cerrar también lo reinicia.','pila'],
app:['Revisa la app','Abre ReSound Smart 3D. Elige Global, comprueba que no esté en silencio y deja el volumen en la rayita.','Puede haber quedado en silencio o en otro programa.','boton'],
cable:['Revisa el conector del cable','Abre la tapita para apagarlo. La piecita blanca con punto rojo debe estar al ras y sin moverse. Si está salida, presiónala suave, sin forzar.','Si está flojo, el sonido no llega a la punta.','cable'],
filtro:['Si sigue tapado, cambia el filtro','Hazlo solo si ya lo limpiaste. Saca la gomita y mira el centro blanco con una linterna. Si sigue amarillo o café, está tapado: cámbialo. Vuelve a poner la gomita bien firme.','La cera tapa la salida del sonido. Es una de las fallas más comunes.','punta'],
poner:['Colócalo otra vez','Va en el oído derecho. El cuerpo va detrás de la oreja y la gomita bien adentro, suave y sin forzar.','Si queda flojo, el sonido se escapa.','punta'],
vol:['Sube un poquito el volumen','En la app, sube un punto a la vez y háblale a un metro. Si le molesta, bájalo.','Esa barra controla el sonido de alrededor.','boton'],
bajar:['Baja el volumen','En la app, regresa el volumen a la rayita y pon agudos y graves en 0.','Muy alto puede silbar o molestar.','boton'],
mic:['Limpia los micrófonos','Con un cepillo suave y seco, limpia los agujeritos del cuerpo.','Por ahí entra la voz de las personas.','mic'],
voz:['Activa Speech clarity','En la app, usa Global con Speech clarity. En un restaurante, cambia a Oír en Ruido.','Ayuda a separar la voz del ruido.','boton'],
hablar:['Háblale de frente','A un metro, despacio y sin gritar. Apaga la tele.','Ver la cara ayuda a entender, incluso con audífono.','mic'],
quitar:['Quítaselo y revisa la gomita','Revisa que esté entera y firme. Si falta o se rompió, no se lo pongas.','La punta dura puede lastimar, y una gomita floja puede quedarse en el oído.','punta'],
bt:['Enciende el Bluetooth y reinicia','Prende el Bluetooth del celular. Abre la tapita 10 segundos, ciérrala y acerca el audífono al celular.','El celular lo busca cuando acaba de encender.','pila'],
otro:['Apaga el Bluetooth de otros celulares','Si otro teléfono de la familia ya se conectó, puede estar ganándole.','A veces se conecta primero al otro.','boton'],
enlace:['Búscalo en los ajustes','En iPhone: Ajustes, Accesibilidad, Dispositivos auditivos. Tócalo y luego Enlazar. En Android: hazlo desde la app, no desde Bluetooth.','Después abre la app ReSound Smart 3D.','boton']};
/* PROBLEMAS: nombre y pasos en orden */
D.PROBLEMAS={nada:['No oye nada',['limpiar','pila','app','cable','filtro']],bajo:['Oye muy bajito',['limpiar','poner','app','vol','filtro']],entiende:['Oye, pero no entiende',['limpiar','voz','hablar','filtro']],silba:['Silba o chilla',['poner','bajar','quitar']],cel:['No conecta al celular',['bt','otro','enlace','pila']],duele:['Le molesta o le duele',['quitar','bajar','poner']]};
/* PREGUNTAS: lo que el ayudante pregunta antes de dar un paso. inv: "sí" significa que hay que hacerlo */
D.PREGUNTAS={
limpiar:{q:'¿Ya lo limpiaron hoy con paño y cepillo secos?'},
pila:{q:'¿La pila es nueva o tiene menos de una semana?'},
app:{q:'¿La app está en Global y sin silencio?'},
cable:{q:'¿La piecita blanca con punto rojo está al ras y firme?'},
filtro:{q:'Saca la gomita y mira la punta con una linterna. ¿El centro blanco se ve café o amarillo?',inv:1},
poner:{q:'¿La gomita está bien adentro del oído derecho?'},
voz:{q:'¿Ya está activado Speech clarity en la app?'}};
D.FOTO={pila:'pila',app:'app',cable:'conector',filtro:'filtro',mic:'mic',quitar:'gomita',voz:'app',limpiar:'filtro'};
D.ANIMACION={limpiar:'limpiar',mic:'limpiar',pila:'pila',filtro:'filtro',poner:'colocar'};
/* TEMAS: lo que el ayudante sabe contestar.
   si: frases que lo activan (deben estar todas las palabras; aguanta faltas de ortografía)
   no: si aparece este texto, el tema no aplica      a: respuesta
   v: animación  f: foto  b: botones  clinica: ofrece el teléfono
   problema: empieza la revisión guiada              urgente: siempre gana */
D.TEMAS=[
{urgente:1,extra:9,si:['trago pila','comio pila','trago una pila','pila boca','pila garganta'],no:['trajo','trae '],a:'¡Es una emergencia! Llévenlo a emergencias ahora mismo. Bomberos en Guatemala: 122 o 123. No esperen a que haya síntomas.'},
{urgente:1,extra:9,si:['gomita quedo adentro','gomita quedo dentro','gomita atorada','gomita no sale oido','gomita se quedo oido','gomita quedo oido','pieza quedo oido','atorado oido','trabada oido'],no:['bien adentro'],a:'No intenten sacarla con pinzas, hisopos ni agua, porque puede irse más adentro. Vayan hoy al médico o a la clínica para que la saquen.'},
{urgente:1,extra:9,si:['sangre','sangra','pus','secrecion','supura','mareo','mareada','mareado','vertigo','perdio audicion golpe','dejo de oye repente','sorda de repente','dolor fuerte'],no:['no tiene mareo','no hay sangre','sin sangre','no sangra','sin mareo'],a:'Quítenle el audífono y vayan al médico hoy mismo. Eso no se arregla con ajustes. Si perdió la audición de golpe, no esperen a mañana.'},
{problema:'duele',extra:.3,si:['duele','dolor','molesta','lastima','irrita','arde','pica oido'],no:['no le duele','no duele','no molesta','sin dolor','no le molesta']},
{problema:'silba',si:['silba','silbido','chilla','chillido','pita','pitido','zumba','hace ruido raro']},
{problema:'cel',si:['no conecta','no enlaza','no empareja','no aparece celular','desconecta','conectar celular','conectar app','enlazar','emparejar','como conecto','conectar audifono','no detecta','no encuentra audifono']},
{problema:'entiende',si:['oye no entiende','escucha no entiende','oye pero no entiende','no distingue palabras','no entiende hablan','no entiende dicen','oye ruido no voz']},
{problema:'bajo',si:['bajito','oye poco','escucha poco','no oye bien','no escucha bien','suena bajo','oye bajo','oye muy bajito','poco volumen','oye lejos','debil']},
{problema:'nada',si:['no oye','no escucha','no suena','no funciona','no sirve','no amplifica','no enciende','no prende','no oye nada','mudo','sin sonido','no sale sonido','esta malo','se arruino','no trabaja','descompuesto','dejo de funcionar']},
{si:['limpiar','limpieza','lavar','sucio','cera','como limpiar','limpiarlo','lo limpio','tapado'],v:'limpiar',f:'filtro',a:'Limpiarlo es siempre lo primero:\n1. Abre la tapita para apagarlo.\n2. Pasa un paño suave y seco por el cuerpo.\n3. Saca la gomita y límpiala con el paño.\n4. Con la punta hacia abajo, cepíllala unas 10 veces con un cepillo suave y seco.\n5. Pon la gomita bien firme y pruébalo.\n\nSin agua, alcohol ni agujas.'},
{extra:.3,si:['agua','alcohol','jabon','toallita humeda','aguja','alfiler','palillo','hisopo'],a:'No uses agua, alcohol, jabón, agujas ni palillos. Pueden dañar el altavoz. Solo paño y cepillo suaves y secos.',v:'limpiar'},
{extra:.2,si:['mojo','mojado','cayo agua','lluvia','lavadora','bano con audifono','se mojo','humedad'],a:'Apágalo abriendo la tapita y saca la pila. Sécalo con un paño y déjalo abierto en un lugar seco hasta mañana. No uses secadora, microondas ni sol. Si no enciende, llévalo a la clínica.',clinica:1},
{extra:.2,si:['cambiar filtro','como filtro','poner filtro','cambio filtro','quitar filtro','sacar filtro','filtro nuevo'],v:'filtro',f:'filtro',a:'Primero límpialo. Si la punta sigue café, cambia el filtro:\n1. Saca la gomita.\n2. Mete la punta vacía del palito en el filtro viejo y jala derecho.\n3. Voltea el palito y presiona el nuevo hasta que quede al ras.\n4. Pon la gomita bien firme.\n\nLa animación lo muestra paso a paso.'},
{extra:.4,si:['que filtro','cual filtro','comprar filtro','donde filtro','filtro compro','marca filtro','cerustop','consigo filtro','precio filtro','cuesta filtro','vale filtro'],a:'Pide filtros de cera Cerustop para un ReSound con auricular SureFit 3. Se consiguen en clínicas auditivas. El precio varía, así que pregunta antes. Lleva el audífono para que confirmen que es el correcto.',clinica:1},
{si:['filtro','filtro tapado','filtro cafe'],v:'filtro',f:'filtro',a:'El filtro es la piecita blanca de la punta y detiene la cera. Si el centro se ve café o amarillo, está tapado. Primero cepíllalo en seco con la punta hacia abajo. Si sigue igual, hay que cambiarlo.',b:['¿Cómo cambio el filtro?','¿Qué filtro compro?','No oye nada']},
{extra:.2,si:['cambiar pila','como pila','poner pila','cambio pila','quitar pila','pila nueva','sacar pila'],v:'pila',f:'pila',a:'1. Abre la tapita con la uña.\n2. Saca la pila vieja.\n3. Quita la lámina a la nueva y espera 2 minutos.\n4. Ponla en la tapita con el + a la vista.\n5. Cierra hasta sentir el clic.\n\nGuarda las pilas lejos de niños y mascotas.'},
{extra:.4,si:['que pila','cual pila','comprar pila','tipo pila','tamano pila','pila lleva','pila usa','pila compro','312'],f:'pila',a:'Usa pila 312 de zinc-aire, la de etiqueta café. Se vende en farmacias y clínicas auditivas. Revisa que le falte al menos un año para vencer.'},
{extra:.4,si:['dura pila','duran pila','cada cuanto pila','tiempo pila','acaba pila','gasta pila','rapido pila'],a:'Suele durar de 3 a 10 días. Para que dure más, abre la tapita cuando no lo use. Apunta el cambio en "¿Cuándo se cambió?" y te dirá cuántos días lleva.'},
{extra:.4,si:['cargar','recargable','cargador','cargarlo','enchufar'],a:'Este audífono no se carga. Usa pila 312, que se cambia. El estuche solo sirve para guardarlo.'},
{si:['pila'],f:'pila',v:'pila',a:'Lleva pila 312 de zinc-aire y dura de 3 a 10 días. Va en la tapita con el signo + a la vista.',b:['¿Cómo cambio la pila?','¿Cuánto dura la pila?','No oye nada']},
{extra:.4,si:['que app','cual app','aplicacion','nombre app','descargar app','bajar app','resound smart','smart 3d','instalar app'],a:'Se llama ReSound Smart 3D y es gratis en App Store y Google Play. No es "ReSound Smart" sin el 3D, porque esa es para modelos más viejos.',b:['No conecta al celular','¿Cómo dejo la app?']},
{extra:.3,si:['como app','ajustes app','configurar app','configuracion','como dejo app','ajustar app'],f:'app',a:'Déjala así: programa Global, sin silencio, volumen en la rayita y agudos y graves en 0. Si oye pero no entiende, activa Speech clarity.'},
{extra:.4,si:['bluetooth','necesita celular','sin celular','necesito celular','sin internet','necesita internet'],a:'No hace falta Bluetooth, internet ni celular para oír. El audífono amplifica solo. El celular solo cambia el volumen y los programas.'},
{extra:.3,si:['subir volumen','bajar volumen','cambiar volumen','mas volumen','volumen'],f:'app',a:'Con un solo audífono, el volumen se cambia en la app. Déjalo en la rayita y sube un punto a la vez. Si le molesta, bájalo.'},
{extra:.3,si:['programa','programas','global','ruido restaurante','en la calle','modo'],a:'Global es para la casa y platicar. Oír en Ruido es para restaurantes. En la calle es para afuera. Casi siempre déjalo en Global.'},
{extra:.3,si:['boton','para que boton','presiono boton'],a:'El botón cambia de programa. No sube el volumen ni lo enciende. Si lo presionó sin querer, en la app vuelve a poner Global.'},
{extra:.3,si:['prender','encender','apagar','como prendo','como apago','como enciendo'],a:'Se enciende al cerrar la tapita de la pila y se apaga al abrirla. Tarda unos 15 segundos en empezar.',v:'pila'},
{extra:.4,si:['ponerselo','como pongo oido','colocar','colocarlo','como se pone','poner oido','ponerlo oido','como se usa'],v:'colocar',f:'conector',a:'Es para el oído derecho, el de la marca roja. El cuerpo va detrás de la oreja, el cable pasa por encima y la gomita entra suave en el oído. El cable debe quedar pegado a la cara.'},
{extra:.4,si:['que oido','cual oido','derecho','izquierdo','que lado','cual lado'],f:'conector',a:'Es el del oído derecho. La marca roja lo indica; el izquierdo lleva marca azul.'},
{extra:.5,si:['me lo pongo','ponermelo','probarlo yo','lo pruebo yo','otra persona','yo no escucha','prestarlo','usarlo otra'],a:'No te lo pongas tú. Está ajustado para el oído de una persona y es de alta potencia, así que puede lastimarte. Pruébalo con quien lo usa, con el volumen en la rayita.'},
{extra:.3,si:['gomita','perdio gomita','gomita rota','se cayo gomita','se callo gomita','salio gomita','talla gomita'],f:'gomita',a:'La gomita se jala derecho para sacarla y se empuja hasta el fondo para ponerla. Si está rota, floja o se perdió, no lo use sin ella: la punta puede lastimar. Pide otra igual en la clínica, de tipo "1-rung" para SureFit 3.',clinica:1},
{si:['pieza','se salio','se cayo pieza','se rompio','quebro','roto','cable roto','cable'],f:'conector',a:'Guarda la pieza en el estuche y no la pegues. El cable entra en la piecita blanca con punto rojo, que debe quedar al ras. Si está roto, la clínica cambia solo el cable con su altavoz: es un SureFit 3, talla 2H, derecho.',clinica:1},
{extra:.4,si:['modelo','que marca','que audifono','que modelo','serie','numero serie'],a:'Es un ReSound Savi 3, modelo SA361-DRW, del oído derecho, con auricular SureFit 3 talla 2H. El número de serie está adentro, donde va la pila. No lo publiquen.'},
{extra:.4,si:['clinica','telefono clinica','celular clinica','llamar','donde llevo','donde arreglan','donde reparan','audiologo','direccion','audire','reparar','arreglar donde'],a:'Audire Clínica de Audición: Edificio Sixtino II, nivel 11, clínica 1103, zona 10, Ciudad de Guatemala. Teléfonos 2278-9160 y 3998-1976. Llamen antes de ir. Si lo compraron en otra clínica, esa conviene más por la garantía.',clinica:1},
{extra:.4,si:['cuanto cuesta','precio','caro','cuanto vale','cuanto sale'],a:'No tengo precios seguros de Guatemala. Llama a la clínica y pregunta por filtros, revisión y, si hace falta, el auricular SureFit 3 talla 2H.',clinica:1},
{extra:.4,si:['garantia','factura'],a:'Pregunta en la clínica donde lo compraron. Lleven el número de serie, que está donde va la pila, y la factura.',clinica:1},
{extra:.4,si:['noche','dormir','guardar','guardo','guardarlo','donde guardo'],v:'limpiar',a:'De noche: límpialo con un paño seco, abre la tapita para que salga la humedad y guárdalo en su estuche, lejos de niños y mascotas. No es para dormir con él puesto.'},
{extra:.3,si:['suena celular oido','musica oido','suena musica','quitar musica','llamadas oido','suena celular audifono'],a:'En iPhone ve a Ajustes, Accesibilidad, Dispositivos auditivos, y apaga "Stream to Right Hearing Device". Así solo se oye el ambiente.'},
{extra:.3,si:['como hablo','hablarle','como le hablo'],a:'Háblale de frente, a un metro, despacio y sin gritar. Apaga la tele o la música.'},
{extra:.3,si:['perdio audifono','no encuentro audifono','se perdio'],a:'Busca donde se lo quita: mesa de noche, baño, cama y bolsas. Revisa también el piso y la ropa. En la app, la sección de "buscar audífonos" puede mostrar dónde se conectó por última vez, si el teléfono lo permite.'},
{extra:.4,si:['otra duda','tengo duda','tengo una pregunta','pregunta'],a:'Claro, pregúntame. Sé de limpieza, filtro, pila, app, cómo ponérselo y a dónde llevarlo.',b:['¿Cómo lo limpio?','¿Qué filtro compro?','¿Qué pila usa?','¿Cómo se pone?','¿Dónde lo llevo?']},
{extra:.4,si:['feo','distorsionado','entrecortado','se corta','ronco','suena raro','suena ruido','mucho ruido','falla a ratos','a veces funciona'],v:'limpiar',a:'Casi siempre es cera, humedad o pila gastada. Límpialo en seco, cambia la pila y revisa que el conector blanco esté al ras. Si sigue igual, puede ser el altavoz y lo revisa la clínica.',b:['¿Cómo lo limpio?','¿Cómo cambio la pila?','¿Dónde lo llevo?']},
{extra:.5,si:['cayo suelo','callo suelo','cayo piso','callo piso','se golpeo','lo piso','se callo','se cayo'],a:'Revisa que el cuerpo, el cable y la gomita estén enteros, y que la tapita cierre. Límpialo en seco, pon la pila y pruébalo con quien lo usa. Si está rajado o no suena, llévalo a la clínica.',clinica:1},
{si:['hola','buenas','buenos dias','buenas tardes','buenas noches'],a:'¡Hola! ¿Qué está pasando con el audífono?'},
{si:['gracias','muchas gracias','adios'],a:'¡Con gusto! Aquí estoy si pasa algo más.'},
{extra:.4,si:['quien eres','eres robot','eres persona','eres ia','eres claude'],a:'Soy un programa con respuestas preparadas sobre este audífono. No soy una persona, un médico ni una inteligencia artificial. Lo que escribes no sale de tu celular.'}
];

if(typeof module==='object')module.exports=D;else raiz.DATOS=D;
})(typeof window==='object'?window:this);
