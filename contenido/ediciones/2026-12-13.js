/*
  El Pulso Publicitario · edición N.º 347 · 13 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 347,
  fechaISO: "2026-12-13",
  fecha: "Domingo 13 de diciembre 2026",
  fechaCorta: "13 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Unilever mueve su plata pa’ los creadores y aquí salen creadores promoviendo casinos sin permiso. Creadores sí, pero con reglas claras.",
    largo: "Esta semana Unilever arrancó la revisión de su cuenta global de medios con el ojo puesto en datos e influencers: lo social ya es 35 % de su inversión en medios y su red de creadores pasó de 75,000 a más de 500,000. En el Reino Unido, los jóvenes de 18 a 24 buscan regalos más en TikTok que en Google. Pero aquí en el patio, N Investiga encontró 49 figuras públicas y creadores promoviendo casinos en línea sin permiso, y Juegos de Azar ya notificó a 24. El consejo: si tu cliente va a poner más dinero en creadores en 2027, que lo haga con contrato, con lista de lo que no se promociona y con alguien de data mirando los números.",
    corto: "Más creadores en el plan 2027, sí, pero con contrato, lista de lo prohibido y medición de verdad.",
    porDep: {
      medios: "Unilever va a pedir a las agencias experiencia en datos e influencers. Prepara un caso tuyo de creadores con resultados medidos antes de que te lo pidan.",
      creatividad: "BBH no inventó diálogos: usó respuestas reales. Cuando el tema es serio, el dato textual pega más que cualquier guion.",
      planning: "Los jóvenes buscan regalos en TikTok antes que en Google. Revisa dónde busca tu audiencia antes de repartir el presupuesto de temporada.",
      data: "La gente quiere desaparecer de los buscadores. Revisa qué datos personales guarda tu cliente y cuánto tiempo los guarda.",
      content: "Meta quiere que su IA le lleve las redes al pequeño negocio. Prueba qué hace bien y qué no antes de que tus clientes te pregunten.",
      rd: "El caso de los casinos en línea es una alerta pa’ to’ el que contrata creadores. Revisa a quién más promociona tu influencer antes de firmar."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Unilever abre la revisión de su cuenta global de medios · Google prueba anuncios pa’ la gente que todavía está mirando" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "BBH USA pone en boca de padres lo que los chatbots les dicen a los niños · Cracker Barrel le llena la media a mamá" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "En el Reino Unido, los jóvenes buscan regalos en TikTok antes que en Google · Las compras con agentes de IA todavía no arrancan" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "55 % de los estadounidenses pagaría por desaparecer de los buscadores · Canadá investiga a una financiera por pagar reseñas con tarjetas de regalo" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Muse for Small Business suma conectores, pero Muse se frena · YouTube prueba niveles de cinco minutos en los en vivo" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Influencers y casinos en línea sin permiso · Cierra el Festival Presidente · Arajet va por 3 millones de pasajeros · Las tarjetas de crédito se frenan · La Policía prohíbe aguinaldos con tarima en la calle" }
  },

  notas: [
    {
      id: "unilever", dep: "medios", peso: "principal",
      etiquetas: ["Pitch", "Unilever", "Creadores"],
      titular: "Unilever abre la revisión de su cuenta global de medios, y esta vez pesan los datos y los influencers",
      corto: "Unilever pone a concursar su cuenta global de medios",
      cuerpo: "Unilever lanzó una revisión global de su cuenta de medios pa’ 2027, según Ad Age, citado por B&T. El proceso va en etapa temprana: ya salieron las solicitudes de información (RFI) y se espera que inviten a todos los holdings. Unilever va a mirar la experiencia de las agencias en datos e influencers. Hoy WPP Media maneja la mayor parte de la planificación y compra global, con Omnicom, Havas y Dentsu en algunos mercados. Lo social ya es 35 % de su inversión en medios, y su red de creadores pasó de 75,000 en 2024 a más de 500,000 en noviembre de 2026. La revisión anterior fue en 2024, según Campaign.",
      cifras: [
        { v: "35 %", t: "de la inversión de medios de Unilever ya va a lo social" },
        { v: "500,000+", t: "creadores en su red en noviembre de 2026, frente a 75,000 en 2024" },
        { v: "2024", t: "año de la revisión anterior de su cuenta de medios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Uno de los anunciantes más grandes del mundo está diciendo qué le va a pedir a su agencia de medios: datos y creadores, no solo compra de TV. Lo que pide Unilever hoy es lo que van a pedir mañana las multinacionales de consumo masivo que operan aquí.",
      hacer: "Esta semana, arma una lámina con un caso de creadores de la agencia que tenga resultados medidos (alcance, costo y venta) y tenla lista pa’ la próxima licitación de un cliente de consumo masivo.",
      fuentes: [
        { nombre: "B&T", url: "https://www.bandt.com.au/unilever-to-launch-a-global-media-pitch-in-2027/" },
        { nombre: "Campaign", url: "https://www.campaignlive.com/article/unilever-launches-global-media-review/1977502" }
      ]
    },
    {
      id: "googledescubrir", dep: "medios", peso: "secundaria",
      etiquetas: ["Search", "Google", "IA"],
      titular: "Google prueba anuncios de búsqueda pa’ la gente que todavía está mirando, no comprando",
      corto: "Google prueba anuncios pa’l que solo está mirando",
      cuerpo: "Nick Fox, vicepresidente sénior de conocimiento e información de Google, contó el 7 de diciembre en Fortune Brainstorm AI que Google arrancó hace un par de semanas una prueba de anuncios pa’ las búsquedas tempranas, cuando la gente está explorando. «Nunca hemos tenido un producto de anuncios en búsqueda al nivel del descubrimiento», dijo. Google no ha publicado formato, país ni precio. Según PPC Land, los ingresos de Search de Alphabet crecieron apenas US$79 millones entre el segundo y el tercer trimestre de 2026.",
      cifras: [
        { v: "US$79M", t: "crecimiento de los ingresos de Search entre el 2T y el 3T de 2026" },
        { v: "7 dic", t: "día en que Nick Fox contó la prueba" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si Google empieza a vender la parte de arriba del embudo en búsqueda, el presupuesto de búsqueda deja de ser solo pa’ cerrar ventas y empieza a competir con video y social por el descubrimiento.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/tf1-bids-eur1-9bn-for-m6-as-google-tests-search-ads-for-people-just-browsing/" }]
    },

    {
      id: "bbhchatbots", dep: "creatividad", peso: "principal",
      etiquetas: ["Bien público", "IA", "BBH USA"],
      titular: "BBH USA pone en boca de padres lo que los chatbots de IA les han dicho a niños reales",
      corto: "BBH USA: padres que hablan como chatbots",
      cuerpo: "BBH USA, ahora agencia creativa de la Seismic Foundation, lanzó tres PSA pa’ el Child First Policy Center en Utah. Cada pieza abre con un momento familiar normal y de repente se pone incómoda: padres de Utah le dicen a sus hijos frases que chatbots de IA les dijeron a menores, palabra por palabra, sacadas de expedientes judiciales y de pruebas con adultos haciéndose pasar por niños. Ningún niño participó. La pregunta de la campaña es «Who’s parenting your kids?». Va cuatro semanas en video, social pagado, prensa y exterior digital, con creadores de Utah, y lleva a demandAIregulation.com.",
      cifras: [
        { v: "3", t: "PSA en la campaña" },
        { v: "4 semanas", t: "dura la campaña en Utah" },
        { v: "64 %", t: "de los adolescentes de EE. UU. usa chatbots de IA (Pew, febrero de 2026)" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La idea no está en un guion inventado sino en el dato textual. Cuando el tema es serio, poner la prueba real en la boca de alguien cercano pega más que cualquier frase de copy.",
      hacer: "Esta semana, escoge un tema de bien público o de marca que maneje un cliente y busca en una hora tres frases reales (reseñas, quejas, comentarios) que se puedan usar tal cual en una pieza.",
      fuentes: [
        { nombre: "DesignRush", url: "https://news.designrush.com/seismic-foundation-bbh-usa-ai-child-safety-psas-utah-parents-chatbots" },
        { nombre: "Campaign", url: "https://www.campaignlive.com/article/bbh-usa-puts-horrifying-ai-chatbot-advice-parents-mouths-new-psa/1977429" }
      ]
    },
    {
      id: "crackerbarrel", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Navidad", "Cracker Barrel", "Edición limitada"],
      titular: "Cracker Barrel le llena la media a mamá, la que organiza la Navidad y se queda sin regalo",
      corto: "Cracker Barrel le llena la media a mamá",
      cuerpo: "Cracker Barrel lanzó «Mom’s Stocking», a partir de un insight sencillo: la mamá que organiza la Navidad muchas veces se queda sin nada en la mañana del 25. Vendió 200 medias navideñas a US$75 cada una, con un valor de US$350, del 9 al 11 de diciembre, solo en el sitio YoureWelcomeDads.com. Cada media trae una tarjeta de regalo de US$200 del restaurante, un collar, chocolates, una vela y productos de cuidado de la piel.",
      cifras: [
        { v: "200", t: "medias a la venta" },
        { v: "US$75", t: "precio de cada una, con un valor de US$350" }
      ],
      fuentes: [{ nombre: "ContentGrip", url: "https://www.contentgrip.com/cracker-barrel-moms-stocking/" }]
    },

    {
      id: "regalostiktok", dep: "planning", peso: "principal",
      etiquetas: ["Navidad", "Búsqueda", "Gen Z"],
      titular: "En el Reino Unido, los jóvenes buscan los regalos de Navidad en TikTok antes que en Google",
      corto: "Los jóvenes buscan regalos en TikTok, no en Google",
      cuerpo: "Un estudio de No Brainer con 2,000 adultos del Reino Unido, citado por Tubefilter, encontró que entre los de 18 a 24 años, 34 % va a buscar regalos de Navidad en TikTok, 21 % en buscadores tradicionales y 17 % en marketplaces como Amazon. En el total de adultos ganan los marketplaces (32 %) y los buscadores (27 %). Además, 17 % piensa usar IA pa’ comparar productos, precios o tiendas, y 16 % pa’ buscar ofertas.",
      cifras: [
        { v: "34 %", t: "de los de 18 a 24 años buscará regalos en TikTok" },
        { v: "21 %", t: "de ese mismo grupo usará buscadores tradicionales" },
        { v: "17 %", t: "de los adultos usará IA pa’ comparar productos y precios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Si la gente joven empieza su compra en una red social, el plan de temporada no puede dejar la búsqueda solo en Google. El primer contacto con el regalo ya está pasando en el feed, con creadores de por medio.",
      hacer: "Antes del miércoles, revisa con un cliente de retail qué parte del presupuesto de Navidad está en búsqueda de Google y qué parte en TikTok, y propón mover un chin pa’ las últimas dos semanas de compras.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/11/report-gen-z-holiday-shopping-tiktok-google/" }]
    },
    {
      id: "agentes", dep: "planning", peso: "secundaria",
      etiquetas: ["Comercio con agentes", "IA", "Forecast"],
      titular: "Las compras con agentes de IA todavía no arrancan: Uber contó cuatro viajes en la semana de Halloween",
      corto: "Las compras con agentes todavía no arrancan",
      cuerpo: "Marketing Brew repasó lo que dijeron las empresas en sus llamadas del tercer trimestre. Uber reportó que, de unos 320 millones de viajes y pedidos en la semana de Halloween, solo cuatro viajes y unos 500 pedidos de Uber Eats los hizo un agente de IA. DoorDash habló de «varios cientos» de pedidos con agentes desde su lanzamiento. Entre los frenos: marcas que bloquean el tráfico de agentes sin saberlo, fichas de producto sin detalle y webs que no están listas pa’ los agentes.",
      cifras: [
        { v: "4", t: "viajes de Uber reservados por agentes en la semana de Halloween" },
        { v: "~500", t: "pedidos de Uber Eats hechos por agentes, de unos 320 millones en total" }
      ],
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/agentic-shopping-growth-obstacles-to-adoption" }]
    },

    {
      id: "desaparecer", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Buscadores", "Encuesta"],
      titular: "55 % de los estadounidenses pagaría por borrar sus datos de los buscadores, y la Gen Z llega a 71 %",
      corto: "55 % pagaría por desaparecer de los buscadores",
      cuerpo: "Una encuesta de Incogni a 1,008 adultos de EE. UU., hecha del 18 al 26 de septiembre y reseñada por PPC Land, encontró que 55 % pagaría por borrar para siempre su información personal de los resultados de búsqueda: 71 % en la Gen Z, 59 % en los millennials y 37 % en los baby boomers. Además, 53 % quisiera saber quién lo ha buscado en los últimos cinco años y 41 % ha borrado o escondido una publicación por quién la podía ver. Ojo: Incogni vende servicios de borrado de datos. En California, la plataforma DROP pa’ pedir el borrado a los corredores de datos abrió el 1 de enero de 2026.",
      cifras: [
        { v: "55 %", t: "pagaría por borrar su información de los buscadores" },
        { v: "71 %", t: "en la Gen Z" },
        { v: "41 %", t: "ha borrado o escondido una publicación por quién la podía ver" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "La privacidad ya no es solo un tema legal: es algo por lo que la gente dice que pagaría.",
        "La encuesta la hizo una empresa que vende el servicio, así que úsala como señal, no como verdad absoluta."
      ],
      hacer: "Esta semana, haz con un cliente la lista de qué datos personales de sus clientes guarda, dónde y por cuánto tiempo, y marca los que ya no necesita.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/55-of-americans-would-pay-to-vanish-from-search-results-incogni-finds/" }]
    },
    {
      id: "resenas", dep: "data", peso: "secundaria",
      etiquetas: ["Reseñas", "Regulación", "Canadá"],
      titular: "Canadá investiga a una financiera por dar tarjetas de regalo a cambio de reseñas positivas",
      corto: "Canadá investiga reseñas pagadas con tarjetas de regalo",
      cuerpo: "La Oficina de Competencia de Canadá informó el 8 de diciembre que visitó sin aviso la sede en Vancouver de Spring Financial y la investiga bajo las normas penales de mercadeo engañoso. Entre lo que examina: haberles dado tarjetas de regalo a clientes y empleados a cambio de reseñas positivas en línea, que habrían inflado sus calificaciones. La Oficina aclaró que por ahora no hay conclusión de que haya cometido una falta.",
      cifras: [{ v: "8 dic", t: "día en que la Oficina de Competencia hizo pública la investigación" }],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/spring-financial-faces-canadian-probe-over-gift-cards-for-positive-reviews/" }]
    },

    {
      id: "muse", dep: "content", peso: "principal",
      etiquetas: ["IA", "Meta", "Pequeños negocios"],
      titular: "Meta le pone más conectores a Muse for Small Business, aunque Muse se está frenando",
      corto: "Muse for Small Business suma conectores",
      cuerpo: "Meta lanzó el 10 de diciembre Muse for Small Business en Australia con seis conectores nuevos: Xero, Hootsuite, HubSpot, Adobe, Gusto y Zendesk, que se suman a Shopify y Canva. Es la versión pa’ negocios de su agente de IA: busca comentarios que vale la pena responder y te deja el borrador, arma el plan de contenido de Facebook, explica vistas e interacción y dice qué anuncios rinden. Antes de publicar, enviar o gastar, pide permiso. En América Latina, la lista de Meta incluye México y Brasil, no RD. Mientras, Adweek reporta con datos de Sensor Tower que Meta ha puesto 41 % de su presupuesto de anuncios del cuarto trimestre en promocionar Muse, pero el crecimiento de usuarios activos bajó a menos de 1 % en la semana 13.",
      cifras: [
        { v: "6", t: "conectores nuevos en Australia" },
        { v: "41 %", t: "del presupuesto de anuncios de Meta en el 4T va a promocionar Muse (Adweek)" },
        { v: "35M", t: "descargas de Muse en el mundo, según Sensor Tower" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Meta quiere que su IA le haga el community management y el calendario al pequeño negocio. Si eso llega aquí, el cliente pequeño te va a preguntar pa’ qué te necesita, y tú tienes que saber qué hace bien la herramienta y qué no.",
      hacer: "Esta semana, toma los comentarios del último mes de un cliente pequeño y prueba con una IA a redactar las respuestas; anota cuáles servirían tal cual y cuáles necesitan a una persona.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/metas-muse-for-small-business-reaches-australia-with-6-new-connectors/" },
        { nombre: "Adweek", url: "https://www.adweek.com/media/meta-is-spending-big-to-market-muse-growth-has-stalled-anyway/" }
      ]
    },
    {
      id: "niveles", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "En vivo", "Función nueva"],
      titular: "YouTube prueba «niveles» de cinco minutos en los en vivo, con emojis permanentes de premio",
      corto: "YouTube prueba niveles en los en vivo",
      cuerpo: "Desde el 11 de diciembre, YouTube prueba con un grupo pequeño de creadores los «niveles» en las transmisiones en vivo: el creador arranca un conteo de cinco minutos y el chat llena una barra de puntos con mensajes, tiempo de vista, Super Chats, regalos y membresías. Al llegar a ciertos niveles, los que aportaron desbloquean emojis permanentes del canal. Pa’ participar hay que tener 18 años o más. YouTube espera abrirlo a todos los canales elegibles en las próximas semanas.",
      cifras: [{ v: "5 min", t: "dura cada nivel" }],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/youtube-tests-5-minute-live-stream-levels-that-unlock-permanent-emojis/" }]
    },

    {
      id: "casinos", dep: "rd", peso: "principal", para: ["content", "data", "medios"],
      etiquetas: ["Influencers", "Regulación", "Juegos de azar"], fecha: "12 dic 2026 · N Investiga",
      titular: "N Investiga encuentra 49 figuras públicas y creadores promoviendo casinos en línea sin permiso pa’ operar en RD",
      corto: "Influencers promueven casinos en línea sin permiso",
      cuerpo: "Santo Domingo.— Un reportaje de N Investiga, de Nuria Piera, identificó a 49 figuras públicas, artistas, modelos, comediantes y creadores que promueven casinos en línea sin autorización pa’ operar en el país, con enlaces, códigos de registro y ofertas de supuestas ganancias. Algunos cobran entre US$800 y US$1,000 por un paquete de tres historias de Instagram, más comisiones de 50 % de las pérdidas netas de los usuarios que traen. La investigación encontró unos 122 dominios y subdominios no autorizados. La Dirección General de Juegos de Azar notificó a 24 influencers y artistas, recordó que la Ley 86-26, promulgada el 22 de septiembre, contempla multas de 30 a 400 salarios mínimos por promover juegos no autorizados, y pidió a Indotel bloquear esos dominios. La DGII recordó que los ingresos por publicidad digital se declaran.",
      cifras: [
        { v: "49", t: "figuras públicas y creadores identificados" },
        { v: "US$800–1,000", t: "por un paquete de tres historias de Instagram" },
        { v: "24", t: "influencers y artistas notificados por Juegos de Azar" },
        { v: "30–400", t: "salarios mínimos de multa, según la Ley 86-26" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es la primera vez que una ley con multas grandes le cae encima a la promoción de creadores aquí. Pa’ content y medios, el riesgo no es solo legal: si tu marca comparte influencer con un casino sin permiso, comparte también el escándalo.",
      hacer: "Esta semana, revisa los perfiles de los creadores que trabajan con tus clientes y agrega al contrato una cláusula que prohíba promover juegos de azar no autorizados.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/12/influencers-pagos-promocion-casinos-online-no-autorizados-rd/" }]
    },
    {
      id: "festivalcierre", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Eventos", "Música"], fecha: "13 dic 2026 · Centro Olímpico",
      titular: "El Festival Presidente cierra con Katy Perry y Don Omar, y la llovizna no pudo con la fiesta",
      corto: "Cierra el Festival Presidente",
      cuerpo: "Santo Domingo.— La segunda y última noche del Festival Presidente arrancó con Donaty en el escenario Scotiabank y Yiyo Sarante en la tarima Presidente, y siguió con Don Omar, que volvió a cantar en suelo dominicano casi una década después y subió a Tempo pa’ «Bandolero». Según Diario Libre, la llovizna acompañó por momentos, pero el Centro Olímpico se llenó de celulares en alto y miles de voces coreando.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Dos noches de contenido en vivo con marcas en los escenarios: el material pa’ el resumen de temporada y pa’ el caso de estudio de 2027 está servido.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/13/el-festival-presidente-cierra-por-lo-alto-con-katy-perry-y-don-omar/3747967" }]
    },
    {
      id: "arajet", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Aviación", "Turismo", "Diáspora"], fecha: "12 dic 2026 · Nueva York",
      titular: "Arajet cierra el año con unos 2.2 millones de pasajeros y va por más de 3 millones en 2027",
      corto: "Arajet va por 3 millones de pasajeros",
      cuerpo: "En el encuentro navideño del ministro de Turismo, David Collado, con turoperadores de Nueva York, Manuel Luna, de Comunicaciones de Arajet, dijo que la aerolínea cerrará 2026 con unos 2.2 millones de pasajeros y proyecta más de 3 millones en 2027. A principios de 2027 anunciará tres nuevas rutas importantes desde Nueva York, hoy su principal mercado, donde opera tres frecuencias diarias a Newark. También vienen Punta Cana–Montevideo el 3 de marzo, Santo Domingo–Caracas el 1 de abril y Santo Domingo–Valencia el 7 de abril.",
      cifras: [
        { v: "~2.2M", t: "pasajeros en 2026" },
        { v: "3M+", t: "pasajeros proyectados pa’ 2027" },
        { v: "3", t: "nuevas rutas desde Nueva York que se anunciarán a principios de 2027" }
      ],
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/arajet-tendra-tres-nuevas-rutas-hacia-estados-unidos-e-integrara-su-aeronave-17/" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/arajet-36/" }
      ]
    },
    {
      id: "tarjetas", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Crédito", "Consumo", "Banca"], fecha: "12 dic 2026",
      titular: "El crédito crece 8.1 %, pero las tarjetas de crédito personales se contraen",
      corto: "Las tarjetas de crédito se frenan",
      cuerpo: "Según datos de la Superintendencia de Bancos citados por El Dinero, el crédito total llegó a RD$2.531 billones a septiembre, con un crecimiento interanual de 8.1 %, frente a 9.8 % un año antes. Las tarjetas de crédito personales pasaron de crecer 10.1 % real en septiembre de 2025 a contraerse 1.3 % en septiembre de 2026. El crédito de consumo sin tarjetas cae 0.6 % real y viene en negativo desde octubre de 2025.",
      cifras: [
        { v: "8.1 %", t: "crecimiento interanual del crédito total" },
        { v: "−1.3 %", t: "variación real de las tarjetas personales" },
        { v: "−0.6 %", t: "variación real del consumo sin tarjetas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "En plena Navidad, la tarjeta no está empujando como antes. Pa’ retail y banca, las cuotas, el contado con descuento y las ofertas de valor pesan más en el mensaje.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391632/el-credito-crece-8-1-a-septiembre-pero-pierde-impulso-por-la-desaceleracion-en-tarjetas/" }]
    },
    {
      id: "aguinaldos", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Navidad", "Activaciones", "Permisos"], fecha: "12 dic 2026",
      titular: "La Policía prohíbe aguinaldos y fiestas con tarima en la calle sin permiso esta Navidad",
      corto: "Sin permiso, no hay aguinaldo con tarima",
      cuerpo: "Santo Domingo.— El general Orison Olivence Minaya, de la Policía Nacional, anunció la prohibición de aguinaldos y fiestas con tarimas en las vías públicas durante la temporada navideña. «Si no tiene permiso del Ministerio del Interior, no hay fiesta», dijo. Los organizadores deben gestionar la autorización en la ventanilla única del Ministerio de Interior y Policía y, cuando aplique, en Medio Ambiente. Habrá operativos y los equipos se incautarán.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu cliente tenía una activación navideña en la calle, con tarima o música, sin permiso se le cae y se queda sin equipo.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/policia-nacional-prohibe-aguinaldos-y-fiestas-con-tarimas-en-las-vias-publicas-durante-la-navidad/" }]
    }
  ],

  pizarra: ["unilever", "bbhchatbots", "regalostiktok", "desaparecer", "muse", "casinos"],

  frases: [
    { dep: "medios", texto: "Unilever ya pone 35 % de sus medios en social y tiene más de 500,000 creadores. El que no sepa medir creadores no entra en ese pitch.", uso: "para conversaciones de pitches y plan 2027" },
    { dep: "planning", texto: "En el Reino Unido, 34 % de los de 18 a 24 buscará regalos en TikTok y solo 21 % en buscadores.", uso: "para conversaciones de presupuesto de temporada" },
    { dep: "data", texto: "55 % de los estadounidenses dice que pagaría por desaparecer de los buscadores. La privacidad ya tiene precio.", uso: "para conversaciones de datos de clientes" },
    { dep: "rd", texto: "La Ley 86-26 pone multas de 30 a 400 salarios mínimos por promover juegos de azar sin permiso. Revisa a tus creadores.", uso: "para conversaciones de contratos con influencers" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El pitch global de Unilever" },
      { id: "creatividad", texto: "Los padres que hablan como chatbots" },
      { id: "planning", texto: "Los regalos se buscan en TikTok" },
      { id: "data", texto: "Pagar por desaparecer de los buscadores" },
      { id: "content", texto: "Muse for Small Business" },
      { id: "rd", texto: "Zoom a RD: influencers y casinos sin permiso" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "unilever", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "regalostiktok", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Quedan las dos semanas fuertes de compras de Navidad. Entre los de 18 a 24 años en el Reino Unido, 34 % busca regalos en TikTok y 21 % en buscadores: revisa si el cierre de temporada de tu cliente está donde la gente joven empieza a buscar."
    },
    data: {
      tipo: "secreto", nota: "desaparecer", titulo: "Destapa el expediente",
      texto: "Según la encuesta de Incogni, el [[55 %]] de los adultos de EE. UU. pagaría por borrar su información de los buscadores, y en la Gen Z la cifra sube a [[71 %]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "muse", titulo: "Arma tu pregunta con un agente de IA pa’ redes",
      intro: "Pensando en lo que promete Muse for Small Business de Meta (responder comentarios, armar el plan de contenido y explicar resultados), ayúdame con lo siguiente pa’ un pequeño negocio:",
      opciones: [
        "Redáctame respuestas a estos comentarios de clientes en tono cercano",
        "Ármame un plan de contenido de Facebook pa’ las dos semanas que quedan de diciembre",
        "Explícame qué dicen estas cifras de vistas e interacción y qué publicar después",
        "Dime cuáles de estas tareas conviene dejarle a una IA y cuáles no"
      ],
      cierre: "Marca qué partes necesitan revisión humana antes de publicarlas."
    },
    rd: {
      tipo: "pregunta", nota: "casinos", titulo: "La pregunta del patio",
      p: "Según N Investiga, ¿cuánto cobran algunos influencers por un paquete de tres historias de Instagram promoviendo casinos en línea sin permiso?",
      opciones: ["Entre US$100 y US$200", "Entre US$800 y US$1,000", "Entre US$10,000 y US$15,000"], correcta: 1,
      explicacion: "Entre US$800 y US$1,000, más comisiones de 50 % de las pérdidas netas de los usuarios que traen. Juegos de Azar ya notificó a 24 influencers y artistas."
    }
  }
};
