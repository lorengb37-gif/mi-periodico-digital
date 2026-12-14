/*
  El Pulso Publicitario · edición N.º 348 · 14 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
  Estructura de campos: ver ediciones/2026-09-11.js
*/
window.EDICION = {
  numero: 348,
  fechaISO: "2026-12-14",
  fecha: "Lunes 14 de diciembre 2026",
  fechaCorta: "14 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El año cierra flojo en TV y caro en búsqueda: el plan 2027 que gana es el que se mueve a donde ya está la gente, no a donde estaba.",
    largo: "Arrancamos la semana con números que piden ajustar el plan: el scatter de TV del cuarto trimestre cayó más de 10 % en EE. UU., los clics pagados de Google crecen menos y cuestan más, y Nielsen dice que casi 40 % del día de medios ya pasa por el móvil. En Brasil, el Congreso aprobó un impuesto de 5 % a los anuncios de las big tech, y aquí en el patio las remesas subieron 14.1 % en noviembre. Antes del viernes, coge un plan 2027 de un cliente y pregúntate: ¿esta mezcla de medios refleja dónde está la gente hoy y cuánto cuesta llegarle? Si no, todavía hay tiempo pa’ moverla.",
    corto: "Coge un plan 2027 y compáralo con los datos de hoy: dónde está la gente y cuánto cuesta llegarle. Ajusta antes del viernes.",
    porDep: {
      medios: "Cuando el mercado está flojo, negocia ventanas de cancelación cortas y tarifas del primer trimestre ahora, no en enero.",
      creatividad: "Una función del producto también cuenta una historia. Busca a la persona que la usa y cuenta su día, no el botón.",
      planning: "El día de medios creció 67 minutos en cuatro años y casi to’ se fue al móvil. Si tu plan no creció ahí, revísalo.",
      data: "Cuando un gobierno le pone impuesto a la publicidad digital, alguien lo paga. Revisa los contratos antes de que llegue la factura.",
      content: "Si la plataforma te da la herramienta gratis, pruébala con una pieza real y mide el tiempo que te ahorra.",
      rd: "Diciembre es el mes de la diáspora: el dinero llega de afuera y la gente vuelve. Habla con los dos, el que manda y el que recibe."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "El scatter de TV cae más de 10 % en el cierre de año · La búsqueda de Google se encoge en clics y sube en precio · Little Caesars se vuelve socio global de la NFL" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Uber y Mother cuentan el turno de Nochebuena de dos mujeres · Mall Marina hace con IA un corto navideño de seis minutos en Viña del Mar" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Nielsen: el día de medios ya va por 10 horas y 16 minutos · Instagram, TikTok y Facebook, lo que más arrepentimiento deja en el tiempo libre" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Brasil aprueba un impuesto de 5 % a la publicidad de las big tech · Polonia multa a Netia por cobrarle más al que no da su consentimiento" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "YouTube Create trae cámara y teleprompter, y llegan los GIF a los comentarios · Dropbox convierte los sonidos de Nueva York en canción" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Las remesas suben 14.1 % en noviembre · Los dealers crecen sin control · Abinader aclara que los aguinaldos no están prohibidos · Pro Consumidor llega a 50 negocios sancionados" }
  },

  notas: [
    {
      id: "scatter", dep: "medios", peso: "principal",
      etiquetas: ["TV", "Streaming", "Scatter"],
      titular: "El scatter de TV cae más de 10 % en el cierre de año, y los compradores no ven un 2027 más alegre",
      corto: "El scatter de TV cae más de 10 % en el 4T",
      cuerpo: "Según el Media Buying Briefing de Digiday de este lunes, el scatter (la compra de TV fuera del upfront) del cuarto trimestre en EE. UU. bajó «más de 10 % en general», con el streaming como el más golpeado. La plata se está moviendo a social, influencers y retail media. Los deportes son la excepción: se siguen comprando a precio alto, y se compran en streaming. Los clientes comprometen el dinero tarde porque las ventanas de cancelación pasaron de semanas o meses a días. Pa’l primer trimestre de 2027, el streaming trae las mejores ofertas, y consumo masivo anda más cauteloso que farmacéuticas y tecnología.",
      cifras: [
        { v: "−10 %+", t: "caída reportada del scatter de TV del 4T en EE. UU., con el streaming como el más golpeado" },
        { v: "Días", t: "lo que duran ahora las ventanas de cancelación, antes semanas o meses" },
        { v: "Deportes", t: "la excepción: se siguen comprando a precio alto, y en streaming" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Cuando el vendedor esperaba que el gasto subiera y no subió, el poder de negociación es del comprador. Lo mismo pasa con los clientes multinacionales que compran streaming y TV paga regional: es el momento de pedir mejores condiciones pa’l arranque de 2027.",
      hacer: "Antes del viernes, pide a los canales y plataformas de streaming de un cliente sus tarifas del primer trimestre de 2027 y negocia ventanas de cancelación cortas antes de firmar.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/media-buying-briefing-q4-ad-activity-is-ending-on-a-soft-note-which-doesnt-bode-well-for-2027/" }]
    },
    {
      id: "busqueda", dep: "medios", peso: "secundaria",
      etiquetas: ["Search", "Google", "CPC"],
      titular: "La búsqueda de Google se encoge: menos clics pagados y cada uno más caro",
      corto: "Google: menos clics pagados, más caros",
      cuerpo: "Digiday le llama «shrinkflation» a lo que está pasando en búsqueda. Alphabet dice que las búsquedas crecen al ritmo más rápido en cinco años, pero los clics pagados crecieron 8 % en el tercer trimestre, frente a 13 % en cada uno de los dos anteriores, y el costo por clic subió 4 %. En Microsoft, los clics de búsqueda bajaron 3 % y el CPC subió 16 %. WPP Media proyecta que los ingresos de anuncios en búsqueda generativa se van a más que duplicar el año que viene, a unos US$23,000 millones. Ninguna agencia en el encuentro de Digiday dijo que sus clientes estén recortando búsqueda, pero una evalúa mover cerca de 15 % del presupuesto de un cliente a otros canales.",
      cifras: [
        { v: "+8 %", t: "crecimiento de clics pagados de Google en el 3T, frente a 13 % en los dos trimestres anteriores" },
        { v: "+16 %", t: "subida del CPC en la búsqueda de Microsoft en el 3T, con 3 % menos clics" },
        { v: "US$23,000M", t: "ingresos que WPP Media proyecta pa’ anuncios en búsqueda generativa el año que viene" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si cada clic sale más caro, el mismo presupuesto de búsqueda trae menos tráfico. Hay que enseñarle al cliente el costo por resultado, no solo el gasto.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/search-shrinkflation-is-setting-in-and-google-is-still-the-one-cashing-in/" }]
    },
    {
      id: "littlecaesars", dep: "medios", peso: "secundaria",
      etiquetas: ["Deportes", "Patrocinio", "NFL"],
      titular: "Little Caesars se vuelve socio global de la NFL y se va con la liga a sus juegos fuera de EE. UU.",
      corto: "Little Caesars, socio global de la NFL",
      cuerpo: "Little Caesars renovó por varios años su patrocinio como pizza oficial de la NFL y ahora es socio global, con presencia en algunos juegos internacionales de la liga. Esta temporada la NFL juega un récord de nueve partidos internacionales en cuatro continentes; quiere llegar a 10 el año que viene y, a largo plazo, a 16. La marca también será patrocinadora asociada de los campeonatos de flag football. No se dieron a conocer los montos.",
      cifras: [
        { v: "9", t: "juegos internacionales de la NFL esta temporada, un récord" },
        { v: "16", t: "juegos internacionales que la NFL busca a largo plazo" }
      ],
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/little-caesars-deepens-nfl-sponsorship-as-it-builds-global-brand-platform/877055/" }]
    },

    {
      id: "uber", dep: "creatividad", peso: "principal",
      etiquetas: ["Navidad", "Uber", "Mother"],
      titular: "Uber y Mother cuentan el turno de Nochebuena de una enfermera y la chofer que la lleva a casa",
      corto: "Uber cuenta el turno de Nochebuena",
      cuerpo: "Uber lanzó «Night Shift», una película navideña de 60 segundos hecha con Mother New York y dirigida por Michael Spiccia, de MJZ. Hannah, una trabajadora de hospital, sale de su turno de Nochebuena y la función Women Preferences la conecta con Marcy, una mujer que maneja pa’ Uber; en el viaje se conectan. Suena «What Was I Made For?», de Billie Eilish. La pieza va en TV y streaming, con apoyo en exterior y redes.",
      cifras: [
        { v: "60 s", t: "duración de «Night Shift»" },
        { v: "TV + streaming", t: "medios principales, con apoyo en exterior y redes" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Uber pone una función del producto en el centro sin que parezca un demo: cuenta a la persona que la necesita. En Navidad, cuando todas las marcas celebran, mirar a los que trabajan el 24 es un ángulo que pocos cogen.",
      hacer: "Esta semana, escoge una función o servicio de un cliente que no sea su producto estrella y escribe una historia de 60 segundos de alguien que lo usa trabajando el 24 de diciembre.",
      fuentes: [
        { nombre: "B&T", url: "https://www.bandt.com.au/uber-shines-a-light-on-women-working-through-christmas-in-new-festive-spot/" },
        { nombre: "Muse by Clio", url: "https://musebyclios.com/advertising/ubers-xmas-eve-slice-of-life-puts-womens-preferences-in-focus/" }
      ]
    },
    {
      id: "mallmarina", dep: "creatividad", peso: "secundaria",
      etiquetas: ["IA", "LATAM", "Navidad"],
      titular: "Un mall de Chile hace con IA un corto navideño de seis minutos, con los lugares que la gente reconoce",
      corto: "Mall Marina hace su Navidad con IA",
      cuerpo: "La agencia Puerto Chile hizo pa’ Mall Marina, en Viña del Mar, «A Viñamarina Christmas»: un corto animado con IA en el que un hombre de arena le lleva la Navidad a Sofía, una niña que sueña con nieve en pleno verano. Salen tres lugares de la ciudad: el Reloj de Flores, el Teatro Municipal y el Castillo Wulff. Dura unos seis minutos y se armó con 63 clips generados en 137 cortes, usando Nano Banana Pro pa’ las hojas de referencia de personajes y lugares, y Seedance 2.5 pa’l video. Va por las redes y canales digitales del mall.",
      cifras: [
        { v: "63", t: "clips generados con IA, en 137 cortes" },
        { v: "6 min", t: "duración aproximada del corto" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La IA no le quitó lo local: lo que hace funcionar la pieza son los lugares que la gente de Viña conoce. Es un caso de la región que se le puede enseñar a un cliente con presupuesto corto.",
      fuentes: [{ nombre: "Muse by Clio", url: "https://musebyclios.com/advertising/lets-watch-a-sandman-make-a-christmas-dream-come-true-for-vina-del-mar-in-chile/" }]
    },

    {
      id: "nielsen", dep: "planning", peso: "principal",
      etiquetas: ["Audiencias", "Nielsen", "CTV"],
      titular: "Nielsen: el día de medios ya va por 10 horas y 16 minutos, y casi to’ lo que creció fue el móvil",
      corto: "Nielsen: 10 h 16 min de medios al día",
      cuerpo: "Nielsen publicó su Media Landscape Report, el primero desde su Total Audience Report de hace cuatro años. En el segundo trimestre de 2026, un adulto en EE. UU. pasó 10 horas y 16 minutos al día con medios, 67 minutos más que en 2022, y el móvil explica casi todo ese crecimiento: ya es cerca de 40 % del día. El tiempo frente al televisor se quedó igual (4 horas y 33 minutos), pero por dentro cambió: la TV conectada ya es 47 % del uso del televisor. Las audiencias de FAST y de los planes con anuncios de streaming promedian 8.8 millones, cerca de los 9.6 millones de la TV abierta. La radio llega a 92 % de los adultos cada mes.",
      cifras: [
        { v: "10 h 16 min", t: "tiempo diario con medios en EE. UU. en el 2T de 2026, 67 minutos más que en 2022" },
        { v: "47 %", t: "del uso del televisor ya es TV conectada" },
        { v: "8.8M vs. 9.6M", t: "audiencia promedio de FAST y planes con anuncios frente a la TV abierta" },
        { v: "92 %", t: "de los adultos escucha radio cada mes" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Son datos de EE. UU., pero marcan pa’ dónde va la mezcla: más móvil, más TV conectada y la radio que no se cae. Sirven pa’ defender ante el cliente un reparto de presupuesto 2027 distinto al de este año.",
      hacer: "Esta semana, pon al lado del plan 2027 de un cliente cuánto va a móvil, TV conectada y radio, y compáralo con el reparto de tiempo de Nielsen antes de presentarlo.",
      fuentes: [
        { nombre: "Nielsen", url: "https://www.nielsen.com/insights/2026/landscape-media-report/" },
        { nombre: "The Desk", url: "https://thedesk.net/2026/12/nielsen-media-consumption-report-2026/" }
      ]
    },
    {
      id: "arrepentimiento", dep: "planning", peso: "secundaria",
      etiquetas: ["Consumidor", "Redes", "Encuesta"],
      titular: "Instagram, TikTok y Facebook son lo que más arrepentimiento deja en el tiempo libre de los estadounidenses",
      corto: "Las redes, lo que más arrepentimiento deja",
      cuerpo: "Una encuesta de Verasight a 1,000 estadounidenses, encargada por el periodista Derek Thompson, preguntó cómo se sentían con lo que hacen en su tiempo libre. Instagram, TikTok y Facebook marcaron los niveles más altos de arrepentimiento; YouTube salió bastante más abajo. Las apuestas fueron la única otra actividad en la que más de 20 % dijo arrepentirse.",
      cifras: [
        { v: "1,000", t: "estadounidenses encuestados por Verasight" },
        { v: "20 %+", t: "de arrepentimiento: solo lo pasaron las redes y las apuestas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Mucho tiempo en una plataforma no siempre es buena atención. Pa’ planning, la pregunta es en qué estado de ánimo encuentra el anuncio a la gente.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/algorithmic-feeds-fuel-regret-among-us-social-media-users/877173/" }]
    },

    {
      id: "brasil", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "Brasil", "Impuestos digitales"],
      titular: "Brasil aprueba un impuesto de 5 % a la publicidad y los datos de las big tech, y ahora le toca a Lula",
      corto: "Brasil aprueba 5 % a los anuncios de las big tech",
      cuerpo: "El Congreso de Brasil aprobó el PL 6.155/2026, que crea la Cide-Digital: una contribución de 5 % mensual sobre los ingresos brutos que las grandes empresas digitales ganan en Brasil. Paga quien facture al menos 750 millones de euros en el mundo y R$100 millones en servicios digitales en Brasil. Grava los anuncios pagados y el contenido patrocinado que se ven en Brasil, la intermediación digital (tiendas de apps, redes sociales y marketplaces) y la venta de datos de personas en Brasil. La Cámara lo aprobó 361 a 122 y el Senado 47 a 25, y el 11 de diciembre se mandó a sanción presidencial; Lula puede vetarlo en todo o en parte. Empezaría a regir en abril de 2027. El relator en el Senado, Renan Filho, estima R$20,000 millones de recaudación.",
      cifras: [
        { v: "5 %", t: "mensual sobre los ingresos brutos de las big tech en Brasil" },
        { v: "361–122", t: "votación en la Cámara de Diputados" },
        { v: "Abril 2027", t: "mes en que empezaría a regir si se sanciona" },
        { v: "R$20,000M", t: "recaudación que estima el relator Renan Filho" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Ninguna plataforma ha dicho si le va a pasar el costo a los anunciantes brasileños.",
        "Es el mercado más grande de la región poniéndole impuesto directo a la publicidad digital: otros gobiernos de América Latina van a estar mirando."
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Cuando un país le pone impuesto a la publicidad digital, la factura puede terminar en el anunciante. Si un cliente pauta en Brasil desde aquí, el costo de 2027 puede cambiar.",
      hacer: "Esta semana, haz la lista de clientes que pautan en Brasil y avísales por escrito que el costo de medios digitales de 2027 podría subir si las plataformas pasan el impuesto.",
      fuentes: [
        { nombre: "Agência Senado", url: "https://www12.senado.leg.br/noticias/materias/2026/12/11/ajuste-fiscal-que-taxa-big-techs-vai-a-sancao" },
        { nombre: "PPC Land", url: "https://ppc.land/brazils-congress-passes-5-levy-on-big-techs-ads-marketplaces-and-data/" }
      ]
    },
    {
      id: "netia", dep: "data", peso: "secundaria",
      etiquetas: ["Privacidad", "Consentimiento", "Telecom"],
      titular: "Polonia multa a Netia con 16.1 millones de zlotys por esconder cuánto paga el que no da su consentimiento de mercadeo",
      corto: "Polonia multa a Netia por el precio del consentimiento",
      cuerpo: "La autoridad de competencia y consumidores de Polonia (UOKiK) multó a la telefónica Netia con PLN 16,104,000. Netia anunciaba precios que ya traían dos descuentos de PLN 5 al mes: uno por dar consentimientos de mercadeo y otro por la factura electrónica. Ni los anuncios ni las llamadas de venta dejaban claro el precio sin esos descuentos, y el que no aceptaba podía pagar PLN 10 más al mes. UOKiK dijo que no tiene problema con los descuentos, sino con cómo se presentan. La decisión no es firme y Netia puede apelar; Play, Vectra, Multimedia Polska, Orange y T-Mobile tienen procesos parecidos.",
      cifras: [
        { v: "PLN 16.1M", t: "multa a Netia" },
        { v: "PLN 10", t: "más al mes pagaba el que no daba sus consentimientos ni aceptaba la factura electrónica" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Ponerle precio al consentimiento de mercadeo no está prohibido ahí, pero esconderlo en el anuncio sí salió caro. Es un aviso pa’ telecom, bancos y cualquier marca que premie al que acepta recibir publicidad.",
      fuentes: [
        { nombre: "UOKiK", url: "https://uokik.gov.pl/reklama-z-rabatem-rachunek-bez-ponad-16-mln-zl-kary-dla-netii" },
        { nombre: "PPC Land", url: "https://ppc.land/the-price-of-saying-no-poland-fines-netia-pln-16-1m-over-consent-discounts/" }
      ]
    },

    {
      id: "youtubecreate", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "Herramientas", "Creadores"],
      titular: "YouTube Create trae cámara y teleprompter, y los GIF llegan a los comentarios en el celular",
      corto: "YouTube Create trae teleprompter y cámara",
      cuerpo: "YouTube le metió una cámara integrada y un teleprompter a su app Create. Según el CEO Neal Mohan, ahora los creadores pueden escribir el guion, grabar y editar «todo en una sola app». También ya se pueden poner GIF en los comentarios desde la app del celular; la función se anunció en septiembre en Made on YouTube y venía llegando poco a poco en la web.",
      cifras: [
        { v: "1 app", t: "pa’ escribir, grabar y editar, según YouTube" },
        { v: "GIF", t: "ya disponibles en los comentarios desde el celular" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Un teleprompter dentro de la app quita un paso pa’ los videos de vocero, los tutoriales y las piezas de cliente que se graban de una vez. Y los GIF le dan al community manager otra forma de contestar en los comentarios.",
      hacer: "Esta semana, graba un video corto de fin de año de un cliente en YouTube Create usando el teleprompter, y anota cuánto tiempo te ahorró frente al flujo de siempre.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-adds-gifs-in-comments-on-mobile/877177/" }]
    },
    {
      id: "dropbox", dep: "content", peso: "secundaria",
      etiquetas: ["Creadores", "Instagram", "Música"],
      titular: "Dropbox convierte los sonidos que se están perdiendo en Nueva York en una canción y una serie de Instagram",
      corto: "Dropbox hace canción con los sonidos de Nueva York",
      cuerpo: "Con la agencia Big Spaceship, Dropbox grabó sonidos de Nueva York que están desapareciendo, como los timbres de edificio, las ranuras del correo, las lavadoras de monedas y el tono de ocupado de las cabinas telefónicas, y los convirtió en «nyc forever», un tema producido por el DJ bad tuner y publicado en Spotify. La guía y creadora LizaBanks Campagna conduce una serie de seis episodios en el Instagram de Dropbox. El lanzamiento fue en una lavandería de Brooklyn.",
      cifras: [{ v: "6", t: "episodios de la serie en Instagram" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "La marca no habla de su producto: junta a una creadora, un DJ y un artista visual alrededor de algo que la ciudad siente suyo. El formato serie le da más vida que una pieza suelta.",
      fuentes: [{ nombre: "Muse by Clio", url: "https://musebyclios.com/music/this-dropbox-project-turned-nycs-vanishing-street-sounds-into-a-dance-track/" }]
    },

    {
      id: "remesas", dep: "rd", peso: "principal", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Remesas", "Banco Central", "Diáspora"], fecha: "13 dic 2026",
      titular: "Las remesas suben 14.1 % en noviembre y el año va camino a pasar de US$12,600 millones",
      corto: "Remesas suben 14.1 % en noviembre",
      cuerpo: "Santo Domingo.— Según el Banco Central, de enero a noviembre entraron US$11,613.3 millones en remesas, US$845.3 millones (7.9 %) más que en el mismo período de 2025. Solo en noviembre llegaron US$1,014.9 millones, 14.1 % más que en noviembre del año pasado. Estados Unidos mandó el 81.1 % (US$763.0 millones) y España el 5.8 %. Por destino, el Distrito Nacional recibió el 52.3 %, Santiago el 9.2 % y la provincia Santo Domingo el 6.5 %. El Banco Central proyecta cerrar el año con más de US$12,600 millones.",
      cifras: [
        { v: "+14.1 %", t: "remesas de noviembre frente a noviembre de 2025" },
        { v: "US$11,613.3M", t: "remesas de enero a noviembre, 7.9 % más que en 2025" },
        { v: "81.1 %", t: "de las remesas de noviembre vino de EE. UU." },
        { v: "US$12,600M+", t: "proyección del Banco Central pa’ todo 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En diciembre la plata de la diáspora pesa más que nunca: llega el dinero y llega la gente. Pa’ supermercados, ferreterías, bancos, telecom y bebidas, el consumo de fin de año tiene una parte que se decide en Nueva York y en Madrid.",
      hacer: "Esta semana, propónle a un cliente de consumo o de banca una pieza de diciembre con dos versiones: una pa’l que manda desde EE. UU. y otra pa’l que recibe aquí.",
      fuentes: [
        { nombre: "El Dinero", url: "https://eldinero.com.do/391673/banco-central-informa-que-remesas-recibidas-fueron-de-us11613-3-millones-entre-enero-y-noviembre-de-2026/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/13/remesas-superarian-los-us12600-millones-en-2026/3748078" }
      ]
    },
    {
      id: "dealers", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Automotriz", "DGII", "Espacio público"], fecha: "14 dic 2026",
      titular: "Los dealers crecen sin control y se cogen las aceras, en un país con 6.6 millones de vehículos",
      corto: "Los dealers crecen sin control",
      cuerpo: "Santo Domingo.— Diario Libre contó 1,619 personas y empresas con licencia activa de la DGII pa’ vender vehículos, mientras Anadive dice agrupar más de 400 empresas y calcula «cientos de dealers informales». El margen del negocio anda entre 3 % y 5 %. El artículo 237 de la Ley 63-17 prohíbe exhibir vehículos en venta sobre las aceras o en la vía pública, pero el decreto 420-23 no pone distancia mínima entre dealers. Días antes, el director de la DGII, Pedro Urrutia, dijo en el 40 aniversario de Anadive que el parque vehicular llegó a 6,640,871 unidades al cierre de 2025, más de 14 % de crecimiento en dos años.",
      cifras: [
        { v: "1,619", t: "licencias activas de la DGII pa’ vender vehículos" },
        { v: "6,640,871", t: "vehículos en el parque al cierre de 2025" },
        { v: "+14 %", t: "crecimiento del parque vehicular en dos años" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Más carros en la calle es más gente frente a vallas y radio, y una categoría automotriz con muchos jugadores pequeños que compiten por precio. Ahí hay clientes pa’ medios locales y digital de respuesta directa.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/14/los-dealers-de-vehiculos-crecen-sin-control-en-el-pais/3748562" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/11/parque-vehicular-dominicano-crecio-mas-de-14--en-dos-anos/3746808" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/dealers-de-carros-crecen-sin-control-y-se-cogen-las-aceras/" }
      ]
    },
    {
      id: "aguinaldos", dep: "rd", peso: "secundaria", para: ["creatividad", "content", "medios"],
      etiquetas: ["Navidad", "Tradición", "Música"], fecha: "13–14 dic 2026",
      titular: "Abinader aclara que los aguinaldos no están prohibidos, y la Megaparranda Navideña sale a recorrer el país",
      corto: "Los aguinaldos siguen: no están prohibidos",
      cuerpo: "Después del lío por un video en redes en el que un policía decía que este año no habría aguinaldos, el presidente Luis Abinader dijo que «no están ni han estado prohibidos». Eso sí: los organizadores tienen que sacar permiso del ayuntamiento y la no objeción de Interior y Policía, con rutas y horarios. Mientras tanto, «La Megaparranda Navideña» y «La Ruta Navideña», del productor Luis Medrano, recorren barrios y provincias gratis con el lema «Los aguinaldos que nos unen», con Fernando Villalona, Sergio Vargas, Ramón Orlando, Eddy Herrera y Miriam Cruz, entre otros.",
      cifras: [{ v: "Gratis", t: "acceso a la Megaparranda y la Ruta Navideña en barrios y provincias" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "El aguinaldo es de las tradiciones más queridas de diciembre, y la conversación en redes ya está caliente. Una marca que lo celebre con permiso y buena onda tiene el tema servido.",
      fuentes: [
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/aguinaldos-no-estan-prohibidos/" },
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/conciertos/20261213/megaparranda-navidena-ruta-navidena-mantienen-tradicion-aguinaldos-unen_933635.html" }
      ]
    },
    {
      id: "proconsumidor", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Consumidor", "Regulación", "Comercio"], fecha: "10 dic 2026",
      titular: "Pro Consumidor llega a 50 negocios sancionados en pocas semanas",
      corto: "Pro Consumidor suma 50 negocios sancionados",
      cuerpo: "Pro Consumidor sancionó nueve establecimientos más y ya suma 50 en las últimas semanas en todo el país. Su director, Eddy Alcántara, dijo que las sanciones son por irregularidades encontradas en las inspecciones: productos no aptos pa’l consumo, mercancía sin registro sanitario, no tener libro de reclamaciones, productos que no cumplen las especificaciones y artículos de adultos a la vista de menores. La institución no detalló el tipo de sanción.",
      cifras: [{ v: "50", t: "negocios sancionados en las últimas semanas" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "En plena temporada de compras, Pro Consumidor está en la calle. Las marcas de retail tienen que tener en orden registro sanitario, etiquetas y libro de reclamaciones antes de salir a anunciar ofertas.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/10/se-elevan-a-50-los-negocios-chinos-sancionado-por-las-autoridades/3746015" }]
    }
  ],

  pizarra: ["scatter", "uber", "nielsen", "brasil", "youtubecreate", "remesas"],

  frases: [
    { dep: "medios", texto: "El scatter de TV cayó más de 10 % en el cierre de año: cuando el vendedor esperaba más y no llegó, el que negocia es el comprador.", uso: "pa’ conversaciones de negociación del plan 2027" },
    { dep: "planning", texto: "Nielsen dice que el día de medios ya va por 10 horas y 16 minutos, y casi to’ lo que creció en cuatro años fue el móvil.", uso: "pa’ defender el reparto de presupuesto 2027" },
    { dep: "data", texto: "Brasil le puso 5 % a la publicidad de las big tech: la pregunta ahora es quién termina pagando esa factura.", uso: "pa’ conversaciones de regulación y costos de medios" },
    { dep: "creatividad", texto: "Uber no enseñó un botón: contó el turno de Nochebuena de una enfermera y la mujer que la llevó a casa.", uso: "pa’ conversaciones de cómo contar una función del producto" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El scatter de TV cae más de 10 %" },
      { id: "creatividad", texto: "El turno de Nochebuena de Uber" },
      { id: "planning", texto: "Nielsen: 10 h 16 min de medios al día" },
      { id: "data", texto: "Brasil y su 5 % a las big tech" },
      { id: "content", texto: "El teleprompter de YouTube Create" },
      { id: "rd", texto: "Zoom a RD: las remesas suben 14.1 %" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "scatter", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "nielsen", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Pa’l arranque de 2027: el día de medios ya va por 10 horas y 16 minutos, casi 40 % en el móvil, y la TV conectada es 47 % del uso del televisor. Si el plan de enero no se parece a eso, todavía estás a tiempo de moverlo."
    },
    data: {
      tipo: "secreto", nota: "brasil", titulo: "Destapa el expediente",
      texto: "El Congreso de Brasil aprobó una contribución de [[5 %]] sobre los ingresos de publicidad, intermediación y datos de las big tech, que empezaría a regir en [[abril de 2027]] si Lula la sanciona."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "mallmarina", titulo: "Arma tu pregunta pa’ un corto navideño con IA",
      intro: "Quiero hacer un corto navideño con IA pa’ un cliente, como el que hizo Puerto pa’ Mall Marina con Nano Banana Pro y Seedance. Ayúdame con lo siguiente:",
      opciones: [
        "Escríbeme una historia de un minuto con tres lugares que la gente de mi ciudad reconozca",
        "Descríbeme las hojas de referencia del personaje y de cada lugar pa’ que no cambien de una toma a otra",
        "Divide la historia en tomas cortas y dime qué pasa en cada una",
        "Dime qué partes conviene grabar con gente de verdad en vez de generarlas"
      ],
      cierre: "Señala qué partes necesitan revisión humana y qué permisos de imagen o de lugares hay que confirmar antes de publicar."
    },
    rd: {
      tipo: "pregunta", nota: "remesas", titulo: "La pregunta del patio",
      p: "Según el Banco Central, ¿cuánto crecieron las remesas de noviembre frente a noviembre de 2025?",
      opciones: ["2.4 %", "14.1 %", "7.9 %"], correcta: 1,
      explicacion: "Subieron 14.1 %, a US$1,014.9 millones. El 7.9 % es el crecimiento de enero a noviembre, que suma US$11,613.3 millones."
    }
  }
};
