// Ruta piloto de Lara Guía: Puerto de la Cruz → La Orotava → Parque Nacional del Teide.
// Para añadir una parada: copia un bloque de "paradas", pon sus coordenadas, el radio
// (en metros) y el texto en cada idioma. Si existe un audio grabado, ponlo en "audio";
// si no, Lara lee el texto con la voz del iPad.
// OJO: las coordenadas son aproximadas y hay que confirmarlas en la prueba real.
window.LARA_RUTA = {
  id: "puerto-teide",
  nombre: "Puerto de la Cruz → Parque Nacional del Teide",
  idiomas: {
    es: "Español",
    en: "English",
    de: "Deutsch"
  },
  // Frases corteses que Lara dice (tras un tono suave) antes de cada parada automática,
  // para pedir atención sin cortar en seco la conversación. Se van alternando.
  entradas: {
    es: [
      "Perdonad que os interrumpa un momento.",
      "Si me permitís un momento, os cuento algo.",
      "Un segundito de vuestra atención, por favor.",
      "Disculpad la interrupción, merece la pena.",
      "Os robo un momento, que esto os va a gustar."
    ],
    en: ["Sorry to interrupt for a moment.", "If you'll allow me a moment, I have something to tell you.", "Just a second of your attention, please.", "Sorry for the interruption, it's worth it.", "Let me steal a moment, you're going to like this."],
    de: ["Entschuldigt, dass ich kurz unterbreche.", "Wenn ihr erlaubt, erzähle ich euch kurz etwas.", "Einen Moment eure Aufmerksamkeit, bitte.", "Entschuldigt die Unterbrechung, es lohnt sich.", "Ich stehle euch kurz einen Moment, das wird euch gefallen."]
  },
  // Trazado aproximado de la carretera (lat, lon), solo para dibujar el mapa.
  trazado: [
    [28.4140, -16.5480],
    [28.4128, -16.5415],
    [28.41144, -16.53644],
    [28.40703, -16.53031],
    [28.3975, -16.5265],
    [28.3910, -16.5240],
    [28.3800, -16.5150],
    [28.3660, -16.5080],
    [28.3570, -16.5040],
    [28.3420, -16.5110],
    [28.3300, -16.5200],
    [28.3170, -16.5420],
    [28.3045, -16.5650],
    [28.2850, -16.5900],
    [28.2700, -16.6030],
    [28.2560, -16.6150]
  ],
  paradas: [
    {
      id: "p0-bienvenida",
      titulo: "Bienvenida",
      lugar: "Puerto de la Cruz",
      // La bienvenida no salta por GPS: Javier la lanza a mano, porque no siempre sale del mismo sitio.
      automatica: false,
      coords: null,
      radio: 0,
      estado: "aprobado",
      texto: {
        es: "Hola y bienvenidos a bordo. Soy Lara, la guía de inteligencia artificial de Taxi 90 Puerto de la Cruz. Y como podréis comprobar, aquí el inteligente del equipo soy yo; Javier simplemente conduce. Gracias de parte de Javier por confiar en nosotros para esta ruta hacia el Parque Nacional del Teide. Durante el trayecto os iré contando lo que vais viendo, con información oficial, y Javier estará siempre a vuestra disposición para cualquier cosa que necesitéis. Ahora salimos de Puerto de la Cruz y subimos hacia el Teide, atravesando La Orotava. Poneos cómodos y disfrutad del viaje.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "Hello and welcome aboard. I'm Lara, the artificial intelligence guide of Taxi 90 Puerto de la Cruz. And as you'll soon see, I'm the clever one on this team; Javier just drives. Javier would like to thank you for trusting us with this trip to Teide National Park. Along the way I'll tell you about what you're seeing, using official information, and Javier is always at your service for anything you need. We're now leaving Puerto de la Cruz and heading up towards Teide, passing through La Orotava. Make yourselves comfortable and enjoy the ride.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Hallo und herzlich willkommen an Bord. Ich bin Lara, die KI-Reiseführerin von Taxi 90 Puerto de la Cruz. Und wie ihr gleich merken werdet, bin ich hier die Schlaue im Team; Javier fährt nur. Javier bedankt sich, dass ihr uns für diese Fahrt zum Teide-Nationalpark vertraut. Unterwegs erzähle ich euch mit offiziellen Informationen, was ihr gerade seht, und Javier steht euch jederzeit für alles zur Verfügung, was ihr braucht. Wir verlassen jetzt Puerto de la Cruz und fahren über La Orotava hinauf zum Teide. Macht es euch bequem und genießt die Fahrt."
      },
      audio: {}
    },
    {
      id: "p1-salida-puerto",
      titulo: "Salida de Puerto de la Cruz",
      lugar: "Puerto de la Cruz",
      automatica: true,
      // Provisional: confirmar en la prueba real.
      coords: [28.4128, -16.5415],
      radio: 300,
      estado: "aprobado",
      texto: {
        es: "Estamos saliendo de Puerto de la Cruz, una ciudad con mucha historia. Os cuento algo rápido. Durante siglos fue el puerto de La Orotava, y de hecho se llamó Puerto de La Orotava. En 1651 una Real Provisión del rey Felipe IV permitió a sus vecinos nombrar a su propio alcalde, y muchos consideran esa fecha como el origen de la ciudad. En 1808 consiguió su plena autonomía y adoptó el nombre actual. A partir de los años cincuenta y sesenta, se convirtió en uno de los grandes destinos turísticos de Canarias, y hoy sigue recibiendo visitantes de todo el mundo. Y ahora, dejamos atrás la costa y ponemos rumbo a La Orotava.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're leaving Puerto de la Cruz, a town with a lot of history. Here's a quick story. For centuries it was the port of La Orotava, and in fact it was called Puerto de La Orotava. In 1651, a Royal Provision from King Philip the Fourth allowed its residents to appoint their own mayor, and many consider that date the birth of the town. In 1808 it gained full independence and took its current name. From the nineteen fifties and sixties onwards it became one of the great tourist destinations of the Canary Islands, and today it still welcomes visitors from all over the world. And now we leave the coast behind and head for La Orotava.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir verlassen gerade Puerto de la Cruz, eine Stadt mit viel Geschichte. Kurz erzählt: Jahrhundertelang war sie der Hafen von La Orotava und hieß sogar Puerto de La Orotava. Im Jahr 1651 erlaubte eine königliche Verfügung von König Philipp dem Vierten den Bewohnern, ihren eigenen Bürgermeister zu ernennen, und viele sehen dieses Datum als Geburtsstunde der Stadt. 1808 wurde sie vollständig eigenständig und bekam ihren heutigen Namen. Ab den fünfziger und sechziger Jahren wurde sie zu einem der großen Urlaubsziele der Kanarischen Inseln, und bis heute kommen Besucher aus der ganzen Welt. Und jetzt lassen wir die Küste hinter uns und fahren Richtung La Orotava."
      },
      audio: {}
    },
    {
      id: "p-jardin-botanico",
      titulo: "Jardín Botánico",
      lugar: "Puerto de la Cruz (C/ Retama, 2)",
      automatica: true,
      // Punto indicado por Javier (28°24'41.2"N 16°32'11.2"W). Queda a la izquierda de los clientes.
      coords: [28.41144, -16.53644],
      radio: 250,
      estado: "borrador",
      texto: {
        es: "A vuestra izquierda tenéis el Jardín Botánico, que oficialmente se llama Jardín de Aclimatación de La Orotava. Lo creó una Real Orden del rey Carlos III el 17 de agosto de 1788. La idea era muy de la época: traer plantas tropicales de América y de otros lugares lejanos, acostumbrarlas aquí gracias a este clima tan suave, y llevarlas después a la Península. El encargado fue el marqués de Villanueva del Prado, que puso en él mucho empeño y también mucho dinero de su bolsillo. Hoy tiene más de tres mil especies, sobre todo de flora exótica, y su gran estrella es un ficus gigante de raíces aéreas, plantado en el siglo diecinueve, que parece sacado de una selva. Lo cuida el Instituto Canario de Investigaciones Agrarias, que tiene aquí su banco de semillas y su herbario. Si tenéis una mañana libre durante las vacaciones, merece mucho la pena visitarlo.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "On your left is the Botanical Garden, whose official name is the Acclimatisation Garden of La Orotava. It was created by a Royal Order of King Charles the Third on the seventeenth of August, 1788. The idea was very typical of the time: bring tropical plants from the Americas and other faraway places, let them get used to this mild climate, and then take them on to mainland Spain. The man in charge was the Marquis of Villanueva del Prado, who put a lot of effort into it, and a lot of his own money too. Today it has more than three thousand species, mostly exotic plants, and its great star is a giant fig tree with aerial roots, planted in the nineteenth century, that looks like it came straight out of a jungle. It is looked after by the Canary Islands Institute for Agricultural Research, which keeps its seed bank and herbarium here. If you have a free morning during your holiday, it's well worth a visit.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Zu eurer Linken liegt der Botanische Garten, offiziell Akklimatisierungsgarten von La Orotava. Gegründet wurde er durch eine königliche Anordnung von König Karl dem Dritten am siebzehnten August 1788. Die Idee war typisch für die Zeit: tropische Pflanzen aus Amerika und anderen fernen Ländern herbringen, sie in diesem milden Klima eingewöhnen und dann aufs spanische Festland bringen. Verantwortlich war der Marquis von Villanueva del Prado, der viel Mühe und auch viel eigenes Geld hineinsteckte. Heute gibt es hier mehr als dreitausend Arten, vor allem exotische Pflanzen, und der große Star ist ein riesiger Feigenbaum mit Luftwurzeln, im neunzehnten Jahrhundert gepflanzt, der aussieht wie aus dem Dschungel. Betreut wird der Garten vom Kanarischen Institut für Agrarforschung, das hier seine Samenbank und sein Herbarium hat. Wenn ihr im Urlaub einen freien Vormittag habt, lohnt sich ein Besuch sehr."
      },
      audio: {}
    },
    {
      id: "p2-plataneras",
      titulo: "Fincas de plataneras",
      lugar: "Carretera del este, antes de La Orotava",
      automatica: true,
      // Punto indicado por Javier (28°24'25.3"N 16°31'49.1"W).
      coords: [28.40703, -16.53031],
      radio: 300,
      estado: "aprobado",
      texto: {
        es: "Mirad a los lados: todas esas plantas de hojas grandes son plataneras, y estas fincas son uno de los paisajes más típicos de Canarias. El plátano llegó a las islas en el siglo quince, desde el sudeste asiático, y los barcos que hacían escala aquí camino de América lo cargaban para el viaje. El gran cambio llegó a finales del siglo diecinueve, cuando comerciantes británicos empezaron a exportarlo a Inglaterra en barcos de vapor. Tuvo tanto éxito que uno de los barrios más conocidos de Londres, junto al Támesis, se llama Canary Wharf, el muelle canario, por aquel comercio con las islas. Durante el siglo veinte fue el cultivo más importante de Canarias, y hoy lo sigue siendo: unas nueve mil hectáreas, alrededor de cuatrocientos millones de kilos al año, y Tenerife es la isla que más produce. Tiene sello europeo de Indicación Geográfica Protegida. Eso sí, no son tiempos fáciles: el calor ha recortado las últimas cosechas y la banana importada le hace mucha competencia. Y un consejo: las motitas negras de la piel no son un defecto, son la seña del auténtico plátano de Canarias. Si lo probáis, notaréis la diferencia.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "Look to both sides: all those plants with big leaves are banana plants, and these plantations are one of the most typical landscapes of the Canary Islands. The banana reached the islands in the fifteenth century, from South-East Asia, and the ships that stopped here on their way to the Americas loaded it for the voyage. The big change came at the end of the nineteenth century, when British merchants began exporting it to England on steamships. It was so successful that one of London's best-known districts, beside the Thames, is called Canary Wharf, because of that trade with the islands. Throughout the twentieth century it was the most important crop in the Canaries, and it still is today: about nine thousand hectares, around four hundred million kilos a year, and Tenerife is the island that grows the most. It carries the European Protected Geographical Indication label. Still, these are not easy times: the heat has cut recent harvests, and imported bananas are tough competition. And a tip: the little black spots on the skin are not a defect, they're the sign of a genuine Canary Island banana. If you try one, you'll notice the difference.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Schaut mal zu beiden Seiten: All diese Pflanzen mit den großen Blättern sind Bananenstauden, und diese Plantagen gehören zu den typischsten Landschaften der Kanaren. Die Banane kam im fünfzehnten Jahrhundert aus Südostasien auf die Inseln, und die Schiffe, die hier auf dem Weg nach Amerika Halt machten, nahmen sie als Proviant mit. Der große Wandel kam Ende des neunzehnten Jahrhunderts, als britische Händler sie mit Dampfschiffen nach England exportierten. Das war so erfolgreich, dass eines der bekanntesten Viertel Londons an der Themse Canary Wharf heißt, der Kanarische Kai, wegen dieses Handels mit den Inseln. Im zwanzigsten Jahrhundert war sie das wichtigste Anbauprodukt der Kanaren, und das ist sie bis heute: etwa neuntausend Hektar, rund vierhundert Millionen Kilo im Jahr, und Teneriffa ist die Insel, die am meisten erzeugt. Sie trägt das europäische Siegel der geschützten geografischen Angabe. Leicht sind die Zeiten aber nicht: Die Hitze hat die letzten Ernten geschmälert, und importierte Bananen machen ihr große Konkurrenz. Und ein Tipp: Die kleinen schwarzen Punkte auf der Schale sind kein Fehler, sondern das Erkennungszeichen der echten kanarischen Banane. Wenn ihr eine probiert, merkt ihr den Unterschied."
      },
      audio: {}
    },
    {
      id: "p3-entrada-orotava",
      titulo: "Entrada a La Orotava",
      lugar: "La Orotava",
      automatica: true,
      coords: [28.3910, -16.5240],
      radio: 400,
      estado: "pendiente",
      texto: {},
      audio: {}
    },
    {
      id: "p9-parque-nacional",
      titulo: "Parque Nacional del Teide",
      lugar: "El Portillo",
      automatica: true,
      coords: [28.305483, -16.566258],
      radio: 500,
      estado: "pendiente",
      texto: {},
      audio: {}
    }
  ]
};
