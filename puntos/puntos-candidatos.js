// Inventario de puntos de interés: Puerto de la Cruz → Mirador de las Narices del Teide.
// Preparado el 12-nov-2026 en el hilo «Buscar puntos de interés hasta Narices del Teide».
// NO está conectado a la app: el hilo de la app decide qué puntos integra en data/ruta-teide.js.
// Mismo formato que las paradas, con campos extra: tramo, carretera, lado, capitulo (historia),
// prioridad (principal / secundaria), verificacion y fuentes.
// texto.es es una descripción corta para Javier, NO el texto que dirá Lara.
// coords null = sin coordenada fiable: Javier la marca con el editor al pasar.
// Ya existen en la app y no se repiten: Bienvenida, Salida de Puerto, Jardín Botánico, Fincas de plataneras.
window.LARA_PUNTOS_CANDIDATOS = [
  {
    "id": "humboldt",
    "titulo": "Mirador de Humboldt",
    "tramo": "Variante este (Cuesta de la Villa)",
    "coords": [
      28.40779,
      -16.50728
    ],
    "radio": 200,
    "carretera": "Carretera La Orotava–Santa Cruz, antes de la Cuesta de la Villa (320 m)",
    "lado": "por confirmar",
    "capitulo": "Valle de Taoro guanche y su mencey; Humboldt (1799)",
    "prioridad": "principal",
    "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Mirador a 320 m con todo el valle de La Orotava: Puerto de la Cruz, La Orotava, Los Realejos y el Teide al fondo. Homenaje a Alexander von Humboldt, que visitó Tenerife en 1799; tiene escultura y placa (inaugurado en 2010)."
    },
    "fuentes": [
      "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-humboldt/",
      "http://www.medianiasdetenerife.com/ficha.cfm?id=338&titulo=Mirador+de+Humboldt",
      "https://www.laorotava.es/turismo/en/viewpoint-route/",
      "https://queverentenerife.es/miradores-de-tenerife/"
    ],
    "audio": {}
  },
  {
    "id": "casco-orotava",
    "titulo": "Casco histórico de La Orotava",
    "tramo": "La Orotava",
    "coords": [
      28.39056,
      -16.52472
    ],
    "radio": 150,
    "carretera": "Centro de la villa (no siempre se pasa)",
    "lado": "por confirmar",
    "capitulo": "Conquista y época dorada (vino); indianos",
    "prioridad": "principal",
    "verificacion": "Aproximada: centro de la villa según Wikipedia. Javier debe fijar el punto exacto con el editor",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Villa exenta desde 1648 por Felipe IV. Iglesia de la Concepción, la gran obra barroca de Canarias (actual de 1768-1788, sobre una ermita de 1516; ayudaron con dinero los emigrantes en Cuba). Casa de los Balcones, casona del siglo XVII con balcones de tea."
    },
    "fuentes": [
      "https://es.wikipedia.org/wiki/La_Orotava",
      "https://www.webtenerife.co.uk/tenerife/art-and-culture/architecture/traditional/iglesia-de-la-concepcion-la-orotava/",
      "https://www.webtenerife.co.uk/tenerife/the-island/municipalities/orotava/places-interest/casa-balcones/"
    ],
    "audio": {}
  },
  {
    "id": "pino-alto",
    "titulo": "Mirador de Pino Alto",
    "tramo": "TF-21 baja",
    "coords": null,
    "radio": 150,
    "carretera": "TF-21 km 5, desvío a La Florida (575 m)",
    "lado": "por confirmar",
    "capitulo": "Medianías: agricultura, abandono y emigración",
    "prioridad": "secundaria",
    "verificacion": "Sin coordenada en fuentes oficiales: marcarla con el editor al pasar",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Pequeño mirador sobre el valle, poco concurrido."
    },
    "fuentes": [
      "https://www.laorotava.es/turismo/en/viewpoint-route/"
    ],
    "audio": {}
  },
  {
    "id": "la-caldera",
    "titulo": "Aguamansa · Área recreativa La Caldera",
    "tramo": "TF-21 media",
    "coords": null,
    "radio": 300,
    "carretera": "Desvío en la TF-21 (km 16,2 según el Ayuntamiento; km 21,2 según otra fuente)",
    "lado": "por confirmar",
    "capitulo": "Medianías: abandono y emigración; monteverde",
    "prioridad": "principal",
    "verificacion": "Sin coordenada en fuentes oficiales y kilómetro contradictorio: marcarla con el editor al pasar",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Área recreativa pasado el barrio de Aguamansa, a unos 1.000-1.200 m, en un antiguo cráter volcánico rodeado de pinar canario y monteverde. Punto de partida de senderos."
    },
    "fuentes": [
      "https://www.laorotava.es/turismo/la-caldera-recreational-area",
      "https://www.tenerifeon.es/en/facilities/recreational-area/la-caldera"
    ],
    "audio": {}
  },
  {
    "id": "mataznos",
    "titulo": "Mirador de Mataznos",
    "tramo": "TF-21 media",
    "coords": [
      28.34978,
      -16.5254
    ],
    "radio": 200,
    "carretera": "TF-21 km 19 (1.248 m)",
    "lado": "por confirmar",
    "capitulo": "Corona Forestal: de la laurisilva al pinar",
    "prioridad": "principal",
    "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Al borde del bosque de fayas y brezos, donde empieza el pinar canario. Vista central del valle y, muchos días, del mar de nubes."
    },
    "fuentes": [
      "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-mataznos/",
      "https://www.laorotava.es/turismo/en/viewpoint-route/",
      "https://queverentenerife.es/miradores-de-tenerife/",
      "https://es.wikipedia.org/wiki/TF-21"
    ],
    "audio": {}
  },
  {
    "id": "vista-la-palma",
    "titulo": "Mirador Vista a La Palma",
    "tramo": "TF-21 media",
    "coords": null,
    "radio": 150,
    "carretera": "TF-21 km 20 (unos 1.350 m)",
    "lado": "por confirmar",
    "capitulo": "Canarias como archipiélago",
    "prioridad": "secundaria",
    "verificacion": "Sin coordenada en fuentes oficiales: marcarla con el editor",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Con buen tiempo se ve la isla de La Palma y la Caldera de Taburiente."
    },
    "fuentes": [
      "https://www.laorotava.es/turismo/en/viewpoint-route/"
    ],
    "audio": {}
  },
  {
    "id": "piedra-rosa",
    "titulo": "Mirador de la Piedra de la Rosa (Margarita de Piedra)",
    "tramo": "TF-21 alta",
    "coords": [
      28.34074,
      -16.52554
    ],
    "radio": 200,
    "carretera": "TF-21 km 22,5",
    "lado": "por confirmar",
    "capitulo": "Geología: cómo se enfría la lava",
    "prioridad": "principal",
    "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Dos miradores: uno con vistas al Teide y a La Palma, y otro con una formación volcánica con forma de rosa o margarita, a la que se llega por un paso bajo la carretera."
    },
    "fuentes": [
      "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-piedra-rosa/",
      "https://queverentenerife.es/miradores-de-tenerife/",
      "https://es.wikipedia.org/wiki/TF-21"
    ],
    "audio": {}
  },
  {
    "id": "portillo",
    "titulo": "El Portillo · Centro de Visitantes y Jardín Botánico",
    "tramo": "Parque Nacional (entrada norte)",
    "coords": [
      28.305483,
      -16.566258
    ],
    "radio": 300,
    "carretera": "TF-21 km 32,5 (la TF-21 entra en el Parque hacia el km 31,5)",
    "lado": "por confirmar",
    "capitulo": "Echeyde sagrado; Patrimonio Mundial (2007)",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Entrada al Parque Nacional. Centro de Visitantes (abre a diario de 9:00 a 16:15) y Jardín Botánico Wolfredo Wildpret, con miradores al mar de nubes y a la cara este del Teide, Montaña Blanca y La Fortaleza."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "arenas-negras",
    "titulo": "Mirador de Arenas Negras",
    "tramo": "Parque Nacional",
    "coords": [
      28.294715,
      -16.564235
    ],
    "radio": 150,
    "carretera": "TF-21 km 33,5 (100 m a pie)",
    "lado": "por confirmar",
    "capitulo": "Geología",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Volcán de Arenas Negras, al inicio de la ruta de Siete Cañadas, con la pared de la caldera de hasta 330 m."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  },
  {
    "id": "minas-san-jose",
    "titulo": "Minas de San José",
    "tramo": "Parque Nacional",
    "coords": [
      28.265783,
      -16.588747
    ],
    "radio": 250,
    "carretera": "TF-21 km 38,5 (miradores a ambos lados)",
    "lado": "miradores a los dos lados",
    "capitulo": "Usos tradicionales: extracción de piedra pómez",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Antigua explotación a cielo abierto de piedra pómez, de paisaje casi lunar. A un lado, las lavas de Montaña Rajada; al otro, el circo de Las Cañadas."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "tabonal-negro",
    "titulo": "Mirador del Tabonal Negro",
    "tramo": "Parque Nacional",
    "coords": [
      28.257688,
      -16.610749
    ],
    "radio": 200,
    "carretera": "TF-21 km 41,1",
    "lado": "por confirmar",
    "capitulo": "Guanches: la tabona de obsidiana",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Colada negra del volcán Montaña Blanca. La «tabona» era el utensilio cortante de obsidiana que usaban los guanches."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "teleferico",
    "titulo": "Base del Teide · Teleférico",
    "tramo": "Parque Nacional",
    "coords": [
      28.254743,
      -16.62575
    ],
    "radio": 250,
    "carretera": "Acceso desde la TF-21 km 42,8",
    "lado": "por confirmar",
    "capitulo": "Teide hoy: turismo y Patrimonio Mundial",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Estación base del teleférico, que sube a La Rambleta (3.555 m). Vista de Las Cañadas, de la pared de la caldera y de la fuerte pendiente del Teide."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "majua",
    "titulo": "Miradores de Majúa",
    "tramo": "Parque Nacional",
    "coords": [
      28.252738,
      -16.625553
    ],
    "radio": 200,
    "carretera": "TF-21 km 43,1-43,9 (cuatro miradores)",
    "lado": "por confirmar",
    "capitulo": "Usos tradicionales: minería de pómez",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Domo volcánico de Majúa, con huellas de la extracción de pómez; enfrente, el Teide con el teleférico. Muy cerca de la base del teleférico: mejor no activarlo a la vez."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  },
  {
    "id": "canada-blanca",
    "titulo": "Cañada Blanca · Parador y Centro de Visitantes",
    "tramo": "Parque Nacional",
    "coords": [
      28.224242,
      -16.627128
    ],
    "radio": 250,
    "carretera": "TF-21 km 46,5",
    "lado": "por confirmar",
    "capitulo": "Teide hoy: turismo y conservación",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Junto al Parador de Las Cañadas del Teide y la ermita de Nuestra Señora de las Nieves. Desde el centro de visitantes se ven el Teide, los Roques de García y Guajara."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf",
      "https://es.wikipedia.org/wiki/Parque_nacional_del_Teide"
    ],
    "audio": {}
  },
  {
    "id": "roques-garcia",
    "titulo": "Roques de García · Mirador de La Ruleta",
    "tramo": "Parque Nacional",
    "coords": [
      28.223104,
      -16.630996
    ],
    "radio": 250,
    "carretera": "TF-21 km 46,5",
    "lado": "lateral oeste de la vía",
    "capitulo": "Echeyde y geología de la caldera",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "El mirador más visitado del Parque: Roques de García, el llano de Ucanca, la pared de la caldera y el Teide con Pico Viejo detrás."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "azulejos",
    "titulo": "Mirador de Los Azulejos",
    "tramo": "Parque Nacional",
    "coords": [
      28.218556,
      -16.627898
    ],
    "radio": 150,
    "carretera": "TF-21 km 47",
    "lado": "por confirmar",
    "capitulo": "Geología: el color de las rocas",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Rocas de tonos verdosos; desde lo alto se ve el llano de Ucanca, y el panel explica la erosión por hielo y calor y el origen de su color."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "ucanca",
    "titulo": "Llano de Ucanca",
    "tramo": "Parque Nacional",
    "coords": [
      28.2111,
      -16.635076
    ],
    "radio": 300,
    "carretera": "TF-21 km 48,7 (segundo mirador en el km 49,9)",
    "lado": "por confirmar",
    "capitulo": "Geología; pastoreo en Las Cañadas",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "La mayor cañada del Parque, con el Teide, Pico Viejo, los Roques de García, Los Azulejos y el roque de La Catedral, de unos 144 m."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "zapatilla-reina",
    "titulo": "Zapatilla de la Reina",
    "tramo": "Parque Nacional",
    "coords": [
      28.210209,
      -16.657029
    ],
    "radio": 150,
    "carretera": "TF-21 km 50,5 (unos 100 m a pie)",
    "lado": "por confirmar",
    "capitulo": "Geología: erosión",
    "prioridad": "secundaria",
    "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Roque tallado por la erosión con forma de zapato de tacón."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "boca-tauce",
    "titulo": "Boca Tauce",
    "tramo": "Parque Nacional",
    "coords": [
      28.214201,
      -16.678377
    ],
    "radio": 250,
    "carretera": "TF-21 km 53, cruce con la TF-38",
    "lado": "por confirmar",
    "capitulo": "Echeyde: el edificio Teide-Pico Viejo",
    "prioridad": "principal",
    "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Cruce de la TF-21 con la TF-38. Primera vista completa del Teide y Pico Viejo con sus coladas de lava. Al lado, el museo de sitio Juan Évora (km 53,2)."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "narices-teide",
    "titulo": "Mirador de las Narices del Teide",
    "tramo": "Parque Nacional (TF-38)",
    "coords": [
      28.238366,
      -16.698286
    ],
    "radio": 300,
    "carretera": "TF-38 km 3,2",
    "lado": "por confirmar",
    "capitulo": "Volcanes históricos: la erupción de 1798",
    "prioridad": "principal",
    "verificacion": "Mapa oficial del Parque, leído de forma indirecta: confirmar en la prueba (cuadra con el mapa de Komoot del mirador)",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Bocas de la erupción de 1798 en la ladera de Pico Viejo, las «narices»: la última dentro del Parque y la más larga de la historia de Tenerife. Coladas negras y Pico Viejo de frente."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf",
      "https://www.komoot.com/pt-pt/highlight/326074"
    ],
    "audio": {}
  },
  {
    "id": "ortuno",
    "titulo": "Mirador de Ortuño",
    "tramo": "Variante TF-24",
    "coords": [
      28.40565,
      -16.42389
    ],
    "radio": 200,
    "carretera": "TF-24 pasado el km 19",
    "lado": "por confirmar",
    "capitulo": "Medianías y bosque",
    "prioridad": "secundaria",
    "verificacion": "Una sola fuente (no oficial): confirmar en la prueba",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Mirador de piedra con las primeras vistas del Parque Nacional, la costa noroeste y el mar de nubes."
    },
    "fuentes": [
      "https://queverentenerife.es/miradores-de-tenerife/"
    ],
    "audio": {}
  },
  {
    "id": "chipeque",
    "titulo": "Mirador de Chipeque (Cumbres del Norte)",
    "tramo": "Variante TF-24",
    "coords": [
      28.37395,
      -16.46392
    ],
    "radio": 200,
    "carretera": "TF-24 km 26",
    "lado": "por confirmar",
    "capitulo": "Valle de Taoro visto desde arriba",
    "prioridad": "principal",
    "verificacion": "Verificada: coincide con la UTM oficial de Turismo de Tenerife y con una segunda fuente",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Mirador sobre todo el valle de La Orotava, con el Teide y, en días claros, La Palma."
    },
    "fuentes": [
      "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-cumbres-norte-chipeque",
      "https://queverentenerife.es/miradores-de-tenerife/"
    ],
    "audio": {}
  },
  {
    "id": "ayosa",
    "titulo": "Mirador de Ayosa",
    "tramo": "Variante TF-24",
    "coords": [
      28.35611,
      -16.46814
    ],
    "radio": 150,
    "carretera": "TF-24 km 28 (unos 2.000 m)",
    "lado": "por confirmar",
    "capitulo": "Corona Forestal",
    "prioridad": "secundaria",
    "verificacion": "UTM de Turismo de Tenerife (una sola fuente)",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Mirador escondido entre pinos a unos 2.000 m."
    },
    "fuentes": [
      "https://www.webtenerife.co.uk/what-see/lookout-points/mirador-ayosa/"
    ],
    "audio": {}
  },
  {
    "id": "el-valle",
    "titulo": "Mirador de El Valle y La Tarta",
    "tramo": "Variante TF-24",
    "coords": [
      28.334916,
      -16.491314
    ],
    "radio": 250,
    "carretera": "TF-24 km 31,7-31,9",
    "lado": "por confirmar",
    "capitulo": "Geología: cómo nació el valle de La Orotava",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "El valle de La Orotava, de unos 500.000 años, y el Teide. Muy cerca, La Tarta: capas de lava y ceniza de colores, como un pastel."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf"
    ],
    "audio": {}
  },
  {
    "id": "igueque",
    "titulo": "Mirador de Igueque",
    "tramo": "Variante TF-24",
    "coords": [
      28.329849,
      -16.489655
    ],
    "radio": 150,
    "carretera": "TF-24 km 32,8",
    "lado": "por confirmar",
    "capitulo": "Corona Forestal",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Pinar del valle de La Orotava y mar de nubes del norte."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  },
  {
    "id": "montana-limon",
    "titulo": "Mirador de Montaña Limón",
    "tramo": "Variante TF-24",
    "coords": [
      28.313624,
      -16.501116
    ],
    "radio": 150,
    "carretera": "TF-24 km 35,4",
    "lado": "por confirmar",
    "capitulo": "Geología",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Pequeño valle con muchos volcanes, algunos de erupciones en fisura."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  },
  {
    "id": "izana",
    "titulo": "Observatorio del Teide (Izaña)",
    "tramo": "Variante TF-24",
    "coords": [
      28.302749,
      -16.519643
    ],
    "radio": 300,
    "carretera": "TF-24 km 37-38 (mirador Corral del Niño)",
    "lado": "por confirmar",
    "capitulo": "Canarias hoy: ciencia y cielo",
    "prioridad": "principal",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025 (mirador); observatorio en 28.3000,-16.5097 según Wikipedia",
    "automatica": true,
    "estado": "pendiente",
    "texto": {
      "es": "Torres y cúpulas del Observatorio del Teide, del Instituto de Astrofísica de Canarias, en marcha desde 1964 a 2.390 m. Desde el Corral del Niño, el Llano de El Río con volcanes de 1704 y 1705."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8",
      "https://en.wikipedia.org/wiki/Teide_Observatory"
    ],
    "audio": {}
  },
  {
    "id": "caramujo",
    "titulo": "Roque del Caramujo",
    "tramo": "Variante TF-24",
    "coords": [
      28.307172,
      -16.536475
    ],
    "radio": 150,
    "carretera": "TF-24 km 39,8 (263 m a pie, sendero adaptado)",
    "lado": "por confirmar",
    "capitulo": "Pastoreo en la cumbre",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Sendero accesible hasta el roque, con restos de cabañas de pastores y el valle de La Orotava."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  },
  {
    "id": "guamaso",
    "titulo": "Mirador Alto de Guamaso",
    "tramo": "Variante TF-24",
    "coords": [
      28.306249,
      -16.55842
    ],
    "radio": 150,
    "carretera": "TF-24 km 42,5",
    "lado": "por confirmar",
    "capitulo": "Guanches: los tagorores",
    "prioridad": "secundaria",
    "verificacion": "Oficial: mapa de miradores del Parque Nacional del Teide 2025",
    "automatica": false,
    "estado": "pendiente",
    "texto": {
      "es": "Pinar del Portillo y, a unos 290 m por sendero adaptado, tagorores: estructuras de piedra."
    },
    "fuentes": [
      "https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/",
      "https://www.google.com/maps/d/viewer?mid=1FEWwvrffEx3fylL1xE8xnDnKmLS42z8"
    ],
    "audio": {}
  }
];
