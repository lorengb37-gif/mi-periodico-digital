/*
  El Pulso Publicitario · edición N.º 351 · 17 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 351,
  fechaISO: "2026-12-17",
  fecha: "Jueves 17 de diciembre 2026",
  fechaCorta: "17 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Lo que no se ve también cuenta. Antes de celebrar una cifra, pregunta quién la enseña, quién la esconde y quién la compra.",
    largo: "Hoy el tema es lo que se ve y lo que no. X quitó el conteo de vistas del feed, y el ejemplo de Social Media Today da un alcance de 0.13 % de los seguidores. H&R Block va a devolver US$5 millones porque compró búsquedas de «free file» y sacó de Google su página gratis. Klarna paga US$16 millones por prometer protección «siempre incluida» que no lo era. Y AppLovin pone US$1,500 millones sobre la mesa pa’ quedarse con Criteo y sus cerca de 17,000 anunciantes de performance. En el patio, el canal 3 cambia de dueño con más de 80 % de cobertura, y la cerveza importada sube 17.1 %. El consejo: esta semana, revisa una cifra que le enseñas al cliente y confirma de dónde sale y qué deja fuera.",
    corto: "Esta semana, revisa una cifra que le enseñas al cliente y confirma de dónde sale y qué deja fuera.",
    porDep: {
      medios: "Si compras con Criteo o con AppLovin, pregunta ya qué cambia en contratos, datos y tarifas si la compra se cierra a mediados de 2027.",
      creatividad: "Netflix arrancó de un dato propio: la gente ve en diciembre más títulos que no son navideños. Busca el dato raro de tu cliente antes de la idea.",
      planning: "El tráfico que llega desde chats de IA a las tiendas subió 91 % en Cyber Monday. Mete esa puerta de entrada en el plan de 2027.",
      data: "Las búsquedas con el nombre de un programa gratis o de la competencia son terreno delicado. Revisa las palabras clave de marca de tus clientes.",
      content: "Si X ya no enseña las vistas en el feed, no midas éxito con ese número. Reporta clics, respuestas y guardados.",
      rd: "El canal 3 cambia de manos y las fundas se cobran con dos meses de gracia. Diciembre trae cambios de medios y de hábitos al mismo tiempo."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "AppLovin ofrece US$1,500 millones por Criteo · Dentsu baja de dos horas a 30 minutos el montaje de campañas en YouTube · Skydance encabeza la TV de EE. UU. con 14.4 % del tiempo de pantalla" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Kieran Culkin defiende pa’ Netflix que cualquier serie es navideña · Coca-Cola y Mercedes-Benz montan a Santa en un carro eléctrico por sus 140 años" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Adobe: las ventas en línea del Cyber 5 suben 9.9 % y el tráfico desde chats de IA, 91 % · Cheerios vuelve al Super Bowl después de 13 años" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "H&R Block devolverá US$5 millones por anuncios en búsquedas de «IRS free file» · la FTC le cobra US$16 millones a Klarna por su protección «siempre incluida»" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "X esconde el conteo de vistas en el feed · Gemini Notebook estrena audios inmersivos con música, efectos y acentos" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El Indotel autoriza el paso del canal 3 a ACDmedia · la cerveza importada sube 17.1 % · las fundas se cobran, pero la fiscalización espera a febrero · de TikTok a la TV: las figuras de 2026 · Inespre vende el combo navideño a RD$1,000" }
  },

  notas: [
    {
      id: "applovin-criteo", dep: "medios", peso: "principal",
      etiquetas: ["Ad tech", "Fusiones", "Retail media"],
      titular: "AppLovin pone US$1,500 millones sobre la mesa pa’ quedarse con Criteo y sus 17,000 anunciantes",
      corto: "AppLovin ofrece US$1,500 millones por Criteo",
      cuerpo: "Después de casi cuatro años de rumores, Criteo recibió una oferta vinculante de AppLovin: US$27.50 por acción, unos US$1,500 millones en efectivo, según Digiday. La cifra es una prima de alrededor de 55 % sobre el valor promedio de Criteo en la segunda mitad de 2026. Criteo todavía no la ha aceptado formalmente, pero su CEO, Michael Komasinski, respaldó el acuerdo. El cierre se espera pa’ mediados de 2027, sujeto a revisiones regulatorias y al voto de los accionistas. AppLovin, que vale en bolsa más de US$140,000 millones y viene de los juegos móviles, se llevaría unos 17,000 anunciantes de performance, un negocio de retail media ya montado y una base en Europa. Su CEO, Adam Foroughi, dijo que la idea es juntar esas relaciones con Axon, su motor de anuncios. La acción de Criteo cayó cerca de un tercio en cinco años.",
      cifras: [
        { v: "US$1,500 millones", t: "en efectivo ofrece AppLovin por Criteo (US$27.50 por acción)" },
        { v: "≈55 %", t: "de prima sobre el valor promedio de Criteo en la segunda mitad de 2026" },
        { v: "17,000", t: "anunciantes de performance que trae Criteo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Dos nombres grandes del ad tech independiente se vuelven uno. Si tu cliente usa Criteo pa’ retargeting o retail media, el dueño de sus datos y de la tecnología puede cambiar en 2027, y con él las condiciones.",
      hacer: "Listar esta semana qué clientes compran con Criteo o AppLovin y pedirle a cada representante por escrito qué pasa con contratos, datos y tarifas si se cierra la compra.",
      fuentes: [
        { nombre: "Digiday", url: "https://digiday.com/media-buying/applovin-makes-formal-1-5-billion-offer-for-criteo-after-years-of-takeover-specluation/" },
        { nombre: "Adweek", url: "https://www.adweek.com/media/in-applovins-15b-criteo-bid-adtechs-clearance-sale-continues/" }
      ]
    },
    {
      id: "dentsu-youtube", dep: "medios", peso: "secundaria",
      etiquetas: ["YouTube", "Automatización", "Dentsu"],
      titular: "Dentsu jubila el Excel de YouTube: montar una campaña baja de dos horas a 30 minutos",
      corto: "Dentsu monta campañas de YouTube en 30 minutos",
      cuerpo: "La agencia de medios de Dentsu en el Reino Unido trabajó con el equipo G Tech de Google en «Video Maximiser», un montaje automático de campañas de YouTube conectado por API a DV360. Antes, los compradores llenaban a mano el «structured data file», un Excel enorme que, según John Thankamony, director de total addressable de Dentsu UK&I, «todo el mundo odia». Ahora el montaje toma 30 minutos en vez de dos horas, según un vocero. Dentsu dice que eso es la base pa’ la compra con agentes de IA: «no hay forma» de llegar ahí sin estos cimientos, dijo Thankamony. YouTube facturó cerca de US$21,000 millones en anuncios en el primer semestre, y WARC espera que la inversión en video en línea suba 7.6 % el año que viene.",
      cifras: [
        { v: "2 h → 30 min", t: "tiempo de montaje de una campaña de YouTube" },
        { v: "≈US$21,000 millones", t: "en anuncios de YouTube en el primer semestre de 2026" },
        { v: "+7.6 %", t: "de inversión en video en línea esperada pa’l año que viene, según WARC" }
      ],
      toca: "Antes de hablar de agentes de IA, hay que limpiar el proceso de to’ los días. El tiempo que se gana en el montaje se va pa’ planificar mejor.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/dentsu-is-automating-youtube-campaign-set-up-to-lay-the-groundwork-for-agentic-buying/" }]
    },
    {
      id: "skydance-gauge", dep: "medios", peso: "secundaria",
      etiquetas: ["TV", "Nielsen", "Streaming"],
      titular: "Paramount y Warner ya son una: Skydance encabeza la TV de EE. UU. con 14.4 % y le pasa a YouTube",
      corto: "Skydance, 14.4 % de la TV de EE. UU.",
      cuerpo: "Nielsen publicó juntos sus reportes de septiembre y octubre con un método nuevo, alineado con su medición Big Data + Panel. En octubre, Skydance (la unión de Paramount y Warner Bros. Discovery, cerrada el 6 de octubre) se quedó con 14.4 % del tiempo de TV en EE. UU. Le siguen YouTube con 13.5 %, Disney con 11.3 %, NBCUniversal y Versant con 8.9 %, Fox con 7.5 %, Netflix con 6.4 % y Amazon con 3.7 %. Con el método nuevo, el streaming quedó en 42.8 % en octubre, contra 24.2 % de TV abierta y 22.6 % de cable. En agosto, con el método viejo, el streaming había marcado 49.6 %, así que las cifras no se comparan directo.",
      cifras: [
        { v: "14.4 %", t: "del tiempo de TV en EE. UU. pa’ Skydance en octubre" },
        { v: "13.5 %", t: "pa’ YouTube, ahora en segundo lugar" },
        { v: "42.8 %", t: "del tiempo de TV fue streaming en octubre, con el método nuevo" }
      ],
      toca: "Cuando cambia el método, cambian las cifras. Si en una presentación usas el 49.6 % de streaming de agosto junto con datos de octubre, estás comparando cosas distintas.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/bigger-by-merger-skydance-tops-us-tv-viewing-with-14-4/" }]
    },

    {
      id: "netflix-culkin", dep: "creatividad", peso: "principal",
      etiquetas: ["Netflix", "Navidad", "Insight"],
      titular: "Kieran Culkin pierde la cabeza pa’ Netflix: cualquier serie puede ser una película navideña",
      corto: "Netflix y Kieran Culkin: to’ es navideño",
      cuerpo: "El estudio creativo interno de Netflix armó un spot de 90 segundos en el que Kieran Culkin, el de «Succession», se enreda tratando de probar que títulos como «Stranger Things» (por sus lucecitas) cuentan como películas de Navidad, y hasta arma su lista de los que se portaron mal con personajes de otras series. La idea sale de un dato interno: el 60 % de los usuarios vio una película navideña el año pasado, pero la mayor parte de lo que se ve en diciembre no es navideño. La campaña trae regalos con el colectivo Mschf, como cortadores de galletas Dalgona por «Squid Game», pop-ups sorpresa en Nueva York y una serie pa’ redes con Cardi B, Romy Mars y Julia Fox. La dirigió Tanner K. Williams con la productora Magna y corre en EE. UU., Australia, Tailandia, España y el Reino Unido.",
      cifras: [
        { v: "60 %", t: "de los usuarios de Netflix vio una película navideña el año pasado" },
        { v: "90 s", t: "dura el spot principal" },
        { v: "5", t: "países donde corre la campaña" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los creativos?",
      toca: "En vez de pelear contra lo que la gente ya hace, Netflix lo convirtió en la idea. La campaña empieza en un dato de comportamiento y termina en producto, pop-up y redes.",
      hacer: "Pedirle esta semana a un cliente un dato propio de diciembre que contradiga lo que se supone de la temporada, y esbozar con él una idea de enero.",
      fuentes: [
        { nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/netflix-taps-kieran-culkin-to-redefine-what-counts-as-a-holiday-film/877185/" },
        { nombre: "Campaign", url: "https://www.campaignlive.com/article/netflix-takes-twisted-look-christmassy-fare-spot-starring-kieran-culkin/1977905" }
      ]
    },
    {
      id: "coke-mercedes", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Coca-Cola", "Mercedes-Benz", "Co-branding"],
      titular: "Coca-Cola y Mercedes-Benz montan a Santa en un carro eléctrico pa’ celebrar sus 140 años",
      corto: "Santa, una Coca-Cola y un Mercedes eléctrico",
      cuerpo: "En «Holiday Cheers», un spot de 30 segundos, Santa mete sus cosas en el baúl del Mercedes-Benz CLA eléctrico 2027, sale con una botella de Coca-Cola y escribe «Happy Holidays» en la nieve con las gomas. Las dos marcas cumplen 140 años y tienen raíces en Atlanta. La pieza la hizo Merkley + Partners, agencia de Mercedes-Benz, y se estira con piezas cortas en Meta, TikTok, X, LinkedIn y YouTube. Marketing Dive apunta que Coca-Cola reclama haber ayudado a darle forma a la imagen moderna de Santa, y que el spot usa su botella de contorno, de hace más de un siglo, al lado de un carro nuevo.",
      cifras: [{ v: "140", t: "años que cumplen las dos marcas" }],
      toca: "Dos marcas con la misma fecha y la misma ciudad encontraron una excusa pa’ compartir producción. Lo viejo de una le da calor a lo nuevo de la otra.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/coke-mercedes-benz-take-santa-out-for-a-spin-in-holiday-ad-collaboration/886008/" }]
    },

    {
      id: "adobe-cyber5", dep: "planning", peso: "principal",
      etiquetas: ["Comercio", "IA", "Adobe"],
      titular: "El tráfico que llega a las tiendas desde chats de IA sube 91 % en Cyber Monday",
      corto: "Chats de IA: +91 % de tráfico a las tiendas",
      cuerpo: "Meta compartió datos de Adobe Analytics sobre el Cyber 5, los cinco días entre Acción de Gracias y Cyber Monday en EE. UU. El gasto en línea subió 9.9 %, y el 59 % de las ventas en línea de Cyber Monday se hizo desde el celular. El dato que más llama la atención: ese día el tráfico desde servicios de chat y navegadores con IA hacia tiendas de EE. UU. subió 91 %. Electrónica, ropa y muebles fueron las categorías con más gasto. Según Meta, las impresiones salieron más caras, pero la conversión fue mejor. Su consejo pa’ las marcas: tener precios, variantes, inventario y opciones de entrega iguales en el catálogo y en la página del producto, pa’ que los compradores y los asistentes de IA puedan comparar.",
      cifras: [
        { v: "+91 %", t: "de tráfico desde chats y navegadores de IA a tiendas en Cyber Monday" },
        { v: "+9.9 %", t: "de gasto en línea en el Cyber 5" },
        { v: "59 %", t: "de las ventas en línea de Cyber Monday, desde el celular" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La compra ya no empieza solo en el buscador o en la red social: también empieza en una conversación con un asistente. Si los datos del producto están desordenados, la IA no lo recomienda.",
      hacer: "Escoger esta semana el producto más vendido de un cliente de comercio y revisar que precio, variantes, inventario y entrega digan lo mismo en el catálogo y en la página.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/meta-shares-early-holiday-shopping-data-from-adobe-analytics/886127/" }]
    },
    {
      id: "cheerios-superbowl", dep: "planning", peso: "secundaria",
      etiquetas: ["Super Bowl", "Deportes", "General Mills"],
      titular: "Cheerios vuelve al Super Bowl después de 13 años, con espacios de hasta US$12 millones",
      corto: "Cheerios regresa al Super Bowl",
      cuerpo: "La última vez que Cheerios anunció en el Super Bowl fue en 2014. En el Super Bowl LXI vuelve con su abeja BuzzBee pa’ recuperar a los compradores que se alejaron, dijo Emilie Knox, de General Mills. No está sola: Dove Men vuelve después de 12 años y Snickers después de siete. Disney, que transmite el juego, había vendido su inventario en agosto, según Vanity Fair. Los espacios de 30 segundos se vendieron entre US$8.5 y US$9 millones, y Disney pide entre US$10 y US$12 millones por uno de reserva, según USA Today. General Mills bajó 15 % su inversión en cable lineal en los últimos años y la movió a social pagado, creadores y deportes.",
      cifras: [
        { v: "13 años", t: "sin Cheerios en el Super Bowl" },
        { v: "US$8.5–9 millones", t: "por un spot regular de 30 segundos" },
        { v: "−15 %", t: "de inversión de General Mills en cable lineal en los últimos años" }
      ],
      toca: "Las marcas que se habían ido vuelven a buscar los pocos momentos en que to’ el mundo ve lo mismo a la vez. La plata sale del cable, no del evento grande.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/why-cheerios-is-returning-to-the-super-bowl-after-13-years-away/" }]
    },

    {
      id: "hrblock-freefile", dep: "data", peso: "principal",
      etiquetas: ["Search", "Fiscales", "Consumidor"],
      titular: "H&R Block devolverá US$5 millones por comprar búsquedas de «IRS free file» y llevar a la gente a lo pagado",
      corto: "H&R Block paga US$5 millones por sus búsquedas",
      cuerpo: "H&R Block firmó un acuerdo con los fiscales de 31 estados y el Distrito de Columbia, con Nueva York al frente y Tennessee de colíder. Según los fiscales, entre 2016 y 2019 la empresa compró anuncios en búsquedas como «free file» e «IRS free file» que llevaban a sus productos pagados, sacó su página de Free File de los resultados de búsqueda entre abril de 2018 y abril de 2019, y no les dijo a usuarios elegibles que podían declarar gratis. Pagará un fondo de US$5 millones pa’ 337,231 consumidores, unos US$13.50 por transacción y sin que nadie tenga que reclamar. Si vuelve a ofrecer Free File, no podrá pujar por palabras con el nombre del programa, y por diez años no podrá esconder esa página de los buscadores. H&R Block no admite ni niega los hallazgos. El acuerdo entra en vigor el 10 de enero de 2027.",
      cifras: [
        { v: "US$5 millones", t: "de fondo de restitución" },
        { v: "337,231", t: "consumidores cubiertos" },
        { v: "≈US$13.50", t: "por transacción, sin reclamo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Pujar por una palabra y esconder una página de los buscadores son decisiones de search que acabaron en un caso legal. Las palabras clave también se auditan.",
      hacer: "Revisar esta semana las palabras clave de marca de un cliente y marcar las que usan nombres de programas gratis, de gobierno o de la competencia.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/h-r-block-to-pay-5m-over-ads-on-irs-free-file-searches/" }]
    },
    {
      id: "klarna-ftc", dep: "data", peso: "secundaria",
      etiquetas: ["FTC", "Fintech", "Publicidad engañosa"],
      titular: "La FTC le cobra US$16 millones a Klarna por una protección «siempre incluida» que no lo era",
      corto: "Klarna paga US$16 millones a la FTC",
      cuerpo: "Según la FTC, Klarna prometía protección al comprador en «cada compra» y decía que estaba «siempre incluida», hasta cuatro veces durante el checkout. Pero no cubría boletas de conciertos, pasajes de avión, hospedaje, compras con su One-Time Card ni compras en tienda, entre otras, y las exclusiones estaban escondidas detrás de enlaces y menús. La comisión votó 2-0 y el acuerdo fija US$16 millones. Klarna no admite ni niega las acusaciones. La orden la prohíbe pa’ siempre mentir sobre reembolsos, devoluciones y protecciones, y todavía falta que el juez la firme.",
      cifras: [
        { v: "US$16 millones", t: "de pago en el acuerdo con la FTC" },
        { v: "4", t: "veces aparecía la promesa en el checkout" }
      ],
      toca: "Una palabra como «siempre» en un anuncio o en un checkout es una promesa medible. Si tiene excepciones, tienen que verse donde se ve la promesa.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/klarna-faces-16m-ftc-order-over-always-included-buyer-protection/" }]
    },

    {
      id: "x-vistas", dep: "content", peso: "principal",
      etiquetas: ["X", "Métricas", "Alcance"],
      titular: "X esconde el conteo de vistas en el feed, y el ejemplo de Social Media Today da un alcance de 0.13 %",
      corto: "X esconde las vistas en el feed",
      cuerpo: "Los usuarios de X notaron que el conteo de vistas ya no sale debajo de los posts en el feed, ni en la web ni en el celular. Todavía aparece si abres el post. X no ha dado explicación oficial; Grok, su chatbot, confirmó el cambio y dijo que las vistas se siguen contando. GadgetBond fue el primero en reportarlo. Social Media Today puso su propio ejemplo: con 828,549 seguidores, uno de sus posts le llegó a 1,009 personas en el primer día, el 0.13 %. El medio cree que X pudo quitar el número porque un alcance tan bajo desanima a la gente a publicar. Elon Musk había puesto las vistas al frente en 2022.",
      cifras: [
        { v: "0.13 %", t: "de los seguidores alcanzó un post de Social Media Today en su primer día" },
        { v: "828,549", t: "seguidores de Social Media Today en X" },
        { v: "1,009", t: "personas vieron ese post el primer día" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de content?",
      toca: "Si tu reporte de X dependía de las vistas del feed, el cliente ahora tiene que abrir cada post pa’ verlas. Y el ejemplo del 0.13 % recuerda que tener seguidores no es tener alcance.",
      hacer: "Cambiar esta semana el reporte de X de un cliente: poner primero clics, respuestas y guardados, y dejar las vistas como dato secundario.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/x-removes-post-view-counts-in-the-main-feed/886128/" }]
    },
    {
      id: "notebook-inmersivo", dep: "content", peso: "secundaria",
      etiquetas: ["Google", "IA", "Audio"],
      titular: "Gemini Notebook convierte tus documentos en un audio con música, efectos y el acento que escojas",
      corto: "Gemini Notebook estrena audios inmersivos",
      cuerpo: "Google estrenó en beta los Immersive Audio Overviews en Gemini Notebook, el producto que antes se llamaba NotebookLM. El formato convierte las fuentes de un cuaderno en un audio de varias voces con música y efectos de sonido, y deja escoger voces, idioma, acento, tono y estilo con un prompt. Se activa en el panel Studio, en Audio Overview, con la opción Immersive. Llega «en las próximas semanas» en web y celular, pa’ mayores de 18 años. Google dice que se han creado más de 250 millones de Audio Overviews desde septiembre de 2024. No ha dicho qué idiomas ni acentos soporta el formato nuevo.",
      cifras: [
        { v: "250 millones+", t: "de Audio Overviews creados desde septiembre de 2024" },
        { v: "18+", t: "edad mínima pa’ usar el formato" }
      ],
      toca: "Un brief, un estudio o un reporte largo se puede volver un audio pa’ escuchar en el tapón. Sirve pa’ el equipo y, con cuidado, pa’ piezas de marca.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/250-million-ai-audio-summaries-later-google-adds-music-and-accents/" }]
    },

    {
      id: "canal3", dep: "rd", peso: "principal", para: ["medios", "planning"],
      etiquetas: ["TV", "Indotel", "ACDmedia"], fecha: "16 dic 2026",
      titular: "El Indotel autoriza el paso del canal 3 a ACDmedia, con cobertura de más de 80 % del país",
      corto: "El canal 3 pasa a ACDmedia",
      cuerpo: "Santo Domingo.— El Consejo Directivo del Indotel autorizó la transferencia de los derechos de uso y explotación del canal físico 32 y el canal virtual 3 a Catorce TV, S. R. L., del grupo ACDmedia, que ya opera el canal 14 con alcance nacional. La decisión está en la resolución 114-2026, del 26 de noviembre, aprobada por unanimidad. La operación viene de 2024, cuando FranAsyl, S. R. L., acordó cederle los derechos a ACDmedia. FranAsyl tiene 90 días pa’ notificar que se completó la transferencia. El canal 3 transmite en digital y cubre más del 80 % del territorio, con transmisores en La Colonia (San Cristóbal), El Mogote (Espaillat), La Otra Banda (La Altagracia) y La Hoz (Barahona).",
      cifras: [
        { v: "80 %+", t: "del territorio nacional cubre el canal 3" },
        { v: "90 días", t: "pa’ completar la transferencia" },
        { v: "4", t: "transmisores en San Cristóbal, Espaillat, La Altagracia y Barahona" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Un grupo que ya tiene el 14 suma otra señal nacional. Eso puede cambiar la programación, los paquetes y la negociación de TV abierta en 2027.",
      hacer: "Escribirle esta semana al equipo comercial de ACDmedia y pedir sus planes pa’l canal 3 y si habrá paquetes combinados con el 14 en el primer trimestre.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/nacional/2026/12/16/el-indotel-autoriza-la-transferencia-del-canal-3-al-grupo-acdmedia/3751715" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/autorizan-la-transferencia-del-canal-3-al-grupo-acdmedia/" }
      ]
    },
    {
      id: "cervezas", dep: "rd", peso: "secundaria", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Consumo", "Cerveza", "DGA"], fecha: "17 dic 2026",
      titular: "La cerveza importada sube 17.1 % y en la góndola compiten de RD$79 a RD$124.90",
      corto: "Cerveza importada: +17.1 %",
      cuerpo: "Santo Domingo.— Entre enero y octubre de 2026 el país importó 34,019,831 litros de cerveza, 17.1 % más que en el mismo periodo de 2025, según la Dirección General de Aduanas. La cerveza fue el 44.9 % del volumen de bebidas alcohólicas importadas. La DGII recaudó RD$20,588 millones por el selectivo a la cerveza, 9.6 % más. El Dinero repasó a los que compiten: Presidente a RD$84 la de 355 ml, Bohemia a RD$110, Corona a RD$124.90 y WALA, que llegó en diciembre de 2025 a las tiendas del Grupo Ramos, a RD$79. En el mercado también están República 5.0, The One, Canita, Brahma, Modelo, Heineken y Coors Light.",
      cifras: [
        { v: "+17.1 %", t: "de litros de cerveza importada, enero–octubre" },
        { v: "44.9 %", t: "del volumen de bebidas alcohólicas importadas es cerveza" },
        { v: "RD$20,588 millones", t: "de selectivo a la cerveza, +9.6 %" }
      ],
      toca: "Más importada y más marcas en góndola quieren decir más pelea por precio y por espacio. Diciembre es el mes en que esa pelea se ve.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/392164/las-cervezas-que-compiten-por-el-consumidor-dominicano-precios-marcas-y-mercado/" }]
    },
    {
      id: "fundas-gracia", dep: "rd", peso: "secundaria", para: ["planning", "creatividad", "content"],
      etiquetas: ["Fundas", "Medio Ambiente", "Consumo"], fecha: "17 dic 2026",
      titular: "Las fundas se cobran, pero Medio Ambiente da dos meses de orientación antes de fiscalizar",
      corto: "Fundas: fiscalización desde el 17 de febrero",
      cuerpo: "Santo Domingo.— Después de las críticas por el cobro de las fundas plásticas, el Gobierno anunció una jornada de educación de dos meses encabezada por el Ministerio de Medio Ambiente. La etapa educativa va hasta el 16 de febrero de 2027 y la fiscalización sistemática empieza el 17 de febrero. La resolución DJ-RA-1-2026-0027, del 14 de diciembre, fija valores mínimos orientativos de RD$2 por funda de un solo uso y RD$1 pa’ las que tengan al menos 50 % de material reciclado certificado. En un recorrido de N Digital, algunos empleados no sabían explicarle la medida al cliente y otros comercios seguían dando fundas sin cobrar.",
      cifras: [
        { v: "17 feb 2027", t: "empieza la fiscalización sistemática" },
        { v: "RD$2", t: "valor mínimo orientativo por funda de un solo uso" },
        { v: "RD$1", t: "pa’ fundas con al menos 50 % de material reciclado" }
      ],
      toca: "Hay dos meses en que la gente todavía no sabe bien qué hacer y los cajeros tampoco. Eso es espacio pa’ que una marca explique, ayude y se gane el gesto.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/17/tras-cuestionamientos-gobierno-dedicara-dos-meses-a-jornada-educativa-para-reducir-uso-de-fundas-plasticas/" }]
    },
    {
      id: "figuras-2026", dep: "rd", peso: "secundaria", para: ["content", "medios"],
      etiquetas: ["Creadores", "TV", "Tendencias"], fecha: "17 dic 2026",
      titular: "De TikTok a la tele: las figuras del entretenimiento que se movieron en 2026",
      corto: "De TikTok a la tele en 2026",
      cuerpo: "Santo Domingo.— N Digital escogió diez figuras de la comunicación que brillaron en 2026, y varias muestran el mismo camino: de las redes a la TV. La creadora Natalie B (Natti B) llegó a «Divertido con Jochy» después de armar una comunidad de más de 900,000 seguidores en TikTok. El colectivo Los Novelpoppys pegó con «La Pública», un formato digital de humor y entrevistas en ambiente escolar que pasó de 14 millones de visualizaciones mensuales. En la lista también están Sophía Sanabria, Ramcelis de Jesús (La More), Rosmery Herrand, Jessica Pereira, Isaura Taveras, Juan Carlos Pichardo, Georgina Duluc y Pamela Sued.",
      cifras: [
        { v: "900,000+", t: "seguidores en TikTok de Natti B antes de llegar a la TV" },
        { v: "14 millones+", t: "de visualizaciones mensuales de «La Pública»" }
      ],
      toca: "Los talentos que la TV está fichando salen de las redes. Pa’ una marca, eso quiere decir que el creador que contratas hoy puede estar en pantalla grande mañana.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/17/diez-figuras-de-la-comunicacion-y-el-entretenimiento-que-brillaron-durante-2026/" }]
    },
    {
      id: "inespre-combo", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Navidad", "Inespre", "Precios"], fecha: "17 dic 2026",
      titular: "Inespre vende un combo de 15 productos por RD$1,000 pa’ la Nochebuena",
      corto: "El combo navideño de Inespre: RD$1,000",
      cuerpo: "Santo Domingo.— El Inespre anunció su Gran Feria Agropecuaria con un combo de 15 productos por RD$1,000, con pierna de cerdo, pollo, huevos, arroz, habichuelas, aceite, papas, espaguetis, ajo, azúcar y vegetales, entre otros. La feria será en la Ciudad Ganadera del 19 al 30 de diciembre, de 8:00 de la mañana a 4:00 de la tarde, y cierra el 24 y el 25.",
      cifras: [
        { v: "RD$1,000", t: "por el combo de 15 productos" },
        { v: "19–30 dic", t: "fechas de la feria en la Ciudad Ganadera" }
      ],
      toca: "El combo del Estado pone un precio de referencia pa’ la cena de Nochebuena. Las ofertas de supermercados y marcas de consumo se van a comparar contra él.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/inespre-vendera-combo-de-15-productos-por-rd1000-para-la-nochebuena/" }]
    }
  ],

  pizarra: ["applovin-criteo", "netflix-culkin", "adobe-cyber5", "hrblock-freefile", "x-vistas", "canal3"],

  frases: [
    { dep: "medios", texto: "AppLovin ofrece US$1,500 millones por Criteo: el que compra la tecnología también se queda con las relaciones de 17,000 anunciantes.", uso: "pa’ conversaciones sobre proveedores de ad tech" },
    { dep: "planning", texto: "En Cyber Monday el tráfico desde chats de IA a las tiendas subió 91 %. El asistente ya es una puerta de entrada a la compra.", uso: "pa’ defender datos de producto ordenados en el plan 2027" },
    { dep: "data", texto: "H&R Block va a devolver US$5 millones por cómo compró búsquedas. Las palabras clave también se auditan.", uso: "pa’ revisiones de search y cumplimiento" },
    { dep: "content", texto: "Un post que le llega al 0.13 % de los seguidores nos recuerda que tener seguidores no es tener alcance.", uso: "pa’ conversaciones de métricas en redes" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "AppLovin detrás de Criteo" },
      { id: "creatividad", texto: "La Navidad torcida de Netflix" },
      { id: "planning", texto: "El tráfico de los chats de IA" },
      { id: "data", texto: "Las búsquedas de H&R Block" },
      { id: "content", texto: "X sin vistas en el feed" },
      { id: "rd", texto: "Zoom a RD: el canal 3 cambia de dueño" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "applovin-criteo", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "adobe-cyber5", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Antes de las ventas de enero, ordena el catálogo: en Cyber Monday el tráfico desde chats de IA a las tiendas subió 91 %, y los asistentes comparan precio, inventario y entrega."
    },
    data: {
      tipo: "secreto", nota: "hrblock-freefile", titulo: "Destapa el expediente",
      texto: "H&R Block pagará un fondo de [[US$5 millones]] a 337,231 consumidores por anuncios en búsquedas de «IRS free file» y por sacar su página gratis de los buscadores entre [[abril de 2018 y abril de 2019]]."
    },
    content: {
      tipo: "prompt", nota: "notebook-inmersivo", titulo: "Arma tu audio inmersivo",
      intro: "Con las fuentes de este cuaderno en Gemini Notebook, arma un Immersive Audio Overview que:",
      opciones: [
        "Resuma el brief del cliente en cinco minutos pa’ escucharlo antes de la reunión",
        "Use dos voces con acento caribeño y un tono de conversación de oficina",
        "Ponga música suave de fondo y efectos solo entre secciones",
        "Cierre con las tres preguntas que el equipo tiene que responder esta semana"
      ],
      cierre: "Al final, dime qué partes del audio salieron directo de las fuentes y cuáles son interpretación tuya."
    },
    rd: {
      tipo: "pregunta", nota: "canal3", titulo: "La pregunta del patio",
      p: "¿Qué otro canal con alcance nacional opera ya el grupo ACDmedia?",
      opciones: ["El canal 9", "El canal 14", "El canal 25"], correcta: 1,
      explicacion: "ACDmedia ya opera el canal 14. Con la autorización del Indotel, su empresa Catorce TV se queda con el canal virtual 3, que cubre más del 80 % del territorio."
    }
  }
};
