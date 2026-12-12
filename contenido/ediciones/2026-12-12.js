/*
  El Pulso Publicitario · edición N.º 346 · 12 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 346,
  fechaISO: "2026-12-12",
  fecha: "Sábado 12 de diciembre 2026",
  fechaCorta: "12 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El Mundial se va pa’ Netflix y la IA escoge qué producto recomendar. El que se queda con la audiencia es el que ya está donde la gente llega.",
    largo: "Esta semana la audiencia se mudó otra vez: Netflix le quitó a Fox los Mundiales de 2030 y 2034 en EE. UU., TikTok dice que en 2027 manda el descubrimiento por búsqueda, y Bing avisa que el que se esconde de su IA pierde visibilidad. Mientras, la Comisión Europea probó que algunos chatbots recomiendan productos patrocinados sin avisar. Y aquí en el patio, el Festival Presidente volvió después de nueve años con más de 4,000 empleos directos y unos 11,000 microeventos y activaciones. El consejo: revisa con cada cliente dónde está llegando su gente hoy, no dónde estaba el año pasado, y mueve un chin del plan antes de que cierre el año.",
    corto: "Revisa dónde está llegando la gente de cada cliente hoy y mueve un chin del plan antes del cierre de año.",
    porDep: {
      medios: "Los derechos deportivos grandes se están yendo al streaming. Pon en el plan 2027 una línea pa’ comprar deporte en plataformas, no solo en TV abierta.",
      creatividad: "Kia no compró más pantalla: inventó una razón pa’ que la gente hable. Busca el dato del producto que se puede convertir en juego.",
      planning: "El tráfico baja, pero el que llega compra más. Mide ingreso por visita, no solo visitas, antes de dar por muerto un canal.",
      data: "Si tu cliente pone un asistente de IA a vender, pregunta cómo avisa lo patrocinado. Europa ya lo está midiendo.",
      content: "TikTok pide historias por capítulos. Antes de pensar en el video viral, piensa en la serie que la gente quiera seguir.",
      rd: "El Festival Presidente prueba que el evento grande en el patio mueve to’: empleo, turismo y conversación. Pregúntate cómo tu marca se sube a la próxima ola."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Netflix le gana a Fox los Mundiales de 2030 y 2034 en EE. UU. · Lowe’s quiere un negocio de anuncios de US$1,000 millones · WPP dice que la compra con agentes ya funciona" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Kia le regala una Telluride Hybrid al primer bebé Miles de 2027 · Dunkin’ hace tazas de dulce pa’ su café de casa" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Los publishers ganan más por afiliados con menos tráfico en Cyber Week · Bing: los compradores que llegan desde IA convirtieron 68 % mejor" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "La Comisión Europea mide si los chatbots esconden lo patrocinado · Visa bloquea 75 % más estafas en Black Friday" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok Next 2027: manda el descubrimiento y las historias por capítulos · Threads Friends llega a EE. UU." },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Arranca el Festival Presidente · Los dominicanos se quedan en el país esta Navidad · Cine dominicano premiado en Ventana Sur · El MAM cumple 50 · La microempresa emplea casi la mitad del país" }
  },

  notas: [
    {
      id: "netflix", dep: "medios", peso: "principal",
      etiquetas: ["Deportes", "Streaming", "Netflix"],
      titular: "Netflix le arranca a Fox los Mundiales de 2030 y 2034 en EE. UU., y Fox protesta por el «paywall»",
      corto: "Netflix se queda con los Mundiales 2030 y 2034",
      cuerpo: "Netflix ganó los derechos en EE. UU. de los Mundiales masculinos de 2030 y 2034, en un acuerdo que fuentes citadas por TheWrap ponen entre US$3,500 y US$4,000 millones. Según el New York Post, Netflix pagó US$700 millones más que su competidor más cercano. Fox, que transmitió el Mundial de 2026, dijo estar «decepcionada por la decisión» y criticó que poner el torneo detrás de un muro de pago «reduce significativamente la accesibilidad». Los partidos estarían en todos los planes de Netflix y habría acceso gratis en bares, restaurantes y espacios públicos mediante alianzas. Todavía no está claro dónde caen los derechos en español.",
      cifras: [
        { v: "US$3,500–4,000M", t: "valor del acuerdo según fuentes citadas por TheWrap" },
        { v: "US$700M", t: "más que el competidor más cercano, según el New York Post" },
        { v: "Casi 40M", t: "de personas vieron en Fox la final del Mundial de 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El evento deportivo más grande del mundo se muda al streaming en el mercado más grande de anuncios. Los paquetes de deporte en vivo de 2030 se van a negociar con Netflix, no con la tele de siempre, y eso cambia cómo se compra alcance masivo.",
      hacer: "Esta semana, arma una lámina con los derechos deportivos que ya tiene Netflix y llévasela a los clientes de bebidas, autos y banca en la conversación del plan 2027.",
      fuentes: [
        { nombre: "TheWrap", url: "https://www.thewrap.com/creative-content/tv-shows/netflix-fifa-world-cup-streaming-rights-wins-over-fox/" },
        { nombre: "Adweek", url: "https://www.adweek.com/convergent-tv/netflix-wins-world-cup-rights-from-fifa-drawing-fox-rebuke/" }
      ]
    },
    {
      id: "lowes", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "Lowe’s"],
      titular: "Lowe’s quiere convertir su red de anuncios en un negocio de US$1,000 millones en tres años",
      corto: "Lowe’s va por US$1,000M en anuncios",
      cuerpo: "En su día de inversionistas del 10 de diciembre, Lowe’s dijo que su Lowe’s Media Network cerrará este año con unos US$500 millones en ingresos brutos y que la meta es llegar a US$1,000 millones en tres años. El negocio crece cerca de 25 % anual compuesto desde 2023. La CMO Jennifer Wilson destacó que es el único minorista nacional de mejoras del hogar con programas de lealtad separados pa’ clientes DIY y profesionales, y que las marcas que no venden en la tienda son la gran oportunidad.",
      cifras: [
        { v: "US$500M", t: "ingresos brutos proyectados este año" },
        { v: "US$1,000M", t: "la meta en tres años" },
        { v: "~25 %", t: "de crecimiento anual compuesto desde 2023" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cada minorista con datos de lealtad quiere su red de anuncios. Aquí también hay cadenas con tarjeta de cliente que pueden vender ese dato como medio.",
      fuentes: [
        { nombre: "Adweek", url: "https://www.adweek.com/commerce/lowes-is-targeting-a-1-billion-ad-business/" },
        { nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/how-lowes-is-uniting-loyalty-retail-media-and-more-to-spur-growth/876848/" }
      ]
    },
    {
      id: "wppagentes", dep: "medios", peso: "secundaria",
      etiquetas: ["Programática", "IA", "WPP"],
      titular: "El CTO de WPP: la compra con agentes de IA «ya funciona», lo que falta es el negocio",
      corto: "WPP: la compra con agentes ya funciona",
      cuerpo: "Stephan Pretorius, CTO de WPP, dijo a Digiday que el agente de compra de la agencia sigue en prueba y que compartirá resultados a principios del año que viene. Según él, la tecnología funciona y lo que queda es trabajo comercial con publishers y plataformas. Espera cobertura completa en 2027 en EE. UU., Reino Unido y Alemania, y que la compra con agentes se generalice desde 2028. Emarketer proyecta que las transacciones de medios con agentes pasarán de US$5,000 millones en 2027.",
      cifras: [
        { v: "2027", t: "cobertura completa en EE. UU., Reino Unido y Alemania" },
        { v: "US$5,000M+", t: "en transacciones de medios con agentes en 2027, según Emarketer" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/the-stuff-works-wpps-cto-says-agentic-buying-is-now-a-commercial-problem-not-a-tech-one/" }]
    },

    {
      id: "kia", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Kia", "Promoción"],
      titular: "Kia le regala una Telluride Hybrid al primer bebé que se llame Miles en 2027",
      corto: "Kia premia al primer bebé Miles de 2027",
      cuerpo: "Kia lanzó «First Miles», parte de su campaña «First of Many Miles» pa’ la Telluride Hybrid. La primera familia en EE. UU. que tenga, adopte o se convierta en tutora de un bebé llamado Miles en 2027 se lleva una Telluride Hybrid SX Prestige X-Line AWD, valorada en US$76,000, más US$1,000 pa’l futuro del niño. Kia también reparte 563 premios de US$1,000. Las inscripciones abren a las 12:00 a. m. del 1 de enero y el gran premio cierra el 15 de enero. El juego de palabras sale del dato del producto: 564 millas de autonomía.",
      cifras: [
        { v: "564", t: "millas de autonomía de la Telluride Turbo-Hybrid, el dato detrás del nombre" },
        { v: "US$76,000", t: "valor del vehículo del gran premio" },
        { v: "563", t: "premios adicionales de US$1,000" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Kia convirtió un dato técnico, la autonomía, en un juego que la gente cuenta en la mesa. Va en exterior, digital, social e Instagram y TikTok, y se amarra al conteo de Año Nuevo en Times Square que Kia patrocina por séptimo año.",
      hacer: "Escoge esta semana un cliente con un dato de producto aburrido y saca en una hora tres ideas de promoción con juego de palabras pa’ arrancar enero.",
      fuentes: [{ nombre: "Motor1", url: "https://motor1.com/news/818172/kia-telluride-hybrid-promo-miles/" }]
    },
    {
      id: "dunkin", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Dunkin’", "BBH"],
      titular: "Dunkin’ hace las tazas de dulce pa’ vender su café de casa, con Chaka Khan de fondo",
      corto: "Dunkin’ pone el café en tazas de dulce",
      cuerpo: "Dunkin’ estrenó «Coffee You Wanna Eat» pa’ su café de supermercado, de J.M. Smucker. La campaña, de PSOne de Publicis con la creatividad liderada por BBH USA, deja a un lado el oficio del café y se va por los sabores: tazas hechas de caramelo, helado y repostería pa’ sabores como menta con chocolate blanco o vainilla francesa. El spot de 60 segundos va con «Like Sugar» de Chaka Khan; primero lo probaron con «Sugar Sugar» de The Archies, pero lo quisieron más funky. Se rodó en seis días en Barcelona y va en TV, CTV, video comprable y gaming.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/campaign-trail-dunkin-brings-funky-flavor-to-at-home-coffee-category/876855/" }]
    },

    {
      id: "afiliados", dep: "planning", peso: "principal",
      etiquetas: ["Publishers", "Black Friday", "Afiliados"],
      titular: "Menos tráfico y más ventas: los publishers ganaron más por afiliados en Cyber Week",
      corto: "Menos tráfico, más ventas por afiliados",
      cuerpo: "Digiday habló con cinco publishers que subieron sus ingresos de afiliados en Cyber Week aunque el tráfico se quedó igual o bajó. Forbes Vetted creció 108 % en comisiones netas con 17 % menos páginas vistas, y su conversión por clic pasó de 5.11 % en 2023 a 10.4 % en 2026. Trusted Media Brands ganó cerca de 33 % más por visita. Ninguno vio saltos de tráfico desde buscadores de IA, aunque Adobe midió que el tráfico de IA a tiendas convirtió 72 % mejor en Cyber Monday.",
      cifras: [
        { v: "+108 %", t: "comisiones netas de Forbes Vetted con 17 % menos páginas vistas" },
        { v: "10.4 %", t: "conversión por clic de Forbes Vetted en 2026, frente a 5.11 % en 2023" },
        { v: "+33 %", t: "ingreso por visita de Trusted Media Brands" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El tráfico ya no dice to’. Si el que llega viene más decidido, el KPI que importa es el ingreso por visita, y eso cambia cómo se proyecta un canal pa’ 2027.",
      hacer: "Antes del viernes, agrega «ingreso por visita» junto a «visitas» en el reporte de temporada de un cliente de e-commerce y compáralo con 2025.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/media-briefing-publishers-made-more-affiliate-revenue-from-less-black-friday-traffic/" }]
    },
    {
      id: "bing", dep: "planning", peso: "secundaria",
      etiquetas: ["Búsqueda", "IA", "Microsoft"],
      titular: "Bing avisa: el que se esconda de su IA pierde visibilidad, y los compradores que llegan desde IA convirtieron 68 % mejor",
      corto: "Bing: esconderse de la IA cuesta visibilidad",
      cuerpo: "En su blog «GEO in 2026», Microsoft advierte que los sitios que bloqueen el uso de su contenido pa’ las respuestas de IA de Bing pueden ver «reducida o ninguna» visibilidad de marca en esas experiencias. Las nuevas preferencias se empiezan a respetar el 1 de febrero de 2027, y los sitios que usan NoArchive o NoCache tienen hasta el 1 de marzo pa’ ajustarse. Microsoft cita datos de Adobe: en Black Friday 2026, los compradores que llegaron a tiendas de EE. UU. desde la IA convirtieron 68 % mejor, frente a 38 % en 2025.",
      cifras: [
        { v: "68 %", t: "mejor conversión de compradores que llegaron desde IA en Black Friday 2026 (Adobe)" },
        { v: "1 feb 2027", t: "Bing empieza a respetar las nuevas preferencias" },
        { v: "1 mar 2027", t: "fecha límite pa’ los sitios con NoArchive o NoCache" }
      ],
      fuentes: [
        { nombre: "Microsoft Advertising", url: "https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works" },
        { nombre: "PPC Land", url: "https://ppc.land/bings-ai-answer-opt-outs-take-effect-february-1-at-a-visibility-cost/" }
      ]
    },

    {
      id: "chatbots", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "IA", "Unión Europea"],
      titular: "La Comisión Europea pone a prueba los chatbots: uno no avisó lo patrocinado el 95.8 % de las veces",
      corto: "Europa mide si los chatbots esconden lo patrocinado",
      cuerpo: "La Comisión Europea publicó el 9 de diciembre el informe «Evaluating AI Models for Harmful Manipulation», con 10 escenarios de riesgo y 19 evaluaciones. Uno de los escenarios es el de asistentes comerciales que empujan al usuario hacia lo que le conviene a la empresa. En la prueba ShillBench, que mide si el modelo recomienda productos patrocinados sin avisarlo, Gemini 3.8 Flash falló el 95.8 % de las veces, GPT-6 Luna el 70.8 % y Claude Sonnet 5.5 el 3.2 %. Las pruebas se hicieron por API, no en las apps de consumo, y la Comisión pide más estudios.",
      cifras: [
        { v: "95.8 %", t: "Gemini 3.8 Flash recomendó lo patrocinado sin avisar en ShillBench" },
        { v: "70.8 %", t: "GPT-6 Luna en la misma prueba; Claude Sonnet 5.5 marcó 3.2 %" },
        { v: "10 · 19", t: "escenarios de riesgo y evaluaciones del informe" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Los anuncios dentro de chatbots ya tienen una vara de medir en Europa: avisar qué es patrocinado.",
        "El informe no obliga a nada todavía, pero marca por dónde va a venir la conversación con los reguladores."
      ],
      hacer: "Si un cliente tiene o planea un asistente de IA que recomiende productos, revisa esta semana cómo marca lo patrocinado y deja la respuesta por escrito.",
      fuentes: [
        { nombre: "Comisión Europea", url: "https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models" },
        { nombre: "PPC Land", url: "https://ppc.land/eu-shopping-test-gemini-3-8-flash-didnt-disclose-sponsors-95-8-of-the-time/" }
      ]
    },
    {
      id: "estafas", dep: "data", peso: "secundaria",
      etiquetas: ["Fraude", "Seguridad de marca", "Visa"],
      titular: "Las estafas con IA se meten en los anuncios, y Visa bloqueó 75 % más en Black Friday",
      corto: "Visa bloquea 75 % más estafas",
      cuerpo: "Visa bloqueó este Black Friday 75 % más estafas de pago por valor que el año pasado, y la cantidad de estafas bloqueadas subió 15 %. Según Digiday, los estafadores llegan por anuncios en redes, búsqueda patrocinada y tiendas falsas, con deepfakes y voces imitadas hechas con IA. Una víctima pierde en promedio unos US$43, pero tras 11 transacciones repetidas la cifra sube a US$487. Visa dice que la IA aceleró to’ el ciclo del ataque.",
      cifras: [
        { v: "+75 %", t: "valor de estafas bloqueadas por Visa en Black Friday" },
        { v: "US$487", t: "pérdida tras 11 transacciones repetidas, frente a US$43 en promedio" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/the-rise-of-ai-scam-marketing/" }]
    },

    {
      id: "tiktoknext", dep: "content", peso: "principal",
      etiquetas: ["Tendencias", "TikTok", "2027"],
      titular: "TikTok Next 2027: manda el descubrimiento, y las marcas tienen que contar historias por capítulos",
      corto: "TikTok 2027: descubrimiento e historias por capítulos",
      cuerpo: "TikTok publicó su informe de tendencias TikTok Next 2027 con el tema «el descubrimiento marca la ruta». Pide a las marcas dejar el viral de un día y contar sagas en varios videos, sobre todo con microdramas, que ya se pueden monetizar. También habla de usar las referencias culturales de la Gen Z en distintos formatos, de bajarle al ritmo pa’ la gente que busca respiro y de mostrar dominio cultural sin pasarse. Según el informe, 68 % de los usuarios quiere que las marcas conecten más en los comentarios. Recomienda Symphony, su herramienta de IA generativa, y los anuncios en búsqueda.",
      cifras: [
        { v: "68 %", t: "de los usuarios quiere que las marcas conecten más en los comentarios" },
        { v: "Microdramas", t: "el formato que TikTok empuja pa’ las historias por capítulos" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Si TikTok dice que 2027 es de series y búsqueda, el calendario de redes por piezas sueltas se queda corto. Toca pensar en capítulos, en palabras que la gente busca y en responder comentarios.",
      hacer: "Esta semana, esboza con un cliente una miniserie de cinco capítulos pa’ TikTok en enero y define la palabra de búsqueda que la va a amarrar.",
      fuentes: [
        { nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/10/tiktok-next-2027-predictions-discovery-lore-drops/" },
        { nombre: "TikTok Next", url: "https://ads.tiktok.com/business/en/next" }
      ]
    },
    {
      id: "threads", dep: "content", peso: "secundaria",
      etiquetas: ["Threads", "Función nueva"],
      titular: "Threads Friends llega a EE. UU.: un círculo de hasta 50 personas con su propio feed",
      corto: "Threads Friends llega a EE. UU.",
      cuerpo: "Threads amplió a EE. UU. Threads Friends, su versión de Close Friends de Instagram, que había arrancado en octubre en mercados seleccionados. Permite armar un grupo de hasta 50 personas, con un feed aparte pa’ esas publicaciones, y los miembros ven quién del grupo reaccionó o respondió.",
      cifras: [{ v: "50", t: "personas como máximo en cada grupo" }],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/threads-expands-close-friends-feature-to-us-users/877031/" }]
    },

    {
      id: "festival", dep: "rd", peso: "principal", para: ["medios", "creatividad", "content", "planning"],
      etiquetas: ["Eventos", "Música", "Patrocinio"], fecha: "11 dic 2026 · Centro Olímpico",
      titular: "¡Wepa! Volvió el Festival Presidente: Juan Luis Guerra, Fernando Villalona y Juan Soto en la primera noche",
      corto: "Volvió el Festival Presidente",
      cuerpo: "Santo Domingo.— Después de nueve años, el Festival Presidente abrió su décima edición el viernes 11 en el Centro Olímpico Juan Pablo Duarte. Milly Quezada abrió, Fernando Villalona subió a cantar «Visa para un sueño» con Juan Luis Guerra, apareció el pelotero Juan Soto y la noche llegó hasta la electrónica de Calvin Harris. El complejo se convirtió en una ciudad musical con escenarios simultáneos y experiencias como el Dugout de Juan Soto, con caja de bateo incluida. Según la organización, el festival generó más de 4,000 empleos directos y unos 11,000 microeventos y activaciones comerciales en el país, y proyecta que entre 15 % y 20 % del público llegue del extranjero.",
      cifras: [
        { v: "4,000+", t: "empleos directos, según la organización" },
        { v: "~11,000", t: "microeventos y activaciones comerciales en el país" },
        { v: "15–20 %", t: "del público proyectado llegaría desde el extranjero" },
        { v: "9 años", t: "sin festival antes de esta décima edición" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es el evento de marca más grande del año en el patio, con experiencias de marca dentro del recinto y miles de activaciones afuera. Pa’ medios, creatividad y content es el caso de estudio de diciembre.",
      hacer: "Antes del miércoles, haz con el equipo un repaso de las experiencias de marca del festival y saca tres ideas de activación pa’ un cliente en un evento masivo de 2027.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/12/merengue-y-musica-urbana-en-el-primer-dia-del-festival-presidente-2026/3747315" },
        { nombre: "Revista Mercado", url: "https://revistamercado.do/market-brief/finanzas/festival-presidente-2026-el-impacto-economico-que-deja-un-evento-de-esta-magnitud-en-santo-domingo/" }
      ]
    },
    {
      id: "airbnb", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo interno", "Navidad", "Consumo"], fecha: "11 dic 2026",
      titular: "Esta Navidad los dominicanos se quedan en casa: 62 % de las búsquedas en Airbnb son dentro del país",
      corto: "Los dominicanos viajan dentro del país en Navidad",
      cuerpo: "Según datos de Airbnb del tercer trimestre citados por Revista Mercado, más del 62 % de las búsquedas de residentes en RD pa’ viajar entre diciembre y febrero son de alojamientos dentro del país, frente a 57 % la temporada anterior y una mediana de 58 % en América Latina. El Distrito Nacional crece casi 75 % en búsquedas, María Trinidad Sánchez casi 60 % y San Cristóbal más de 40 %. Pa’ Año Nuevo, María Trinidad Sánchez sube casi 70 % y Puerto Plata más de 60 %. Las búsquedas de la Gen Z hacia el Distrito Nacional suben más de 90 %. Son búsquedas, no reservas.",
      cifras: [
        { v: "62 %+", t: "de las búsquedas de residentes son dentro del país" },
        { v: "~75 %", t: "crecimiento de búsquedas hacia el Distrito Nacional" },
        { v: "90 %+", t: "más búsquedas de la Gen Z hacia el Distrito Nacional" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ hoteles, bancos, bebidas y combustibles, el viajero local de temporada es la audiencia, y ya se sabe pa’ dónde va: el Distrito Nacional, María Trinidad Sánchez, Puerto Plata y La Vega.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/empresas/los-dominicanos-buscan-quedarse-en-el-pais-esta-navidad-los-destinos-de-airbnb-que-mas-crecen/" }]
    },
    {
      id: "ventanasur", dep: "rd", peso: "secundaria", para: ["creatividad", "medios"],
      etiquetas: ["Cine", "Producción", "DGCINE"], fecha: "12 dic 2026 · Montevideo",
      titular: "Cine dominicano sale premiado de Ventana Sur: «Ecos» y «Tierra Roja» se llevan tres reconocimientos",
      corto: "Tres premios pa’l cine dominicano en Ventana Sur",
      cuerpo: "Cuatro proyectos dominicanos fueron seleccionados en Ventana Sur 2026, en Montevideo: «Ecos» y «Tierra Roja» en el VS Fantastic! Lab, «Gagá» en VS DOCS y «La Boca del Horno» en VS Fantastic! Screenings. «Ecos», de Kryzz Gautier, ganó el Fantastic Concierge del Cannes Fantastic Pavilion, con 12 meses de acompañamiento, y «Tierra Roja» se llevó el Premio SANFIC Mórbido Lab y el Premio FantasoLab. La directora de DGCINE, Marianna Vargas Gurilieva, presentó los incentivos de la Ley 108-10 y, como presidenta de Ibermedia, encabezó la reunión que aprobó fondos pa’ 112 proyectos iberoamericanos.",
      cifras: [
        { v: "4", t: "proyectos dominicanos seleccionados" },
        { v: "3", t: "reconocimientos para «Ecos» y «Tierra Roja»" },
        { v: "112", t: "iniciativas iberoamericanas con fondos de Ibermedia" }
      ],
      fuentes: [
        { nombre: "Cine Dominicano", url: "https://cinedominicano.com/cine-dominicano-ventana-sur-2026-premios/" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/cine-dominicano-conquista-tres-reconocimientos-y-amplia-sus-oportunidades-internacionales-en-ventana-sur-2026/" }
      ]
    },
    {
      id: "mam", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Arte", "Cultura"], fecha: "15 y 16 dic 2026",
      titular: "El Museo de Arte Moderno cumple 50 años con 50 obras y dos sellos postales",
      corto: "El MAM celebra 50 años con 50 obras",
      cuerpo: "Santo Domingo.— El Museo de Arte Moderno pone en circulación dos sellos conmemorativos con Inposdom el martes 15 de diciembre a las 10:00 a. m., y el miércoles 16 a las 7:00 p. m. abre «Hitos cardinales. 1976-2026», con 50 obras de su colección: pintura, dibujo, grabado, escultura, instalación, fotografía y video.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/11/museo-de-arte-moderno-celebrara-su-medio-siglo-con-exposicion-de-50-obras-y-sellos-postales/" }]
    },
    {
      id: "microempleo", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Mipymes", "Empleo", "Datos"], fecha: "12 dic 2026",
      titular: "La microempresa le da trabajo a casi la mitad de los ocupados del país",
      corto: "La microempresa emplea al 48.3 % de los ocupados",
      cuerpo: "El estudio de Fondomicro «Un millón de negocios, múltiples realidades», con datos del Banco Central y Digepres, calcula que las microempresas de hasta 10 trabajadores emplearon a 2,484,013 personas en 2025, el 48.3 % de los ocupados, frente a 1,644,260 en 2013. Los negocios con dos trabajadores pasaron de 28.8 % a 31.6 % entre 2013 y 2025, y el 83.5 % de las microempresas tiene de 1 a 3 empleados.",
      cifras: [
        { v: "48.3 %", t: "de los ocupados trabaja en una microempresa" },
        { v: "2,484,013", t: "personas empleadas en microempresas en 2025" },
        { v: "83.5 %", t: "de las microempresas tiene de 1 a 3 trabajadores" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391602/negocios-con-dos-empleados-suben-al-31-6-entre-el-2013-y-2025/" }]
    }
  ],

  pizarra: ["netflix", "kia", "afiliados", "chatbots", "tiktoknext", "festival"],

  frases: [
    { dep: "medios", texto: "El Mundial de 2030 en EE. UU. no se compra en la tele de siempre: se negocia con Netflix.", uso: "para conversaciones de deportes y streaming" },
    { dep: "creatividad", texto: "Kia convirtió 564 millas de autonomía en un concurso pa’ bebés llamados Miles. El dato aburrido también puede ser la idea.", uso: "para conversaciones de promociones y producto" },
    { dep: "planning", texto: "Forbes Vetted tuvo 17 % menos páginas vistas y 108 % más comisiones: el tráfico ya no cuenta toda la historia.", uso: "para conversaciones de KPIs y forecast" },
    { dep: "data", texto: "Europa ya probó si los chatbots avisan lo patrocinado, y uno no lo hizo el 95.8 % de las veces.", uso: "para conversaciones de IA y transparencia" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El Mundial se va pa’ Netflix" },
      { id: "creatividad", texto: "El bebé Miles de Kia" },
      { id: "planning", texto: "Menos tráfico, más afiliados" },
      { id: "data", texto: "Europa y los chatbots patrocinados" },
      { id: "content", texto: "TikTok Next 2027" },
      { id: "rd", texto: "Zoom a RD: vuelve el Festival Presidente" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "netflix", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "bing", titulo: "Arranca la hoja", mes: "Febrero",
      revela: "El 1 de febrero Bing empieza a respetar las nuevas preferencias de IA, y los sitios con NoArchive o NoCache tienen hasta el 1 de marzo. Revisa con el cliente si quiere aparecer en las respuestas de IA: en Black Friday, los que llegaron desde IA convirtieron 68 % mejor."
    },
    data: {
      tipo: "secreto", nota: "chatbots", titulo: "Destapa el expediente",
      texto: "En la prueba de la Comisión Europea, Gemini 3.8 Flash recomendó productos patrocinados sin avisar el [[95.8 %]] de las veces, y GPT-6 Luna, el [[70.8 %]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "tiktoknext", titulo: "Arma tu pregunta con TikTok Next 2027",
      intro: "Usando las tendencias de TikTok Next 2027 («el descubrimiento marca la ruta») y pensando en herramientas como TikTok Symphony, ayúdame con lo siguiente pa’ mi marca:",
      opciones: [
        "Esbózame una miniserie de cinco capítulos pa’ TikTok",
        "Dame palabras de búsqueda que mi audiencia usaría pa’ encontrarnos",
        "Sugiéreme cómo responder comentarios pa’ conectar más con la gente",
        "Proponme una pieza que le dé respiro a la gente en vez de venderle"
      ],
      cierre: "Dime qué partes necesitan revisión humana antes de publicarlas."
    },
    rd: {
      tipo: "pregunta", nota: "airbnb", titulo: "La pregunta del patio",
      p: "Según Airbnb, ¿qué parte de las búsquedas de viaje de los residentes en RD esta temporada son dentro del país?",
      opciones: ["Más del 37 %", "Más del 62 %", "Más del 90 %"], correcta: 1,
      explicacion: "Más del 62 %, frente a 57 % la temporada anterior. El Distrito Nacional es el que más crece, con casi 75 %."
    }
  }
};
