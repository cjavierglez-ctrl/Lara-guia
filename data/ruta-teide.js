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
    ]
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
        es: "Hola y bienvenidos a bordo. Soy Lara, la guía de inteligencia artificial de Taxi 90 Puerto de la Cruz. Y como podréis comprobar, aquí el inteligente del equipo soy yo; Javier simplemente conduce. Gracias de parte de Javier por confiar en nosotros para esta ruta hacia el Parque Nacional del Teide. Durante el trayecto os iré contando lo que vais viendo, con información oficial, y Javier estará siempre a vuestra disposición para cualquier cosa que necesitéis. Ahora salimos de Puerto de la Cruz y subimos hacia el Teide, atravesando La Orotava. Poneos cómodos y disfrutad del viaje."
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
        es: "Estamos saliendo de Puerto de la Cruz, una ciudad con mucha historia. Os cuento algo rápido. Durante siglos fue el puerto de La Orotava, y de hecho se llamó Puerto de La Orotava. En 1651 una Real Provisión del rey Felipe IV permitió a sus vecinos nombrar a su propio alcalde, y muchos consideran esa fecha como el origen de la ciudad. En 1808 consiguió su plena autonomía y adoptó el nombre actual. A partir de los años cincuenta y sesenta, se convirtió en uno de los grandes destinos turísticos de Canarias, y hoy sigue recibiendo visitantes de todo el mundo. Y ahora, dejamos atrás la costa y ponemos rumbo a La Orotava."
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
        es: "A vuestra izquierda tenéis el Jardín Botánico, que oficialmente se llama Jardín de Aclimatación de La Orotava. Lo creó una Real Orden del rey Carlos III el 17 de agosto de 1788. La idea era muy de la época: traer plantas tropicales de América y de otros lugares lejanos, acostumbrarlas aquí gracias a este clima tan suave, y llevarlas después a la Península. El encargado fue el marqués de Villanueva del Prado, que puso en él mucho empeño y también mucho dinero de su bolsillo. Hoy tiene más de tres mil especies, sobre todo de flora exótica, y su gran estrella es un ficus gigante de raíces aéreas, plantado en el siglo diecinueve, que parece sacado de una selva. Lo cuida el Instituto Canario de Investigaciones Agrarias, que tiene aquí su banco de semillas y su herbario. Si tenéis una mañana libre durante las vacaciones, merece mucho la pena visitarlo."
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
        es: "Mirad a los lados: todas esas plantas de hojas grandes son plataneras, y estas fincas son uno de los paisajes más típicos de Canarias. El plátano llegó a las islas en el siglo quince, desde el sudeste asiático, y los barcos que hacían escala aquí camino de América lo cargaban para el viaje. El gran cambio llegó a finales del siglo diecinueve, cuando comerciantes británicos empezaron a exportarlo a Inglaterra en barcos de vapor. Tuvo tanto éxito que uno de los barrios más conocidos de Londres, junto al Támesis, se llama Canary Wharf, el muelle canario, por aquel comercio con las islas. Durante el siglo veinte fue el cultivo más importante de Canarias, y hoy lo sigue siendo: unas nueve mil hectáreas, alrededor de cuatrocientos millones de kilos al año, y Tenerife es la isla que más produce. Tiene sello europeo de Indicación Geográfica Protegida. Eso sí, no son tiempos fáciles: el calor ha recortado las últimas cosechas y la banana importada le hace mucha competencia. Y un consejo: las motitas negras de la piel no son un defecto, son la seña del auténtico plátano de Canarias. Si lo probáis, notaréis la diferencia."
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
