/*
  El Pulso Publicitario · edición N.º 339 · 5 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 339,
  fechaISO: "2026-12-05",
  fecha: "Sábado 5 de diciembre 2026",
  fechaCorta: "5 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El dinero se está mudando pa’ donde la gente pregunta y pa’ donde la gente confía: el chatbot y el creador. Pon tu plan donde está la atención.",
    largo: "ChatGPT ya factura anuncios a un ritmo de US$3,000 millones al año, Comscore dice que los creadores entregan la misma exposición que la TV lineal por una fracción del costo y YouTube estudia dejar que otros vendan su inventario. En el patio, WE30 juntó a la gente de marca a hablar de escuchar al consumidor antes de que sea tarde, y un tribunal mandó a sacar de los buscadores noticias ciertas. El consejo de hoy: revisa en qué canales está tu plan de 2027 y en cuáles está de verdad la atención de tu público. Si no coinciden, esa es la conversación del lunes con el cliente.",
    corto: "Compara dónde está tu plan de 2027 con dónde está la atención de tu público. Si no cuadran, llévalo el lunes a la reunión.",
    porDep: {
      medios: "Antes de cerrar el plan de 2027, deja una línea pa’ probar anuncios en chatbots y otra pa’ audio. Lo que no se prueba ahora, no se defiende después.",
      creatividad: "Si tu cliente tiene un talento o una serie que su público ya quiere, cuéntalo como historia y no como anuncio. Abercrombie lo hizo en tres minutos.",
      planning: "Cuando compares creadores con TV, compara por persona que se queda viendo, no solo por CPM. Ahí está la diferencia que Comscore puso en la mesa.",
      data: "Revisa qué control tiene tu cliente sobre cómo aparece en las respuestas de IA. Una casilla en Search Console puede sacarlo o meterlo.",
      content: "Pon los datos del año al lado de tu calendario de enero: lo que pegó en 2026 te dice con qué formato arrancar 2027.",
      rd: "En RD, la noticia vieja también vive en Google. Revisa lo que aparece cuando buscan a tu cliente antes de que lo haga otro."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Los anuncios de ChatGPT llegan a US$3,000 millones al año · YouTube estudia dejar que Yahoo y The Trade Desk vendan su inventario · Amazon abre su audio a Spotify, SiriusXM e iHeart" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Abercrombie convierte a la pareja de «Off Campus» en comedia romántica navideña · Sally Beauty y Uber ponen carros de marca en Los Ángeles" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Comscore: los creadores valen US$50,000 millones más de lo que pagan las marcas · Ulta se vuelve la primera socia de belleza de la NFL" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Google mete a comparadores y sitios de reservas en AI Mode y AI Overviews en Europa · Zeta Global compra Tealium" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok saca las canciones, artistas y videos del año · Metricool: un video de TikTok tuvo la mitad de vistas que en 2025, y aun así gana" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "WE30 premia a 30 mentes del mercadeo · Un tribunal manda a sacar de los buscadores noticias de siete medios · El cobro de las fundas se tambalea · Bebidas, cine y quejas al 311. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "chatgpt3b", dep: "medios", peso: "principal",
      etiquetas: ["IA", "ChatGPT Ads", "OpenAI"],
      hilo: "ChatGPT Ads",
      titular: "Los anuncios de ChatGPT ya corren a US$3,000 millones al año, y más de 100,000 anunciantes los han probado",
      corto: "ChatGPT Ads llega a US$3,000 millones al año",
      cuerpo: "La directora financiera de OpenAI, Sarah Friar, dijo en el AI+ Summit de Axios en San Francisco que el negocio de anuncios de ChatGPT, lanzado en febrero, llegó a US$3,000 millones de ingreso anualizado, unos cuatro meses después de anunciar US$1,000 millones. Ojo con el dato: la cifra sale del gasto del Cyber Monday, y Friar misma aclaró que tomará un chin que eso se vuelva un ritmo estable. Atribuyó el salto a la expansión de los anuncios a 90 países y a que más de 100,000 anunciantes ya usaron la plataforma. Según Adweek, OpenAI proyecta US$53,000 millones en anuncios para 2029, mientras su ingreso total se ha quedado en unos US$50,000 millones anualizados.",
      cifras: [
        { v: "US$3,000M", t: "ingreso anualizado de los anuncios de ChatGPT, calculado sobre el Cyber Monday" },
        { v: "100,000+", t: "anunciantes que ya han usado la plataforma" },
        { v: "90", t: "países a los que se han expandido los anuncios desde febrero" },
        { v: "US$53,000M", t: "lo que OpenAI proyecta facturar en anuncios en 2029" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Cuando un canal pasa de US$1,000 millones a US$3,000 millones en cuatro meses, deja de ser experimento y empieza a pedir línea propia en el plan. Eso sí: la cifra es de un día pico, así que no la uses pa’ proyectar el año.",
      hacer: "Esta semana, confirma si ChatGPT Ads ya está disponible en los mercados de tus clientes y deja una partida de prueba en el plan de enero de 2027.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/media/chatgpt-ads-hit-a-3b-run-rate-as-openais-growth-stalls/" }]
    },
    {
      id: "youtubeabre", dep: "medios", peso: "secundaria",
      etiquetas: ["YouTube", "Programática", "CTV"],
      titular: "YouTube estudia dejar que Yahoo, The Trade Desk y NBCUniversal vendan su inventario",
      corto: "YouTube podría abrir su venta a otras plataformas",
      cuerpo: "Desde 2015, el que quiere anunciarse en YouTube tiene que comprar por las herramientas de Google. Según un reporte de The Information que recoge Tubefilter, ejecutivos de YouTube se están reuniendo con publishers y empresas de ad tech pa’ dejar que sus sistemas vendan anuncios en los videos. Entre los posibles socios se mencionan Yahoo, The Trade Desk y NBCUniversal, y el cambio podría llegar desde el primer trimestre de 2027. Hoy Google cobra el 100 % de la pauta y se queda con 45 % de lo que ganan los creadores con anuncios.",
      cifras: [
        { v: "2015", t: "año desde el que solo se compra YouTube con las herramientas de Google" },
        { v: "T1 2027", t: "cuándo podría abrirse la venta, según el reporte" },
        { v: "45 %", t: "lo que Google se queda de lo que ganan los creadores con anuncios" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si se da, YouTube aparecería en el mismo DSP donde compras streaming y TV, y comparar precios sería más fácil. Por ahora es un reporte, no un anuncio oficial.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/04/youtube-google-open-ad-sales-yahoo-trade-desk-nbcuniversal/" }]
    },
    {
      id: "amazonaudio", dep: "medios", peso: "secundaria",
      etiquetas: ["Audio", "Amazon Ads", "Podcast"],
      titular: "Amazon junta en un solo lugar su audio y el de Spotify, SiriusXM, iHeart y DAX",
      corto: "Amazon abre su audio a Spotify, SiriusXM e iHeart",
      cuerpo: "Amazon actualizó el 3 de diciembre su guía de campañas de audio. Ahora se compra el audio propio (Amazon Music Free, Twitch Audio y podcasts de Wondery y ART19) y el de terceros por acuerdos con Spotify, AdsWizz de SiriusXM, iHeart y DAX. Las campañas estándar piden una puja base mínima de US$5 y no tienen presupuesto mínimo, mientras que el audio garantizado pide US$1,000 por grupo de anuncios. Los podcasts y el audio interactivo, ese donde la gente agrega productos al carrito con la voz, son solo pa’ EE. UU. La plataforma ahora se llama Amazon Ads Agent, antes Amazon DSP.",
      cifras: [
        { v: "US$5", t: "puja base mínima en audio estándar, sin presupuesto mínimo" },
        { v: "US$1,000", t: "presupuesto mínimo por grupo en audio garantizado" },
        { v: "4", t: "socios externos: Spotify, SiriusXM (AdsWizz), iHeart y DAX" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazons-audio-ads-can-run-on-spotify-siriusxm-iheart-and-dax/" }]
    },

    {
      id: "abercrombie", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Navidad", "Talento"],
      titular: "Abercrombie convierte a la pareja real de «Off Campus» en una comedia romántica de Navidad",
      corto: "Abercrombie hace comedia romántica con «Off Campus»",
      cuerpo: "Abercrombie & Fitch lanzó «A Very Abercrombie Holiday» con Mika Abdalla y Josh Heuston, actores de «Off Campus» y pareja en la vida real. La pieza central es un video de tres minutos: se mandan notas de voz, pasan su primera Navidad separados, a él una tormenta de nieve le daña la sorpresa en Nueva York y es ella la que llega a sorprenderlo. Se hizo con UTA Advisory y MGX Creative, y corre en Instagram, TikTok, YouTube y en las redes de la pareja. «Off Campus» tuvo la tercera temporada de estreno más vista en la historia de Prime Video y el mejor debut entre mujeres de 18 a 34 años, justo el público de la marca.",
      cifras: [
        { v: "3 min", t: "dura el video central de la campaña" },
        { v: "3.ª", t: "temporada de estreno más vista en la historia de Prime Video: «Off Campus»" },
        { v: "18–34", t: "mujeres: el público donde la serie tuvo su mejor debut y el núcleo de la marca" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Abercrombie llegó tarde a la Navidad, pero llegó con una historia que el público ya quería ver. Cuando el talento trae la conversación hecha, la marca solo tiene que darle un buen guion.",
      hacer: "Esta semana, lista con tu cliente las series o figuras que su público está siguiendo y esboza una idea corta de historia, no de anuncio, pa’ la campaña de enero.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/abercrombie-fitch-casts-real-life-off-campus-couple-for-holiday-campaig/876264/" }]
    },
    {
      id: "sallyuber", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Activación", "Uber Advertising", "Retail"],
      titular: "Sally Beauty y Uber ponen carros de marca en Los Ángeles y te rebajan US$10 pa’ ir a la tienda",
      corto: "Sally Beauty se monta en Uber",
      cuerpo: "Sally Beauty armó con el Creative Studio de Uber Advertising una campaña navideña con carros pintados de las dos marcas en Los Ángeles hasta el 30 de diciembre. Algunos pasajeros reciben un regalo dentro del carro pa’ su look de fiesta, y del 11 al 20 de diciembre los usuarios de Uber en EE. UU. pueden sacar US$10 de descuento en un viaje a una tienda Sally con un código. La marca también sale en las apps de Uber y Uber Eats.",
      cifras: [
        { v: "US$10", t: "de descuento en el viaje a la tienda, del 11 al 20 de diciembre" },
        { v: "30 dic", t: "hasta cuándo ruedan los carros de marca en Los Ángeles" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es una idea que usa el medio como producto: el viaje mismo lleva a la tienda. En RD, donde las apps de transporte se usan pa’ to’, se puede pensar algo parecido con un cliente de retail.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/sally-beauty-teams-with-uber-for-value-focused-holiday-campaign/876209/" }]
    },

    {
      id: "comscore", dep: "planning", peso: "principal",
      etiquetas: ["Creadores", "Comscore", "TV"],
      titular: "Comscore: lo que las marcas pagaron a creadores en 2026 habría costado US$50,000 millones más en TV lineal",
      corto: "Creadores: US$50,000 millones más baratos que la TV",
      cuerpo: "Un análisis de Comscore estima que los anunciantes gastaron US$11,600 millones en contenido de creadores en 2026, y que esa misma exposición habría costado US$61,600 millones en TV lineal: una diferencia de US$50,000 millones. El CPM de creadores y redes salió en promedio unos US$22.50 por debajo de la TV. El contenido patrocinado retuvo cerca de 77 % de la audiencia que logra el contenido orgánico del creador, frente a 58 % de los anuncios en TV. Y los de 18 a 34 años pesan unas tres veces más en el contenido de creadores que en su cuota de televisión. Son estimados de Comscore, y el artículo no detalla la metodología.",
      cifras: [
        { v: "US$50,000M", t: "diferencia entre lo pagado a creadores y lo que costaría en TV lineal" },
        { v: "US$11,600M", t: "gasto de los anunciantes en contenido de creadores en 2026" },
        { v: "77 % vs. 58 %", t: "retención de audiencia: contenido patrocinado de creadores vs. anuncios de TV" },
        { v: "US$22.50", t: "menos de CPM promedio en creadores y redes frente a la TV lineal" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Es un argumento con números pa’ mover presupuesto hacia creadores, sobre todo si el público es joven. Pero viene de un estudio, no de tus campañas: úsalo pa’ abrir la conversación y valídalo con tus propios datos.",
      hacer: "Antes del viernes, compara en una hoja el costo por persona alcanzada de tu última campaña con creadores y de tu última pauta de TV del mismo cliente.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/03/comcast-advertisers-underestimated-creators-by-50-billion-2026/" }]
    },
    {
      id: "ultanfl", dep: "planning", peso: "secundaria",
      etiquetas: ["Deportes", "NFL", "Belleza"],
      titular: "Ulta se vuelve la primera socia de belleza de la NFL, y estrena en el Super Bowl 61",
      corto: "Ulta, primera socia de belleza de la NFL",
      cuerpo: "Ulta Beauty firmó un acuerdo de varios años como la primera socia oficial de belleza en retail de la NFL. Puede usar el escudo de la liga y los de los 32 equipos en productos con licencia, contenido, experiencias pa’ fanáticos e integraciones en tienda. Debuta con una activación en el Super Bowl 61, el 14 de febrero en Los Ángeles. Marketing Dive lo lee como parte de una tendencia: marcas que antes le hablaban sobre todo a mujeres se pegan a la NFL porque su audiencia se está diversificando. Ulta reportó el mismo día ventas comparables 5.8 % arriba en su tercer trimestre.",
      cifras: [
        { v: "32", t: "equipos cuyos logos puede usar Ulta" },
        { v: "14 feb", t: "Super Bowl 61, la primera activación" },
        { v: "+5.8 %", t: "ventas comparables de Ulta en el trimestre cerrado el 31 de octubre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El deporte ya no es solo pa’ cervezas y carros. Si tu cliente de belleza o cuidado personal nunca miró el béisbol invernal, este es el caso pa’ ponerlo a pensar.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/ulta-deepens-ties-to-sports-culture-as-nfls-first-beauty-retail-partner/876400/" }]
    },

    {
      id: "googleeee", dep: "data", peso: "principal",
      etiquetas: ["Google", "AI Mode", "Europa"],
      titular: "Google mete a comparadores, agencias de viaje y sitios de reservas dentro de AI Mode y AI Overviews en Europa",
      corto: "Google abre sus respuestas de IA a comparadores en Europa",
      cuerpo: "Google actualizó el 4 de diciembre sus páginas de Search Central: las cajas de «aggregator» y «supplier», que en el Espacio Económico Europeo muestran resultados de agencias de viaje en línea, comparadores de precios, metabuscadores y directorios, ahora también pueden salir dentro de AI Mode y AI Overviews. Pa’ entrar, el sitio tiene que estar aprobado como servicio de búsqueda vertical, mandar su feed y estar incluido en las funciones de IA de búsqueda desde el control de Search Console, que viene activado por defecto. Si el sitio se excluye de la IA, pierde las cajas de IA. Hoteles, aerolíneas y negocios directos no necesitan feed, pero su caja solo sale cuando sale la de un comparador.",
      cifras: [
        { v: "4 dic", t: "fecha de la actualización en Search Central" },
        { v: "2", t: "superficies de IA: AI Mode y AI Overviews" },
        { v: "€890M", t: "multa de la Comisión Europea a Google en julio, de ellos €460M por autopreferencia en Search" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "La presión regulatoria europea empieza a llegar a las respuestas de IA, no solo a la lista de enlaces azules.",
        "Salir o no en la IA ya depende de una casilla en Search Console: es una decisión de datos, no solo de SEO."
      ],
      tocaTitulo: "¿Y eso en qué le toca a Data?",
      toca: "Por ahora es solo pa’ Europa, pero marca el camino: quién aparece en las respuestas de IA depende de feeds, permisos y controles que alguien en la agencia tiene que administrar.",
      hacer: "Esta semana, revisa en Search Console de cada cliente cómo está el control de funciones de IA y documenta quién decide si se queda activado.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-lets-rival-booking-and-shopping-sites-into-its-ai-answers-in-europe/" }]
    },
    {
      id: "zetatealium", dep: "data", peso: "secundaria",
      etiquetas: ["CDP", "Martech", "Adquisición"],
      titular: "Zeta Global se compra Tealium, una de las pioneras de los CDP",
      corto: "Zeta Global compra Tealium",
      cuerpo: "Zeta Global anunció la compra de Tealium, que empezó como gestor de etiquetas y se convirtió en plataforma de datos de clientes (CDP). Según Business Insider, citado por AdExchanger, el acuerdo vale US$725 millones entre efectivo e incentivos en acciones. Tealium había levantado más de US$250 millones en diez rondas. Es una compra más de una lista larga de Zeta, que en octubre ya había comprado Senso y Digital Audience.",
      cifras: [
        { v: "US$725M", t: "valor reportado del acuerdo" },
        { v: "US$250M+", t: "lo que Tealium levantó en diez rondas de inversión" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si algún cliente tiene sus datos de clientes en Tealium, toca preguntar qué cambia en contrato, soporte e integraciones ahora que tiene dueño nuevo.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/platforms/zeta-globals-shopping-spree-continues-with-tealium/" }]
    },

    {
      id: "tiktokano", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Tendencias", "Música"],
      titular: "TikTok saca lo que marcó su 2026: Ariana Grande arriba, Bad Bunny y Shakira entre los artistas del año",
      corto: "TikTok saca su resumen de 2026",
      cuerpo: "TikTok publicó su «Year on TikTok» de 2026. La canción número uno en el mundo fue «hate that i made you love me», de Ariana Grande, seguida de «Raindance», de Dave y Tems. Entre los diez artistas más fuertes están CORTIS, KATSEYE, Bad Bunny, Taylor Swift y Shakira, que también entra en canciones con «Dai Dai», junto a Burna Boy. El video con más «me gusta» en EE. UU. fue el lanzamiento de Artemis II grabado desde la ventana de un avión, con 22.8 millones. TikTok también dice que 94 % de los éxitos globales se hicieron virales primero en su plataforma, y anuncia pa’ final de mes un resumen personal tipo Wrapped.",
      cifras: [
        { v: "22.8M", t: "«me gusta» del video más querido en EE. UU.: Artemis II desde un avión" },
        { v: "94 %", t: "de los éxitos globales se hicieron virales primero en TikTok, según su reporte" },
        { v: "77 %", t: "de millennials y Gen Z dice que compra más si lo recomienda un creador de confianza" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Diciembre es mes de resúmenes, y la gente los comparte. Los datos de TikTok te dan el material pa’ que tu marca cierre el año con algo propio, sin inventar.",
      hacer: "Esta semana, arma un post o carrusel de «el año de la marca» con tres datos reales del cliente y publícalo antes de que llegue el resumen personal de TikTok.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/04/tiktok-just-revealed-the-songs-artists-and-videos-that-defined-its-platform-in-2026/" }]
    },
    {
      id: "metricool", dep: "content", peso: "secundaria",
      etiquetas: ["Alcance orgánico", "TikTok", "Reels"],
      titular: "Metricool: en 2026 un video de TikTok tuvo la mitad de vistas que en 2025, y aun así le gana a to’s",
      corto: "TikTok pierde 48 % de impresiones y sigue primero",
      cuerpo: "Metricool analizó más de 317 millones de publicaciones de 2.2 millones de cuentas en nueve redes, comparando los primeros nueve meses de 2025 y 2026. En TikTok las impresiones bajaron 48 % y las interacciones 37 %. Aun así, un post de TikTok promedió 24,607 impresiones, contra 9,176 en Facebook, 8,830 en YouTube y 7,362 en Instagram. La ventaja sobre los Reels se achicó: antes TikTok sacaba más del doble de vistas y ahora un 25 % más. El 77 % de las vistas de TikTok viene del Para ti y solo 2 % de Siguiendo. Ojo: YouTube, Instagram y Facebook cambiaron cómo cuentan las vistas.",
      cifras: [
        { v: "−48 %", t: "impresiones en TikTok en 2026" },
        { v: "24,607", t: "impresiones promedio por post en TikTok, la más alta de las redes medidas" },
        { v: "77 %", t: "de las vistas de TikTok viene del Para ti; 2 % de Siguiendo" }
      ],
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/02/impressions-fell-48-on-tiktok-in-2026-it-still-beat-out-every-other-platform/" }]
    },

    {
      id: "we30", dep: "rd", peso: "principal", para: ["creatividad", "planning"],
      etiquetas: ["Premios", "Mercadeo", "WE30"], fecha: "2 dic 2026 · Embassy Suites",
      titular: "WE30 reconoce a 30 mentes del mercadeo dominicano, y la consigna fue escuchar al consumidor antes de que sea tarde",
      corto: "WE30 premia a 30 mentes del mercadeo",
      cuerpo: "Santo Domingo.— El salón Trapez del Embassy Suites recibió la edición 2026 de WE30, que cada año distingue a 30 de las mentes más creativas del sector. Aquí no es subir, coger el premio y bajar: cada reconocido da una charla corta sobre lo aprendido. Madelyn Martínez Moya, de CCN, contó que preguntaron qué recordaba la gente del supermercado Nacional y la respuesta fue las bolitas de la marca, que hoy protagonizan Nacional Kids. Jennifer Terrero, de Grupo Ramos, citó un estudio de BCG según el cual cerca del 75 % de los consumidores ve en la salud y el bienestar su principal medida de prosperidad. El encuentro lo organizan Carlos Suárez y Johanna Peguero, que también representan a Cannes Lions en RD.",
      cifras: [
        { v: "30", t: "profesionales reconocidos en WE30 2026" },
        { v: "75 %", t: "de los consumidores ve en la salud y el bienestar su medida de prosperidad (BCG, citado por Grupo Ramos)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Lo de Nacional es una lección que sirve pa’ cualquier cuenta: a veces el activo más fuerte de la marca es algo que el público ya recuerda y la marca tenía olvidado.",
      hacer: "Esta semana, pregúntale a diez clientes reales de una marca tuya qué recuerdan de ella y compara las respuestas con lo que la marca está empujando hoy.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/03/we30-2026-reconoce-a-las-mentes-mas-creativas-del-mercadeo/3739300" }]
    },
    {
      id: "desindexacion", dep: "rd", peso: "secundaria", para: ["data", "medios"],
      etiquetas: ["Medios", "Buscadores", "Justicia"], fecha: "2 dic 2026",
      titular: "Un tribunal manda a siete medios a sacar de los buscadores noticias que el propio fallo reconoce como ciertas",
      corto: "Tribunal ordena desindexar noticias de siete medios",
      cuerpo: "Santo Domingo.— La Octava Sala de la Cámara Penal del Juzgado de Primera Instancia del Distrito Nacional ordenó a Diario Libre, Listín Diario, Acento, El Nuevo Diario, CDN, RC Noticias y La Voz de la Noticia RD desindexar de los motores de búsqueda noticias de 2020 sobre un proceso penal en el que el accionante fue luego absuelto. El fallo, dictado el 25 de noviembre y leído el 2 de diciembre, reconoce que las publicaciones eran ciertas y salieron de fuentes oficiales. Las noticias pueden quedarse en las hemerotecas, pero deben actualizarse con la sentencia absolutoria. Los medios tienen 10 días hábiles y una astreinte de RD$5,000 diarios cada uno por incumplir. Diario Libre, uno de los afectados, lo calificó como un atentado contra el derecho a informar.",
      cifras: [
        { v: "7", t: "medios obligados a desindexar" },
        { v: "10 días", t: "hábiles de plazo para cumplir" },
        { v: "RD$5,000", t: "diarios de astreinte por medio si no cumple" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ Data y reputación, es un precedente sobre qué se puede pedir que desaparezca de Google en RD. Toca seguirlo de cerca, porque puede crecer en apelación.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/justicia/2026/12/04/tribunal-ordena-ocultar-de-buscadores-noticias-veraces-de-siete-medios/3740261" }]
    },
    {
      id: "fundasaire", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Retail", "Medio Ambiente", "Fundas"], fecha: "4 dic 2026",
      titular: "A doce días del cobro de las fundas, Medio Ambiente cancela la rueda de prensa y nadie sabe la fecha real",
      corto: "El cobro de las fundas se tambalea",
      cuerpo: "Santo Domingo.— El cobro de las fundas plásticas de un solo uso estaba previsto pa’l 15 de diciembre, pero el Ministerio de Medio Ambiente todavía no ha definido cuánto se cobra ni cuáles quedan exentas. El ministerio suspendió una rueda de prensa dos horas y veinte minutos antes. Según Iván García, presidente de la Federación Dominicana de Comerciantes, ahí se iba a anunciar que se pospone, pero no hay fecha nueva acordada: «se decía que era febrero, se decía que era marzo». Pa’ extender el plazo, el Congreso tendría que modificar la Ley 98-25. La ONEC dice que no tiene ni borrador del protocolo.",
      cifras: [
        { v: "15 dic", t: "fecha prevista del cobro, hoy en duda" },
        { v: "Ley 98-25", t: "la que dio 12 meses de plazo; extenderlo requiere al Congreso" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tienes un cliente de supermercado o tienda con campaña de bolsas reutilizables pa’l 15, ten un plan B de fechas listo.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/04/medio-ambiente-sigue-sin-definir-como-cobrar-las-fundas-plasticas/3739365" }]
    },
    {
      id: "bebidas", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Consumo", "Bebidas", "DGII"], fecha: "5 dic 2026",
      titular: "La industria de bebidas le dejó RD$285,731 millones al fisco en cinco años, y la cerveza es el 71 %",
      corto: "Bebidas: RD$285,731 millones al fisco en cinco años",
      cuerpo: "Santo Domingo.— Según datos de la DGII citados por el Ministerio de Industria, Comercio y Mipymes, la industria de bebidas aportó RD$285,731.1 millones en impuestos entre 2021 y 2025, con un crecimiento promedio de 5.8 % al año y 34 % de lo que paga la manufactura. En 2025 fueron RD$64,467.8 millones. La cerveza, maltas y malta generan 71.2 % de los aportes y la destilación de alcohol 18.9 %. De las 274 industrias de bebidas de 2025, 35.4 % son de agua embotellada y 23 % de jugos naturales.",
      cifras: [
        { v: "RD$285,731M", t: "en impuestos de la industria de bebidas, 2021–2025" },
        { v: "71.2 %", t: "de los aportes viene de cerveza, maltas y malta" },
        { v: "274", t: "industrias de bebidas en 2025; 35.4 % son de agua embotellada" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390923/industria-de-bebidas-aporta-rd285731-1-millones-al-fisco-dominicano-en-cinco-anos/" }]
    },
    {
      id: "adopresci", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Cine", "Premios", "Cultura"], fecha: "4 dic 2026 · Centro Cultural Banreservas",
      titular: "¡Wepa! «La Bachata de Biónico» se lleva tres premios de la crítica de cine dominicana",
      corto: "«La Bachata de Biónico» arrasa en ADOPRESCI",
      cuerpo: "Santo Domingo.— En la séptima edición del Premio de la Crítica Cinematográfica de ADOPRESCI, que reconoce lo mejor del cine dominicano de 2025, «La Bachata de Biónico» ganó mejor película de ficción, mejor dirección para Yoel Morales y mejor actor para Manuel Raposo. «Kacimiro» fue el mejor documental, «Pepe» se llevó guion y sonido, y «Olivia y las nubes», edición y música. Evelyna Rodríguez fue mejor actriz por «Cucú». La asociación homenajeó de forma póstuma al documentalista René Fortunato.",
      cifras: [
        { v: "3", t: "premios para «La Bachata de Biónico»" },
        { v: "VII", t: "edición del Premio de la Crítica Cinematográfica" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El cine dominicano está dando talento con nombre propio: directores, fotógrafos y editores que también pueden hacer publicidad con otro nivel.",
      fuentes: [
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/la-bachata-de-bionico-lidera-los-premios-adopresci-2026-con-tres-galardones/" },
        { nombre: "Cine Dominicano", url: "https://cinedominicano.com/ganadores-premios-adopresci-2026/" }
      ]
    },
    {
      id: "sistema311", dep: "rd", peso: "secundaria", para: ["content", "data"],
      etiquetas: ["Servicio", "Gobierno", "Datos abiertos"], fecha: "5 dic 2026",
      titular: "Sistema 311: negligencia y mal servicio suman 76.2 % de las quejas del año",
      corto: "311: 76.2 % de las quejas son por negligencia y mal servicio",
      cuerpo: "Santo Domingo.— Según las estadísticas del portal de datos abiertos, el Sistema 311 registró este año 5,175 reportes: 4,545 quejas y 630 reclamaciones. La negligencia fue 55.1 % y la calidad del servicio 21.1 %. Supérate encabezó con 1,096 casos, seguida de Salud Pública con 356, Migración con 340, Digesett con 307 y Educación con 265. Por demarcación, Santo Domingo puntea con 1,981 reportes, el Distrito Nacional sigue con 752 y Santiago con 417.",
      cifras: [
        { v: "5,175", t: "quejas y reclamaciones en el Sistema 311 este año" },
        { v: "76.2 %", t: "por negligencia o calidad del servicio" },
        { v: "1,096", t: "casos de Supérate, la institución con más reportes" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si manejas redes de una institución pública, estos son los temas que la gente ya está reclamando por la vía formal; en los comentarios van a salir igual.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/05/negligencia-y-deficiencias-en-servicios-concentran-mas-del-76-de-las-quejas-y-reclamaciones-en-2026/" }]
    }
  ],

  pizarra: ["chatgpt3b", "abercrombie", "comscore", "googleeee", "tiktokano", "we30"],

  frases: [
    { dep: "medios", texto: "ChatGPT pasó de US$1,000 a US$3,000 millones al año en anuncios en unos cuatro meses: ya no es un experimento, es un canal.", uso: "pa’ defender una línea de prueba en el plan de 2027" },
    { dep: "planning", texto: "Según Comscore, lo que las marcas pagaron a creadores este año habría costado US$50,000 millones más en TV lineal.", uso: "pa’ conversaciones de mezcla de medios con clientes de público joven" },
    { dep: "content", texto: "En TikTok las impresiones bajaron 48 %, y aun así un post ahí sigue sacando más vistas que en cualquier otra red.", uso: "pa’ cuando pregunten si TikTok todavía vale la pena" },
    { dep: "rd", texto: "Cuando el Nacional preguntó qué recordaba la gente, la respuesta fueron las bolitas: el activo más fuerte ya estaba en casa.", uso: "pa’ arrancar un taller de marca" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "ChatGPT Ads llega a US$3,000 millones" },
      { id: "creatividad", texto: "La Navidad romántica de Abercrombie" },
      { id: "planning", texto: "Creadores vs. TV según Comscore" },
      { id: "data", texto: "Google abre su IA a comparadores en Europa" },
      { id: "content", texto: "El resumen del año de TikTok" },
      { id: "rd", texto: "Zoom a RD: WE30 2026" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "chatgpt3b", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "ultanfl", titulo: "Arranca la hoja", mes: "Febrero",
      revela: "El Super Bowl 61 cae el 14 de febrero, Día de San Valentín, y Ulta debuta ahí como primera socia de belleza de la NFL. El deporte ya no es solo pa’ cervezas y carros."
    },
    data: {
      tipo: "secreto", nota: "zetatealium", titulo: "Destapa el expediente",
      texto: "Zeta Global compró Tealium en un acuerdo reportado de [[US$725 millones]], después de que la empresa levantara más de [[US$250 millones]] en diez rondas."
    },
    rd: {
      tipo: "pregunta", nota: "adopresci", titulo: "La pregunta del patio",
      p: "¿Qué película ganó mejor ficción, mejor dirección y mejor actor en los premios ADOPRESCI 2026?",
      opciones: ["«Pepe»", "«La Bachata de Biónico»", "«Olivia y las nubes»"], correcta: 1,
      explicacion: "Yoel Morales ganó mejor dirección y Manuel Raposo mejor actor por interpretar a Biónico."
    }
  }
};
