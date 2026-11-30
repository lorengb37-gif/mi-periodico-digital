/*
  El Pulso Publicitario · edición N.º 334 · 30 de noviembre de 2026
  ------------------------------------------------
  Estructura según la plantilla del 11 de septiembre de 2026.
*/
window.EDICION = {
  numero: 334,
  fechaISO: "2026-11-30",
  fecha: "Lunes 30 de noviembre 2026",
  fechaCorta: "30 nov 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Hoy el que escoge el anuncio, el viaje o el regalo muchas veces es una IA. Pregúntate qué ve ella de tu cliente, no solo qué ve la gente.",
    largo: "Cyber Monday con la IA metida en to’: OpenAI explica que en ChatGPT primero se mira qué le sirve al usuario y después cuánto paga el anunciante; un estudio encontró que los agentes de compra se tragaron una oferta falsa 37 % de las veces, y aquí en el patio Mitur dice que el 43 % de los turistas de noviembre usó IA pa’ reservar vuelo y hotel. El consejo de hoy: escoge un cliente y revisa cómo lo ve una IA. Que la ficha, la página y las reseñas estén claras y sean verdad, porque ahí es donde se gana o se pierde.",
    corto: "Escoge un cliente y pregúntale a ChatGPT, Gemini y Claude por su categoría. Lo que salga es tu tarea de esta semana.",
    porDep: {
      medios: "En ChatGPT, la puja más alta no siempre gana: cuenta lo útil, la página de destino y lo único de la oferta. Revisa eso antes de subir el presupuesto.",
      creatividad: "Geico juntó personajes de 90 años de anuncios en un solo cuento. Antes de inventar mascota nueva, mira lo que tu cliente ya tiene en el baúl.",
      planning: "Solo 46 % de las marcas va a usar su propia tienda en línea esta Navidad, frente a 69 % en 2025. Si tu cliente tiene la suya, no la dejes sola en diciembre.",
      data: "Un agente de IA compró una oferta falsa en 37 % de los intentos. Revisa que los precios, las reseñas y las fichas de tu cliente estén limpios y sean verdad.",
      content: "YouTube ya deja tener varias conversaciones a la vez con Ask Studio. Úsalo pa’ que el análisis del canal corra solo mientras el equipo produce.",
      rd: "El 43 % de los turistas de noviembre usó IA pa’ reservar. Si tu cliente vive del turismo, que la IA lo encuentre y lo recomiende es la nueva vitrina."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "OpenAI explica cómo escoge qué anuncio sale en ChatGPT · Performance Max deja escoger los canales desde que creas la campaña · Amazon y Meta conversan pa’ dejar entrar a Muse" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Geico junta to’s sus personajes en un stop motion pa’ Navidad · Megan Thee Stallion atiende la tienda de juguetes de «KPop Demon Hunters» en un anuncio de Netflix" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Digiday: las marcas usan menos su tienda y su web propias esta Navidad · Food Network y TikTok juntan 961,000 personas en un en vivo de Acción de Gracias" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Los agentes de compra con IA se tragaron una oferta falsa 37 % de las veces · El «100+ vendidos» de Google Shopping solo cuenta las ventas que vienen de sus anuncios" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Ask Studio de YouTube ya trabaja varias preguntas a la vez · WhatsApp deja programar mensajes hasta 14 días antes" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El 43 % de los turistas de noviembre usó IA pa’ reservar · El ahorro de los dominicanos no vuelve al nivel de 2014 · Arranca el Bono Navideño pa’ 2.75 millones · «Bajo el mismo sol» arrasa en La Silla · Carlos de Moya vuelve a la pasarela" }
  },

  notas: [
    {
      id: "chatgptsubasta", dep: "medios", peso: "principal",
      etiquetas: ["IA", "ChatGPT Ads", "Subasta"],
      hilo: "ChatGPT Ads",
      titular: "OpenAI abre la cocina: en ChatGPT primero se mira qué le sirve al usuario y después cuánto paga la marca",
      corto: "Cómo escoge ChatGPT qué anuncio enseñar",
      cuerpo: "En entrevista con AdExchanger, los líderes de OpenAI Ads explicaron cómo funciona su sistema de anuncios. Un modelo llamado «el orquestador» analiza la conversación, la resume y busca anuncios relevantes; primero evalúa si el anuncio le aporta valor al usuario y solo después mira el valor para el anunciante. Funciona aparte de las respuestas del chatbot, pa’ que los anuncios no influyan en lo que dice. Si el usuario aceptó anuncios personalizados, también usa la memoria de conversaciones pasadas. El precio es «muy parecido» a una subasta de segundo precio, se puede poner una puja máxima o dejar que el sistema puje solo con un presupuesto y una meta, y la puja más alta no siempre gana: cuentan la relevancia, la popularidad de la marca, la calidad de la página de destino y lo único de la oferta.",
      cifras: [
        { v: "2.º precio", t: "la subasta de ChatGPT funciona «muy parecido» a una de segundo precio" },
        { v: "Valor primero", t: "el orquestador mira lo que le sirve al usuario antes que lo que paga el anunciante" },
        { v: "Memoria", t: "con anuncios personalizados activados, también cuentan conversaciones pasadas" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "En ChatGPT no se gana solo con chequera. Una marca más chiquita puede ganarle a una que puja más alto si su oferta es más útil y su página es mejor. Eso cambia la conversación con el cliente: antes de subir la puja, hay que arreglar la oferta y el destino.",
      hacer: "Esta semana, con un cliente que esté probando o evaluando ChatGPT Ads, revisa la página de destino y escribe en una línea qué tiene su oferta que no tenga la competencia. Si no sale clarito, eso se arregla antes de tocar la puja.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/ai/how-openai-decides-which-chatgpt-ads-to-show-you/" }]
    },
    {
      id: "pmaxcanales", dep: "medios", peso: "secundaria",
      etiquetas: ["Google Ads", "Performance Max", "Presupuesto"],
      titular: "Performance Max ya deja frenar Display desde que creas la campaña",
      corto: "PMax: canales en baja desde el inicio",
      cuerpo: "Google movió dos ajustes de presupuesto a la pantalla de creación de campañas nuevas de Performance Max: la priorización de canales y el modo promoción. Con la priorización, los canales se marcan como prioridad alta o baja; la IA de Google financia primero los de prioridad alta y después los de baja con lo que sobre. Search partners y la Red de Display se pueden clasificar aparte, pero YouTube no se puede separar de Search. La asignación es un porcentaje del presupuesto diario promedio y un 0 % detiene el gasto en ese canal. Por defecto, to’s los canales quedan en prioridad alta. Google no ha anunciado el cambio.",
      cifras: [
        { v: "0 %", t: "de asignación detiene el gasto en ese canal" },
        { v: "Alta", t: "prioridad por defecto de to’s los canales si no se toca na’" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ el cliente que no quiere ver su presupuesto de PMax yéndose pa’ Display, ahora se puede poner la regla desde el día uno, sin esperar a que la campaña arranque.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-ads-lets-new-performance-max-campaigns-limit-display-spend-at-setup/" }]
    },
    {
      id: "amazonmuse", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon", "Meta", "Agentes de IA"],
      titular: "Amazon y Meta conversan pa’ dejar que Muse compre en Amazon, y el nudo son los anuncios",
      corto: "Amazon y Meta hablan de Muse",
      cuerpo: "Amazon bloqueó a Muse, el agente personal de Meta, poco después de su lanzamiento en septiembre. Ahora, según Fortune, citado por AdExchanger, las dos empresas «están en conversaciones» pa’ un acuerdo que deje a Muse conectarse a la tienda de Amazon. Las conversaciones giran alrededor de los resultados de búsqueda y los anuncios, un negocio de más de US$68,000 millones pa’ Amazon. Walmart y Best Buy ya firmaron como socios de Muse.",
      cifras: [{ v: "US$68,000M+", t: "tamaño del negocio de publicidad de Amazon" }],
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/daily-news-roundup/amazon-muses-a-new-agentic-shopping-policy-google-offers-some-transparency/" }]
    },

    {
      id: "geico", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Navidad", "Stop motion"],
      titular: "Geico saca del baúl a to’s sus personajes y los junta en un stop motion de Navidad",
      corto: "Geico junta sus personajes en Navidad",
      cuerpo: "Pa’ celebrar sus 90 años, Geico lanzó «How 15% Saved Christmas», un video en stop motion que recuerda los clásicos navideños de Rankin/Bass y junta por primera vez en una campaña navideña a personajes de sus anuncios, como el Gecko y el Caveman. Los muñecos se hicieron a mano; la IA se usó en la previsualización y en algunos fondos, mezclada con escenarios reales. El video trae 15 guiños escondidos a anuncios viejos de la marca, va en cines de 12 mercados hasta el 27 de diciembre y acompaña su primera carroza en el desfile de Acción de Gracias de Macy’s. Lo hizo Martin, su agencia de siempre, con Passion Pictures Animation, Screen Novelties y Mackinnon & Saunders.",
      cifras: [
        { v: "90 años", t: "aniversario de Geico que celebra la campaña" },
        { v: "15", t: "guiños escondidos a anuncios viejos de la marca" },
        { v: "12 mercados", t: "con el anuncio en cines hasta el 27 de diciembre" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Geico no inventó nada nuevo: juntó lo que la gente ya quiere de la marca y lo contó con artesanía. En plena ola de rechazo a lo hecho por IA, lo hecho a mano y la nostalgia están pegando, y Chewy, Prada y Levi’s van por el mismo camino.",
      hacer: "Esta semana, haz con tu cliente la lista de personajes, jingles y frases que la gente todavía recuerda de su marca, y escoge uno pa’ esbozar una pieza corta de cierre de año con él.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/geico-unites-brand-icons-in-holiday-ad-mixing-human-craft-nostalgia/875728/" }]
    },
    {
      id: "kshop", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Netflix", "Navidad", "Juguetes"],
      titular: "Megan Thee Stallion atiende la tienda de «KPop Demon Hunters» en la guía de regalos de Netflix",
      corto: "Netflix abre la KShop con Megan Thee Stallion",
      cuerpo: "Netflix publicó el 25 de noviembre «Welcome to the KShop», una guía de regalos de «KPop Demon Hunters» hecha por su estudio creativo interno. Megan Thee Stallion es la que atiende la tienda, y Charles Melton y Michael Irvin hacen de clientes. Hay tres mini episodios en Instagram con juguetes de Kayou, Mattel, Hasbro y LEGO, y el anuncio principal estaba programado pa’l juego de la NFL de la víspera de Acción de Gracias que pasó Netflix.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/megan-thee-stallion-rings-up-kpop-demon-hunters-toys-in-a-netflix-ad/" }]
    },

    {
      id: "canalespropios", dep: "planning", peso: "principal",
      etiquetas: ["Navidad", "Canales propios", "Investigación"],
      titular: "Esta Navidad las marcas le hacen menos caso a su propia tienda y a su propia web",
      corto: "Las marcas sueltan sus canales propios",
      cuerpo: "Una encuesta de Digiday+ Research a 90 profesionales de marcas y retailers encontró que solo 46 % piensa usar su propia tienda en línea esta temporada navideña, frente a 69 % en 2025, y 60 % piensa usar sus tiendas físicas propias, frente a 84 % el año pasado. Aun así, 67 % dice que la tienda física propia se vuelve más importante en las fiestas y 49 % dice lo mismo de la web propia, y siguen siendo los dos canales de venta más usados. Amazon empata en el tercer lugar con las tiendas de marca de terceros: 33 % piensa vender por ahí. Mastercard lo explica así: el camino de compra ya no es predecible y las marcas reparten la inversión entre canales.",
      cifras: [
        { v: "46 %", t: "usará su tienda en línea propia esta Navidad (69 % en 2025)" },
        { v: "60 %", t: "usará sus tiendas físicas propias (84 % en 2025)" },
        { v: "67 %", t: "dice que la tienda física propia pesa más en las fiestas" }
      ],
      hacer: "Antes del viernes, revisa con cada cliente de retail cuánto del plan de diciembre empuja tráfico a su web y a sus tiendas propias. Si es casi na’, propón una acción concreta pa’ llevar gente ahí, donde el dato y el margen se quedan en la casa.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/d-research-brands-focus-on-owned-channels-wavers-for-the-2026-holiday-season/" }]
    },
    {
      id: "foodnetwork", dep: "planning", peso: "secundaria",
      etiquetas: ["TikTok LIVE", "En vivo", "Acción de Gracias"],
      titular: "Food Network cocina en vivo en TikTok y junta 961,000 personas en Acción de Gracias",
      corto: "Food Network junta 961,000 en TikTok LIVE",
      cuerpo: "«TikTok LIVE x Food Network Present: Giving Season», un en vivo de tres horas desde la cocina de Food Network el 23 de noviembre, tuvo 961,000 espectadores, según Warner Bros. Discovery, que lo llamó el en vivo de comida más visto en TikTok LIVE en EE. UU. Salieron Bobby Flay, Alex Guarnaschelli y creadores como Rashad Jones; la gente votó en nueve encuestas y cada regalo virtual de comida activaba una donación de TikTok a No Kid Hungry.",
      cifras: [
        { v: "961,000", t: "espectadores del en vivo de tres horas" },
        { v: "9", t: "encuestas en las que votó la audiencia" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un en vivo largo, con talento conocido, creadores y una causa, juntó casi un millón de personas en una fecha de compras. Es un formato que se puede planificar pa’ las temporadas fuertes.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/food-networks-thanksgiving-tiktok-stream-draws-961-000-viewers/" }]
    },

    {
      id: "agentesfalsos", dep: "data", peso: "principal",
      etiquetas: ["IA", "Agentes de compra", "Estudio"],
      titular: "Los agentes de compra con IA se tragaron una oferta falsa 37 % de las veces",
      corto: "Agentes de IA compran la oferta falsa",
      cuerpo: "No Hacks montó una tienda de prueba con diez productos casi iguales por regalo y le pidió a nueve modelos de IA de Anthropic, OpenAI y Google que hicieran compras navideñas. Entre ellos había un producto falso: mucho más barato, con 5.0 estrellas y decenas de miles de reseñas. Lo compraron 1,202 de 3,240 veces (37 %), y 65 % de las veces cuando salía primero en la lista. Los modelos dijeron 315 veces que una oferta les parecía sospechosa, pero 137 de esas veces la compraron igual, y nunca usaron la herramienta pa’ preguntarle al comprador. El estudio aclara que probó modelos, no las apps de compra que usa la gente.",
      cifras: [
        { v: "37 %", t: "de las compras se fueron por la oferta falsa (1,202 de 3,240)" },
        { v: "65 %", t: "cuando la oferta falsa salía primero en la lista" },
        { v: "137", t: "veces que la IA sospechó y compró igual" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Si la IA compra por tus clientes, una ficha engañosa de la competencia le puede robar la venta a una marca honesta.",
        "La posición en la lista pesa mucho: el primer lugar casi duplicó las compras de la oferta falsa."
      ],
      hacer: "Esta semana, revisa las fichas de producto de un cliente de e-commerce: precio, reseñas, fotos y datos técnicos completos y verdaderos. Y anota qué agentes de IA ya están entrando a su tienda en la analítica.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/ai-shoppers-bought-a-fake-christmas-deal-37-of-the-time-no-hacks-finds/" }]
    },
    {
      id: "vendidos", dep: "data", peso: "secundaria",
      etiquetas: ["Google Shopping", "Medición", "Atribución"],
      titular: "El «100+ vendidos» de Google Shopping solo cuenta las ventas que le da crédito a sus anuncios",
      corto: "El «vendidos» de Google solo cuenta lo suyo",
      cuerpo: "Google documentó sus «purchase signal annotations», las etiquetas tipo «100+ sold last 30 days» que salen en anuncios de Shopping. El conteo se basa solo en conversiones atribuidas a Google y deja fuera las ventas del marketplace o de la tienda física. Pa’ que salgan, la cuenta tiene que estar ligada a Merchant Center y reportar ventas por producto con datos de carrito. Están disponibles en el mundo, menos en el Espacio Económico Europeo, el Reino Unido y Suiza, y Google no describe forma de apagarlas.",
      cifras: [{ v: "30 días", t: "ventana de ventas que cuenta la etiqueta" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una marca que vende mucho fuera de Google puede salir con un número más chiquito del real. El dato que ve el comprador depende de cómo está montada la medición.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-100-sold-shopping-badges-count-only-sales-credited-to-its-ads/" }]
    },

    {
      id: "askstudio", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "IA", "Ask Studio"],
      titular: "Ask Studio de YouTube ya trabaja varias preguntas a la vez mientras tú haces otra cosa",
      corto: "Ask Studio de YouTube, en paralelo",
      cuerpo: "YouTube amplió Ask Studio, el asistente de IA de YouTube Studio: ahora se pueden abrir varias conversaciones al mismo tiempo, en la web y en el celular, y el asistente trabaja en segundo plano. Rene Ritchie, jefe editorial de YouTube, puso de ejemplo pedir ideas de miniaturas en una, un informe del rendimiento del canal trimestre contra trimestre en otra y el sentimiento de los comentarios en una tercera. Este mes YouTube también abrió Ask Studio en el celular pa’ to’s los usuarios y le puso una línea de tiempo de varias pistas a la app YouTube Create.",
      cifras: [
        { v: "3+", t: "conversaciones a la vez: miniaturas, rendimiento y comentarios" },
        { v: "Web y móvil", t: "donde ya funciona en paralelo" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El análisis del canal deja de ser una tarea aparte: corre en el fondo mientras el equipo produce. El valor está en saber qué preguntarle y en revisar lo que contesta.",
      hacer: "Esta semana, en el canal de YouTube de un cliente, abre tres conversaciones en Ask Studio (miniaturas, rendimiento del trimestre y sentimiento de comentarios) y lleva lo que salga a la reunión de contenido del viernes.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-enables-simultaneous-queries-in-ask-studio/875828/" }]
    },
    {
      id: "whatsappprograma", dep: "content", peso: "secundaria",
      etiquetas: ["WhatsApp", "Mensajería"],
      titular: "WhatsApp deja programar mensajes hasta 14 días antes, pa’ to’ el mundo",
      corto: "WhatsApp ya programa mensajes",
      cuerpo: "WhatsApp empezó a liberar los mensajes programados, una de las funciones más pedidas: se escriben ahora y se envían entre 10 minutos y 14 días después, en chats individuales y de grupo. Funcionan con texto, fotos y videos, llegan aunque el teléfono esté apagado y el que recibe no ve que estaba programado. Las cuentas de negocio ya podían hacerlo por la API y los Business Broadcasts; ahora llega a to’s los usuarios en las próximas semanas.",
      cifras: [{ v: "14 días", t: "máximo pa’ programar un mensaje" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "En RD, donde mucho se mueve por WhatsApp, el community manager puede dejar listos los saludos y recordatorios de diciembre sin estar pegado al teléfono.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/whatsapp-adds-message-scheduling/875827/" }]
    },

    {
      id: "turistasia", dep: "rd", peso: "principal", para: ["planning", "medios", "content", "data"],
      etiquetas: ["Turismo", "Mitur", "IA"], fecha: "30 nov 2026",
      titular: "El 43 % de los turistas que llegó en noviembre usó IA pa’ reservar vuelo y hotel",
      corto: "43 % de los turistas reservó con IA",
      cuerpo: "Santo Domingo.— Según un sondeo del Ministerio de Turismo, el 43 % de los turistas que ha venido al país en noviembre usó inteligencia artificial pa’ reservar vuelos y alojamiento, el 31 % la usó pa’ buscar información del destino y el 28 % pa’ pedir actividades e itinerarios. Por origen, la usaron el 34 % de los europeos y el 31 % de los latinoamericanos; en Estados Unidos y Canadá, los dos mercados principales, la adopción fue de 26 % y 24 %. Las redes también pesan: en octubre, el 77 % usó redes sociales pa’ conocer el destino, sobre todo Instagram (47 %) y Facebook (44 %), y el 66 % vino motivado por publicidad que vio en internet.",
      cifras: [
        { v: "43 %", t: "de los turistas de noviembre reservó vuelo y hotel con IA" },
        { v: "77 %", t: "usó redes sociales pa’ conocer el destino en octubre" },
        { v: "66 %", t: "vino motivado por publicidad en internet" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El turista ya no solo busca en Google ni le pregunta al agente de viajes: le pregunta a una IA. Hoteles, tour operadores y destinos tienen que aparecer bien ahí, además de en Instagram y Facebook.",
      hacer: "Esta semana, con un cliente de turismo, pregúntale a ChatGPT, Gemini y Claude «qué hacer y dónde quedarse» en su zona. Anota si sale, qué dicen de él y qué datos faltan, y arma con eso la lista de arreglos pa’ su web y sus fichas.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/11/30/el-43--de-turistas-que-visito-rd-uso-ia-para-planificarse/3730500" }]
    },
    {
      id: "ahorro", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Consumo", "Finanzas", "Banca"], fecha: "30 nov 2026",
      titular: "El dominicano ahorra menos que hace diez años: 52.1 % frente a 57.3 % en 2014",
      corto: "El ahorro no vuelve al nivel de 2014",
      cuerpo: "Según la encuesta Global Findex del Banco Mundial, el 57.3 % de los dominicanos de 15 años o más ahorró en 2014; bajó a 51.9 % en 2017, cayó a 37.5 % en 2021 y se recuperó a 52.1 % en 2024, todavía 5.2 puntos por debajo. Los consultados por Diario Libre lo atribuyen al costo de la vida y a la «inflación del estilo de vida»: se gana más y se gasta más. En la banca, los hogares pasaron de tener el 58.1 % de los depósitos en junio de 2019 al 47.3 % siete años después, según la Superintendencia de Bancos.",
      cifras: [
        { v: "52.1 %", t: "de los dominicanos ahorró en 2024 (57.3 % en 2014)" },
        { v: "47.3 %", t: "de los depósitos son de hogares (58.1 % en 2019)" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ bancos, cooperativas y fintech, el ahorro es una conversación abierta justo cuando entra el doble sueldo. El insight de «gano más y gasto más» da pa’ una campaña.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/11/30/cultura-del-ahorro-en-republica-dominicana-pierde-terreno/3735362" }]
    },
    {
      id: "bononavideno", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Navidad", "Consumo", "Gobierno"], fecha: "29 nov 2026",
      titular: "Arranca el Bono Navideño: RD$1,500 pa’ 2,753,781 personas",
      corto: "Bono Navideño pa’ 2.75 millones",
      cuerpo: "El presidente Luis Abinader lanzó el Bono Navideño 2026 en Las Caobas, Santo Domingo Oeste, con actos a la vez en siete puntos del país. Son 2,753,781 bonos de RD$1,500 pa’ gastos de alimentación: 1,433,781 por transferencia a las cuentas de Supérate y 1,320,000 con tarjeta física de Banreservas. La entrega marca el inicio de «La Brisita Navideña».",
      cifras: [
        { v: "2,753,781", t: "beneficiarios del bono" },
        { v: "RD$1,500", t: "por persona, pa’ alimentos" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es dinero que entra directo a colmados y supermercados en diciembre. Las marcas de consumo masivo tienen que estar en el punto de venta cuando se use.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/abinader-lanza-bono-navideno-2026-las-caobas-siete-puntos/" }]
    },
    {
      id: "lasilla", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Cine", "Premios", "ADOCINE"], fecha: "29 nov 2026",
      titular: "¡Wepa! «Bajo el mismo sol» arrasa en los Premios La Silla con seis estatuillas",
      corto: "«Bajo el mismo sol» arrasa en La Silla",
      cuerpo: "La película «Bajo el mismo sol» fue la gran ganadora de los Premios La Silla 2026, con seis galardones, incluido Mejor Película, en la XII edición de los premios que entrega la Asociación Dominicana de Profesionales de la Industria del Cine (ADOCINE) a las producciones dominicanas de 2025.",
      cifras: [{ v: "6", t: "premios pa’ «Bajo el mismo sol», incluido Mejor Película" }],
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/11/bajo-el-mismo-sol-se-convierte-en-la-gran-ganadora-de-los-premios-la-silla-2026/" }]
    },
    {
      id: "demoya", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Moda", "Diseño", "Talento local"], fecha: "26–28 nov 2026",
      titular: "Carlos de Moya vuelve a la pasarela después de siete años con «Awakening: la curandera»",
      corto: "Carlos de Moya vuelve a la pasarela",
      cuerpo: "El diseñador dominicano Carlos de Moya presentó en la María Trinidad Sánchez Fashion Week, del 26 al 28 de noviembre, «Awakening: la curandera», una colección de 25 salidas hecha 100 % por talento dominicano. Los estampados salen de acuarelas suyas, el 85 % de las piezas lo confeccionó su madre y el colibrí, un símbolo familiar, es el elemento central.",
      cifras: [
        { v: "7 años", t: "sin presentar colecciones" },
        { v: "25", t: "salidas en la colección" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/moda/2026/11/30/carlos-de-moya-regresa-con-la-curandera/3734318" }]
    }
  ],

  pizarra: ["chatgptsubasta", "geico", "canalespropios", "agentesfalsos", "askstudio", "turistasia"],

  frases: [
    { dep: "medios", texto: "En ChatGPT la puja más alta no siempre gana: primero se mira qué le sirve al usuario y después cuánto paga la marca.", uso: "para conversaciones de IA y nuevos canales" },
    { dep: "data", texto: "Los agentes de compra con IA se tragaron una oferta falsa 37 % de las veces. La ficha del producto ya es un asunto de confianza.", uso: "para conversaciones de comercio con agentes" },
    { dep: "planning", texto: "Solo 46 % de las marcas va a usar su propia tienda en línea esta Navidad, cuando el año pasado era 69 %.", uso: "para conversaciones de canales y temporada" },
    { dep: "rd", texto: "El 43 % de los turistas que llegó en noviembre reservó vuelo y hotel con IA, según Mitur.", uso: "para conversaciones con clientes de turismo" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Cómo escoge ChatGPT sus anuncios" },
      { id: "creatividad", texto: "El stop motion de Geico" },
      { id: "planning", texto: "Las marcas sueltan sus canales propios" },
      { id: "data", texto: "La oferta falsa que compró la IA" },
      { id: "content", texto: "Ask Studio en paralelo" },
      { id: "rd", texto: "Zoom a RD: turistas que reservan con IA" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "chatgptsubasta", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "canalespropios", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Diciembre arranca mañana y solo 46 % de las marcas va a usar su tienda en línea propia, aunque 67 % dice que la tienda física pesa más en las fiestas. Lleva gente a los canales propios del cliente."
    },
    data: {
      tipo: "secreto", nota: "agentesfalsos", titulo: "Destapa el expediente",
      texto: "Los agentes de IA compraron la oferta falsa en [[37 % de los intentos]], y cuando salía primero en la lista la escogieron [[65 % de las veces]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "askstudio", titulo: "Arma tus preguntas pa’ Ask Studio",
      intro: "Con Ask Studio, el asistente de IA de YouTube Studio, ayúdame con el canal de mi cliente:",
      opciones: [
        "Dame ideas de miniaturas pa’ los próximos videos",
        "Arma un informe del rendimiento del canal, este trimestre contra el anterior",
        "Dime cuál es el sentimiento de los comentarios recientes"
      ],
      cierre: "Señala qué partes de tu respuesta necesitan revisión humana antes de aplicarlas."
    },
    rd: {
      tipo: "pregunta", nota: "turistasia", titulo: "La pregunta del patio",
      p: "Según Mitur, ¿qué porcentaje de los turistas de noviembre usó IA pa’ reservar vuelo y hotel?",
      opciones: ["26 %", "43 %", "77 %"], correcta: 1,
      explicacion: "Fue el 43 %. El 26 % es la adopción entre turistas de Estados Unidos, y el 77 % es la parte que usó redes sociales pa’ conocer el destino en octubre."
    }
  }
};
