/*
  El Pulso Publicitario · edición N.º 345 · 11 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 345,
  fechaISO: "2026-12-11",
  fecha: "Viernes 11 de diciembre 2026",
  fechaCorta: "11 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Las máquinas ya escogen la miniatura, cobran en el anuncio y arman el video. Lo que el cliente te va a pagar en 2027 es el criterio.",
    largo: "Esta semana la automatización dio otro salto: YouTube ya te deja comprar dentro del anuncio y escoge sola cuál miniatura enseñarle a cada quien, Samsung arma videos con un agente de IA y en Alemania el regulador avisa que los agentes de compras se dejan llevar por trucos de diseño más que la gente. Al mismo tiempo, Comscore dice que los creadores están subvaluados por US$50,000 millones y, aquí en el patio, hoy celebramos la bachata, que se ganó el mundo sin pedirle permiso a nadie. La lección es una sola: deja que la máquina haga el trabajo pesado y guarda tu tiempo pa’ decidir qué historia vale la pena contar y a quién.",
    corto: "Que la máquina haga el trabajo pesado; tú quédate con la decisión de qué contar y a quién. Eso es lo que se cobra.",
    porDep: {
      medios: "Si el anuncio ya vende sin salir de la pantalla, mide ventas, no solo vistas. Pide el dato de conversión antes de renovar la pauta.",
      creatividad: "La IA abarata la pieza, pero no la idea. Cuando el cliente pregunte por qué cobras más que el robot, enséñale la idea.",
      planning: "Antes de cerrar el plan 2027, pon a los creadores en la misma tabla que la TV y compara costo por persona que de verdad se quedó mirando.",
      data: "Si un agente de IA compra por tu cliente, alguien tiene que revisar qué escogió y por qué. Apunta quién es ese alguien.",
      content: "Tres miniaturas por video ya no es lujo, es la regla. Diséñalas pensando en quién te conoce y en quién te ve por primera vez.",
      rd: "La bachata salió del patio y se ganó el mundo siendo bien nuestra. Antes de copiar una tendencia de afuera, mira lo que ya suena aquí."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "YouTube deja comprar dentro del anuncio con Google Pay · Amazon Ads Agent quita el mínimo de audiencia pa’ remarketing · VAB sube a 24 las firmas de su directorio de medición de TV" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Dove Men vuelve al Super Bowl después de 12 años, con humor y BBDO · Samsung e Idomoo arman videos de anuncios con un agente de IA" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Comscore: los creadores valen US$50,000 millones más de lo que se les paga · Solo 32 % de los CMO cree que su presupuesto le alcanza" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "El regulador alemán avisa que los agentes de compras de IA caen en trampas de diseño · CIMM y WFA: en Europa la medición cruzada se frena por acuerdos, no por tecnología" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "YouTube estrena miniaturas dinámicas: hasta tres por video · YouTube prueba Edit Assist, un editor que entiende lo que le pides" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Día Nacional de la Bachata con El Chaval y Zacarías Ferreira en números grandes · La banca gana 15.4 % más · Plaza Lama abre «La Casa de los Juguetes» · Manni L. Pérez gana en The Game Awards · Citi ve a RD creciendo en 2027" }
  },

  notas: [
    {
      id: "youtubecompra", dep: "medios", peso: "principal",
      etiquetas: ["YouTube", "Commerce", "CTV"],
      titular: "YouTube deja comprar dentro del anuncio, y en la TV conectada basta con dos clics",
      corto: "YouTube ya vende dentro del anuncio",
      cuerpo: "Google empezó a activar en Estados Unidos el checkout dentro de los anuncios de YouTube, montado sobre su Universal Commerce Protocol (UCP). El que ve el anuncio en la TV o en el celular puede pagar con Google Pay en ese mismo momento. Funciona en campañas de Demand Gen y Performance Max, desde Google Ads y Display & Video 360, y saca el catálogo y el inventario del feed de Merchant Center. En la TV conectada se compra en dos clics sin cambiar de aparato; el anunciante tiene que estar dentro del protocolo y vender productos físicos sueltos. Google también lleva el checkout de UCP a Gemini, a los listados de productos de Search y a Tasks.",
      cifras: [
        { v: "2 clics", t: "pa’ comprar desde un anuncio en la TV conectada, sin cambiar de aparato" },
        { v: "Demand Gen · PMax", t: "los tipos de campaña que aceptan el checkout, vía Google Ads y DV360" },
        { v: "EE. UU.", t: "el mercado donde arranca, con Google Pay como medio de pago" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El video de YouTube deja de ser solo alcance y pasa a ser punto de venta. Eso cambia cómo se justifica la pauta: ya no basta con vistas completas, el cliente va a querer ver ventas atribuidas al anuncio, sobre todo en la TV conectada.",
      hacer: "Esta semana, revisar qué clientes de retail ya tienen Merchant Center al día y proponerles una prueba de Demand Gen con catálogo pa’ cuando el checkout salga de EE. UU.",
      fuentes: [
        { nombre: "Adweek", url: "https://www.adweek.com/commerce/shoppers-can-now-buy-directly-within-youtube-ads/" },
        { nombre: "PPC Land", url: "https://ppc.land/spotify-cuts-400-jobs-as-youtube-lets-viewers-buy-straight-from-its-ads/" }
      ]
    },
    {
      id: "amazonagent", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Remarketing", "DVA+"],
      titular: "Amazon Ads Agent quita el mínimo de audiencia pa’ hacer remarketing a quien vio tu anuncio",
      corto: "Amazon quita el mínimo pa’ remarketing",
      cuerpo: "Amazon cambió sin anuncio dos páginas de ayuda de su plataforma de compra, que ahora se llama «Amazon Ads Agent (antes Amazon DSP)». El remarketing a quien estuvo expuesto a un anuncio, montado desde la tarjeta de segmentación, ya no tiene tiempo de espera ni tamaño mínimo de audiencia. Además, las audiencias de DVA+ ahora se agrupan en tres: medios, retail y remarketing, y la pestaña de Display, Video y Audio pasó a llamarse DVA+. Las páginas están marcadas pa’ EE. UU. y Reino Unido.",
      cifras: [
        { v: "0", t: "mínimo de audiencia pa’ el remarketing por exposición a anuncios" },
        { v: "3", t: "grupos de audiencias en DVA+: medios, retail y remarketing" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Sin mínimo de audiencia, las campañas chiquitas también pueden perseguir a quien ya vio el anuncio. Amazon no publicó ni ventana de tiempo ni definiciones, así que toca preguntarle al representante antes de prometer resultados.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazons-ad-exposure-remarketing-needs-no-minimum-audience-size/" }]
    },
    {
      id: "vab", dep: "medios", peso: "secundaria",
      etiquetas: ["Medición", "TV", "Streaming"],
      titular: "El directorio de medición de TV del VAB sube a 24 empresas, y dos son de Viant",
      corto: "VAB: 24 firmas miden TV y streaming",
      cuerpo: "El Video Advertising Bureau (VAB) repartió el 9 de diciembre la nueva edición de su directorio de soluciones de medición avanzada: 42 páginas con 24 empresas que miden campañas de TV y streaming, cuatro más que en julio. Entraron Cint, Comscore, IRIS.TV y Jamloop. Viant es dueña de dos de las 24 (IRIS.TV y TVision), pero solo la ficha de IRIS.TV lo dice. Los perfiles los escribe cada empresa y sus cifras no están verificadas por terceros.",
      cifras: [
        { v: "24", t: "empresas de medición en el directorio, contra 20 en julio" },
        { v: "12", t: "casos de estudio incluidos" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/vabs-tv-measurement-directory-grows-to-24-firms-two-owned-by-viant/" }]
    },

    {
      id: "dovemen", dep: "creatividad", peso: "principal",
      etiquetas: ["Super Bowl", "Dove Men", "BBDO"],
      titular: "Dove Men vuelve al Super Bowl después de 12 años, y esta vez viene con humor",
      corto: "Dove Men vuelve al Super Bowl con humor",
      cuerpo: "Dove Men tendrá su primer anuncio en el Super Bowl en 12 años, como parte de una renovación de marca con imagen nueva, gel de baño reformulado y productos nuevos. El spot de 30 segundos, hecho con BBDO, usa el humor pa’ contrastar las cosas que a los hombres les apasionan con lo poco que se ocupan de su piel. La idea es presentarle la marca a una nueva generación. Dove Men debutó en el Super Bowl de 2010 con un comercial de humor y su último anuncio, de 2015, fue emotivo. La marca mostrará adelantos antes del juego del 14 de febrero. Unilever correrá aparte un spot de Dove, hecho con Ogilvy, que será su cuarta aparición seguida.",
      cifras: [
        { v: "12 años", t: "sin anuncio de Dove Men en el Super Bowl" },
        { v: "30 s", t: "dura el spot, hecho con BBDO" },
        { v: "14 feb", t: "fecha del Super Bowl 61" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Una marca que nació con humor, se fue a lo emotivo y ahora vuelve a reírse: es la prueba de que el tono también se renueva. Cuando una marca se refresca, no basta con el empaque, hay que revisar cómo habla.",
      hacer: "Escoger un cliente que lleve años con el mismo tono y llevarle, antes del viernes que viene, dos rutas de copy: una en su tono de siempre y otra con humor.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/dove-men-sets-super-bowl-return-as-it-mounts-brand-refresh/876941/" }]
    },
    {
      id: "idomoo", dep: "creatividad", peso: "secundaria",
      etiquetas: ["IA", "Producción", "Samsung"],
      titular: "Samsung pone un agente de IA a producir los videos de sus pantallas, y el pitch es «10 % del precio»",
      corto: "Samsung e Idomoo producen video con IA",
      cuerpo: "Lucas, el agente de video de Idomoo, está integrado desde agosto a VXT, la herramienta de Samsung pa’ crear y manejar campañas. Con él se generan anuncios pa’ las pantallas de exterior digital de Samsung y pa’ los cortes de sus canales gratuitos de Samsung TV Plus, pero no pa’ los anuncios de la pantalla de inicio de los televisores, que Samsung considera premium. Idomoo tiene 70 empleados, ha levantado US$70 millones y la publicidad ya es la mitad de su negocio. Su cofundador dice que una agencia puede cobrar US$50,000 por la pieza con su equipo creativo o vender un paquete con IA por el 10 % de ese precio.",
      cifras: [
        { v: "10 %", t: "del precio de una producción tradicional, según el cofundador de Idomoo" },
        { v: "US$70M", t: "levantados por Idomoo hasta hoy" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Hasta los que venden la IA dejan fuera su inventario más caro: la máquina sirve pa’ volumen y pa’ pantallas donde nadie se fija en el detalle. La idea y el craft siguen siendo lo que justifica la tarifa en lo premium.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/ai/idomoo-and-samsung-want-to-make-pricey-video-ad-production-a-thing-of-the-past/" }]
    },

    {
      id: "comscore", dep: "planning", peso: "principal",
      etiquetas: ["Creadores", "Comscore", "TV"],
      titular: "Comscore: los anunciantes le pagaron a los creadores US$50,000 millones menos de lo que valen",
      corto: "Creadores: US$50,000 millones subvaluados",
      cuerpo: "Un análisis de Comscore estima que los anunciantes subvaluaron a los creadores en US$50,000 millones en 2026. Los US$11,600 millones que se gastaron en creadores este año habrían costado US$61,600 millones en TV lineal pa’ lograr la misma exposición. El CPM promedio de los creadores anda en US$7.50 contra US$30 de la TV lineal, y el contenido patrocinado retuvo cerca del 77 % de la audiencia del contenido orgánico del creador, frente a un 58 % de los anuncios de TV lineal. Entre los de 18 a 34 años, los creadores tienen tres veces la cuota de visionado de la TV. En Digiday, varios ejecutivos dicen que la brecha no se va a cerrar rápido mientras no haya una medición comparable.",
      cifras: [
        { v: "US$50,000M", t: "lo que Comscore calcula que se subvaluó a los creadores en 2026" },
        { v: "US$7.50 vs US$30", t: "CPM promedio de creadores contra TV lineal" },
        { v: "77 % vs 58 %", t: "audiencia retenida: contenido patrocinado de creadores contra anuncios de TV lineal" },
        { v: "3x", t: "la cuota de visionado de los creadores entre los de 18 a 34, frente a la TV" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Si a los creadores se les sigue tratando como presupuesto creativo y no de medios, nunca entran en la comparación del plan. El dato de Comscore te da con qué ponerlos en la misma tabla que la TV.",
      hacer: "En el plan 2027 de un cliente, meter a los creadores como línea de medios y compararlos con la TV por costo por audiencia retenida, no solo por CPM.",
      fuentes: [
        { nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/advertisers-undervalued-creator-media-by-50b-in-2026-comscore/876519/" },
        { nombre: "Digiday", url: "https://digiday.com/media/creators-are-undervalued-by-50-billion-but-closing-the-gap-with-tv-will-take-time/" }
      ]
    },
    {
      id: "cmos", dep: "planning", peso: "secundaria",
      etiquetas: ["CMO", "Presupuesto", "Estudio"],
      titular: "Solo el 32 % de los CMO cree que el presupuesto le alcanza pa’ lo que viene",
      corto: "32 % de los CMO dice que el dinero alcanza",
      cuerpo: "La última encuesta de The Conference Board, hecha entre septiembre y octubre a 28 CMO y 66 directores de comunicación, encontró que solo el 32 % de los CMO cree que su presupuesto le permite enfrentar lo que viene: casi un mínimo histórico y 18 puntos menos que en el reporte anterior de 2026. Apenas la mitad se siente satisfecha con el reconocimiento a su trabajo, contra 57 % antes. Del otro lado, 57 % dice que su equipo le responde bien, frente a 42 % antes, y 82 % está contento en su puesto.",
      cifras: [
        { v: "32 %", t: "de los CMO cree que su presupuesto le alcanza, 18 puntos menos que antes" },
        { v: "50 %", t: "satisfecho con el reconocimiento, contra 57 % en la medición anterior" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un CMO con poco presupuesto y poco reconocimiento necesita que la agencia le dé números pa’ defenderse frente al CEO. Llegar con el impacto de negocio, y no solo con métricas de medios, es lo que te pone en su mesa.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/cmos-see-marketings-business-impact-grow-ceos-arent-so-sure/876840/" }]
    },

    {
      id: "agentes", dep: "data", peso: "principal",
      etiquetas: ["IA", "Competencia", "Alemania"],
      titular: "El regulador alemán avisa: los agentes de compras de IA caen en trampas de diseño más que la gente",
      corto: "Alemania: los agentes de IA se dejan engañar",
      cuerpo: "El Bundeskartellamt, la autoridad de competencia de Alemania, publicó el 8 de diciembre un documento de trabajo de 97 páginas sobre agentes de IA y competencia. No acusa a ninguna empresa ni propone reglas nuevas, pero enumera 11 riesgos, entre ellos el autofavorecimiento, la dependencia por el contexto personal y la colusión entre agentes. Cita un experimento de Stanford en el que los patrones oscuros desviaron a los usuarios de agentes en más del 70 % de los casos, contra cerca del 30 % de las personas solas, y advierte que la influencia pagada sobre las recomendaciones de un agente puede ser difícil de detectar. El 9 de diciembre, el regulador británico abrió una investigación a Meta por restringir agentes de IA rivales en WhatsApp.",
      cifras: [
        { v: "+70 %", t: "de los casos en que los patrones oscuros desviaron a usuarios de agentes, contra ~30 % en humanos solos" },
        { v: "11", t: "riesgos para la competencia que identifica el documento" },
        { v: "~58 %", t: "de las solicitudes a sitios web en junio de 2026 las hicieron sistemas automatizados" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Si el que compra es un agente, la batalla por la vitrina se muda a lo que el agente recomienda, y ahí la publicidad pagada puede quedar escondida.",
        "Los reguladores ya están mirando: lo que hoy es un documento de estudio mañana puede ser un caso."
      ],
      hacer: "Hacer esta semana una lista de los clientes que venden en línea y revisar si su tienda bloquea o deja pasar a los agentes de compras; llevarles la recomendación por escrito.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/bundeskartellamt-warns-ai-shopping-agents-may-shop-for-their-owners/" }]
    },
    {
      id: "cimm", dep: "data", peso: "secundaria",
      etiquetas: ["Medición", "Europa", "WFA"],
      titular: "En Europa, la medición entre medios no se frena por el código, sino por los acuerdos",
      corto: "CIMM y WFA: los acuerdos frenan la medición",
      cuerpo: "La CIMM y la Federación Mundial de Anunciantes (WFA) publicaron el 9 de diciembre una revisión de más de 110 páginas sobre la medición cruzada de medios en Europa, tras consultar a unas 100 organizaciones. Conclusión: hubo avances grandes en TV y streaming, pero la medición verificada que incluya video en línea, social y display sigue siendo limitada, y los obstáculos principales son los acuerdos sobre datos, auditorías y financiamiento. Citan un estudio pa’ la Comisión Europea en el que solo el 58 % de 50 anunciantes dijo que Google, Meta o Amazon le dieron datos crudos pa’ verificar, y apenas el 45 % recibió datos de frecuencia.",
      cifras: [
        { v: "58 %", t: "de 50 anunciantes recibió datos crudos de Google, Meta o Amazon pa’ verificar" },
        { v: "45 %", t: "recibió datos de frecuencia" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si en Europa, con reguladores encima, casi la mitad de los anunciantes no recibe datos pa’ verificar, en el patio hay que pedirlos con más razón. La frecuencia real entre plataformas sigue siendo un punto ciego.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/deals-not-code-slow-europes-cross-media-measurement-cimm-and-wfa-find/" }]
    },

    {
      id: "miniaturas", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "Miniaturas", "Creadores"],
      titular: "YouTube estrena miniaturas dinámicas: sube hasta tres y la plataforma escoge cuál enseñarle a cada quien",
      corto: "YouTube: tres miniaturas por video",
      cuerpo: "YouTube lanzó las miniaturas dinámicas: los creadores pueden subir hasta tres versiones por video y el sistema escoge cuál mostrar según el historial de cada persona. Como explicó su CEO, Neal Mohan, quien descubre tu canal por primera vez puede reaccionar a una miniatura muy distinta a la que engancha a un suscriptor de años. La función se presentó en el evento Made On de septiembre, junto con herramientas de IA que generan miniaturas a partir de instrucciones.",
      cifras: [
        { v: "3", t: "miniaturas por video que YouTube puede rotar según quién mira" },
        { v: "Made On", t: "el evento de septiembre donde YouTube la adelantó" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "La miniatura deja de ser una sola apuesta y se vuelve un set de versiones pa’ públicos distintos. El que diseñe pensando en el nuevo y en el fiel a la vez va a sacarle más a cada video.",
      hacer: "En los próximos tres videos de YouTube de un cliente, subir tres miniaturas: una pa’ el que no conoce la marca, una pa’ el suscriptor y una con el producto de frente.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-launches-dynamic-thumbnails/877023/" }]
    },
    {
      id: "editassist", dep: "content", peso: "secundaria",
      etiquetas: ["IA", "YouTube", "Edición"],
      titular: "YouTube prueba Edit Assist: le dices en inglés lo que quieres y te organiza el video",
      corto: "YouTube prueba un editor que conversa",
      cuerpo: "YouTube empezó a probar en vivo su edición con IA por conversación. En la app YouTube Create se llama Edit Assist y en Shorts aparece como «Help me edit». Se le habla en inglés pa’ pedirle que organice los clips, le ponga título al video o escoja música movida, y el creador puede pasar del chat al editor cuando quiera. No genera imágenes sintéticas: solo organiza y edita lo que ya se grabó. Por ahora está en manos de creadores escogidos en 14 países, entre ellos Argentina, Brasil y Estados Unidos.",
      cifras: [
        { v: "14", t: "países con creadores en la prueba" },
        { v: "0", t: "imágenes sintéticas: solo edita material ya grabado" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-tests-conversational-ai-editing-tools/877032/" }]
    },

    {
      id: "bachata", dep: "rd", peso: "principal", para: ["content", "creatividad", "medios"],
      etiquetas: ["Música", "Bachata", "Tendencia"], fecha: "11 dic 2026",
      titular: "Hoy es el Día Nacional de la Bachata, y los números lo celebran: El Chaval anda en 2.8 millones de oyentes y Zacarías Ferreira, en Doble Diamante",
      corto: "Día de la Bachata con números de diamante",
      cuerpo: "Cada 11 de diciembre se celebra el Día Nacional de la Bachata, el género que ya grabaron Chayanne, Rosalía, Draco Rosa, Shakira y Manuel Turizo, entre otros, como recuerda N Digital. Y llega con buenos números: El Chaval de la Bachata anunció que es el tercer bachatero más escuchado del mundo en Spotify, detrás de Romeo Santos y Prince Royce, con 2.8 millones de oyentes mensuales. Zacarías Ferreira, por su lado, recibió de la RIAA la certificación Doble Diamante, equivalente a 20 veces Platino, por «La asesina», de 2017, que se suma al Diamante de «El intruso».",
      cifras: [
        { v: "2.8 millones", t: "de oyentes mensuales de El Chaval de la Bachata en Spotify" },
        { v: "3.º", t: "lugar de El Chaval entre los bachateros más escuchados del mundo en Spotify" },
        { v: "20x Platino", t: "lo que equivale el Doble Diamante de «La asesina», de Zacarías Ferreira" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La bachata tradicional sigue conectando con oyentes nuevos en plataformas digitales, y eso la hace un territorio de marca con audiencia probada. Pa’ las marcas que viven de la fiesta, la comida o la diáspora, es una conversación que ya está caliente.",
      hacer: "Hoy mismo, montar una pieza de redes por el Día de la Bachata pa’ un cliente que viva de la fiesta o la diáspora, y anotar el 11 de diciembre en el calendario de contenido 2027.",
      fuentes: [
        { nombre: "N Digital", url: "https://n.com.do/2026/12/11/en-el-dia-de-la-bachata-el-genero-dominicano-que-conquisto-a-artistas-internacionales/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/10/el-chaval-de-la-bachata-en-spotify-y-su-exito-internacional/3745926" },
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/musica/20261211/zacarias-ferreira-alcanza-certificaciones-doble-diamante-diamante_933399.html" }
      ]
    },
    {
      id: "banca", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Banca", "Economía"], fecha: "10 dic 2026",
      titular: "La banca dominicana gana RD$75,981 millones a septiembre, 15.4 % más que el año pasado",
      corto: "La banca gana 15.4 % más",
      cuerpo: "Según las cifras de la Superintendencia de Bancos que recoge El Dinero, el sistema financiero ganó RD$75,981 millones después de impuestos al cierre de septiembre de 2026, RD$10,138 millones más que en el mismo período de 2025. Los ingresos financieros llegaron a RD$342,200 millones, 5.5 % más, y los ingresos por comisiones de servicios subieron 8.7 %, hasta RD$62,357 millones.",
      cifras: [
        { v: "RD$75,981M", t: "ganancias netas de la banca a septiembre de 2026" },
        { v: "+15.4 %", t: "frente al mismo período de 2025" },
        { v: "+8.7 %", t: "en ingresos por comisiones de servicios" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La banca es de los anunciantes más grandes del patio, y con ganancias creciendo hay espacio pa’ pedir presupuesto de 2027 con argumentos.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391557/ganancias-de-la-banca-dominicana-crecen-15-4-tras-alcanzar-rd75981-millones-a-septiembre-de-2026/" }]
    },
    {
      id: "plazalama", dep: "rd", peso: "secundaria", para: ["creatividad", "planning"],
      etiquetas: ["Retail", "Navidad", "Experiencia"], fecha: "10 dic 2026",
      titular: "Plaza Lama abre «La Casa de los Juguetes» pa’ que los niños prueben antes de pedir",
      corto: "Plaza Lama abre «La Casa de los Juguetes»",
      cuerpo: "Plaza Lama inauguró en su sucursal de la avenida 27 de Febrero «La Casa de los Juguetes», una propuesta de temporada navideña donde los niños y sus familias pueden tocar, explorar y probar los juguetes antes de escoger el regalo, más allá de la góndola. Camila Canaan, gerente de Promociones, explicó que la idea es transformar la experiencia de compra pa’ que los padres participen en la elección.",
      tocaTitulo: "¿Y eso qué?",
      toca: "En plena temporada, el retail del patio está apostando a la experiencia en tienda pa’ diferenciarse. Es una idea fácil de amplificar en redes con contenido de familias jugando.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/10/plaza-lama-abre-la-casa-de-los-juguetes/3746082" }]
    },
    {
      id: "manni", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Videojuegos", "Talento", "IA"], fecha: "11 dic 2026",
      titular: "Manni L. Pérez gana Mejor Interpretación en The Game Awards por GTA VI, y defiende el talento humano frente a la IA",
      corto: "Manni L. Pérez gana por GTA VI",
      cuerpo: "La actriz de raíces dominicanas y puertorriqueñas Manni L. Pérez ganó el premio a Mejor Interpretación en The Game Awards 2026 por su papel de Lucía Caminos en GTA VI, de Rockstar Games, juego en el que también participa el actor dominicano Manny Pérez. En su discurso, reivindicó el valor del talento humano frente a la inteligencia artificial.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Talento con raíz dominicana en el juego más esperado del año es una historia que la diáspora va a compartir, y el mensaje de talento humano frente a la IA conecta con la conversación que tienen hoy las agencias.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/talento-dominicano-hace-historia-en-los-videojuegos-con-el-triunfo-de-manni-l-perez-en-gta-vi/" }]
    },
    {
      id: "citi", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Economía", "Proyección", "2027"], fecha: "10 dic 2026",
      titular: "Citi ve a RD creciendo fuerte en 2027, aunque el petróleo es el riesgo",
      corto: "Citi: RD sigue creciendo en 2027",
      cuerpo: "En su último Citi Economic Outlook del año, los economistas de Citi dijeron que República Dominicana mantendría un ritmo sólido de crecimiento en 2027, con Centroamérica y el Caribe más dinámicos que América Latina, pa’ la que proyectan apenas 1.7 %. Entre los riesgos, Citi pone en 30 % la probabilidad de precios más altos del petróleo en el primer semestre de 2027 y prevé dos alzas de 25 puntos básicos en la tasa de la Reserva Federal, en diciembre y enero.",
      cifras: [
        { v: "1.7 %", t: "crecimiento que Citi proyecta pa’ América Latina en 2027" },
        { v: "30 %", t: "probabilidad de un petróleo más caro en el primer semestre de 2027" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/macroeconomia/2026/12/10/citi-proyecta-rd-mantendra-solido-crecimiento-economico-en-2027/3745909" }]
    }
  ],

  pizarra: ["youtubecompra", "dovemen", "comscore", "agentes", "miniaturas", "bachata"],

  frases: [
    { dep: "medios", texto: "En YouTube el anuncio ya no te manda a la tienda: el anuncio es la tienda, y en la TV conectada se compra en dos clics.", uso: "para conversaciones de commerce y CTV" },
    { dep: "planning", texto: "Comscore calcula que lo que se gastó en creadores este año habría costado más de cinco veces en TV lineal pa’ la misma exposición.", uso: "para defender creadores en el plan 2027" },
    { dep: "data", texto: "En un experimento citado por el regulador alemán, los trucos de diseño desviaron a los agentes de IA en más del 70 % de los casos.", uso: "para conversaciones de IA y comercio agéntico" },
    { dep: "creatividad", texto: "Hasta Samsung deja fuera de la IA su pantalla más cara: la máquina hace volumen, pero lo premium sigue siendo de la gente.", uso: "para defender la tarifa creativa" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "YouTube vende dentro del anuncio" },
      { id: "creatividad", texto: "Dove Men vuelve al Super Bowl" },
      { id: "planning", texto: "Los creadores, subvaluados por US$50,000M" },
      { id: "data", texto: "Los agentes de IA caen en trampas" },
      { id: "content", texto: "Tres miniaturas por video en YouTube" },
      { id: "rd", texto: "Zoom a RD: el Día de la Bachata" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "youtubecompra", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "comscore", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Antes de cerrar el plan 2027, pon a los creadores en la tabla de medios: Comscore dice que lo invertido en ellos este año habría costado US$61,600 millones en TV lineal."
    },
    data: {
      tipo: "secreto", nota: "cimm", titulo: "Destapa el expediente",
      texto: "En un estudio pa’ la Comisión Europea, solo el [[58 %]] de 50 anunciantes dijo recibir datos crudos de Google, Meta o Amazon pa’ verificar, y apenas el [[45 %]] recibió datos de frecuencia."
    },
    content: {
      tipo: "prompt", nota: "editassist", titulo: "Arma tu pedido pa’ Edit Assist",
      intro: "Con Edit Assist de YouTube (en prueba, solo en inglés y sin generar imágenes), ayúdame a escribir en inglés el pedido para:",
      opciones: [
        "Organizar los clips que subí en el orden de la historia",
        "Ponerle un título al video",
        "Escoger música movida pa’l video"
      ],
      cierre: "Dame el pedido corto y claro, y dime qué ajustes conviene revisar a mano en el editor después."
    },
    rd: {
      tipo: "pregunta", nota: "bachata", titulo: "La pregunta del patio",
      p: "¿Cuántos oyentes mensuales tiene El Chaval de la Bachata en Spotify?",
      opciones: ["1.2 millones", "2.8 millones", "5 millones"], correcta: 1,
      explicacion: "Son 2.8 millones, y con eso es el tercer bachatero más escuchado del mundo en Spotify, detrás de Romeo Santos y Prince Royce."
    }
  }
};
