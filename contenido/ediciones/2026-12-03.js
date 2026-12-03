/*
  El Pulso Publicitario · edición N.º 337 · 3 de diciembre de 2026
  ------------------------------------------------
  Estructura según la plantilla del 11 de septiembre de 2026.
*/
window.EDICION = {
  numero: 337,
  fechaISO: "2026-12-03",
  fecha: "Jueves 3 de diciembre 2026",
  fechaCorta: "3 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El que controla la puerta pone las reglas: Apple en Safari, Disney en el Super Bowl, Instagram en lo que recomienda. Planifica sabiendo eso.",
    largo: "Hoy se nota quién tiene la llave. Apple puede sacar de Safari a cualquier proveedor de identidad con una lista que nadie ve. Disney vende el Super Bowl como si fuera un upfront y trae su propia medición. Instagram saca de las recomendaciones el contenido hecho con IA que no se etiquete. Y aquí en el patio, el Banco Central confirma que el Viernes Negro ya no es un fin de semana: las compras con tarjeta subieron 25.8 % en to’ noviembre. El consejo: revisa en cada cliente qué parte del plan depende de una puerta que otro controla, y ten listo el plan B antes de que te la cierren.",
    corto: "Esta semana haz una lista, cliente por cliente, de lo que depende de Safari, de una plataforma o de un evento grande, y ponle un plan B a cada uno.",
    porDep: {
      medios: "Disney ya vendió el Super Bowl más rápido que nunca. Pa’ los eventos grandes de 2027, la conversación con el canal empieza ahora, no en enero.",
      creatividad: "Spotify hizo su primera pieza global con la vergüenza de cada quien al ver su Wrapped. El insight bueno está en lo que la gente admite con una sonrisa.",
      planning: "Reddit dice que el 80 % de los compradores navideños de 2025 descubrió productos en sus conversaciones. Mete los foros en el viaje de compra, no solo las redes.",
      data: "Si la medición de tu cliente depende de un proveedor de identidad en iPhone, pregúntale hoy qué hace si Safari lo bloquea mañana.",
      content: "Si usas IA pa’ una imagen o un video realista, etiquétalo. Instagram ya lo saca de las recomendaciones si no lo haces.",
      rd: "El dominicano ya compra en to’ noviembre y no solo el último fin de semana. Pa’ 2027, la oferta de Viernes Negro se planifica como un mes, no como un día."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Disney vende el Super Bowl 61 con 18 anunciantes nuevos y medición propia · Walmart DSP abre CTV y deportes en vivo de TripleLift · Snap Smart Assistant llega a to’s los anunciantes" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Spotify estrena su primera pieza global de Wrapped con Karol G y el Barça · Don Julio y DoorDash ponen a Lil Jon y Big Sean a salvar al que llega sin regalo" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Las marcas usan Reddit como embudo completo en Navidad · NIQ y Similarweb conectan lo que recomienda la IA con las ventas en más de 90 tiendas en línea" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Apple cambia a una lista secreta pa’ bloquear proveedores de identidad en Safari · Instagram empieza este mes a aplicar el acuerdo de protección de menores en EE. UU." },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Microsoft Clarity le da 22 herramientas a tu asistente de IA pa’ ver quién te cita y qué bots te visitan · Instagram saca de las recomendaciones la IA sin etiqueta" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Black Friday sube 25.8 % las compras con tarjeta · La JCE discute las reglas pa’ que las empresas usen tu rostro y tus huellas · 66 rodajes y más de RD$13,000 millones en cine · RD$340 mil millones circulan en diciembre · Oro pa’ Mujer BHD · Port Samaná recibe su segundo crucero" }
  },

  notas: [
    {
      id: "disneysb", dep: "medios", peso: "principal",
      etiquetas: ["TV", "Deportes", "Super Bowl", "Disney"],
      titular: "Disney vende el Super Bowl 61 como un upfront: 18 anunciantes nuevos, espacios agotados y medición propia",
      corto: "Disney vende el Super Bowl 61 como un upfront",
      cuerpo: "Disney presentó en Nueva York cómo va a vender y transmitir el Super Bowl 61, el primero que pasa por ESPN, en un evento con formato de upfront. Rita Ferro, presidenta global de publicidad de Disney, dijo que el juego trae ingresos y precios récord, 18 anunciantes que debutan en el Super Bowl (entre ellos Quince y Waymo, de Google) y espacios que se vendieron más rápido que en cualquier final anterior. Se ha reportado que Disney pidió hasta US$12 millones por algunos espacios. Pa’ medir, Disney va a juntar los datos propios de su streaming con el panel de Nielsen en su clean room: es el primer medio que lo hace en un Super Bowl. El juego va el 14 de febrero por ABC y ESPN, y también por Disney+, Hulu y la app de ESPN.",
      cifras: [
        { v: "18", t: "anunciantes que debutan en el Super Bowl con Disney" },
        { v: "US$12 M", t: "lo que, según reportes, Disney pidió por algunos espacios" },
        { v: "14 feb", t: "fecha del Super Bowl 61, por ABC, ESPN, Disney+, Hulu y la app de ESPN" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El evento más caro de la TV ya se compra con datos propios del canal más el panel de Nielsen, y con paquetes que se estiran a los Óscar y otros eventos. Quince fue por el Super Bowl y terminó comprando más momentos. Así se van a vender los eventos grandes de 2027.",
      hacer: "Esta semana, pídele a los canales con los que compras eventos grandes (Serie del Caribe, finales, especiales de fin de año) qué medición ofrecen más allá del rating, y llévale al cliente un paquete que junte dos o tres momentos en vez de uno solo.",
      fuentes: [
        { nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/with-super-bowl-61-disney-builds-new-template-for-tentpole-advertising/876080/" },
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/tv/disney-and-espn-are-kicking-off-super-bowl-advertising-early-with-an-upfront-like-event/" }
      ]
    },
    {
      id: "walmarttl", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "CTV", "Walmart"],
      titular: "Walmart DSP abre el CTV y los deportes en vivo de TripleLift pa’ comprar con datos de comprador",
      corto: "Walmart DSP suma CTV y deportes en vivo de TripleLift",
      cuerpo: "TripleLift puso su inventario de CTV a la venta pa’ los anunciantes de Walmart Connect a través de Walmart DSP. Trae acuerdos de CTV en toda su red, paquetes de deportes en vivo y formatos de alto impacto, y TripleLift hace la creatividad de los formatos de display sin costo adicional. La compra se activa con el equipo de ventas de TripleLift. El anuncio no dice qué ligas ni qué canales entran, ni precios.",
      cifras: [
        { v: "2 dic", t: "fecha del anuncio de TripleLift" },
        { v: "+36 %", t: "crecimiento de Walmart Connect en EE. UU. en su tercer trimestre fiscal" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El dato de comprador del supermercado ya llega a la pantalla grande y a los deportes en vivo, en una sola compra. Es la misma idea que el retail media local va a querer copiar.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/walmarts-shopper-data-gets-a-ticket-to-live-sports-via-triplelift/" }]
    },
    {
      id: "snapassist", dep: "medios", peso: "secundaria",
      etiquetas: ["Snapchat", "IA", "Ads Manager"],
      titular: "Snap Smart Assistant llega a to’s los anunciantes, y las consultas a soporte humano bajan casi a la mitad",
      corto: "Snap Smart Assistant, pa’ to’s los anunciantes",
      cuerpo: "Snapchat abrió pa’ to’s los anunciantes del mundo su Snap Smart Assistant, un asistente de IA dentro de Ads Manager que contesta preguntas en lenguaje natural y guía paso a paso al armar la campaña. Arrancó en junio con anunciantes escogidos. Snap dice que entre septiembre y octubre los chats con soporte humano bajaron casi a la mitad, y que esto es el primer paso hacia un asistente que maneje la campaña completo.",
      cifras: [{ v: "~50 %", t: "menos chats con soporte humano entre septiembre y octubre" }],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/snapchat-expands-ai-powered-bot-assistance-to-all-advertisers/876233/" }]
    },

    {
      id: "wrapped", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Spotify", "Wrapped"],
      titular: "Spotify estrena la primera pieza global de Wrapped: Karol G y el Barça confiesan lo que de verdad escucharon",
      corto: "Spotify hace su primera pieza global de Wrapped",
      cuerpo: "Con el lanzamiento de Wrapped 2026, el 2 de diciembre, Spotify estrenó su primera película de marca global pa’ la campaña. La hizo su equipo interno y sale con Karol G, Don Toliver, Trueno y jugadores del FC Barcelona confesando sus hábitos de escucha del año. Jeremy Wirth, jefe global de creatividad de Spotify, dijo a ADWEEK que se inspiraron en ese momento en que sale Wrapped y te toca admitir lo que escuchaste, lo bueno y lo malo. La campaña corre en casi 34 mercados, y este año Bad Bunny es otra vez el artista más escuchado del mundo, por quinta vez, con más de 19,500 millones de reproducciones.",
      cifras: [
        { v: "1.ª", t: "película de marca global de Spotify pa’ Wrapped" },
        { v: "~34", t: "mercados de la campaña global" },
        { v: "19,500 M", t: "reproducciones de Bad Bunny, artista más escuchado del mundo por quinta vez" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Wrapped funciona porque convierte un dato personal en algo que la gente quiere enseñar, aunque le dé un chin de vergüenza. Esa misma mecánica sirve pa’ bancos, telefónicas, supermercados y cualquier marca que tenga datos de uso de sus clientes.",
      hacer: "Esta semana, escoge un cliente con datos de uso (banco, telefónica, delivery o supermercado) y esboza en una hora su «resumen del año» pa’ el cliente final: tres datos personales, un tono que dé risa y un formato pa’ compartir en historias.",
      fuentes: [
        { nombre: "Adweek", url: "https://www.adweek.com/creativity/celebs-face-the-music-on-their-listening-habits-in-spotifys-first-global-wrapped-ad/" },
        { nombre: "PPC Land", url: "https://ppc.land/spotify-hands-brands-their-own-wrapped-with-next-years-media-plan-in-mind/" }
      ]
    },
    {
      id: "donjulio", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Don Julio", "DoorDash", "Navidad"],
      titular: "Don Julio y DoorDash ponen a Lil Jon y Big Sean a salvar al que llega a la fiesta sin regalo",
      corto: "Don Julio y DoorDash salvan al que llega sin regalo",
      cuerpo: "En un spot de 15 segundos, Lil Jon y Big Sean llegan a una fiesta navideña, ven que to’ el mundo trajo regalo y piden un Don Julio por DoorDash; a Big Sean le llega en una bolsa gigante. La campaña sale de un dato: casi 60 % de los pedidos de licores premium pa’ regalo en DoorDash en la Navidad de 2025 se hicieron entre mediados de diciembre y el 27. Desde el 16 de diciembre venden una cadena navideña edición limitada de Don Julio 1942 por US$19.42 en seis ciudades de EE. UU.",
      cifras: [
        { v: "~60 %", t: "de los pedidos de licor premium pa’ regalo llegaron entre mediados de diciembre y el 27 (2025)" },
        { v: "US$19.42", t: "precio de la cadena edición limitada, guiño al Don Julio 1942" }
      ],
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/don-julio-doordash-tap-lil-jon-and-big-sean-to-assist-last-minute-gift-giv/876115/" }]
    },

    {
      id: "reddit", dep: "planning", peso: "principal",
      etiquetas: ["Reddit", "Navidad", "Embudo"],
      titular: "Las marcas usan Reddit de arriba abajo en Navidad: del anuncio grande a la venta medida",
      corto: "Reddit se vuelve embudo completo en Navidad",
      cuerpo: "Levi’s, Sephora, Dick’s Sporting Goods y Target están usando Reddit pa’ todo el embudo esta temporada: Levi’s pasa su película navideña en plastilina y un post largo comprable sobre suéteres, Sephora tiene un quiz pa’ encontrar el regalo y Target corre su campaña en los subreddits de familia. Según Reddit, el 80 % de los compradores navideños de 2025 descubrió productos o marcas en sus conversaciones, y tres de cada cuatro usuarios lo usan pa’ buscar reseñas honestas. Su ingreso publicitario del tercer trimestre llegó a US$847 millones, 54 % más que el año pasado.",
      cifras: [
        { v: "80 %", t: "de los compradores navideños de 2025 descubrió productos en conversaciones de Reddit" },
        { v: "3 de 4", t: "usuarios usan Reddit pa’ buscar reseñas honestas de regalos" },
        { v: "US$847 M", t: "ingreso publicitario de Reddit en el tercer trimestre, +54 %" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La gente decide el regalo leyendo opiniones de otros, no solo viendo anuncios. Los foros y las reseñas son parte del viaje de compra, y en Navidad pesan más.",
      hacer: "Antes del viernes, revisa en Reddit y en los grupos locales qué dice la gente de la categoría de tu cliente más fuerte en Navidad, saca las tres dudas que más se repiten y conviértelas en mensajes pa’ las piezas de la segunda quincena.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/brands-and-retailers-are-taking-a-full-funnel-approach-to-reddit-holiday-advertising-this-bfcm/" }]
    },
    {
      id: "niq", dep: "planning", peso: "secundaria",
      etiquetas: ["IA", "Comercio", "NIQ"],
      titular: "NIQ y Similarweb conectan lo que recomienda la IA con las ventas en más de 90 tiendas en línea",
      corto: "NIQ mide qué ventas vienen de las recomendaciones de la IA",
      cuerpo: "NIQ lanzó en EE. UU. Agentic Commerce Measurement, hecho con Similarweb. Rastrea qué productos recomiendan los asistentes de IA y lo conecta con visitas y ventas medidas en más de 90 tiendas en línea de EE. UU., que no nombra. En septiembre, una encuesta de NIQ encontró que 51 % de los consumidores de EE. UU. usó al menos una herramienta de IA pa’ comprar en el último mes. El precio no se publicó.",
      cifras: [
        { v: "90+", t: "tiendas en línea de EE. UU. de donde salen los datos de venta" },
        { v: "51 %", t: "de consumidores de EE. UU. usó IA pa’ comprar en el último mes (septiembre)" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/niq-links-ai-shopping-picks-to-sales-at-over-90-us-e-retailers/" }]
    },

    {
      id: "webkit", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Apple", "Safari", "Identidad"],
      titular: "Apple cambia a una lista secreta pa’ bloquear proveedores de identidad en Safari",
      corto: "Apple bloquea en Safari con una lista secreta",
      cuerpo: "En la beta pública de iOS 27.3, que salió el martes, WebKit (el motor de todos los navegadores del iPhone, Chrome incluido) dejó de usar una lista fija de nombres y ahora puede filtrar proveedores de ad tech, mar tech, datos e identidad con una lista dinámica que no es pública. Por ahora solo bloquea a los mismos cinco de iOS 27.2: Permutive, LiveRamp, ID5, Audigent y UID2, el marco que impulsa The Trade Desk. Pero tres fuentes le dijeron a AdExchanger que hay una lista de proveedores que llega a los cientos en un repositorio privado.",
      cifras: [
        { v: "5", t: "proveedores bloqueados hoy: Permutive, LiveRamp, ID5, Audigent y UID2" },
        { v: "Cientos", t: "de proveedores en la lista privada, según tres fuentes" },
        { v: "iOS 27.3", t: "beta pública donde llega la lista dinámica" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Apple puede sacar de Safari a un proveedor casi de un día pa’ otro, y nadie sabe de antemano quién está en la lista.",
        "WebKit avisó que también va a bloquear a los que se muden a sistemas de primera parte pa’ seguir rastreando."
      ],
      hacer: "Esta semana, haz con cada cliente la lista de proveedores de identidad y medición que usa en web, marca los que dependen de iPhone y pídeles por escrito qué pasa con los datos si Safari los bloquea.",
      fuentes: [
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/platforms/webkit-is-switching-to-a-secret-vendor-blocklist-in-the-latest-version-of-ios-27/" },
        { nombre: "PPC Land", url: "https://ppc.land/apples-ios-27-3-beta-hides-which-ad-tech-firms-safari-blocks-report-says/" }
      ]
    },
    {
      id: "igteens", dep: "data", peso: "secundaria",
      etiquetas: ["Menores", "Meta", "Regulación"],
      titular: "Instagram empieza este mes a aplicar el acuerdo de protección de menores en EE. UU.",
      corto: "Instagram aplica el acuerdo de menores",
      cuerpo: "Instagram anunció que las primeras medidas del acuerdo de Meta con 52 fiscales generales entran este mes de diciembre en las cuentas de adolescentes de 13 a 17 años en la mayoría de los estados de EE. UU., y que en 2027 vienen más. Entre ellas: un tope diario de dos horas por defecto que solo un padre puede quitar, el bloqueo de las apps de medianoche a 6:00 a. m., pausa de notificaciones en horario escolar y quitarle los likes a lo que publican los adolescentes. También aplica a quienes Instagram crea que son adolescentes por su actividad, aunque pongan fecha de adulto.",
      cifras: [
        { v: "2 horas", t: "tope diario por defecto pa’ adolescentes que viene en 2027" },
        { v: "13 a 17", t: "edades de las cuentas de adolescentes" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/instagram-implements-algorithm-opt-out-for-us-teens/876234/" }]
    },

    {
      id: "clarity", dep: "content", peso: "principal",
      etiquetas: ["IA", "Microsoft Clarity", "MCP", "GEO"],
      titular: "Microsoft Clarity le da 22 herramientas a tu asistente de IA pa’ ver quién te cita y qué bots te visitan",
      corto: "Clarity le da 22 herramientas de IA a tu asistente",
      cuerpo: "Microsoft actualizó el servidor MCP de Clarity, su herramienta gratis de analítica web. La versión 3.0.0 pasa de 3 a 30 herramientas, y 22 son de visibilidad en IA: 6 pa’ citas (cuántas veces las respuestas de IA citan tu sitio y qué páginas), 9 pa’ actividad de bots (qué rastreadores de IA entran y a qué páginas) y 7 pa’ temas (simulaciones de qué tan visible eres frente a la competencia). Se conecta con Claude Desktop y Visual Studio Code, y ahora entras con tu cuenta en el navegador. Pa’ las citas hace falta un dominio verificado, y pa’ los bots, un CDN conectado. Microsoft aclara que los informes de temas son simulaciones, no conversaciones reales.",
      cifras: [
        { v: "22", t: "herramientas de visibilidad en IA de 30 en total" },
        { v: "3 → 30", t: "herramientas del servidor MCP de Clarity entre versiones" },
        { v: "7 días", t: "rango de fechas por defecto de las consultas" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Ya no basta con saber cuánta gente llega por Google: hay que saber si la IA cita el contenido de tu cliente y qué páginas usa. Con esto lo preguntas en lenguaje normal, sin armar un tablero.",
      hacer: "Esta semana, conecta Clarity a tu asistente de IA en el sitio de un cliente que ya tenga Clarity instalado, pregunta qué páginas cita la IA y cuáles no, y lleva al calendario de enero dos piezas pa’ llenar ese hueco.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/microsoft-clarity-hands-ai-assistants-22-tools-to-track-ai-citations-and-bots/" }]
    },
    {
      id: "iglabels", dep: "content", peso: "secundaria",
      etiquetas: ["Instagram", "IA", "Etiquetas"],
      titular: "Instagram saca de las recomendaciones las fotos y videos realistas hechos con IA que no se etiqueten",
      corto: "Instagram castiga la IA sin etiqueta",
      cuerpo: "Instagram ya pedía etiquetar el contenido hecho con IA, pero ahora lo va a hacer cumplir: si detecta imágenes o videos realistas de personas o escenas hechos con IA y sin etiqueta, los saca de las recomendaciones. Vuelven a recomendarse cuando el creador lo declara o pide una revisión si cree que fue un error. Instagram admite que su sistema puede equivocarse.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/instagram-expands-enforcement-of-ai-content-labels/876230/" }]
    },

    {
      id: "blackfridayrd", dep: "rd", peso: "principal", para: ["planning", "medios", "data"],
      etiquetas: ["Consumo", "Banco Central", "Black Friday"], fecha: "2 dic 2026",
      titular: "Black Friday sube 25.8 % las compras con tarjeta en RD, y ya no es un fin de semana: es to’ noviembre",
      corto: "Black Friday sube 25.8 % las compras con tarjeta",
      cuerpo: "Santo Domingo.— El Banco Central informó que el consumo con tarjeta en los comercios creció 25.8 % en noviembre y llegó a RD$109,587.1 millones, RD$22,458.6 millones más que el año pasado. El BCRD dice que la gente ya no espera el último fin de semana de noviembre: ahora compra durante todo el mes, empujada por las ofertas de comercios y bancos. Entre enero y octubre, el comercio electrónico en tiendas locales sumó RD$184,975.6 millones, 30.9 % más, y ya es 55.1 % de las compras en línea (51.3 % en 2025). El país tiene 243,741 terminales de pago, 166.4 % más que en 2020.",
      cifras: [
        { v: "+25.8 %", t: "consumo con tarjeta en noviembre: RD$109,587.1 millones" },
        { v: "+30.9 %", t: "comercio electrónico local de enero a octubre" },
        { v: "55.1 %", t: "de las compras en línea ya se hacen en comercios locales" },
        { v: "243,741", t: "terminales de pago en octubre de 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El Viernes Negro dominicano se estiró a un mes completo, y la compra en línea local ya le gana a la de afuera. Eso cambia cómo se reparte la pauta de noviembre y cuánto pesa lo digital.",
      hacer: "Esta semana, cruza las ventas de noviembre de tu cliente de retail por semana con su pauta, y si la venta se repartió en to’ el mes, propón pa’ 2027 una campaña de cuatro semanas en vez de un pico de tres días.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/12/02/black-friday-impulsa-el-consumo-con-tarjetas-en-rd/3738087" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/black-friday-disparo-25-8-las-compras-con-tarjeta-en-rd/" }
      ]
    },
    {
      id: "jcebiometria", dep: "rd", peso: "secundaria", para: ["data"],
      etiquetas: ["Privacidad", "JCE", "Biometría"], fecha: "3 dic 2026",
      titular: "La JCE discute hoy las reglas pa’ que las empresas usen tu rostro y tus huellas",
      corto: "La JCE discute las reglas de datos biométricos",
      cuerpo: "La Junta Central Electoral hace este jueves, a las 3:00 p. m., una audiencia pública sobre su borrador de reglamento pa’ recolectar, guardar y usar los datos biométricos y personales de la cédula, como el rostro y las huellas. El reglamento también regula cómo empresas e instituciones acceden a los servicios de consulta, verificación y certificación de identidad de la JCE. Antes de aprobarlo, partidos, ciudadanos e instituciones pueden presentar observaciones.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Bancos, telefónicas y apps que validan identidad con la JCE van a tener reglas nuevas. Si tu cliente usa reconocimiento facial o verificación de cédula, esto le toca.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/03/que-haran-las-empresas-con-tu-rostro-y-tus-huellas-jce-debate-hoy-las-reglas-de-privacidad/" }]
    },
    {
      id: "cinerd", dep: "rd", peso: "secundaria", para: ["medios", "creatividad", "content"],
      etiquetas: ["Cine", "DGCINE", "Producción"], fecha: "3 dic 2026",
      titular: "66 rodajes y más de RD$13,000 millones: el cine en RD tiene su año, con Keanu Reeves al frente",
      corto: "66 rodajes y RD$13,000 millones en cine",
      cuerpo: "Según datos de la Dirección General de Cine (DGCINE) dados a Diario Libre, en 2026 se han rodado 66 producciones en el país con presupuestos de más de RD$13,000 millones. Encabeza «Shiver», con Keanu Reeves y dirigida por Tim Miller, con RD$3,702.3 millones. 52 de los rodajes usaron los incentivos de la Ley 108-10, y los documentales crecieron: se rodaron 30 títulos de ese género.",
      cifras: [
        { v: "66", t: "producciones rodadas en RD en 2026" },
        { v: "RD$13,000 M+", t: "en presupuestos" },
        { v: "30", t: "documentales" }
      ],
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/12/03/inversion-en-rodajes-de-cine-en-republica-dominicana-alcanza-cifras-re/3738223" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/el-cine-dominicano-moviliza-mas-de-rd13000-millones-en-2026/" }
      ]
    },
    {
      id: "dineroDic", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Consumo", "Regalía", "Diciembre"], fecha: "3 dic 2026",
      titular: "Más de RD$340 mil millones van a circular en diciembre entre sueldos y regalía",
      corto: "RD$340 mil millones circulan en diciembre",
      cuerpo: "Con el salario trece y el sueldo del mes, más de RD$340 mil millones llegarán a manos de los trabajadores públicos y privados en diciembre, según un cálculo con datos oficiales que reporta El Día. Solo la regalía de servidores públicos, pensionados, policías y militares suma unos RD$35,619.3 millones, según la Tesorería Nacional. El economista Antonio Ciriaco explica que el impulso se nota sobre todo en comercio y servicios, aunque una parte se va a ahorro y a pagar préstamos y tarjetas.",
      cifras: [
        { v: "RD$340,000 M", t: "en sueldos y regalía que circulan en diciembre" },
        { v: "RD$35,619.3 M", t: "regalía del sector público" }
      ],
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/mas-de-rd340-mil-millones-circularan-en-diciembre-por-doble-sueldo/" }]
    },
    {
      id: "mujerbhd", dep: "rd", peso: "secundaria", para: ["creatividad", "planning"],
      etiquetas: ["Premios", "Banca", "BHD"], fecha: "2 dic 2026",
      titular: "¡Wepa! Mujer BHD se lleva el Oro en los premios de Fintech Americas",
      corto: "Oro pa’ Mujer BHD en Fintech Americas",
      cuerpo: "El Banco BHD ganó Oro en los Premios a los Innovadores Financieros en las Américas 2027 de Fintech Americas, en la categoría de Sostenibilidad y Responsabilidad Social, por su Estrategia de Género Mujer BHD. La iniciativa existe desde 2015 y junta cultura interna, productos financieros pa’ empresarias y programas sociales. Josefina Navarro, vicepresidenta ejecutiva de Comunicación Corporativa y Responsabilidad Social del banco, figura entre los dominicanos reconocidos.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/mercado-women/executive-profiles/mujer-bhd-la-estrategia-que-gano-oro-en-los-fintech-americas/" }]
    },
    {
      id: "portsamana", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Cruceros", "Samaná"], fecha: "2 dic 2026",
      titular: "Port Samaná recibe su segundo crucero con 3,516 pasajeros y apunta a un millón de visitantes en 2030",
      corto: "Port Samaná recibe su segundo crucero",
      cuerpo: "A pocos días de inaugurado, Port Samaná, en Arroyo Barril, recibió el Adventure of the Seas, de Royal Caribbean, con 3,516 pasajeros. La terminal, de ITM Group en alianza público-privada con una inversión de unos US$90 millones, recibe barcos de hasta 5,800 pasajeros. Las proyecciones son 230,000 cruceristas en 2027, unos 540,000 en 2028 y un millón al año pa’ 2030.",
      cifras: [
        { v: "3,516", t: "pasajeros del segundo crucero" },
        { v: "230,000", t: "cruceristas proyectados pa’ 2027" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/02/port-samana-recibe-su-segundo-crucero/3738311" }]
    }
  ],

  pizarra: ["disneysb", "wrapped", "reddit", "webkit", "clarity", "blackfridayrd"],

  frases: [
    { dep: "data", texto: "Apple ya no publica a quién bloquea en Safari: la lista es privada y puede crecer cuando quiera.", uso: "para conversaciones de medición y riesgo en iPhone" },
    { dep: "medios", texto: "Disney vendió el Super Bowl más rápido que nunca y trae su propia medición con Nielsen: el evento grande ya se compra con datos.", uso: "para conversaciones de TV y eventos grandes" },
    { dep: "planning", texto: "En RD el Viernes Negro ya dura un mes: las compras con tarjeta subieron 25.8 % en to’ noviembre, según el Banco Central.", uso: "para conversaciones de temporada y presupuesto 2027" },
    { dep: "creatividad", texto: "Spotify convirtió la vergüenza de ver tu propio Wrapped en su primera pieza global. El mejor insight es lo que la gente admite riéndose.", uso: "para conversaciones de ideas con datos de clientes" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Disney vende el Super Bowl como upfront" },
      { id: "creatividad", texto: "La primera pieza global de Wrapped" },
      { id: "planning", texto: "Reddit como embudo completo en Navidad" },
      { id: "data", texto: "La lista secreta de Apple en Safari" },
      { id: "content", texto: "Clarity y las citas de la IA" },
      { id: "rd", texto: "Zoom a RD: Black Friday +25.8 %" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "disneysb", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "reddit", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "La segunda quincena es de reseñas: el 80 % de los compradores navideños de 2025 descubrió productos en conversaciones de Reddit, y tres de cada cuatro buscan ahí opiniones honestas. Pon las dudas del comprador en las piezas de cierre."
    },
    data: {
      tipo: "secreto", nota: "webkit", titulo: "Destapa el expediente",
      texto: "En la beta de iOS 27.3, Safari bloquea por ahora a [[cinco proveedores]] de identidad, pero según tres fuentes la lista privada de WebKit llega a [[los cientos]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "clarity", titulo: "Arma tu pregunta pa’ Clarity",
      intro: "Con el servidor MCP de Microsoft Clarity conectado al sitio de mi cliente, ayúdame con lo siguiente:",
      opciones: [
        "Dime cuántas veces las respuestas de IA citaron el sitio en los últimos 7 días y qué páginas son las más citadas",
        "Separa las citas de marca de las que no son de marca",
        "Dime qué rastreadores de IA visitaron el sitio y qué páginas pidieron",
        "Muéstrame la proporción entre rastreo y visitas referidas de cada operador de IA",
        "Sugiéreme oportunidades de contenido según el último informe de temas"
      ],
      cierre: "Recuerda que los informes de temas son simulaciones: señala qué conclusiones necesitan revisión humana antes de llevarlas al calendario de contenido."
    },
    rd: {
      tipo: "pregunta", nota: "blackfridayrd", titulo: "La pregunta del patio",
      p: "¿Cuánto creció el consumo con tarjeta en RD en noviembre, según el Banco Central?",
      opciones: ["12.4 %", "25.8 %", "30.9 %"], correcta: 1,
      explicacion: "Creció 25.8 % y llegó a RD$109,587.1 millones. El 30.9 % es el crecimiento del comercio electrónico local de enero a octubre."
    }
  }
};
