/*
  El Pulso Publicitario · edición N.º 336 · 2 de diciembre de 2026
  ------------------------------------------------
  Estructura según la plantilla del 11 de septiembre de 2026.
*/
window.EDICION = {
  numero: 336,
  fechaISO: "2026-12-02",
  fecha: "Miércoles 2 de diciembre 2026",
  fechaCorta: "2 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El último clic no cuenta to’ el cuento: antes de cerrar el año, mide qué hizo cada medio pa’ que la venta llegara.",
    largo: "Hoy todo el mundo quiere repartir el crédito de otra manera. The Trade Desk deja de darle to’ el mérito al último clic y lo reparte entre los anuncios que la persona vio antes. Google, por fin, le enseña a los medios cuántos clics les mandan AI Overviews y AI Mode. Y Shopify cuenta que en el Viernes Negro el tráfico que llegó desde la IA se multiplicó por 5.8. Aquí en el patio, el dinero de diciembre llega por muchos caminos: la regalía, las canastas y los US$5,500 que los dominicanos de afuera pueden traer libres de impuestos. El consejo: antes del reporte de cierre, enséñale al cliente qué medio abrió la puerta y cuál cerró la venta, y no solo el último.",
    corto: "Esta semana compara en un cliente el reporte de último clic con uno que reparta el crédito, y lleva la diferencia a la reunión.",
    porDep: {
      medios: "Si el CTV y el audio abren la venta pero el search se lleva el crédito, el presupuesto 2027 va a salir torcido. Pide otro modelo de atribución antes de recortar.",
      creatividad: "BowFlex no escondió que estuvo en quiebra: puso a Ryan Reynolds a romper la cuarta pared. Una marca que regresa necesita un chin de humor sobre sí misma.",
      planning: "En Shopify, los pedidos que llegaron desde la IA se multiplicaron por 6.6. El viaje de compra de 2027 tiene que incluir el asistente de IA, no solo Google.",
      data: "Search Console ya da clics de AI Overviews y AI Mode. Si tu cliente vive del contenido, separa esa línea en el tablero de una vez.",
      content: "YouTube ya tiene su Recap y su lista del año. Diciembre es el mes del resumen: arma el del cliente con datos propios, no con frases.",
      rd: "Las canastas van de RD$990 a más de RD$31,000. Si tu cliente regala o vende canastas, el empaque y el precio cuentan la historia."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "The Trade Desk lanza Open Measurement y le quita el crédito completo al último clic · Acast compra Libsyn y junta más de 200,000 podcasts" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Ryan Reynolds le narra un anuncio de BowFlex a su propio entrenador · Buffalo Trace será el primer bourbon con anuncio nacional en el Super Bowl" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Shopify vende US$18,100 millones en el fin de semana de Viernes Negro, 24 % más, y el tráfico desde IA se multiplica por 5.8 · En TikTok Shop mandan la belleza y los electrodomésticos" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Google le da a to’ el mundo los clics de AI Overviews y AI Mode en Search Console · Meta simplifica en Europa cómo se denuncian estafas y contenido ilegal" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "YouTube publica lo más visto de 2026 y estrena su Recap con podcasts y seis años de historia · Threads deja nominar temas pa’ que se vuelvan comunidades" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Canastas navideñas de RD$990 a RD$31,270 · Aduanas activa la gracia navideña de US$5,500 · Tatis Jr. debuta en Lidom con el paro de MLB · Tambora.ai crea ritmos dominicanos con IA · RD entre los más generosos de la región · Punta Cana sube 50 % a 60 % su capacidad en horas pico" }
  },

  notas: [
    {
      id: "ttdopen", dep: "medios", peso: "principal",
      etiquetas: ["Atribución", "The Trade Desk", "Medición"],
      titular: "The Trade Desk le quita el crédito completo al último clic y lanza Open Measurement gratis pa’ sus compradores",
      corto: "The Trade Desk reparte el crédito de la venta",
      cuerpo: "The Trade Desk lanzó el 1 de diciembre Open Measurement, su oferta de medición. Cambia su modelo por defecto: en vez de darle to’ el crédito al último anuncio, lo reparte entre las exposiciones elegibles con un sistema de reglas basado en atención por duración. Trae datos de compras de Attain y Circana, que se cruzan con las impresiones en un clean room de Snowflake, sin costo extra pa’ los anunciantes elegibles. Arranca en Norteamérica y solo mide lo que se compra por su plataforma. La empresa misma dice que es un producto observacional, no de grupos de control; quien quiera medir incrementalidad puede pagar estudios aparte. Llega después de que sus ingresos del tercer trimestre cayeran 0.5 %, a US$736 millones.",
      cifras: [
        { v: "−0.5 %", t: "cayeron los ingresos de The Trade Desk en el 3.er trimestre, a US$736 millones" },
        { v: "US$0", t: "costo extra de Open Measurement pa’ los anunciantes elegibles" },
        { v: "2", t: "socios de datos de compras al arranque: Attain y Circana" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "«El último clic premia al que recoge la demanda, no al que la crea», dijo Andrew Eifler, de The Trade Desk. Si el CTV, el audio o el video abren la compra y el search se lleva el mérito, el plan del año que viene sale torcido. Ojo: es la medición del que vende el inventario y solo cubre sus propias compras.",
      hacer: "Esta semana escoge una campaña del cliente con CTV o video y compara cuántas conversiones le da el último clic contra un modelo que reparta el crédito (el de tu plataforma o el de Google Analytics). Lleva la diferencia a la reunión de presupuesto 2027.",
      fuentes: [
        { nombre: "Digiday", url: "https://digiday.com/media-buying/the-trade-desk-debuts-open-measurement-hoping-it-will-move-the-needle-on-where-advertisers-spend-should-go/" },
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/programmatic/the-trade-desk-wants-to-challenge-walled-gardens-with-an-easy-button-for-attribution/" }
      ]
    },
    {
      id: "acastlibsyn", dep: "medios", peso: "secundaria",
      etiquetas: ["Podcasts", "Audio", "Fusiones"],
      titular: "Acast compra Libsyn y se vuelve la plataforma de puro podcast más grande de EE. UU.",
      corto: "Acast compra Libsyn por US$106 millones",
      cuerpo: "Acast compró Libsyn por US$106 millones, con un valor de empresa de unos US$103 millones. Con los más de 60,000 podcasts de Libsyn, cerca de 95 % de ellos enfocados en EE. UU., Acast pasa de 200,000 programas y suma un alcance de unos 1,500 millones de escuchas por trimestre. Según su CEO, Greg Glenday, ninguna empresa tiene más de 10 % del mercado de podcasts en EE. UU., y la idea es darle escala a los anunciantes pa’ comprar por audiencia y por zona, no solo por programa. La audiencia de Libsyn es más masculina y la de Acast más femenina. Esperan cerrar antes de que termine 2026.",
      cifras: [
        { v: "US$106M", t: "lo que paga Acast por Libsyn" },
        { v: "200,000+", t: "podcasts en la empresa combinada" },
        { v: "1,500M", t: "escuchas por trimestre de alcance combinado" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El podcast se está comprando más por audiencia que por programa. Si tu cliente le habla a la diáspora en EE. UU., hay más inventario de audio segmentable que antes.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/audio/acast-acquires-libsyn-to-offer-greater-scale-for-us-podcast-advertisers/" }]
    },

    {
      id: "bowflex", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Humor", "Celebridades"],
      titular: "Ryan Reynolds le narra un anuncio de BowFlex a su propio entrenador, y le dice que ya no lo necesita",
      corto: "Reynolds rompe la cuarta pared pa’ BowFlex",
      cuerpo: "BowFlex, la marca de equipos de ejercicio que cayó en quiebra en 2024 y compró Johnson Health Tech Retail por US$37.5 millones, quiere volver con una campaña hecha con Maximum Effort, la agencia de Ryan Reynolds. En el spot de 30 segundos «Making It Personal», Don Saladino, entrenador de Reynolds por años, usa los equipos en el gimnasio de la casa del actor; pero en vez de entrenar, su cliente se pone a narrar un comercial de BowFlex. Al final Reynolds remata: «Y lo mejor: ni siquiera necesitas un entrenador personal», pa’ disgusto de Saladino. La pieza extiende la plataforma «Stronger Every Day» y corre en el inventario de CTV de MNTN, con deportes en vivo, hasta el primer trimestre de 2027.",
      cifras: [
        { v: "30 s", t: "dura el spot «Making It Personal»" },
        { v: "US$37.5M", t: "lo que se pagó por BowFlex tras su quiebra en 2024" },
        { v: "28 %", t: "de los adultos en EE. UU. pone el ejercicio como su meta n.º 1 pa’ 2027 (Forbes)" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Una marca que regresa tiene dos caminos: hacerse la que no pasó na’ o reírse un chin de sí misma. BowFlex escogió el humor y un conflicto claro (el entrenador contra la máquina) que explica el producto sin decir «compra». Y lo pegó a la temporada justa: regalos de Navidad y propósitos de Año Nuevo.",
      hacer: "En la próxima sesión creativa pa’ un cliente de enero (gimnasios, salud, finanzas), escribe tres ideas donde el producto le «quite el trabajo» a alguien conocido, en tono de chiste, y prueba la mejor en un video corto antes del 15 de diciembre.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/bowflex-eyes-a-rebound-with-fourth-wall-breaking-ad-from-maximum-effort/875918/" }]
    },
    {
      id: "buffalotrace", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Super Bowl", "Bebidas", "Agencia interna"],
      titular: "Buffalo Trace será el primer bourbon con anuncio nacional en el Super Bowl, y lo hace su agencia de casa",
      corto: "El primer bourbon en el Super Bowl",
      cuerpo: "Buffalo Trace, de Sazerac, debutará en el Super Bowl 61 el 14 de febrero de 2027 con un spot nacional de 15 segundos en el tercer cuarto. Es la primera marca de bourbon que se anuncia a nivel nacional en el juego. Lo produce The Shop, la agencia interna de Sazerac. Antes del debut, del 9 al 31 de diciembre, hará un sorteo nacional que manda a un ganador y hasta tres invitados a Montana y Wyoming el fin de semana del Super Bowl. Svedka, otra marca de Sazerac, también estará en el juego.",
      cifras: [
        { v: "15 s", t: "dura el spot de Buffalo Trace en el tercer cuarto" },
        { v: "US$605M+", t: "invierte Sazerac en sus destilerías de Kentucky" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Quince segundos y un sorteo que arranca dos meses antes: el Super Bowl se planifica como campaña, no como un anuncio. Y otra vez es una agencia de la casa la que lo produce.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/creativity/buffalo-trace-will-be-the-first-bourbon-brand-to-advertise-nationally-in-the-super-bowl/" }]
    },

    {
      id: "shopifybfcm", dep: "planning", peso: "principal",
      etiquetas: ["Viernes Negro", "E-commerce", "IA"],
      titular: "Shopify vende US$18,100 millones de Viernes Negro a Cyber Monday, y los pedidos que llegan desde la IA se multiplican por 6.6",
      corto: "Shopify: US$18,100 millones y la IA x6.6",
      cuerpo: "Shopify informó el 1 de diciembre que sus comerciantes vendieron US$18,100 millones entre el Viernes Negro y el Cyber Monday, 24 % más que en 2025 (25 % a moneda constante). Compraron más de 94 millones de personas y el pico fue de US$6.8 millones por minuto a las 12:01 p. m. del Viernes Negro. El tráfico que llegó a las tiendas desde la IA se multiplicó por 5.8 y los pedidos desde canales de IA, por 6.6. Shop Pay se usó en 46 % de los pedidos, y los pedidos entre países fueron 17 % del total. Lo que más se vendió: camisetas, hoodies, libros, abrigos y blusas.",
      cifras: [
        { v: "US$18,100M", t: "vendieron los comerciantes de Shopify, 24 % más que en 2025" },
        { v: "x6.6", t: "crecieron los pedidos que llegaron desde canales de IA" },
        { v: "17 %", t: "de los pedidos fueron entre países" },
        { v: "46 %", t: "de los pedidos se pagaron con Shop Pay" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La IA dejó de ser una curiosidad en el viaje de compra: ya trae tráfico y pedidos que se cuentan. Y con 17 % de los pedidos cruzando fronteras, la tienda pequeña también le vende afuera. Pa’ un cliente dominicano con tienda en línea, la diáspora y los asistentes de IA son dos puertas que hay que planificar.",
      hacer: "Antes del viernes, revisa con un cliente de e-commerce cuántas visitas le llegaron este mes desde ChatGPT, Gemini o Perplexity (en la analítica, por fuente de referencia) y cuántos pedidos vinieron de afuera. Mete esos dos números en el plan de 2027.",
      fuentes: [{ nombre: "Shopify (SEC, 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001594805/000159480526000075/a2026bfcmpressrelease.htm" }]
    },
    {
      id: "tiktokshop", dep: "planning", peso: "secundaria",
      etiquetas: ["TikTok Shop", "Viernes Negro", "Categorías"],
      titular: "En TikTok Shop manda la belleza, pero los electrodomésticos fueron los que más subieron en el Viernes Negro",
      corto: "TikTok Shop: belleza y electrodomésticos",
      cuerpo: "Según Charm, que rastrea las ventas diarias de TikTok Shop, belleza y cuidado personal lideró las ventas navideñas en EE. UU. La marca coreana Medicube vendió US$4.3 millones solo en el Viernes Negro y US$51.8 millones del 11 al 28 de noviembre, casi 2.8 veces lo de Comfrt, la segunda tienda. Los electrodomésticos tuvieron el mayor salto: US$16.3 millones en el Viernes Negro, casi cinco veces su promedio diario de noviembre. Shark Beauty, que entró en julio, fue la cuarta tienda del día con US$2.7 millones. TikTok Shop no publicó cifras oficiales.",
      cifras: [
        { v: "US$51.8M", t: "vendió Medicube en TikTok Shop del 11 al 28 de noviembre" },
        { v: "~5x", t: "su promedio diario vendieron los electrodomésticos en el Viernes Negro" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "En el comercio social gana el producto que se puede demostrar en cámara: el antes y el después, el close-up. Esa es una pista pa’ escoger qué producto del cliente va a video.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/tiktok-shop-shines-during-the-black-friday-weekend/" }]
    },

    {
      id: "searchconsole", dep: "data", peso: "principal",
      etiquetas: ["Medición", "Google", "Búsqueda con IA"],
      titular: "Google por fin enseña cuántos clics mandan AI Overviews y AI Mode, y lo abre pa’ to’ el mundo",
      corto: "Search Console ya cuenta los clics de la IA",
      cuerpo: "Google empieza a dar en Search Console, a nivel global, los clics y el CTR que llegan desde AI Overviews y AI Mode, junto a las impresiones que ya daba. Suma «grupos de consultas», que enseñan los temas que buscaba la gente cuando el sitio salió en esas respuestas, y la cuota de impresiones del sitio en cada grupo. También trae un tablero que junta el desempeño en búsqueda con IA de web, redes y video. El anuncio llega antes del 3 de diciembre, el plazo que puso la autoridad de competencia del Reino Unido (CMA) pa’ dar esos datos a los medios británicos. Google dice que casi un tercio de los clics desde sus funciones de IA lleva a sitios que la persona no visitaba hace un año, y que la mitad de los sitios con impresiones diarias tiene mejor CTR ahí que en la búsqueda general.",
      cifras: [
        { v: "~1/3", t: "de los clics desde la IA de Google va a sitios no visitados en un año, según Google" },
        { v: "50 %", t: "de los sitios con impresiones diarias en IA tiene mejor CTR ahí, según Google" },
        { v: "3 dic", t: "plazo de la CMA británica pa’ entregar esos datos" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Hasta ahora, lo que pasaba dentro de las respuestas de IA de Google era una caja negra: sabías que salías, pero no si te traía gente. Con estos datos ya se puede poner un número a cuánto tráfico orgánico se está llevando la IA. Ojo: las cifras de CTR son de Google y todavía nadie las ha auditado.",
      hacer: "Esta semana entra a Search Console de un cliente con contenido y, en cuanto aparezca el informe, separa en el tablero los clics de AI Overviews y AI Mode del resto. Compáralos con el tráfico orgánico de noviembre y anótalo en el reporte de cierre.",
      fuentes: [
        { nombre: "Digiday", url: "https://digiday.com/media/google-expands-ai-search-click-data-to-publishers-globally/" },
        { nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/google-launches-new-data-tools-amid-ai-shift/876092/" }
      ]
    },
    {
      id: "metaeu", dep: "data", peso: "secundaria",
      etiquetas: ["Regulación", "DSA", "Meta"],
      titular: "Meta simplifica en Europa cómo se denuncian estafas y contenido ilegal, pa’ evitar otra multa",
      corto: "Meta simplifica las denuncias en Europa",
      cuerpo: "Meta actualizó en la Unión Europea los pasos pa’ reportar contenido ilegal en Facebook e Instagram, después de que la Comisión Europea la acusara de incumplir la Ley de Servicios Digitales (DSA) por procesos con pasos innecesarios y «patrones oscuros». Ahora hay menos pasos y categorías como fraude, estafa y productos ilegales sin tener que dar una explicación legal, y los usuarios pueden agregar detalles y documentos cuando apelan una decisión. Bajo la DSA, las multas llegan hasta 6 % de la facturación mundial.",
      cifras: [{ v: "6 %", t: "de la facturación mundial: multa máxima bajo la DSA" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cuando denunciar una estafa es más fácil, también es más fácil que alguien denuncie un anuncio. Las marcas con ofertas agresivas o páginas suplantadas tienen que tener claro qué canales son los oficiales.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/meta-streamlines-reporting-options-for-eu-users/875936/" }]
    },

    {
      id: "youtube2026", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "Tendencias", "Resumen del año"],
      titular: "YouTube saca lo más visto de 2026 y estrena un Recap con podcasts, trivia y seis años de historia",
      corto: "YouTube saca su lista y su Recap de 2026",
      cuerpo: "YouTube publicó sus listas de 2026 en EE. UU., basadas en vistas, subidas y actividad de creadores. Las elecciones de medio término y el Mundial de la FIFA generaron más conversación, y el lanzamiento de «Grand Theft Auto VI», en noviembre, quedó entre los tres temas más comentados. El K-pop sigue fuerte, con Illit y Katseye. LouisAyy, de videos de reacción y gaming, fue el creador que más suscriptores ganó en EE. UU.; MrBeast e iShowSpeed quedaron entre los cinco primeros. Además estrenó su Recap personal: hasta 13 tarjetas y, por primera vez, podcasts, géneros de películas y temas favoritos de Shorts, más trivia, una tarjeta pa’ raspar y un álbum con hasta seis años de historia. Está en youtube.com/recap.",
      cifras: [
        { v: "13", t: "tarjetas, como máximo, trae el Recap de 2026" },
        { v: "6 años", t: "de historial de cada usuario en el álbum del Recap" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Diciembre es el mes del resumen: Spotify, Apple Music y ahora YouTube ponen a la gente a compartir sus números. Una marca que se monta en esa conversación con sus propios datos (lo más pedido, la pregunta más repetida, el producto del año) tiene contenido listo y con permiso pa’ ser personal.",
      hacer: "Esta semana saca de las redes y ventas del cliente tres «lo más» de 2026 y arma un carrusel o un video corto estilo Recap pa’ publicar antes del 15 de diciembre.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-reveals-top-trends-of-2026/876084/" }]
    },
    {
      id: "threadscom", dep: "content", peso: "secundaria",
      etiquetas: ["Threads", "Comunidades", "Funciones nuevas"],
      titular: "Threads deja nominar cualquier tema pa’ que se vuelva comunidad, y las mete en el feed Para ti",
      corto: "Threads deja nominar comunidades",
      cuerpo: "Cualquier usuario de Threads puede nominar un tema pa’ que se vuelva comunidad oficial; si se aprueba, quien lo nominó puede ser considerado como «champion» del grupo. Las comunidades ahora salen en el feed Para ti y en la búsqueda, se sugieren a los usuarios nuevos y Threads prueba un bloque de conversaciones en tendencia arriba del feed. También llegan tarjetas pa’ mostrar a qué comunidad perteneces y respuestas solo pa’ miembros. Meta dice que las comunidades crecieron más de cinco veces desde que salieron en septiembre de 2025.",
      cifras: [{ v: "5x+", t: "crecieron las comunidades de Threads desde septiembre de 2025" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu cliente tiene un tema que le pertenece (el béisbol, la cocina criolla, el café), una comunidad en Threads es una vitrina que ahora sí sale en el feed.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/threads-expands-communities-features/876079/" }]
    },

    {
      id: "canastas", dep: "rd", peso: "principal", para: ["planning", "creatividad", "medios"],
      etiquetas: ["Navidad", "Consumo", "Precios"], fecha: "1 dic 2026 · Santo Domingo",
      titular: "Las canastas navideñas de 2026 van de RD$990 a RD$31,270, y algunas subieron hasta 5.5 %",
      corto: "Canastas: de RD$990 a RD$31,270",
      cuerpo: "Con el doble sueldo en camino, los comercios ya exhiben las canastas navideñas, uno de los regalos más comunes de diciembre pa’ familias, instituciones y empresas. N Digital encontró precios desde RD$990 (la canasta Charamico, en Sirena) hasta RD$31,270, con diferencias de más de RD$30,000 entre la más económica y la de lujo. Algunas presentaciones subieron frente a 2025: la canasta Coco sin alcohol pasó de RD$1,990 a RD$2,100 (5.5 %) y la Coco número uno, de RD$2,900 a RD$2,990 (3.1 %). Las hay con productos básicos, dulces tradicionales y bebidas sin alcohol, y baúles con whisky, champaña, vinos importados y quesos.",
      cifras: [
        { v: "RD$990", t: "la canasta más económica encontrada" },
        { v: "RD$31,270", t: "la más cara entre las opciones identificadas" },
        { v: "5.5 %", t: "subió la canasta Coco sin alcohol frente a 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La canasta es el regalo corporativo por excelencia y su precio es un termómetro del bolsillo. Pa’ las marcas de consumo masivo, estar dentro de la canasta es tan importante como estar en la góndola; pa’ las empresas que regalan, es mensaje de marca.",
      hacer: "Si tienes un cliente de alimentos, bebidas o retail, propón esta semana una pieza o una alianza pa’ estar en las canastas de RD$1,000 a RD$5,000, la franja donde más se mueve el regalo masivo.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/01/canastas-navidenas-de-2026-se-ofertan-desde-rd990-hasta-mas-de-rd31000/" }]
    },
    {
      id: "graciaaduanas", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Diáspora", "Navidad", "Aduanas"], fecha: "1 dic 2026",
      titular: "Llegan los de afuera: Aduanas activa la gracia navideña de US$5,500 libres de impuestos",
      corto: "Gracia navideña de US$5,500",
      cuerpo: "La Dirección General de Aduanas empezó el martes a aplicar la gracia navideña, que permite a los dominicanos residentes en el extranjero entrar regalos, artículos personales y efectos del hogar hasta por US$5,500 sin pagar impuestos. Desde que entró en vigor, muchos pasajeros ya la están usando en el Aeropuerto Internacional de Las Américas.",
      cifras: [{ v: "US$5,500", t: "en regalos y artículos libres de impuestos por dominicano residente afuera" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "La diáspora llega con maletas llenas y con ganas de gastar aquí. Pa’ marcas de tecnología, electrodomésticos, telecom y turismo interno, diciembre tiene un público que compra afuera y otro que gasta adentro.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/aduanas-inicia-aplicacion-de-gracia-navidena-de-us5500/" }]
    },
    {
      id: "tatislidom", dep: "rd", peso: "secundaria", para: ["medios", "content", "creatividad"],
      etiquetas: ["Lidom", "Béisbol", "Tendencia"], fecha: "1–2 dic 2026",
      titular: "¡Wepa! Tatis Jr. debuta con las Estrellas con tres hits, justo cuando MLB entra en paro",
      corto: "Tatis Jr. debuta en Lidom",
      cuerpo: "Fernando Tatis Jr. debutó el martes con las Estrellas Orientales en el Estadio Quisqueya: se fue de 4-3, con un doble y dos carreras anotadas, en la victoria 7-2 sobre el Licey. Las Estrellas (21-14) quedaron solas en el primer lugar. Su regreso llegó tras conversaciones en las que, según el pelotero, Albert Pujols tuvo la iniciativa. Coincidió con el vencimiento del convenio colectivo de MLB la medianoche del 1 de diciembre: con el cierre patronal, Lidom se vuelve el principal escenario competitivo pa’ él y pa’ muchos peloteros dominicanos.",
      cifras: [{ v: "4-3", t: "la línea de Tatis Jr. en su debut, con un doble y dos anotadas" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Con MLB en pausa, la pelota invernal se queda con las estrellas y con la conversación. Pa’ medios y content, la transmisión y las redes de Lidom ganan peso este mes.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/01/lidom-fernando-tatis-jr-regresa-al-campocorto-con-las-estrellas/3737260" },
        { nombre: "El Día", url: "https://eldia.com.do/tatis-jr-debuta-encendido-y-apaga-al-licey-a-base-de-palos-en-el-quisqueya/" }
      ]
    },
    {
      id: "tamboraai", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["IA", "Música", "Folclor"], fecha: "27 nov–1 dic 2026",
      titular: "Tambora.ai, la herramienta de IA que genera ritmos dominicanos como el carabiné y el bamboulá",
      corto: "Tambora.ai crea ritmos criollos con IA",
      cuerpo: "El músico Nino de León presentó en el ITLA, en Desafine Creativo, Tambora.ai, una herramienta de IA que genera patrones de percusión de ritmos tradicionales dominicanos. La versión de prueba, gratis en tambora.ai, trae carabiné, caimán y bamboulá. Para enero de 2027 prepara una versión con 30 ritmos populares y folclóricos, entre ellos merengue y bachata. No se ha explicado con qué grabaciones se entrenó ni cuáles son los derechos de uso comercial de lo que genera.",
      cifras: [
        { v: "3", t: "ritmos en la versión de prueba: carabiné, caimán y bamboulá" },
        { v: "30", t: "ritmos que traería la versión de enero de 2027" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es una puerta pa’ que la música de una pieza suene a patio sin caer siempre en el mismo merengue. Pero antes de usarla en un comercial, hay que aclarar los derechos.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/01/inteligencia-artificial-y-tambora-ai-para-ritmos-tradicionales/3736926" }]
    },
    {
      id: "generosidad", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["GivingTuesday", "Causas", "Tercer sector"], fecha: "1 dic 2026",
      titular: "RD sale entre los países más generosos de América Latina, puesto 21 del mundo en voluntariado",
      corto: "RD, entre los más generosos de la región",
      cuerpo: "Según el Informe Mundial sobre la Generosidad 2026 de la Charities Aid Foundation, citado por Pablo Viñas Guzmán, coordinador local de GivingTuesday, el dominicano dona en promedio 1.17 %, frente a una media mundial de 1.4 %, y el país está en el puesto 21 del mundo en voluntariado y en el 25 en disposición pa’ ayudar a desconocidos. El registro oficial cuenta 8,600 entidades sin fines de lucro, de unas 20,000 que se estima operan, y la plataforma Dominicana Solidaria ya agrupa 300 organizaciones con herramientas de comercio electrónico.",
      cifras: [
        { v: "21", t: "puesto de RD en el mundo en trabajo voluntario" },
        { v: "300", t: "organizaciones en la plataforma Dominicana Solidaria" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Diciembre es el mes en que más se da. Una marca que se suma a una causa local con algo concreto (voluntarios, donación por compra) habla el idioma de la temporada.",
      fuentes: [
        { nombre: "El Nacional", url: "https://elnacional.com.do/nacionales/republica-dominicana-paises-generosos-america-latina_587716.html" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/rd-entre-los-paises-mas-generosos-de-america-latina/" }
      ]
    },
    {
      id: "puntacana", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Aviación", "Temporada alta"], fecha: "1 dic 2026",
      titular: "El aeropuerto de Punta Cana ya usa sus dos pistas a la vez y sube entre 50 % y 60 % su capacidad en horas pico",
      corto: "Punta Cana sube su capacidad hasta 60 %",
      cuerpo: "El Aeropuerto Internacional de Punta Cana empezó a operar pistas separadas: la 09, solo pa’ llegadas, y la 08, solo pa’ salidas. Según el IDAC, eso aumenta entre 50 % y 60 % su capacidad de movimientos en horas pico. Las dos pistas existen hace 18 años, pero se usaba una sola a la vez. Frank Rainieri, fundador del Grupo Puntacana, dijo que permitirá «prácticamente duplicar» las llegadas y salidas. Más de 100 controladores se entrenaron pa’l cambio.",
      cifras: [{ v: "50–60 %", t: "más capacidad de movimientos en horas pico" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Más vuelos en la zona este en plena temporada alta es más turista en el aeropuerto, los hoteles y la carretera. Pa’ medios, el exterior y lo digital alrededor del aeropuerto ganan audiencia.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/01/aeropuerto-de-punta-cana-aumenta-capacidad-de-movimientos/3737276" }]
    }
  ],

  pizarra: ["ttdopen", "bowflex", "shopifybfcm", "searchconsole", "youtube2026", "canastas"],

  frases: [
    { dep: "medios", texto: "The Trade Desk lo dijo claro: el último clic premia al que recoge la demanda, no al que la crea.", uso: "para conversaciones de atribución y presupuesto" },
    { dep: "planning", texto: "En Shopify, los pedidos que llegaron desde la IA se multiplicaron por 6.6 en el fin de semana del Viernes Negro.", uso: "para conversaciones de plan 2027 y viaje de compra" },
    { dep: "data", texto: "Por fin Google enseña cuántos clics mandan AI Overviews y AI Mode: ya no hay excusa pa’ no medirlo.", uso: "para conversaciones de SEO y reporte de cierre" },
    { dep: "creatividad", texto: "BowFlex volvió de la quiebra con humor: Ryan Reynolds le dice a su entrenador que ya no lo necesita.", uso: "para conversaciones de relanzamiento de marca" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "The Trade Desk reparte el crédito de la venta" },
      { id: "creatividad", texto: "Reynolds rompe la cuarta pared pa’ BowFlex" },
      { id: "planning", texto: "Shopify: US$18,100 millones y la IA x6.6" },
      { id: "data", texto: "Search Console ya cuenta los clics de la IA" },
      { id: "content", texto: "YouTube saca su lista y su Recap de 2026" },
      { id: "rd", texto: "Zoom a RD: canastas de RD$990 a RD$31,270" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "ttdopen", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "shopifybfcm", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Diciembre arranca con la IA trayendo compradores: en Shopify, el tráfico desde la IA se multiplicó por 5.8 y los pedidos por 6.6. Revisa esa fuente en la analítica del cliente antes del cierre."
    },
    data: {
      tipo: "secreto", nota: "searchconsole", titulo: "Destapa el expediente",
      texto: "Google ya da en Search Console los [[clics y el CTR]] que llegan desde AI Overviews y AI Mode, y lo abre a nivel global antes del plazo del [[3 de diciembre]] que puso la CMA británica."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "graciaaduanas", titulo: "La pregunta del patio",
      p: "¿Hasta cuánto pueden traer en regalos y artículos, libres de impuestos, los dominicanos que viven afuera con la gracia navideña?",
      opciones: ["US$1,500", "US$3,000", "US$5,500"], correcta: 2,
      explicacion: "Son US$5,500 en regalos, artículos personales y efectos del hogar. Aduanas empezó a aplicarla el martes 1 de diciembre."
    }
  }
};
