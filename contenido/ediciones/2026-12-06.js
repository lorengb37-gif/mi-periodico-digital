/*
  El Pulso Publicitario · edición N.º 340 · 6 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 340,
  fechaISO: "2026-12-06",
  fecha: "Domingo 6 de diciembre 2026",
  fechaCorta: "6 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Cuando la plataforma decide por ti dónde sale tu anuncio, tu trabajo es revisar qué cambió antes de que lo note el cliente.",
    largo: "Esta semana Google metió las palabras clave exactas en sus respuestas de IA sin preguntarle a nadie, le puso una barra de WhatsApp encima a la página del anunciante y YouTube le colgó hasta cinco videos al Masthead de la TV. Facebook, por su lado, castiga el contenido hecho con IA que no se etiquete. To’ eso llega encendido por defecto. El consejo de hoy es sencillo: este lunes, abre la configuración de cada cuenta grande y anota qué se activó solo. Lo que no revisas, lo decide la plataforma por ti.",
    corto: "Este lunes revisa qué se activó solo en las cuentas de tus clientes. Lo que no revisas, lo decide la plataforma.",
    porDep: {
      medios: "Antes de subir el presupuesto de search, mira en qué búsquedas está saliendo de verdad tu palabra exacta. Ya no es tan exacta como antes.",
      creatividad: "Una pareja de amigos de verdad haciéndose maldades vende más que una celebridad sola. Busca la relación, no solo la cara famosa.",
      planning: "Pa’ la Navidad, el creador que habló del producto en septiembre llega con el trabajo hecho. Pon esa fecha en el calendario de 2027.",
      data: "Si una plataforma te cuenta conversiones sin tu etiqueta, pregunta cómo evita contarlas dos veces antes de reportarlas.",
      content: "Etiqueta la IA aunque te dé pereza. Hoy es la diferencia entre salir en recomendaciones o quedarte escondido.",
      rd: "En diciembre el país se mueve: aeropuerto lleno, doble sueldo en la calle y festivales con 60,000 personas por noche. Pon el mensaje donde está la gente."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google deja entrar la concordancia exacta y de frase en AI Overviews y AI Mode · El Masthead de YouTube en TV suma hasta cinco videos sin costo extra · Stagwell compra el negocio B2B de Future por US$74 millones" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Monopoly Go! pone a Scarlett Johansson y Chris Evans a pelear por la renta · Uber Eats le daña la excusa a Jean Smart pa’ escaparse de la familia" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "La Navidad con creadores arranca en septiembre y los pequeños ganan más acuerdos · Las marcas le piden datos propios a los equipos pa’ justificar el patrocinio deportivo" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Google pone su propia barra de llamada y WhatsApp encima de la página del anunciante · Bloquear o dejar pasar a los agentes de IA: el debate de las marcas" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Facebook limita el alcance de la IA sin etiqueta y estrena el sello «AI-generated Page» · Spotify Wrapped te busca un gemelo musical en otro país" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Las Américas espera más de medio millón de pasajeros en Navidad · Festival Presidente con Metro gratis y 60,000 personas por día · Un millón de micro y pequeñas empresas · La cena de Nochebuena aprieta · Supérate alerta de enlaces falsos. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "aiexacta", dep: "medios", peso: "principal",
      etiquetas: ["Search", "Google Ads", "IA"],
      titular: "Google deja que la concordancia exacta y de frase salga dentro de AI Overviews y AI Mode, sin pedirte permiso",
      corto: "La palabra exacta ya entra en las respuestas de IA de Google",
      cuerpo: "Google le confirmó a Search Engine Roundtable el 4 de diciembre que las campañas de Search con palabras clave en concordancia exacta y de frase ya pueden salir dentro de AI Overviews y AI Mode, pero solo cuando la búsqueda muestra una intención comercial directa. Hasta ahora ese espacio era de la concordancia amplia, AI Max, Shopping y Performance Max. Las campañas entran solas, sin presupuesto nuevo, por la subasta de siempre y con el mismo cobro por clic. Ojo: no se puede apuntar a esos espacios por separado ni apagarlos, y los resultados salen mezclados en los reportes normales. Los anuncios dentro de las respuestas de IA corren en 12 mercados de habla inglesa; los de arriba o abajo de AI Overviews, en más de 200 países y territorios.",
      cifras: [
        { v: "12", t: "mercados de habla inglesa donde ya salen anuncios dentro de AI Overviews y AI Mode" },
        { v: "200+", t: "países y territorios con anuncios arriba o abajo de AI Overviews" },
        { v: "4 dic", t: "día en que Google confirmó que el cambio ya está activo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "La concordancia exacta era el último control fino que te quedaba en search. Ahora tu palabra puede aparecer en una respuesta de IA y no lo vas a ver separado en el reporte. Si tu cliente paga por clic, el costo puede moverse sin que cambies na’.",
      hacer: "Esta semana, saca el informe de términos de búsqueda de tus tres cuentas más grandes y compara el costo por clic de la exacta contra noviembre. Si se movió, avísale al cliente antes de que lo vea en la factura.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-lets-exact-and-phrase-match-ads-into-its-ai-answers/" }]
    },
    {
      id: "masthead", dep: "medios", peso: "secundaria",
      etiquetas: ["YouTube", "CTV", "Masthead"],
      titular: "El Masthead de YouTube en la TV ya carga hasta seis videos por el precio de uno",
      corto: "El Masthead de YouTube en TV suma hasta cinco videos",
      cuerpo: "La página de ayuda del Masthead de YouTube ya describe la «Content Shelf»: una fila de 2 a 5 videos de apoyo debajo del anuncio principal en la app de YouTube pa’ televisores, sin costo adicional, pa’ un total de 3 a 6 videos. Funciona con Masthead por CPM y por CPH, solo en pantallas de TV y con el diseño Immersive. En CPM solo se cobra la impresión del video principal. Un detalle que importa: si uno de los videos de la fila falla una revisión de políticas o se vuelve privado, se detiene todo el Masthead. La función se anunció en Brandcast en mayo y la reportó The PPC Times el 2 de diciembre.",
      cifras: [
        { v: "3 a 6", t: "videos en total que puede llevar el Masthead con la fila nueva" },
        { v: "US$0", t: "costo adicional de la fila de videos de apoyo" },
        { v: "10 seg", t: "lo que tiene que durar una reproducción en la fila pa’ contar como vista" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si ya pagas un Masthead en TV, ahora puedes meter el anuncio, el detrás de cámaras y los videos de creadores en la misma compra. Pero un solo video con problema te apaga to’ el espacio.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/youtubes-top-tv-ad-slot-now-fits-up-to-six-videos-for-the-price-of-one/" }]
    },
    {
      id: "stagwellfuture", dep: "medios", peso: "secundaria",
      etiquetas: ["Holdings", "Publishers", "Adquisiciones"],
      titular: "Stagwell compra el negocio B2B de Future por US$74 millones y sigue llenándose de medios propios",
      corto: "Stagwell compra el B2B de Future",
      cuerpo: "Stagwell anunció el jueves que compra la división de medios y mercadeo B2B de Future PLC, que incluye SmartBrief, ITPro y TVTech, por US$74 millones en efectivo, según Adweek citado por AdExchanger. Ese negocio facturó US$68 millones el año pasado. En octubre Stagwell ya había comprado Freestar, una plataforma de monetización pa’ publishers, y también es dueña de ReachTV, la red de TV de aeropuertos. Mientras Publicis y WPP compran empresas de datos, Stagwell se está llenando de medios.",
      cifras: [
        { v: "US$74M", t: "lo que paga Stagwell en efectivo por Future B2B" },
        { v: "US$68M", t: "lo que facturó Future B2B el año pasado" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cuando un grupo de agencias es dueño del medio que compra pa’ sus clientes, hay que preguntar de quién es el inventario que te están recomendando.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/daily-news-roundup/friday-04122026/" }]
    },
    {
      id: "monopolygo", dep: "creatividad", peso: "principal",
      etiquetas: ["Campañas", "Celebridades", "Gaming"],
      titular: "Monopoly Go! pone a Scarlett Johansson y Chris Evans, amigos de verdad, a pelearse la renta y el primer lugar",
      corto: "Johansson y Evans, enemigos por Monopoly Go!",
      cuerpo: "Scopely estrenó el nuevo capítulo de «Friendship Pays», la campaña global de Monopoly Go!, con Chris Evans y Scarlett Johansson, amigos desde hace años, convertidos en rivales. En «The Rent Collector», Evans llega como casero a subirle la renta a Johansson; en «The High Roller-Coaster», ella le disputa el primer puesto en GOville. Will Ferrell vuelve como Mr. Monopoly. Son más de 30 videos originales, hechos con la agencia Omelet y dirigidos por Wayne McClammy. El primero ya está en YouTube y digital, y el segundo se estrena hoy domingo 6 en el Sunday Night Football de NBC. El insight sale del juego: según Scopely, el jugador activo diario tiene en promedio 140 amigos dentro del juego.",
      cifras: [
        { v: "30+", t: "videos originales de la campaña" },
        { v: "140", t: "amigos promedio que tiene dentro del juego un jugador activo diario" },
        { v: "20", t: "amigos con los que ese jugador interactúa cada semana, como mínimo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de creatividad?",
      toca: "La idea no es «pon dos famosos»: es poner una relación real al servicio de cómo se usa el producto. El dato de los 140 amigos le da la razón a la pelea entre panas. Y de una pieza grande salen más de 30 cortes pa’ redes.",
      hacer: "En la próxima lluvia de ideas, busca un dato de uso real de tu cliente (cuántas veces, con quién, cuándo) y arma la idea alrededor de esa relación. Antes de cerrar, planifica cuántos cortes cortos van a salir de la pieza grande.",
      fuentes: [{ nombre: "PocketGamer.biz", url: "https://www.pocketgamer.biz/chris-evans-and-scarlett-johansson-reunite-for-new-monopoly-go-campaign/" }]
    },
    {
      id: "ubereatssmart", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Navidad", "Humor", "Delivery"],
      titular: "Uber Eats le daña a Jean Smart la excusa de «voy un momentico a la tienda» pa’ escaparse de la familia en Navidad",
      corto: "Uber Eats le quita la excusa a Jean Smart",
      cuerpo: "Uber Eats lanzó su campaña navideña con Jean Smart como una tía que trata de escaparse de un almuerzo familiar. Cada vez que inventa que tiene que salir a comprar algo, alguien le recuerda que eso ya viene por Uber Eats: regalos de último minuto, compras del súper y cosas pa’ recibir visita. La hizo la oficina de Special en EE. UU. y corre en Estados Unidos, Canadá y el Reino Unido. Según Matt Heck, director creativo de Special US, la idea nació como antídoto contra tanto anuncio navideño empalagoso: salir «a la tienda» era la coartada perfecta, hasta que Uber Eats la dañó.",
      cifras: [
        { v: "3", t: "mercados donde corre la campaña: EE. UU., Canadá y Reino Unido" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Mientras todo el mundo hace Navidad de lágrimas, Uber Eats se fue por el humor de algo que to’ el mundo ha vivido. Y de paso enseña que la app trae más que comida.",
      fuentes: [{ nombre: "B&T", url: "https://www.bandt.com.au/hacked-off-ubers-christmas-campaign-shows-how-much-the-delivery-service-has-your-back/" }]
    },
    {
      id: "creadoresnavidad", dep: "planning", peso: "principal",
      etiquetas: ["Creadores", "Navidad", "Temporadas"],
      titular: "La Navidad con creadores ya arranca en septiembre, y los creadores pequeños se están quedando con más acuerdos",
      corto: "La Navidad con creadores arranca en septiembre",
      cuerpo: "Según la investigación de Black Friday de Fohr que recoge Digiday, 70 % de los creadores encuestados escuchó de las marcas en septiembre, y 30 % dijo que los contactaron más temprano que en 2025; los que hablaron antes con las marcas consiguieron más acuerdos. Traackr, que analizó unos 230,000 creadores, encontró que los posts sobre Black Friday subieron 62 % en octubre pero bajaron 18 % en el año. Además, 41 % de los creadores con menos de 50,000 seguidores tuvo más acuerdos que el año pasado, mientras los grandes tuvieron menos. Del lado del público, 77 % de los adultos del estudio de la Universidad de Syracuse guarda ideas de regalo de creadores y 50 % ha comprado algo que ellos recomendaron.",
      cifras: [
        { v: "70 %", t: "de los creadores escuchó de las marcas en septiembre (Fohr)" },
        { v: "41 %", t: "de los creadores con menos de 50,000 seguidores tuvo más acuerdos este año" },
        { v: "+62 %", t: "posts de Black Friday en octubre frente a 2025 (Traackr)" },
        { v: "77 %", t: "de los adultos guarda ideas de regalo de creadores (Syracuse)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La temporada ya no es un día, es un trimestre. El creador que habló del producto antes de la oferta hace la mitad del trabajo. Y varios creadores pequeños pueden darte el mismo alcance que uno grande.",
      hacer: "Esta semana, abre el calendario de 2027 de tu cliente de consumo y pon septiembre como fecha de contacto con creadores pa’ la Navidad. Al lado, arma una opción con 10 creadores pequeños pa’ comparar contra uno grande.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/what-2026s-holiday-campaigns-reveal-about-the-future-of-creator-marketing/" }]
    },
    {
      id: "patrociniodatos", dep: "planning", peso: "secundaria",
      etiquetas: ["Deportes", "Patrocinios", "Medición"],
      titular: "Las marcas le piden a los equipos sus datos propios pa’ justificar lo que pagan en patrocinios deportivos",
      corto: "Patrocinios deportivos: ahora piden datos",
      cuerpo: "Según Forrester, 76 % de los mercadólogos tiene problemas pa’ justificar con datos duros sus patrocinios deportivos, en un mercado que Bain & Company proyecta en US$100,000 millones dentro de tres años. Por eso los equipos están ofreciendo más datos: los Phoenix Suns comparten con sus patrocinadores datos anónimos de fanáticos y miembros a través de Adrenaline360. JPMorganChase, que patrocina desde vela hasta fútbol inglés y los Juegos Olímpicos, usa un método estándar pa’ comparar un patrocinio con otro, con encuestas de impacto local, asistencia y audiencias.",
      cifras: [
        { v: "76 %", t: "de los mercadólogos no logra justificar con datos sus patrocinios deportivos (Forrester)" },
        { v: "US$100,000M", t: "tamaño proyectado del mercado global de patrocinios deportivos en tres años (Bain)" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Con la pelota invernal en su punto, más de un cliente va a querer meterse en un patrocinio. La pregunta ya no es «¿cuánta exposición?», sino «¿qué datos me das pa’ medirlo?».",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/brands-look-to-first-party-sports-data-to-back-up-sponsorship-outlays/" }]
    },
    {
      id: "barragoogle", dep: "data", peso: "principal",
      etiquetas: ["Google Ads", "Conversiones", "WhatsApp"],
      titular: "Google pone su propia barra de llamada y WhatsApp encima de la página del anunciante, y viene encendida",
      corto: "Google pone su barra de WhatsApp sobre tu página",
      cuerpo: "Google Ads tiene en beta las «featured actions»: cuando alguien toca un anuncio de Search dentro de la app de Google, la página del anunciante abre en el navegador de la app con una barra arriba que ofrece una sola acción: llamar, escribir por WhatsApp o pedir una demo. Google escoge cuál enseñar a cada persona. La barra lleva la «G» de Google y la etiqueta «Patrocinado», no cuesta más que el clic y viene activada por defecto en las campañas que califican. Google dice que mide conversiones sin código de etiqueta, pero no explica en qué acción de conversión se registran esos contactos ni cómo evita contarlos dos veces. Se puede apagar desde la configuración de la cuenta. Lo reportó primero Search Engine Roundtable el 1 de diciembre.",
      cifras: [
        { v: "3", t: "acciones posibles en la barra: llamar, WhatsApp o pedir demo" },
        { v: "US$0", t: "costo adicional por encima del clic" },
        { v: "1 dic", t: "día en que se reportó la función por primera vez" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "En RD, medio mercado vende por WhatsApp. Si Google empieza a contar esos contactos por su lado, tu reporte de leads puede inflarse o duplicarse sin que nadie toque na’.",
      hacer: "Esta semana, entra a Configuración de la cuenta, Featured actions, en cada cliente que venda por WhatsApp o teléfono. Decide con el cliente si la deja encendida y apunta la fecha pa’ separar los leads de antes y de después.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-search-app-pins-its-own-contact-banner-over-advertisers-pages/" }]
    },
    {
      id: "agentesbloqueo", dep: "data", peso: "secundaria",
      etiquetas: ["Agentes de IA", "Comercio", "Gobernanza"],
      titular: "¿Bloquear o dejar pasar a los agentes de IA? Las marcas se dividen mientras las compras con IA crecen",
      corto: "Agentes de IA: bloquear o dejar pasar",
      cuerpo: "Salesforce proyecta que US$75,800 millones de los US$357,000 millones en ventas en línea de la Cyber Week vendrán influidos por la IA y los agentes. Las marcas no se ponen de acuerdo: Amazon le cerró la puerta a Muse, el agente de Meta, por violar sus condiciones de uso; United Airlines prohibió que agentes de terceros reserven vuelos; Walmart sí deja que Muse compre, con sus reglas; y Target cambió sus términos pa’ que lo que haga un agente cuente como autorizado por el cliente. «Lo que quieren es transparencia y control», dijo Stephanie Cohen, de Cloudflare.",
      cifras: [
        { v: "US$75,800M", t: "ventas de la Cyber Week que Salesforce proyecta influidas por IA y agentes" },
        { v: "US$357,000M", t: "ventas en línea globales proyectadas pa’ la Cyber Week" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Quién entra a la tienda en línea de tu cliente ya no es solo gente. Decidir qué bot pasa y cuál no es una decisión de negocio, no solo de TI.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/the-case-for-and-against-brands-blocking-ai-agents/" }]
    },
    {
      id: "facebookia", dep: "content", peso: "principal",
      etiquetas: ["Facebook", "IA", "Etiquetas"],
      titular: "Facebook le baja el alcance a la IA realista que no se etiquete, y estrena el sello «AI-generated Page»",
      corto: "Facebook castiga la IA sin etiqueta",
      cuerpo: "Igual que Instagram, Facebook va a sacar de las recomendaciones las publicaciones con imágenes o audio realistas hechos con IA que no tengan su etiqueta. Cuando Meta detecte ese contenido, le avisa al creador que su alcance está limitado; pa’ volver, hay que etiquetarlo o pedir una revisión. Si alguien falla una y otra vez, las restricciones caen sobre to’ el perfil o la página. Además, la etiqueta «AI Creator» de las páginas cambia a «AI-generated Page», y las páginas que publiquen seguido personas hechas con IA sin ese sello también pierden alcance.",
      cifras: [
        { v: "2", t: "salidas pa’ recuperar el alcance: etiquetar el contenido o pedir revisión" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de content?",
      toca: "Si tu cliente usa IA pa’ fotos de producto, voces o personajes, no etiquetarlo ya no es un descuido: es perder alcance en Facebook e Instagram a la vez, y puede castigar la página entera.",
      hacer: "Esta semana, revisa las piezas con IA programadas pa’ diciembre en cada cliente y asegúrate de que salgan con la etiqueta. Si alguna página usa un personaje hecho con IA, decide con el cliente si se le pone el sello nuevo.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/facebook-expands-ai-disclosures/876232/" }]
    },
    {
      id: "wrappedgemelo", dep: "content", peso: "secundaria",
      etiquetas: ["Spotify", "Wrapped", "Música"],
      titular: "Spotify Wrapped te busca un «gemelo musical» en otro país y te dice tu «estatus sentimental» con la música",
      corto: "Wrapped te busca un gemelo musical",
      cuerpo: "El Wrapped 2026 de Spotify trae tres funciones nuevas. «Audio Twin» te empareja con una persona anónima de otro país que comparte contigo un artista principal y uno raro, y te enseña su ciudad, edad y signo. «Sound Status» te da un estatus tipo relación: «Long Distance Relationship» si escuchas en cinco idiomas o más, «Love Triangle» si tienes dos artistas favoritos turnándose, o «Single» si vives descubriendo artistas nuevos. «Listening Place» te asigna uno de 25 lugares filmados, como una azotea de fiesta o un andén del metro a medianoche. Las dos primeras son solo pa’ mayores de 18. Spotify tiene 788 millones de usuarios activos al mes.",
      cifras: [
        { v: "788M", t: "usuarios activos mensuales de Spotify en el tercer trimestre de 2026" },
        { v: "25", t: "lugares filmados que puede asignarte «Listening Place»" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Wrapped es el meme de la semana. Los formatos «gemelo» y «estatus» se prestan pa’ que la marca haga su propia versión en redes.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/spotify-wrapped-plays-matchmaker-across-borders-two-artists-at-a-time/" }]
    },
    {
      id: "aerodom", dep: "rd", peso: "principal", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Aeropuertos", "Navidad"], fecha: "6 dic 2026",
      titular: "Las Américas espera más de medio millón de pasajeros en Navidad, 4 % más que el año pasado",
      corto: "Medio millón de pasajeros por Las Américas",
      cuerpo: "Santo Domingo.— Aerodom proyecta que más de medio millón de pasajeros pasen por el Aeropuerto Internacional de Las Américas José Francisco Peña Gómez en las fiestas de Navidad y Año Nuevo, cerca de 4 % más que en la misma temporada de 2025, cuando transitaron unos 521,000 pasajeros entre llegadas y salidas. Según el vocero Luis José López, el aumento viene sobre todo de los dominicanos que viven afuera y vienen a pasar las fiestas con la familia, y de turistas. Se espera que las aerolíneas anuncien vuelos extra en las próximas dos semanas, porque hay gente que no ha podido conseguir asiento.",
      cifras: [
        { v: "521,000", t: "pasajeros que pasaron por Las Américas en la Navidad de 2025" },
        { v: "+4 %", t: "crecimiento que proyecta Aerodom pa’ esta temporada" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El dominicano que llega de afuera viene con dólares, con lista de compras y con ganas de salir. Ese público llega por el aeropuerto y se mueve por la autopista Las Américas en las mismas dos semanas.",
      hacer: "Esta semana, si tu cliente vende regalos, comida, carros de alquiler o salidas, pregunta por espacios de exterior en el aeropuerto y en la autopista Las Américas pa’ la segunda quincena, y arma un mensaje pa’ «los que llegan».",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20261206/aerodom-proyecta-mas-medio-millon-pasajeros-movilice-americas-navidad_932759.html" }]
    },
    {
      id: "presidentemovilidad", dep: "rd", peso: "secundaria", para: ["medios", "creatividad", "content"],
      etiquetas: ["Festival Presidente", "Eventos", "Movilidad"], fecha: "11 y 12 dic 2026 · Centro Olímpico",
      titular: "Festival Presidente: Metro gratis con la boleta, más de 1,000 parqueos y 60,000 personas por día",
      corto: "Festival Presidente: Metro gratis y 60,000 por día",
      cuerpo: "Santo Domingo.— El Festival Presidente espera unas 60,000 personas por día el viernes 11 y el sábado 12 de diciembre en el Centro Olímpico. El Intrant, la Digesett, el Ayuntamiento del Distrito Nacional, la OMSA y el Metro arman un plan especial de movilidad, impulsado por Cervecería Nacional Dominicana. Quien presente su boleta entra gratis al Metro de 12:00 del mediodía a 11:30 de la noche en las estaciones Joaquín Balaguer, Casandra Damirón y Freddy Beras-Goico. Habrá más de 1,000 parqueos en la Plaza de la Cultura, Bellas Artes y la Kennedy, guaguas de la OMSA de enlace y una zona pa’ taxis de plataforma en la 27 de Febrero.",
      cifras: [
        { v: "60,000", t: "personas por día que se esperan en el festival" },
        { v: "1,000+", t: "parqueos habilitados pa’ el público" },
        { v: "3", t: "estaciones del Metro con entrada gratis presentando la boleta" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Son dos noches con 60,000 personas caminando por las mismas puertas, estaciones y paradas. Pa’ quien vende movilidad, comida o bebida, el recorrido de ida y vuelta es tan valioso como la tarima.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cultura/2026/12/04/festival-presidente-como-llegar-y-moverte-por-el-centro-olimpico/3740310" }]
    },
    {
      id: "mipymes", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Mipymes", "Economía", "Estudio"], fecha: "6 dic 2026",
      titular: "RD ya tiene más de un millón de micro y pequeñas empresas, 35.4 % más que en 2013, y casi seis de cada diez son comercio",
      corto: "Un millón de micro y pequeñas empresas",
      cuerpo: "Santo Domingo.— El estudio de Fondomicro «Un millón de negocios, múltiples realidades», que lideran Marina Ortiz y Rita Mena, cuenta 1,071,677 micro y pequeñas empresas en operación, 35.4 % más que las cerca de 791,490 de 2013. El 98 % son microempresas. Entre todas dan trabajo a 2,851,846 personas, alrededor del 55 % del empleo del país, y aportan 18.5 % del PIB. En las microempresas, el comercio pasó de 47 % a 59.1 % entre 2013 y 2025, mientras la manufactura bajó de 14.8 % a 10.9 %.",
      cifras: [
        { v: "1,071,677", t: "micro y pequeñas empresas en operación" },
        { v: "55 %", t: "del empleo nacional está en micro y pequeñas empresas" },
        { v: "59.1 %", t: "de las microempresas se dedica al comercio" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Si tu cliente le vende a negocios (bancos, telecom, distribuidores, plataformas de pago), su público real es un millón de colmados, tiendas y emprendedores, la mayoría en comercio y en la ciudad.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390925/cantidad-de-micro-y-pequenas-empresas-crece-un-35-4-desde-2013/" }]
    },
    {
      id: "nochebuena", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Consumo", "Navidad", "Precios"], fecha: "5 dic 2026",
      titular: "La cena de Nochebuena aprieta: el pollo llega a RD$95 la libra y hay quien cambia la pierna por costillas",
      corto: "La cena de Nochebuena aprieta el bolsillo",
      cuerpo: "Santo Domingo.— En un recorrido de Listín Diario por los mercados de la Duarte y Villa Consuelo, la mayoría de los compradores dijo que los precios de la cena navideña subieron más que otros años. La libra de pollo se encontró entre RD$70 y RD$75 en el Mercado Duarte y entre RD$90 y RD$95 en otros puestos. Una compradora contó que el ñame pasó de RD$60 a entre RD$80 y RD$90. Hay quien recorta el menú, como cambiar la pierna de cerdo por costillas, y quien espera el bono o el doble sueldo pa’ comprar. Muchos prefieren el mercado antes que el colmado o el súper por precio.",
      cifras: [
        { v: "RD$70–95", t: "precio de la libra de pollo según el puesto" },
        { v: "RD$60 → 90", t: "lo que subió el ñame, según una compradora" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La familia sigue haciendo su cena, pero la ajusta. La marca que le ayuda a resolver con menos (porciones, combos, recetas con cortes más baratos) se gana el cariño en esta temporada.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20261205/cena-nochebuena-pone-prueba-bolsillos-dominicanos_932661.html" }]
    },
    {
      id: "superatefalso", dep: "rd", peso: "secundaria", para: ["data", "content"],
      etiquetas: ["Fraude", "Redes", "Bono Navideño"], fecha: "4 dic 2026",
      titular: "Supérate avisa: circulan enlaces falsos que piden tus datos pa’ «inscribirte» en el Bono Navideño",
      corto: "Supérate alerta de enlaces falsos del bono",
      cuerpo: "Santo Domingo.— La Dirección de Desarrollo Social Supérate alertó sobre publicaciones y enlaces fraudulentos en plataformas digitales que ofrecen supuestos registros pa’ recibir el Bono Navideño 2026, de RD$1,500. La institución pidió no entrar a esos enlaces ni dar datos personales, bancarios o financieros en páginas no verificadas, y recordó que la información del bono solo se consulta por sus canales oficiales.",
      cifras: [
        { v: "RD$1,500", t: "monto del Bono Navideño que usan como gancho los enlaces falsos" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En diciembre los estafadores se disfrazan de lo que la gente está esperando. Si tu cliente hace promociones o sorteos por redes, su público va a desconfiar más, y con razón.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390920/superate-alerta-sobre-enlaces-fraudulentos-para-solicitar-el-bono-navideno-2026/" }]
    }
  ],

  pizarra: ["aiexacta", "monopolygo", "creadoresnavidad", "barragoogle", "facebookia", "aerodom"],

  frases: [
    { dep: "medios", texto: "La concordancia exacta ya entra en las respuestas de IA de Google, y no hay botón pa’ apagarla ahí.", uso: "pa’ explicarle al cliente por qué se movió el costo por clic" },
    { dep: "planning", texto: "El 70 % de los creadores escuchó de las marcas en septiembre: la Navidad con creadores se planifica en verano.", uso: "pa’ la reunión de calendario de 2027" },
    { dep: "content", texto: "En Facebook, la IA sin etiqueta ya no sale en recomendaciones. Etiquetar ahora es cuestión de alcance.", uso: "pa’ cuando el cliente pregunte si hace falta poner el sello" },
    { dep: "rd", texto: "Más de medio millón de personas pasan por Las Américas en Navidad. El que llega de afuera viene a gastar.", uso: "pa’ vender exterior y activaciones en la segunda quincena de diciembre" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "La palabra exacta entra en la IA de Google" },
      { id: "creatividad", texto: "Johansson y Evans peleando en Monopoly Go!" },
      { id: "planning", texto: "La Navidad con creadores empieza en septiembre" },
      { id: "data", texto: "La barra de WhatsApp de Google" },
      { id: "content", texto: "Facebook castiga la IA sin etiqueta" },
      { id: "rd", texto: "Zoom a RD: medio millón por Las Américas" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "aiexacta", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "creadoresnavidad", titulo: "Arranca la hoja", mes: "Septiembre",
      revela: "Pa’ la Navidad de 2027, el contacto con creadores se hace en septiembre: 70 % de los creadores escuchó de las marcas ese mes, y los que hablaron temprano consiguieron más acuerdos."
    },
    data: {
      tipo: "secreto", nota: "agentesbloqueo", titulo: "Destapa el expediente",
      texto: "Salesforce proyecta que [[US$75,800 millones]] de las ventas en línea de la Cyber Week vendrán influidos por la IA y los agentes, de un total de [[US$357,000 millones]]."
    },
    rd: {
      tipo: "pregunta", nota: "aerodom", titulo: "La pregunta del patio",
      p: "¿Cuántos pasajeros pasaron por Las Américas en la Navidad de 2025?",
      opciones: ["Unos 321,000", "Unos 521,000", "Unos 821,000"], correcta: 1,
      explicacion: "Fueron unos 521,000 entre llegadas y salidas, y este año Aerodom espera cerca de 4 % más."
    }
  }
};
