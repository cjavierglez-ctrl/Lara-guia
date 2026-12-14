// Ruta piloto de Lara Guía: Puerto de la Cruz → La Orotava → Parque Nacional del Teide.
// Para añadir una parada: copia un bloque de "paradas", pon sus coordenadas, el radio
// (en metros) y el texto en cada idioma. Si existe un audio grabado, ponlo en "audio";
// si no, Lara lee el texto con la voz del iPad.
// OJO: las coordenadas son aproximadas y hay que confirmarlas en la prueba real.
window.LARA_RUTA = {
  id: "puerto-teide",
  nombre: "Tenerife norte",
  // Modelo híbrido (aprobado por Javier, 14-dic-2026): un solo mapa de puntos para toda la isla,
  // que saltan por cercanía vaya por donde vaya el taxi. Una «ruta» es solo un nombre y un saludo
  // (una parada manual con saludo: true) que se elige al empezar el viaje.
  // Altitud aproximada de cada punto (metros), solo para dibujar el perfil de la subida.
  // Los puntos sin altitud aquí la calculan a partir de los puntos cercanos.
  altitudes: {
    "p1-salida-puerto": 40, "p-jardin-botanico": 100, "p2-plataneras": 170, "humboldt": 320,
    "p3-entrada-orotava": 330, "casco-orotava": 350, "pino-alto": 650, "la-caldera": 1200,
    "mataznos": 1400, "piedra-rosa": 1480, "pinar-pinocheras": 1750, "portillo": 2050,
    "narices-teide": 2100, "roques-garcia": 2150, "minas-san-jose": 2330, "teleferico": 2356,
    "ucanca": 2050, "boca-tauce": 2050, "izana": 2390, "el-valle": 1900, "chipeque": 1700
  },
  rutas: [
    { id: "teide", nombre: "Excursión al Teide", bienvenida: "p0-bienvenida" },
    { id: "libre", nombre: "Viaje libre (sin saludo)", bienvenida: null }
  ],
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
    [28.2560, -16.6150],
    [28.2547, -16.6257],
    [28.2231, -16.6310],
    [28.2111, -16.6351],
    [28.2102, -16.6570],
    [28.2142, -16.6784],
    [28.2384, -16.6983]
  ],
  paradas: [
    {
      id: "p0-bienvenida",
      titulo: "Bienvenida",
      lugar: "Puerto de la Cruz",
      // La bienvenida no salta por GPS: Javier la lanza a mano, porque no siempre sale del mismo sitio.
      // saludo: solo aparece en la lista cuando su ruta es la elegida.
      saludo: true,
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
      estado: "aprobado",
      texto: {
        es: "Entramos en La Orotava. Y aquí empieza otro capítulo de nuestra historia: el de la conquista y el vino. La conquista de Tenerife por la Corona de Castilla terminó en 1496, y pocos años después, en 1502, las tierras y el agua de este valle, el más fértil de la isla, se repartieron entre los hidalgos, los parientes del conquistador y los que habían prestado dinero para la guerra. Primero plantaron caña de azúcar, con ingenios dirigidos por portugueses venidos de Madeira. Pero en la segunda mitad del siglo dieciséis la viña le ganó el terreno, y en el diecisiete La Orotava se convirtió en el gran centro del vino de Canarias. Su malvasía se bebía en Inglaterra, Holanda, Alemania y América, y salía por el puerto que acabamos de dejar atrás. Con aquella riqueza crecieron familias muy poderosas, que formaron un círculo cerrado conocido como las Doce Casas, y levantaron casonas con el escudo de su linaje en la fachada. La Villa llegó a tener tanto peso que en 1648 el rey Felipe IV la separó de La Laguna, de la que dependía. Por eso hoy es la única Villa Exenta de Canarias, y aquí todo el mundo la llama, simplemente, la Villa.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're now entering La Orotava. And here another chapter of our history begins: the chapter of conquest and wine. The conquest of Tenerife by the Crown of Castile ended in 1496, and a few years later, in 1502, the land and water of this valley, the most fertile on the island, were shared out among the noblemen, the conqueror's relatives and those who had lent money for the war. At first they planted sugar cane, with sugar mills run by Portuguese who came from Madeira. But in the second half of the sixteenth century the vineyards took over, and in the seventeenth century La Orotava became the great centre of Canary Island wine. Its malmsey was drunk in England, Holland, Germany and the Americas, and it was shipped from the port we've just left behind. With all that wealth, some very powerful families grew up, forming a closed circle known as the Twelve Houses, and they built grand mansions with their family coat of arms on the front. The town became so important that in 1648 King Philip the Fourth separated it from La Laguna, which it had depended on. That's why today it is the only Villa Exenta, the only independent royal town, in the Canary Islands, and everyone here simply calls it the Villa.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir fahren jetzt nach La Orotava hinein. Und hier beginnt ein neues Kapitel unserer Geschichte: das der Eroberung und des Weins. Die Eroberung Teneriffas durch die Krone von Kastilien endete 1496, und wenige Jahre später, im Jahr 1502, wurden Land und Wasser dieses Tals, des fruchtbarsten der Insel, unter den Adligen, den Verwandten des Eroberers und denen verteilt, die Geld für den Krieg geliehen hatten. Zuerst pflanzte man Zuckerrohr an, mit Zuckermühlen, die von Portugiesen aus Madeira geführt wurden. Doch in der zweiten Hälfte des sechzehnten Jahrhunderts setzte sich der Weinbau durch, und im siebzehnten Jahrhundert wurde La Orotava zum großen Zentrum des kanarischen Weins. Sein Malvasier wurde in England, Holland, Deutschland und Amerika getrunken und über den Hafen verschifft, den wir gerade hinter uns gelassen haben. Mit diesem Reichtum wuchsen sehr mächtige Familien heran, die einen geschlossenen Kreis bildeten, bekannt als die Zwölf Häuser, und sie bauten herrschaftliche Häuser mit ihrem Familienwappen an der Fassade. Die Stadt wurde so bedeutend, dass König Philipp der Vierte sie 1648 von La Laguna trennte, von dem sie bis dahin abhing. Deshalb ist sie heute die einzige Villa Exenta, also die einzige freie königliche Stadt der Kanaren, und alle hier nennen sie einfach die Villa."
      },
      audio: {}
    },
    // ---- Puntos del inventario (12-nov-2026): sin texto todavía. Lara no dice nada hasta que tengan texto.es ----
    {
      "id": "casco-orotava",
      "titulo": "Casco histórico de La Orotava",
      "lugar": "La Orotava",
      "automatica": true,
      "coords": [
        28.39056,
        -16.52472
      ],
      "radio": 150,
      "estado": "aprobado",
      "nota": "Villa exenta desde 1648 por Felipe IV. Iglesia de la Concepción, la gran obra barroca de Canarias (actual de 1768-1788, sobre una ermita de 1516; ayudaron con dinero los emigrantes en Cuba). Casa de los Balcones, casona del siglo XVII con balcones de tea.",
      "tramo": "La Orotava",
      "carretera": "Centro de la villa (no siempre se pasa)",
      "lado": "por confirmar",
      "capitulo": "Conquista y época dorada (vino); indianos",
      "prioridad": "principal",
      "verificacion": "Aproximada: centro de la villa según Wikipedia. Javier debe fijar el punto exacto con el editor",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://es.wikipedia.org/wiki/La_Orotava",
        "https://www.webtenerife.co.uk/tenerife/art-and-culture/architecture/traditional/iglesia-de-la-concepcion-la-orotava/",
        "https://www.webtenerife.co.uk/tenerife/the-island/municipalities/orotava/places-interest/casa-balcones/"
      ],
      "texto": {
        es: "Estamos en el casco histórico de La Orotava, que se conserva casi entero. Fijaos en las casas: muchas llevan el escudo de piedra de la familia que las construyó, y lucen balcones de madera de tea, que es el corazón resinoso de los pinos canarios viejos, tan duro que ni la carcoma puede con él. La más famosa es la Casa de los Balcones, del siglo diecisiete, con un patio canario precioso; hoy es un centro de artesanía que se puede visitar. Y la iglesia de la cúpula y las dos torres es la de la Concepción, con una de las fachadas barrocas más bonitas de Canarias, y es Monumento Nacional desde 1948. La iglesia anterior quedó muy dañada por los terremotos de 1704 y 1705, y la actual se levantó entre 1768 y 1788. Para pagarla, el rey dio permiso para vender en Venezuela cientos de toneladas de vino y aguardiente de la isla sin pagar impuestos. Así que, en cierto modo, esta iglesia está hecha de vino.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're in the historic centre of La Orotava, which has been preserved almost completely. Take a look at the houses: many of them bear the stone coat of arms of the family who built them, and they have balconies made of tea wood, the resin-rich heartwood of old Canary Island pines, so hard that not even woodworm can damage it. The most famous is the House of the Balconies, from the seventeenth century, with a beautiful Canarian courtyard; today it's a craft centre you can visit. And the church with the dome and the two towers is the Church of the Conception, with one of the most beautiful baroque façades in the Canary Islands; it has been a National Monument since 1948. The earlier church was badly damaged by the earthquakes of 1704 and 1705, and the present one was built between 1768 and 1788. To pay for it, the king gave permission to sell hundreds of tons of the island's wine and brandy in Venezuela without paying taxes. So, in a way, this church is made of wine.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind in der Altstadt von La Orotava, die fast vollständig erhalten ist. Schaut euch die Häuser an: Viele tragen das steinerne Wappen der Familie, die sie gebaut hat, und haben Balkone aus Teaholz, dem harzreichen Kernholz alter kanarischer Kiefern, so hart, dass ihm nicht einmal der Holzwurm etwas anhaben kann. Das berühmteste ist das Haus der Balkone aus dem siebzehnten Jahrhundert, mit einem wunderschönen kanarischen Innenhof; heute ist es ein Kunsthandwerkszentrum, das man besichtigen kann. Und die Kirche mit der Kuppel und den zwei Türmen ist die Kirche der Empfängnis, mit einer der schönsten Barockfassaden der Kanaren; seit 1948 ist sie Nationaldenkmal. Die frühere Kirche wurde durch die Erdbeben von 1704 und 1705 schwer beschädigt, und die heutige wurde zwischen 1768 und 1788 errichtet. Um sie zu bezahlen, erlaubte der König, Hunderte Tonnen Wein und Branntwein der Insel steuerfrei in Venezuela zu verkaufen. Man könnte also sagen: Diese Kirche ist aus Wein gebaut."
      },
      "audio": {}
    },
    {
      "id": "pino-alto",
      "titulo": "Mirador de Pino Alto",
      "lugar": "TF-21 baja",
      "automatica": true,
      "coords": null,
      "radio": 150,
      "estado": "aprobado",
      "nota": "Pequeño mirador sobre el valle, poco concurrido.",
      "tramo": "TF-21 baja",
      "carretera": "TF-21 km 5, desvío a La Florida (575 m)",
      "lado": "por confirmar",
      "capitulo": "Medianías: agricultura, abandono y emigración",
      "prioridad": "secundaria",
      "verificacion": "Sin coordenada en fuentes oficiales: marcarla con el editor al pasar",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.laorotava.es/turismo/en/viewpoint-route/"
      ],
      "texto": {
        es: "Estamos en las medianías, la franja de montaña que queda entre la costa y el bosque, más o menos entre los quinientos y los mil doscientos metros. Fijaos en las huertas pequeñas, en pendiente, donde siempre se han sembrado papas, millo y algo de viña. Durante siglos aquí vivieron familias campesinas con muy poca tierra, y cuando llegaba una crisis, a muchos solo les quedaba una salida: emigrar. A finales del siglo diecinueve, cuando los tintes artificiales hundieron el negocio de la cochinilla, se fueron a Cuba, donde un jornal valía muchas veces más que aquí. En aquellos años, cuatro de cada cinco emigrantes que salían de Canarias iban a Cuba. Después, con el hambre de la posguerra, el destino fue Venezuela. Entre 1948 y 1951, miles de canarios cruzaron el Atlántico a escondidas, en veleros como el Telémaco, que llegó con ciento setenta y una personas a bordo. Y en los años cincuenta se marcharon más de sesenta mil. Por eso aquí a Venezuela la llamamos, con cariño, la octava isla. Casi todas las familias canarias tienen a alguien que se fue. Muchos volvieron e invirtieron aquí lo ahorrado, y en los últimos años ha pasado al revés: hijos y nietos de aquellos emigrantes han venido desde Venezuela a vivir en las islas. Hoy muchas de estas huertas se van quedando sin nadie que las trabaje.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're now in the medianías, the mountain belt between the coast and the forest, roughly between five hundred and twelve hundred metres. Look at the small, sloping vegetable plots, where people have always grown potatoes, maize and a few vines. For centuries, farming families with very little land lived here, and whenever a crisis came, many had only one way out: to emigrate. At the end of the nineteenth century, when artificial dyes ruined the cochineal trade, they left for Cuba, where a day's wage was worth many times more than here. In those years, four out of every five emigrants leaving the Canary Islands went to Cuba. Later, with the hunger of the post-war years, the destination was Venezuela. Between 1948 and 1951, thousands of Canary Islanders secretly crossed the Atlantic on sailing boats like the Telémaco, which arrived with one hundred and seventy-one people on board. And in the nineteen fifties more than sixty thousand left. That's why we affectionately call Venezuela the eighth island. Almost every Canarian family has someone who left. Many came back and invested their savings here, and in recent years it has happened the other way round: the children and grandchildren of those emigrants have come from Venezuela to live on the islands. Today, many of these plots are slowly being left with nobody to work them.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind jetzt in den Medianías, dem Berggürtel zwischen der Küste und dem Wald, ungefähr zwischen fünfhundert und zwölfhundert Metern. Schaut euch die kleinen Felder am Hang an, auf denen man schon immer Kartoffeln, Mais und etwas Wein angebaut hat. Jahrhundertelang lebten hier Bauernfamilien mit sehr wenig Land, und wenn eine Krise kam, blieb vielen nur ein Ausweg: auswandern. Ende des neunzehnten Jahrhunderts, als künstliche Farbstoffe das Geschäft mit der Cochenille zerstörten, gingen sie nach Kuba, wo ein Tageslohn ein Vielfaches von dem hier wert war. In jenen Jahren gingen vier von fünf Auswanderern, die die Kanaren verließen, nach Kuba. Später, mit dem Hunger der Nachkriegszeit, war Venezuela das Ziel. Zwischen 1948 und 1951 überquerten Tausende Kanarier heimlich den Atlantik, auf Segelschiffen wie der Telémaco, die mit einhunderteinundsiebzig Menschen an Bord ankam. Und in den fünfziger Jahren gingen mehr als sechzigtausend. Deshalb nennen wir Venezuela hier liebevoll die achte Insel. Fast jede kanarische Familie hat jemanden, der fortgegangen ist. Viele kamen zurück und investierten hier ihr Erspartes, und in den letzten Jahren ist es umgekehrt: Kinder und Enkel jener Auswanderer sind aus Venezuela gekommen, um auf den Inseln zu leben. Heute bleiben viele dieser Felder nach und nach ohne jemanden, der sie bewirtschaftet."
      },
      "audio": {}
    },
    {
      "id": "la-caldera",
      "titulo": "Aguamansa · Área recreativa La Caldera",
      "lugar": "TF-21 media",
      "automatica": true,
      "coords": null,
      "radio": 300,
      "estado": "aprobado",
      "nota": "Área recreativa pasado el barrio de Aguamansa, a unos 1.000-1.200 m, en un antiguo cráter volcánico rodeado de pinar canario y monteverde. Punto de partida de senderos.",
      "tramo": "TF-21 media",
      "carretera": "Desvío en la TF-21 (km 16,2 según el Ayuntamiento; km 21,2 según otra fuente)",
      "lado": "por confirmar",
      "capitulo": "Medianías: abandono y emigración; monteverde",
      "prioridad": "principal",
      "verificacion": "Sin coordenada en fuentes oficiales y kilómetro contradictorio: marcarla con el editor al pasar",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.laorotava.es/turismo/la-caldera-recreational-area",
        "https://www.tenerifeon.es/en/facilities/recreational-area/la-caldera"
      ],
      "texto": {
        es: "Estamos subiendo por Aguamansa, a unos mil metros de altura. Fijaos en el bosque: aquí se mezcla el pino canario con el monteverde, también llamado laurisilva, porque las hojas de muchos de sus árboles se parecen a las del laurel. Es una auténtica reliquia: hace millones de años, selvas como esta cubrían las orillas del Mediterráneo, pero los cambios del clima las borraron del continente, y solo sobrevivieron en islas atlánticas como estas. Su secreto son las nubes: la niebla que traen los alisios se engancha en los árboles y les da casi tanta agua como la propia lluvia. Antes de la conquista castellana, estos montes pertenecían a Taoro. Los guanches, los primeros habitantes de Tenerife, tenían la isla dividida en nueve territorios llamados menceyatos, y cada uno lo gobernaba un mencey, algo así como un rey o el jefe de esa comarca. Taoro ocupaba todo este valle, y era el más rico y poderoso de todos. Cada verano, sus pastores subían con los rebaños desde la costa hasta las cumbres del Teide buscando pastos, y bajaban otra vez con el frío. Hoy este monte forma parte del Parque Natural de la Corona Forestal, el mayor espacio protegido de Canarias, que ocupa casi la cuarta parte de Tenerife.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're now climbing through Aguamansa, at about a thousand metres above sea level. Take a look at the forest: here the Canary Island pine mixes with the monteverde, also called laurel forest, because the leaves of many of its trees look like those of the bay laurel. It's a true relic: millions of years ago, forests like this covered the shores of the Mediterranean, but climate change wiped them out on the mainland, and they only survived on Atlantic islands like these. Their secret is the clouds: the mist brought by the trade winds catches on the trees and gives them almost as much water as the rain itself. Before the Castilian conquest, these hills belonged to Taoro. The Guanches, the first inhabitants of Tenerife, had divided the island into nine territories called menceyatos, and each one was ruled by a mencey, something like a king or the chief of that area. Taoro covered this whole valley, and it was the richest and most powerful of them all. Every summer, its shepherds drove their flocks up from the coast to the high slopes of Teide in search of pasture, and came back down again when the cold set in. Today this forest is part of the Corona Forestal Natural Park, the largest protected area in the Canary Islands, covering almost a quarter of Tenerife.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir fahren jetzt durch Aguamansa hinauf, auf etwa tausend Metern Höhe. Schaut euch den Wald an: Hier mischt sich die Kanarische Kiefer mit dem Monteverde, auch Lorbeerwald genannt, weil die Blätter vieler seiner Bäume denen des Lorbeers ähneln. Er ist ein echtes Relikt: Vor Millionen von Jahren bedeckten solche Wälder die Ufer des Mittelmeers, doch Klimaveränderungen ließen sie auf dem Festland verschwinden, und nur auf atlantischen Inseln wie diesen haben sie überlebt. Ihr Geheimnis sind die Wolken: Der Nebel, den die Passatwinde bringen, bleibt in den Bäumen hängen und gibt ihnen fast so viel Wasser wie der Regen selbst. Vor der kastilischen Eroberung gehörten diese Berge zu Taoro. Die Guanchen, die ersten Bewohner Teneriffas, hatten die Insel in neun Gebiete geteilt, die Menceyatos, und jedes wurde von einem Mencey regiert, so etwas wie ein König oder das Oberhaupt dieser Gegend. Taoro umfasste dieses ganze Tal und war das reichste und mächtigste von allen. Jeden Sommer trieben seine Hirten die Herden von der Küste bis hinauf zu den Höhen des Teide, auf der Suche nach Weiden, und kehrten mit der Kälte wieder zurück. Heute gehört dieser Wald zum Naturpark Corona Forestal, dem größten Schutzgebiet der Kanaren, der fast ein Viertel Teneriffas einnimmt."
      },
      "audio": {}
    },
    {
      "id": "mataznos",
      "titulo": "Mirador de Mataznos",
      "lugar": "TF-21 media",
      "automatica": true,
      "coords": [
        28.34978,
        -16.5254
      ],
      "radio": 200,
      "estado": "aprobado",
      "nota": "Al borde del bosque de fayas y brezos, donde empieza el pinar canario. Vista central del valle y, muchos días, del mar de nubes.",
      "tramo": "TF-21 media",
      "carretera": "TF-21 km 19 (1.248 m)",
      "lado": "por confirmar",
      "capitulo": "Corona Forestal: de la laurisilva al pinar",
      "prioridad": "principal",
      "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-mataznos/",
        "https://www.laorotava.es/turismo/en/viewpoint-route/",
        "https://queverentenerife.es/miradores-de-tenerife/",
        "https://es.wikipedia.org/wiki/TF-21"
      ],
      "texto": {
        es: "Estamos en el Mirador de Mataznos. Aquí termina la ladera de fayas y brezos y empieza el reino del pino canario, un árbol que solo crece de forma natural en estas islas. Es un auténtico superviviente: tiene una corteza muy gruesa, y cuando un incendio le quema todas las hojas, al año siguiente vuelve a brotar. Lo hemos comprobado hace muy poco. En agosto de 2023, un gran incendio forestal quemó más de doce mil hectáreas de Tenerife y llegó hasta los montes de La Orotava. Y el pino canario ha vuelto a brotar con fuerza. Aun así, los científicos calculan que el bosque tardará entre treinta y cuarenta años en recuperarse del todo. Y si hoy hay mar de nubes, lo veréis ahí abajo, cubriendo el valle.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're at the Mataznos viewpoint. Here the slope of faya and tree heath comes to an end, and the kingdom of the Canary Island pine begins, a tree that only grows naturally on these islands. It's a true survivor: it has very thick bark, and when a fire burns all its needles, it sprouts again the following year. We've seen that very recently. In August 2023, a huge forest fire burned more than twelve thousand hectares of Tenerife and reached the hills of La Orotava. And the Canary pine has sprouted back strongly. Even so, scientists estimate that the forest will take between thirty and forty years to recover completely. And if there's a sea of clouds today, you'll see it down there, covering the valley.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind am Aussichtspunkt Mataznos. Hier endet der Hang mit Gagelbäumen und Baumheide, und das Reich der Kanarischen Kiefer beginnt, eines Baumes, der von Natur aus nur auf diesen Inseln wächst. Sie ist eine echte Überlebenskünstlerin: Sie hat eine sehr dicke Rinde, und wenn ein Feuer alle ihre Nadeln verbrennt, treibt sie im nächsten Jahr wieder aus. Das haben wir erst vor kurzem erlebt. Im August 2023 verbrannte ein großer Waldbrand mehr als zwölftausend Hektar auf Teneriffa und erreichte die Berge von La Orotava. Und die Kanarische Kiefer hat kräftig wieder ausgetrieben. Trotzdem schätzen Wissenschaftler, dass sich der Wald erst in dreißig bis vierzig Jahren ganz erholt haben wird. Und wenn heute ein Wolkenmeer da ist, seht ihr es dort unten, wie es das Tal bedeckt."
      },
      "audio": {}
    },
    {
      "id": "pinar-pinocheras",
      "titulo": "El pinar y su gente",
      "lugar": "TF-21 alta (pinar, entre Mataznos y El Portillo)",
      "automatica": true,
      "coords": null,
      "radio": 300,
      "estado": "aprobado",
      "nota": "Punto nuevo (14-dic-2026): historia del pinar (tea, brea, talas, repoblación) y las pinocheras. Márcalo con el editor en el pinar, entre Mataznos y El Portillo.",
      "tramo": "TF-21 alta",
      "capitulo": "Medianías: el monte y su gente",
      "prioridad": "principal",
      "verificacion": "Sin coordenada: Javier la marca con el editor",
      "ubicacionDudosa": true,
      "fuentes": [
        "Registro de fuentes: sección «El pinar y su gente»"
      ],
      "texto": {
        es: "Todo este pinar que veis tiene mucha historia, y no siempre estuvo así. Desde la conquista, los montes de Tenerife lo dieron todo. La madera de tea, el corazón del pino, casi incorruptible, sostuvo los techos de casas e iglesias, los lagares del vino y los barcos. Con la resina se hacía brea para sellar las juntas de las naves, y en la isla quedan todavía casi doscientos hornos donde se fabricaba. También se taló para dar leña a los ingenios de azúcar, para hacer carbón y para abrir tierras de cultivo. Tanto, que en 1699 las autoridades de la isla prohibieron hacer brea, y a mediados del siglo veinte el monte estaba muy castigado. A partir de los años cuarenta se replantó árbol a árbol, ladera a ladera, y gran parte del pinar que veis hoy nació de aquellas repoblaciones. Del monte vivían además muchas familias. Las pinocheras, muchas veces mujeres y niñas desde los diez años, subían de madrugada a recoger la pinocha, la hoja seca del pino, y bajaban con sacos de cuarenta o cincuenta kilos al hombro. Servía de cama para el ganado, de abono para las viñas y para embalar plátanos y tomates. Por eso, para la gente de aquí, el monte no es solo un paisaje: es el que nos dio casa, trabajo y sustento. Por eso lo respetamos tanto, y os pedimos que nos ayudéis a cuidarlo.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "All this pine forest you can see has a long history, and it wasn't always like this. Since the conquest, the forests of Tenerife gave everything. Tea wood, the heart of the pine, almost impossible to rot, held up the roofs of houses and churches, the wine presses and the ships. The resin was used to make pitch to seal the seams of ships, and there are still almost two hundred kilns on the island where it was made. Trees were also cut down to fuel the sugar mills, to make charcoal and to clear land for farming. So much so that in 1699 the island authorities banned making pitch, and by the middle of the twentieth century the forest was badly damaged. From the nineteen forties onwards it was replanted tree by tree, slope by slope, and much of the pine forest you see today grew from those replantings. Many families also made their living from the forest. The pinocheras, often women and girls from the age of ten, climbed up before dawn to gather pinocha, the dry pine needles, and came back down carrying sacks of forty or fifty kilos on their shoulders. It was used as bedding for livestock, as fertiliser for the vineyards and for packing bananas and tomatoes. That's why, for the people here, the forest isn't just a landscape: it's what gave us our homes, our work and our livelihood. That's why we respect it so much, and we ask you to help us look after it.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Dieser ganze Kiefernwald, den ihr seht, hat viel Geschichte, und er sah nicht immer so aus. Seit der Eroberung haben die Wälder Teneriffas alles gegeben. Das Teaholz, das Herz der Kiefer, fast unverwüstlich, trug die Dächer von Häusern und Kirchen, die Weinpressen und die Schiffe. Aus dem Harz machte man Teer, um die Fugen der Schiffe abzudichten, und auf der Insel gibt es noch fast zweihundert Öfen, in denen er hergestellt wurde. Man holzte auch ab, um Brennholz für die Zuckermühlen zu haben, um Holzkohle zu machen und um Ackerland zu gewinnen. So sehr, dass die Inselbehörden 1699 die Teerherstellung verboten, und Mitte des zwanzigsten Jahrhunderts war der Wald stark geschädigt. Ab den vierziger Jahren wurde er Baum für Baum, Hang für Hang wieder aufgeforstet, und ein großer Teil des Kiefernwalds, den ihr heute seht, ist aus diesen Aufforstungen entstanden. Außerdem lebten viele Familien vom Wald. Die Pinocheras, oft Frauen und Mädchen ab zehn Jahren, stiegen im Morgengrauen hinauf, um die Pinocha zu sammeln, die trockenen Kiefernnadeln, und kamen mit Säcken von vierzig oder fünfzig Kilo auf den Schultern wieder herunter. Sie dienten als Einstreu für das Vieh, als Dünger für die Weinberge und zum Verpacken von Bananen und Tomaten. Deshalb ist der Wald für die Menschen hier nicht nur eine Landschaft: Er hat uns Haus, Arbeit und Lebensunterhalt gegeben. Deshalb respektieren wir ihn so sehr, und wir bitten euch, uns zu helfen, ihn zu schützen."
      },
      "audio": {}
    },
    {
      "id": "vista-la-palma",
      "titulo": "Mirador Vista a La Palma",
      "lugar": "TF-21 media",
      "automatica": false,
      "coords": null,
      "radio": 150,
      "estado": "pendiente",
      "nota": "Con buen tiempo se ve la isla de La Palma y la Caldera de Taburiente.",
      "tramo": "TF-21 media",
      "carretera": "TF-21 km 20 (unos 1.350 m)",
      "lado": "por confirmar",
      "capitulo": "Canarias como archipiélago",
      "prioridad": "secundaria",
      "verificacion": "Sin coordenada en fuentes oficiales: marcarla con el editor",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.laorotava.es/turismo/en/viewpoint-route/"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "piedra-rosa",
      "titulo": "Mirador de la Piedra de la Rosa (Margarita de Piedra)",
      "lugar": "TF-21 alta",
      "automatica": true,
      "coords": [
        28.34074,
        -16.52554
      ],
      "radio": 200,
      "estado": "aprobado",
      "nota": "Dos miradores: uno con vistas al Teide y a La Palma, y otro con una formación volcánica con forma de rosa o margarita, a la que se llega por un paso bajo la carretera.",
      "tramo": "TF-21 alta",
      "carretera": "TF-21 km 22,5",
      "lado": "por confirmar",
      "capitulo": "Geología: cómo se enfría la lava",
      "prioridad": "principal",
      "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-piedra-rosa/",
        "https://queverentenerife.es/miradores-de-tenerife/",
        "https://es.wikipedia.org/wiki/TF-21"
      ],
      "texto": {
        es: "Estamos en el Mirador de la Piedra de la Rosa, a casi mil quinientos metros. Desde aquí, en los días claros, se ven el Teide y, al fondo, la isla de La Palma. Pero la joya está al otro lado de la carretera, pasando por un pasadizo por debajo: la Margarita de Piedra. Son columnas de roca volcánica que se abren en círculo, como los pétalos de una flor. ¿Cómo se forma algo así? Hace unos treinta mil años, una colada de lava bajó encajada por un antiguo barranco. Al enfriarse desde fuera hacia dentro, la lava encogió y se fue rompiendo en columnas, todas apuntando hacia el centro, como los radios de una rueda. Con el tiempo, el agua de las lluvias excavó el barranco y dejó al aire este corte, como si alguien hubiera rebanado la colada para enseñarnos su interior. Es de esas cosas que, si no sabes que están ahí, pasas de largo sin verlas.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're at the Piedra de la Rosa viewpoint, almost fifteen hundred metres up. From here, on clear days, you can see Teide and, in the distance, the island of La Palma. But the real gem is on the other side of the road, through a small underpass: the Stone Daisy, the Margarita de Piedra. It's a set of volcanic rock columns that open out in a circle, like the petals of a flower. How does something like this form? About thirty thousand years ago, a lava flow ran down an old ravine. As it cooled from the outside in, the lava shrank and cracked into columns, all pointing towards the centre, like the spokes of a wheel. Over time, rainwater carved out the ravine and exposed this cross-section, as if someone had sliced through the lava flow to show us what's inside. It's one of those things that, if you don't know it's there, you drive right past without seeing it.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind am Aussichtspunkt Piedra de la Rosa, auf fast fünfzehnhundert Metern. Von hier aus sieht man an klaren Tagen den Teide und in der Ferne die Insel La Palma. Aber das eigentliche Juwel liegt auf der anderen Straßenseite, durch eine kleine Unterführung: die Steinerne Margerite, die Margarita de Piedra. Das sind Säulen aus vulkanischem Gestein, die sich kreisförmig öffnen wie die Blütenblätter einer Blume. Wie entsteht so etwas? Vor etwa dreißigtausend Jahren floss ein Lavastrom durch eine alte Schlucht. Als die Lava von außen nach innen abkühlte, zog sie sich zusammen und zerbrach in Säulen, die alle zur Mitte zeigen, wie die Speichen eines Rades. Mit der Zeit hat das Regenwasser die Schlucht ausgewaschen und diesen Querschnitt freigelegt, als hätte jemand den Lavastrom aufgeschnitten, um uns sein Inneres zu zeigen. Es ist eines dieser Dinge, an denen man vorbeifährt, ohne sie zu sehen, wenn man nicht weiß, dass sie da sind."
      },
      "audio": {}
    },
    {
      "id": "portillo",
      "titulo": "El Portillo · Centro de Visitantes y Jardín Botánico",
      "lugar": "Parque Nacional (entrada norte)",
      "automatica": true,
      "coords": [
        28.305483,
        -16.566258
      ],
      "radio": 300,
      "estado": "aprobado",
      "nota": "Entrada al Parque Nacional. Centro de Visitantes (abre a diario de 9:00 a 16:15) y Jardín Botánico Wolfredo Wildpret, con miradores al mar de nubes y a la cara este del Teide, Montaña Blanca y La Fortaleza.",
      "tramo": "Parque Nacional (entrada norte)",
      "carretera": "TF-21 km 32,5 (la TF-21 entra en el Parque hacia el km 31,5)",
      "lado": "por confirmar",
      "capitulo": "Echeyde sagrado; Patrimonio Mundial (2007)",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {
        es: "Entramos en el Parque Nacional del Teide. Aquí, en El Portillo, hay un centro de visitantes y un jardín botánico con la mayoría de las plantas de la cumbre. Y delante tenéis al gran protagonista: el Teide, con tres mil setecientos dieciocho metros, el pico más alto de España. Los guanches lo llamaban Echeyde, y para ellos era la morada de Guayota, el espíritu del mal. Cuenta la leyenda que Guayota raptó al Sol, Magec, y lo encerró dentro del volcán, hasta que Achamán, el dios del cielo, lo venció, liberó al Sol y tapó la boca del volcán con el último cono, el Pan de Azúcar, que es la punta que veis arriba. Curiosamente, la leyenda coincide con la última gran erupción del pico: en agosto de 1492, desde las carabelas de Colón vieron llamaradas en esta montaña. Cada verano, pastores de toda la isla se reunían aquí arriba con sus rebaños. El parque se creó en 1954, en 2007 la UNESCO lo declaró Patrimonio Mundial, y hoy es el parque nacional más visitado de España.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're now entering Teide National Park. Here at El Portillo there's a visitor centre and a botanical garden with most of the plants of the summit. And in front of you is the star of the show: Teide, three thousand seven hundred and eighteen metres high, the highest peak in Spain. The Guanches called it Echeyde, and for them it was the home of Guayota, the spirit of evil. Legend has it that Guayota kidnapped the Sun, Magec, and locked it inside the volcano, until Achamán, the god of the sky, defeated him, freed the Sun and sealed the mouth of the volcano with the last cone, the Pan de Azúcar, the sugarloaf, which is the tip you can see up there. Curiously, the legend matches the peak's last great eruption: in August 1492, from Columbus's ships, sailors saw flames on this mountain. Every summer, shepherds from all over the island met up here with their flocks. The park was created in 1954, in 2007 UNESCO declared it a World Heritage Site, and today it is the most visited national park in Spain.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir fahren jetzt in den Teide-Nationalpark hinein. Hier in El Portillo gibt es ein Besucherzentrum und einen botanischen Garten mit den meisten Pflanzen des Hochgebirges. Und vor euch steht der große Star: der Teide, dreitausendsiebenhundertachtzehn Meter hoch, der höchste Berg Spaniens. Die Guanchen nannten ihn Echeyde, und für sie war er die Wohnstätte von Guayota, dem Geist des Bösen. Der Legende nach entführte Guayota die Sonne, Magec, und sperrte sie im Vulkan ein, bis Achamán, der Gott des Himmels, ihn besiegte, die Sonne befreite und den Schlund des Vulkans mit dem letzten Kegel verschloss, dem Pan de Azúcar, dem Zuckerhut, der Spitze, die ihr dort oben seht. Interessanterweise passt die Legende zum letzten großen Ausbruch des Gipfels: Im August 1492 sahen Seeleute von den Schiffen des Kolumbus aus Flammen an diesem Berg. Jeden Sommer trafen sich hier oben Hirten aus der ganzen Insel mit ihren Herden. Der Park wurde 1954 gegründet, 2007 erklärte ihn die UNESCO zum Welterbe, und heute ist er der meistbesuchte Nationalpark Spaniens."
      },
      "audio": {}
    },
    {
      "id": "arenas-negras",
      "titulo": "Mirador de Arenas Negras",
      "lugar": "Parque Nacional",
      "automatica": false,
      "coords": [
        28.294715,
        -16.564235
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Volcán de Arenas Negras, al inicio de la ruta de Siete Cañadas, con la pared de la caldera de hasta 330 m.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 33,5 (100 m a pie)",
      "lado": "por confirmar",
      "capitulo": "Geología",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "minas-san-jose",
      "titulo": "Minas de San José",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.265783,
        -16.588747
      ],
      "radio": 250,
      "estado": "aprobado",
      "nota": "Antigua explotación a cielo abierto de piedra pómez, de paisaje casi lunar. A un lado, las lavas de Montaña Rajada; al otro, el circo de Las Cañadas.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 38,5 (miradores a ambos lados)",
      "lado": "miradores a los dos lados",
      "capitulo": "Usos tradicionales: extracción de piedra pómez",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {
        es: "Estamos pasando por las Minas de San José. Este paisaje claro, casi lunar, no es del todo natural: aquí se sacaba piedra pómez a cielo abierto. La piedra pómez es una roca volcánica que nace en las erupciones más explosivas: la lava sale tan cargada de gas que, al enfriarse de golpe, queda llena de agujeritos, como una esponja de piedra. Por eso pesa tan poco que muchas veces flota en el agua. Se ha usado para hacer cemento, bloques y hormigón ligero para la construcción, en la agricultura y la jardinería, para filtrar el agua, y molida, en jabones y pastas de dientes. Seguro que alguna vez habéis usado una para la piel de los pies, y con ella también se desgastan los vaqueros para que parezcan usados. Pero no solo se sacaba pómez: durante siglos, Las Cañadas fueron un lugar de trabajo. Los neveros subían a por nieve y hielo y lo bajaban a la costa en grandes cestos, con sal para que aguantara; los arrieros cruzaban con sus mulas por el Camino de Chasna, entre el norte y el sur de la isla; y en primavera se subían las colmenas, algo que todavía se hace hoy. Con el Parque Nacional todo cambió: el pastoreo se prohibió en 1954, y la extracción de pómez y arena, en 1981. Solo sigue viva una costumbre: de aquí arriba se bajan tierras de colores para las famosas alfombras del Corpus de La Orotava.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're passing the Minas de San José, the San José mines. This pale, almost lunar landscape isn't entirely natural: pumice stone was quarried here in the open air. Pumice is a volcanic rock born in the most explosive eruptions: the lava comes out so full of gas that, when it cools suddenly, it is left full of tiny holes, like a stone sponge. That's why it is so light that it often floats on water. It has been used to make cement, blocks and lightweight concrete for building, in farming and gardening, to filter water and, ground up, in soaps and toothpastes. I'm sure you've used one at some point for the skin on your feet, and it's also used to wear down jeans so they look old. But it wasn't only pumice: for centuries, Las Cañadas were a place of work. The snow gatherers came up for snow and ice and carried it down to the coast in big baskets, with salt to make it last; muleteers crossed with their mules along the Camino de Chasna, between the north and south of the island; and in spring the beehives were brought up, something that is still done today. With the National Park everything changed: grazing was banned in 1954, and the extraction of pumice and sand in 1981. Only one custom lives on: coloured earth is still taken down from up here for the famous Corpus Christi carpets of La Orotava.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir kommen an den Minas de San José vorbei, den Minen von San José. Diese helle, fast mondartige Landschaft ist nicht ganz natürlich: Hier wurde im Tagebau Bimsstein abgebaut. Bimsstein ist ein vulkanisches Gestein, das bei den explosivsten Ausbrüchen entsteht: Die Lava kommt so voller Gas heraus, dass sie beim plötzlichen Abkühlen voller winziger Löcher bleibt, wie ein Schwamm aus Stein. Deshalb ist er so leicht, dass er oft auf dem Wasser schwimmt. Man hat ihn für Zement, Bausteine und Leichtbeton verwendet, in der Landwirtschaft und im Gartenbau, zum Filtern von Wasser und, gemahlen, in Seifen und Zahnpasta. Bestimmt habt ihr schon einmal einen für die Haut an den Füßen benutzt, und damit werden auch Jeans abgerieben, damit sie getragen aussehen. Aber nicht nur Bims wurde abgebaut: Jahrhundertelang waren Las Cañadas ein Arbeitsort. Die Schneesammler stiegen hinauf, um Schnee und Eis zu holen, und trugen es in großen Körben, mit Salz, damit es hielt, zur Küste hinunter; Maultiertreiber zogen mit ihren Tieren über den Camino de Chasna zwischen dem Norden und dem Süden der Insel; und im Frühling brachte man die Bienenstöcke herauf, was man bis heute tut. Mit dem Nationalpark änderte sich alles: Die Weidewirtschaft wurde 1954 verboten, der Abbau von Bims und Sand 1981. Nur ein Brauch lebt weiter: Von hier oben holt man farbige Erde für die berühmten Fronleichnamsteppiche von La Orotava."
      },
      "audio": {}
    },
    {
      "id": "tabonal-negro",
      "titulo": "Mirador del Tabonal Negro",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.257688,
        -16.610749
      ],
      "radio": 200,
      "estado": "pendiente",
      "nota": "Colada negra del volcán Montaña Blanca. La «tabona» era el utensilio cortante de obsidiana que usaban los guanches.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 41,1",
      "lado": "por confirmar",
      "capitulo": "Guanches: la tabona de obsidiana",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "teleferico",
      "titulo": "Base del Teide · Teleférico",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.254743,
        -16.62575
      ],
      "radio": 250,
      "estado": "aprobado",
      "nota": "Estación base del teleférico, que sube a La Rambleta (3.555 m). Vista de Las Cañadas, de la pared de la caldera y de la fuerte pendiente del Teide.",
      "tramo": "Parque Nacional",
      "carretera": "Acceso desde la TF-21 km 42,8",
      "lado": "por confirmar",
      "capitulo": "Teide hoy: turismo y Patrimonio Mundial",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {
        es: "Aquí está la estación base del teleférico del Teide. Se inauguró en el verano de 1971, y en casi dos kilómetros y medio de cable sube unos mil doscientos metros, hasta los tres mil quinientos cincuenta y cinco, casi en el punto más alto de España. Arriba, en La Rambleta, en los días claros se ve toda la caldera y, a lo lejos, otras islas como Gran Canaria. Un consejo importante: el billete del teleférico no da permiso para subir al pico. Para llegar hasta el cráter por el último tramo, el sendero Telesforo Bravo, hace falta un permiso del Parque Nacional, que se pide por internet, y conviene hacerlo con tiempo. El sendero lleva el nombre de Telesforo Bravo, el gran geólogo canario que explicó cómo se formó todo este paisaje.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "Here is the base station of the Teide cable car. It opened in the summer of 1971, and along almost two and a half kilometres of cable it climbs about twelve hundred metres, up to three thousand five hundred and fifty-five, almost at the highest point in Spain. At the top, at La Rambleta, on clear days you can see the whole caldera and, in the distance, other islands such as Gran Canaria. An important tip: the cable car ticket does not give you permission to climb to the peak. To reach the crater along the last stretch, the Telesforo Bravo trail, you need a permit from the National Park, which you apply for online, and it's best to do it well in advance. The trail is named after Telesforo Bravo, the great Canarian geologist who explained how this whole landscape was formed.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Hier ist die Talstation der Teide-Seilbahn. Sie wurde im Sommer 1971 eröffnet und überwindet auf fast zweieinhalb Kilometern Seil rund zwölfhundert Höhenmeter, bis auf dreitausendfünfhundertfünfundfünfzig Meter, fast am höchsten Punkt Spaniens. Oben, in La Rambleta, sieht man an klaren Tagen die ganze Caldera und in der Ferne andere Inseln wie Gran Canaria. Ein wichtiger Tipp: Das Seilbahnticket berechtigt nicht zum Aufstieg auf den Gipfel. Um auf dem letzten Stück, dem Telesforo-Bravo-Weg, bis zum Krater zu gelangen, braucht man eine Genehmigung des Nationalparks, die man im Internet beantragt, am besten rechtzeitig. Der Weg trägt den Namen von Telesforo Bravo, dem großen kanarischen Geologen, der erklärt hat, wie diese ganze Landschaft entstanden ist."
      },
      "audio": {}
    },
    {
      "id": "majua",
      "titulo": "Miradores de Majúa",
      "lugar": "Parque Nacional",
      "automatica": false,
      "coords": [
        28.252738,
        -16.625553
      ],
      "radio": 200,
      "estado": "pendiente",
      "nota": "Domo volcánico de Majúa, con huellas de la extracción de pómez; enfrente, el Teide con el teleférico. Muy cerca de la base del teleférico: mejor no activarlo a la vez.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 43,1-43,9 (cuatro miradores)",
      "lado": "por confirmar",
      "capitulo": "Usos tradicionales: minería de pómez",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "canada-blanca",
      "titulo": "Cañada Blanca · Parador y Centro de Visitantes",
      "lugar": "Parque Nacional",
      "automatica": false,
      "coords": [
        28.224242,
        -16.627128
      ],
      "radio": 250,
      "estado": "pendiente",
      "nota": "Junto al Parador de Las Cañadas del Teide y la ermita de Nuestra Señora de las Nieves. Desde el centro de visitantes se ven el Teide, los Roques de García y Guajara.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 46,5",
      "lado": "por confirmar",
      "capitulo": "Teide hoy: turismo y conservación",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf",
        "https://es.wikipedia.org/wiki/Parque_nacional_del_Teide"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "roques-garcia",
      "titulo": "Roques de García · Mirador de La Ruleta",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.223104,
        -16.630996
      ],
      "radio": 250,
      "estado": "aprobado",
      "nota": "El mirador más visitado del Parque: Roques de García, el llano de Ucanca, la pared de la caldera y el Teide con Pico Viejo detrás.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 46,5",
      "lado": "lateral oeste de la vía",
      "capitulo": "Echeyde y geología de la caldera",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {
        es: "Estamos en los Roques de García, el mirador más visitado del Parque Nacional. Esas rocas de formas tan raras son lo que queda de un volcán mucho más antiguo que el Teide. Hace cientos de miles de años, una parte enorme de aquel volcán se deslizó hacia el norte, y dejó este gran hueco que llamamos la caldera de Las Cañadas, de unos dieciséis kilómetros de diámetro. Fue el mismo deslizamiento que abrió el valle de La Orotava. Los roques resistieron, y el hielo, el agua y el viento los han ido tallando hasta dejarlos así. El más famoso es el Roque Cinchado, el que parece más estrecho por abajo que por arriba, todo un símbolo del parque. La gran llanura amarilla es el llano de Ucanca, la cañada más grande del parque, donde en invierno a veces se forman pequeñas lagunas. Y al fondo, el Teide y, a su lado, Pico Viejo, que en realidad forman un mismo volcán.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We're at the Roques de García, the most visited viewpoint in the National Park. Those strangely shaped rocks are what's left of a volcano much older than Teide. Hundreds of thousands of years ago, a huge part of that volcano slid away to the north, leaving this great hollow we call the Las Cañadas caldera, about sixteen kilometres across. It was the same landslide that opened up the Orotava Valley. The rocks held out, and ice, water and wind have been carving them ever since, leaving them like this. The most famous is the Roque Cinchado, the one that looks narrower at the bottom than at the top, a true symbol of the park. The great yellow plain is the Llano de Ucanca, the largest plain in the park, where small lagoons sometimes form in winter. And in the background, Teide and, beside it, Pico Viejo, which are in fact one and the same volcano.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind an den Roques de García, dem meistbesuchten Aussichtspunkt des Nationalparks. Diese seltsam geformten Felsen sind die Überreste eines Vulkans, der viel älter ist als der Teide. Vor Hunderttausenden von Jahren rutschte ein riesiger Teil dieses Vulkans nach Norden ab und hinterließ diese große Senke, die wir die Caldera de Las Cañadas nennen, mit etwa sechzehn Kilometern Durchmesser. Es war derselbe Erdrutsch, der das Orotava-Tal geöffnet hat. Die Felsen hielten stand, und Eis, Wasser und Wind haben sie seitdem so geformt. Der berühmteste ist der Roque Cinchado, der unten schmaler aussieht als oben, ein echtes Symbol des Parks. Die große gelbe Ebene ist der Llano de Ucanca, die größte Ebene des Parks, wo sich im Winter manchmal kleine Lagunen bilden. Und im Hintergrund der Teide und daneben der Pico Viejo, die eigentlich ein und derselbe Vulkan sind."
      },
      "audio": {}
    },
    {
      "id": "azulejos",
      "titulo": "Mirador de Los Azulejos",
      "lugar": "Parque Nacional",
      "automatica": false,
      "coords": [
        28.218556,
        -16.627898
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Rocas de tonos verdosos; desde lo alto se ve el llano de Ucanca, y el panel explica la erosión por hielo y calor y el origen de su color.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 47",
      "lado": "por confirmar",
      "capitulo": "Geología: el color de las rocas",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "ucanca",
      "titulo": "Llano de Ucanca",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.2111,
        -16.635076
      ],
      "radio": 300,
      "estado": "pendiente",
      "nota": "La mayor cañada del Parque, con el Teide, Pico Viejo, los Roques de García, Los Azulejos y el roque de La Catedral, de unos 144 m.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 48,7 (segundo mirador en el km 49,9)",
      "lado": "por confirmar",
      "capitulo": "Geología; pastoreo en Las Cañadas",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "zapatilla-reina",
      "titulo": "Zapatilla de la Reina",
      "lugar": "Parque Nacional",
      "automatica": false,
      "coords": [
        28.210209,
        -16.657029
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Roque tallado por la erosión con forma de zapato de tacón.",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 50,5 (unos 100 m a pie)",
      "lado": "por confirmar",
      "capitulo": "Geología: erosión",
      "prioridad": "secundaria",
      "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "boca-tauce",
      "titulo": "Boca Tauce",
      "lugar": "Parque Nacional",
      "automatica": true,
      "coords": [
        28.214201,
        -16.678377
      ],
      "radio": 250,
      "estado": "pendiente",
      "nota": "Cruce de la TF-21 con la TF-38. Primera vista completa del Teide y Pico Viejo con sus coladas de lava. Al lado, el museo de sitio Juan Évora (km 53,2).",
      "tramo": "Parque Nacional",
      "carretera": "TF-21 km 53, cruce con la TF-38",
      "lado": "por confirmar",
      "capitulo": "Echeyde: el edificio Teide-Pico Viejo",
      "prioridad": "principal",
      "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "narices-teide",
      "titulo": "Mirador de las Narices del Teide",
      "lugar": "Parque Nacional (TF-38)",
      "automatica": true,
      "coords": [
        28.238366,
        -16.698286
      ],
      "radio": 300,
      "estado": "aprobado",
      "nota": "Bocas de la erupción de 1798 en la ladera de Pico Viejo, las «narices»: la última dentro del Parque y la más larga de la historia de Tenerife. Coladas negras y Pico Viejo de frente.",
      "tramo": "Parque Nacional (TF-38)",
      "carretera": "TF-38 km 3,2",
      "lado": "por confirmar",
      "capitulo": "Volcanes históricos: la erupción de 1798",
      "prioridad": "principal",
      "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba (cuadra con el mapa de Komoot del mirador)",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf",
        "https://www.komoot.com/pt-pt/highlight/326074"
      ],
      "texto": {
        es: "Hemos llegado al Mirador de las Narices del Teide. Delante tenéis Pico Viejo, el compañero del Teide, con un cráter de unos ochocientos metros de ancho. ¿Veis en su ladera esas bocas oscuras y esos ríos de lava negra? Son las Narices del Teide, y las abrió la erupción de 1798, la más larga que se recuerda en Tenerife. El 9 de junio de aquel año, tras un fuerte estampido, se abrió una grieta de más de un kilómetro, con más de diez bocas en fila, y estuvo echando lava unos tres meses: unos doce millones de metros cúbicos. Fue la última erupción dentro del Parque Nacional. Pero la isla no está dormida: la última erupción de Tenerife fue la del Chinyero, en 1909. Y desde este mirador, en los días claros, se ven además La Gomera, La Palma y El Hierro.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "We've arrived at the Narices del Teide viewpoint, the Nostrils of Teide. In front of you is Pico Viejo, Teide's companion, with a crater about eight hundred metres wide. Can you see those dark vents and those rivers of black lava on its slope? Those are the Nostrils of Teide, and they were opened by the eruption of 1798, the longest ever recorded on Tenerife. On the ninth of June that year, after a loud bang, a fissure more than a kilometre long opened up, with more than ten vents in a row, and it kept pouring out lava for about three months: some twelve million cubic metres. It was the last eruption inside the National Park. But the island isn't asleep: the last eruption on Tenerife was Chinyero, in 1909. And from this viewpoint, on clear days, you can also see La Gomera, La Palma and El Hierro.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Wir sind am Aussichtspunkt Narices del Teide angekommen, den Nasenlöchern des Teide. Vor euch liegt der Pico Viejo, der Begleiter des Teide, mit einem Krater von etwa achthundert Metern Breite. Seht ihr an seinem Hang diese dunklen Schlote und diese Flüsse aus schwarzer Lava? Das sind die Nasenlöcher des Teide, und sie wurden durch den Ausbruch von 1798 geöffnet, den längsten, der auf Teneriffa bekannt ist. Am neunten Juni jenes Jahres öffnete sich nach einem lauten Knall eine Spalte von mehr als einem Kilometer, mit mehr als zehn Schloten in einer Reihe, und sie spuckte etwa drei Monate lang Lava: rund zwölf Millionen Kubikmeter. Es war der letzte Ausbruch innerhalb des Nationalparks. Aber die Insel schläft nicht: Der letzte Ausbruch auf Teneriffa war der des Chinyero im Jahr 1909. Und von diesem Aussichtspunkt aus sieht man an klaren Tagen außerdem La Gomera, La Palma und El Hierro."
      },
      "audio": {}
    },
    {
      "id": "humboldt",
      "titulo": "Mirador de Humboldt",
      "lugar": "Variante este (Cuesta de la Villa)",
      "automatica": true,
      "coords": [
        28.40779,
        -16.50728
      ],
      "radio": 200,
      "estado": "aprobado",
      "nota": "Mirador a 320 m con todo el valle de La Orotava: Puerto de la Cruz, La Orotava, Los Realejos y el Teide al fondo. Homenaje a Alexander von Humboldt, que visitó Tenerife en 1799; tiene escultura y placa (inaugurado en 2010).",
      "tramo": "Variante este (Cuesta de la Villa)",
      "carretera": "Carretera La Orotava–Santa Cruz, antes de la Cuesta de la Villa (320 m)",
      "lado": "por confirmar",
      "capitulo": "Valle de Taoro guanche y su mencey; Humboldt (1799)",
      "prioridad": "principal",
      "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-humboldt/",
        "http://www.medianiasdetenerife.com/ficha.cfm?id=338&titulo=Mirador+de+Humboldt",
        "https://www.laorotava.es/turismo/en/viewpoint-route/",
        "https://queverentenerife.es/miradores-de-tenerife/"
      ],
      "texto": {
        es: "Desde aquí se ve todo el valle de La Orotava: Puerto de la Cruz, La Orotava, Los Realejos y, al fondo, el Teide. El mirador lleva el nombre de Alexander von Humboldt, el gran naturalista alemán, que pasó por Tenerife en 1799 y quedó fascinado con este valle. Pero mucho antes de que llegaran los europeos, este valle tenía otro nombre: Taoro. Los guanches, los primeros habitantes de Tenerife, dividían la isla en nueve territorios, los menceyatos, y cada uno lo gobernaba un mencey, que vendría a ser lo que hoy llamaríamos un rey o el jefe de esa comarca. Taoro era el más rico y poderoso de todos, e iba desde Los Realejos hasta Santa Úrsula, La Matanza y La Victoria. Su mencey más famoso fue Bencomo, nacido en este valle, que encabezó la resistencia guanche contra las tropas castellanas de Alonso Fernández de Lugo. Bencomo murió en la batalla de Aguere. Después, el último jefe de Taoro, Bentor, se quitó la vida tras ser derrotado, y con él terminó la conquista de Tenerife y de todas las Canarias. Más de quinientos años después, Bencomo sigue siendo para muchos canarios un símbolo de orgullo.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "From here you can see the whole Orotava Valley: Puerto de la Cruz, La Orotava, Los Realejos and, in the background, Teide. The viewpoint is named after Alexander von Humboldt, the great German naturalist, who passed through Tenerife in 1799 and was fascinated by this valley. But long before the Europeans arrived, this valley had another name: Taoro. The Guanches, the first inhabitants of Tenerife, divided the island into nine territories, the menceyatos, and each one was ruled by a mencey, something like what we would call a king or the chief of that area today. Taoro was the richest and most powerful of them all, stretching from Los Realejos to Santa Úrsula, La Matanza and La Victoria. Its most famous mencey was Bencomo, born in this valley, who led the Guanche resistance against the Castilian troops of Alonso Fernández de Lugo. Bencomo died in the battle of Aguere. Afterwards, the last chief of Taoro, Bentor, took his own life after being defeated, and with him the conquest of Tenerife and of all the Canary Islands came to an end. More than five hundred years later, Bencomo is still a symbol of pride for many Canary Islanders.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Von hier aus seht ihr das ganze Orotava-Tal: Puerto de la Cruz, La Orotava, Los Realejos und im Hintergrund den Teide. Der Aussichtspunkt trägt den Namen von Alexander von Humboldt, dem großen deutschen Naturforscher, der 1799 auf Teneriffa war und von diesem Tal begeistert war. Doch lange bevor die Europäer kamen, hatte dieses Tal einen anderen Namen: Taoro. Die Guanchen, die ersten Bewohner Teneriffas, teilten die Insel in neun Gebiete, die Menceyatos, und jedes wurde von einem Mencey regiert, so etwas wie ein König oder das Oberhaupt dieser Gegend. Taoro war das reichste und mächtigste von allen und reichte von Los Realejos bis Santa Úrsula, La Matanza und La Victoria. Sein berühmtester Mencey war Bencomo, in diesem Tal geboren, der den Widerstand der Guanchen gegen die kastilischen Truppen von Alonso Fernández de Lugo anführte. Bencomo starb in der Schlacht von Aguere. Danach nahm sich der letzte Anführer von Taoro, Bentor, nach seiner Niederlage das Leben, und mit ihm endete die Eroberung Teneriffas und aller Kanarischen Inseln. Mehr als fünfhundert Jahre später ist Bencomo für viele Kanarier immer noch ein Symbol des Stolzes."
      },
      "audio": {}
    },
    {
      "id": "ortuno",
      "titulo": "Mirador de Ortuño",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.40565,
        -16.42389
      ],
      "radio": 200,
      "estado": "pendiente",
      "nota": "Mirador de piedra con las primeras vistas del Parque Nacional, la costa noroeste y el mar de nubes.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 pasado el km 19",
      "lado": "por confirmar",
      "capitulo": "Medianías y bosque",
      "prioridad": "secundaria",
      "verificacion": "Una sola fuente (no oficial): confirmar en la prueba",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://queverentenerife.es/miradores-de-tenerife/"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "chipeque",
      "titulo": "Mirador de Chipeque (Cumbres del Norte)",
      "lugar": "Variante TF-24",
      "automatica": true,
      "coords": [
        28.37395,
        -16.46392
      ],
      "radio": 200,
      "estado": "pendiente",
      "nota": "Mirador sobre todo el valle de La Orotava, con el Teide y, en días claros, La Palma.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 26",
      "lado": "por confirmar",
      "capitulo": "Valle de Taoro visto desde arriba",
      "prioridad": "principal",
      "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-cumbres-norte-chipeque",
        "https://queverentenerife.es/miradores-de-tenerife/"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "ayosa",
      "titulo": "Mirador de Ayosa",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.35611,
        -16.46814
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Mirador escondido entre pinos a unos 2.000 m.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 28 (unos 2.000 m)",
      "lado": "por confirmar",
      "capitulo": "Corona Forestal",
      "prioridad": "secundaria",
      "verificacion": "UTM de Turismo de Tenerife (una sola fuente)",
      "ubicacionDudosa": true,
      "fuentes": [
        "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-ayosa/"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "el-valle",
      "titulo": "Mirador de El Valle y La Tarta",
      "lugar": "Variante TF-24",
      "automatica": true,
      "coords": [
        28.334916,
        -16.491314
      ],
      "radio": 250,
      "estado": "pendiente",
      "nota": "El valle de La Orotava, de unos 500.000 años, y el Teide. Muy cerca, La Tarta: capas de lava y ceniza de colores, como un pastel.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 31,7-31,9",
      "lado": "por confirmar",
      "capitulo": "Geología: cómo nació el valle de La Orotava",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "igueque",
      "titulo": "Mirador de Igueque",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.329849,
        -16.489655
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Pinar del valle de La Orotava y mar de nubes del norte.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 32,8",
      "lado": "por confirmar",
      "capitulo": "Corona Forestal",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "montana-limon",
      "titulo": "Mirador de Montaña Limón",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.313624,
        -16.501116
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Pequeño valle con muchos volcanes, algunos de erupciones en fisura.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 35,4",
      "lado": "por confirmar",
      "capitulo": "Geología",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "izana",
      "titulo": "Observatorio del Teide (Izaña)",
      "lugar": "Variante TF-24",
      "automatica": true,
      "coords": [
        28.302749,
        -16.519643
      ],
      "radio": 300,
      "estado": "pendiente",
      "nota": "Torres y cúpulas del Observatorio del Teide, del Instituto de Astrofísica de Canarias, en marcha desde 1964 a 2.390 m. Desde el Corral del Niño, el Llano de El Río con volcanes de 1704 y 1705.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 37-38 (mirador Corral del Niño)",
      "lado": "por confirmar",
      "capitulo": "Canarias hoy: ciencia y cielo",
      "prioridad": "principal",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025 (mirador); observatorio en 28.3000,-16.5097 según Wikipedia",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
        "https://en.wikipedia.org/wiki/Teide_Observatory"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "caramujo",
      "titulo": "Roque del Caramujo",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.307172,
        -16.536475
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Sendero accesible hasta el roque, con restos de cabañas de pastores y el valle de La Orotava.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 39,8 (263 m a pie, sendero adaptado)",
      "lado": "por confirmar",
      "capitulo": "Pastoreo en la cumbre",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    {
      "id": "guamaso",
      "titulo": "Mirador Alto de Guamaso",
      "lugar": "Variante TF-24",
      "automatica": false,
      "coords": [
        28.306249,
        -16.55842
      ],
      "radio": 150,
      "estado": "pendiente",
      "nota": "Pinar del Portillo y, a unos 290 m por sendero adaptado, tagorores: estructuras de piedra.",
      "tramo": "Variante TF-24",
      "carretera": "TF-24 km 42,5",
      "lado": "por confirmar",
      "capitulo": "Guanches: los tagorores",
      "prioridad": "secundaria",
      "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
      "ubicacionDudosa": false,
      "fuentes": [
        "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
        "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
      ],
      "texto": {},
      "audio": {}
    },
    // Despedida: se lanza a mano al final, como la bienvenida.
    {
      "id": "despedida",
      "titulo": "Despedida",
      "lugar": "Al final del viaje",
      "automatica": false,
      "coords": null,
      "radio": 0,
      "estado": "aprobado",
      "nota": "Se lanza a mano al terminar el recorrido, como la bienvenida.",
      "texto": {
        es: "Y con esto llegamos al final de nuestro recorrido. Desde la costa hasta casi tocar el cielo, hemos intentado contaros no solo lo que se ve, sino quiénes somos los canarios: un pueblo que ha vivido del mar y del monte, que ha emigrado y ha vuelto, y que ha aprendido a vivir al lado de un volcán. Gracias por acompañarnos. Javier y yo esperamos que os llevéis un pedacito de Tenerife en el corazón.",
        // Traducción automática: pendiente de revisar por Javier.
        en: "And with this, we come to the end of our trip. From the coast to almost touching the sky, we've tried to tell you not only about what you can see, but about who we Canary Islanders are: a people who have lived from the sea and the mountains, who have emigrated and come back, and who have learned to live beside a volcano. Thank you for coming with us. Javier and I hope you take a little piece of Tenerife home in your hearts.",
        // Traducción automática: pendiente de revisar por Javier.
        de: "Und damit sind wir am Ende unserer Fahrt angekommen. Von der Küste bis fast an den Himmel haben wir versucht, euch nicht nur zu erzählen, was man sieht, sondern auch, wer wir Kanarier sind: ein Volk, das vom Meer und vom Berg gelebt hat, das ausgewandert und zurückgekehrt ist und gelernt hat, neben einem Vulkan zu leben. Danke, dass ihr uns begleitet habt. Javier und ich hoffen, dass ihr ein kleines Stück Teneriffa im Herzen mitnehmt."
      },
      "audio": {}
    }
  ]
};
