/*
  El Pulso Publicitario · edición N.º 342 · 8 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 342,
  fechaISO: "2026-12-08",
  fecha: "Martes 8 de diciembre 2026",
  fechaCorta: "8 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Cuando cambia la forma de contar, cambia el número, no el resultado. Explícaselo al cliente antes de que vea el reporte.",
    largo: "Amazon va a contar sus impresiones de display cuando el anuncio aparezca en pantalla, y espera que el número baje 63 % en promedio. Google hace algo parecido en febrero. Search Console ya cuenta menos búsquedas como de marca, y un estudio dice que los enlaces de las respuestas de IA de Google reciben 17 % menos clics, aunque los visitantes que llegan desde asistentes de IA compran más. Aquí en el patio, el Cibao generó cerca del 80 % del crecimiento de 2025. El consejo de hoy: antes de que llegue el primer reporte de enero, avísale al cliente qué métricas van a cambiar y por qué. El número que se explica a tiempo no asusta a nadie.",
    corto: "Avísale al cliente qué métricas van a bajar en enero y febrero, y por qué, antes de que vea el reporte.",
    porDep: {
      medios: "Las impresiones de Amazon bajan desde el 1 de enero y las de Google desde el 17 de febrero. Ajusta los CPM y las metas de alcance antes de firmar el plan.",
      creatividad: "Hinge no vende la app: vende el momento en que uno le busca la quinta pata a un perfil. Busca la manía de tu consumidor y ríete con él.",
      planning: "Pinterest dice que en 2027 la gente quiere escoger, no que el algoritmo escoja por ella. Mete una idea fuera de la pantalla en cada plan.",
      data: "No mires el CTR de las respuestas de IA de to’ el sitio junto. Sepáralo por tipo de página y pon la conversión al lado.",
      content: "Pomelli de Google hace videos promocionales con unas cuantas fotos, gratis. Pruébalo con el cliente pequeño que no tiene presupuesto de producción.",
      rd: "El Cibao creció 5.2 % mientras el Gran Santo Domingo casi no se movió. Si el plan de medios es puro capital, revísalo de una vez."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Amazon y Google cambian cómo cuentan las impresiones de display · Nielsen se parte en cuatro y DV se queda con Nielsen ONE · Google busca un director pa’ llevar anuncios a la app de Gemini" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Hinge se ríe del «modo investigador» de la Gen Z con «More Than A Profile» · Ogilvy y CAA explican cómo funciona Echo, su plataforma de anuncios con réplicas digitales de famosos" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Pinterest Predicts 2027: 21 tendencias y la gente que le quita el timón al algoritmo · Dentsu sube a 6.5 % su proyección de 2026 y espera 6.3 % en 2027" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Siege Media: los enlaces de las respuestas de IA de Google reciben 17 % menos clics, pero el tráfico de IA convierte casi el doble · Search Console cuenta menos búsquedas como de marca desde el 5 de diciembre" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Pomelli de Google convierte fotos de tu negocio en un video promocional gratis · YouTube estrena su panel de tendencias YouTube Insights pa’ marcas y agencias" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El Cibao generó cerca del 80 % del crecimiento de 2025 · Banreservas lanza «Los 85 Invencibles» · La salud sube 22.18 % en precios al productor · La canasta familiar pasa de RD$50,500 · Luis Miguel vende boletas desde el 14 de diciembre. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "impresiones", dep: "medios", peso: "principal",
      etiquetas: ["Medición", "Amazon Ads", "Google Ad Manager"],
      titular: "Amazon y Google cambian cómo cuentan las impresiones, y en Amazon el número baja 63 % en promedio",
      corto: "Amazon y Google cambian cómo cuentan las impresiones",
      cuerpo: "Según Digiday, desde el 1 de enero Amazon Ads va a contar las impresiones de anuncios de display de video y audio en la Amazon Store cuando el anuncio aparezca en la pantalla del comprador, y no cuando empieza a descargarse. Amazon espera que el volumen de impresiones reportadas en ese inventario baje 63 % en promedio. Las impresiones visibles acreditadas por el MRC no cambian. Google hace su cambio en Google Ad Manager y AdSense desde el 17 de febrero: pasa de contar al descargar (COD) a contar cuando el anuncio empieza a mostrarse (BTR), y avisa que el total de impresiones de display puede bajar. El MRC dice que los dos se están poniendo al día con la regla de 2017.",
      cifras: [
        { v: "−63 %", t: "baja promedio esperada en las impresiones reportadas en el inventario afectado de Amazon" },
        { v: "1 ene", t: "arranca el cambio de Amazon" },
        { v: "17 feb", t: "arranca el cambio de Google en Ad Manager y AdSense" },
        { v: "2017", t: "año en que IAB y MRC fijaron la regla de contar cuando el anuncio empieza a mostrarse" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Si compras display en Amazon o en sitios que venden por Google Ad Manager, el reporte de enero y febrero va a traer menos impresiones por el mismo dinero. No es que la campaña rindió menos: es que se cuenta distinto. Si nadie lo explica antes, el cliente va a pensar que algo salió mal.",
      hacer: "Esta semana, identifica qué planes de 2027 llevan display de Amazon o inventario de Google Ad Manager, ajusta las metas de impresiones y CPM con el nuevo conteo y manda al cliente una nota de una página que explique el cambio antes del primer reporte.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/ad-tech-briefing-how-amazon-and-google-will-rewrite-the-rules-of-ad-impression-counting-in-2027/" }]
    },
    {
      id: "nielsencuatro", dep: "medios", peso: "secundaria",
      etiquetas: ["Nielsen", "DoubleVerify", "Medición"],
      titular: "Nielsen se parte en cuatro, y DV se queda con Nielsen ONE y las herramientas pa’ anunciantes",
      corto: "Nielsen se parte en cuatro empresas",
      cuerpo: "Nielsen anunció el 7 de diciembre que se divide en cuatro negocios bajo Nielsen Co., que dirige Karthik Rao. Nielsen, con Amilcar Perez de CEO, queda con la medición pa’ medios, ligas deportivas y plataformas. DV, la antigua DoubleVerify, con Mark Zagorski, atiende a anunciantes y agencias y se queda con Nielsen ONE, Ad Intel, Nielsen Sports, Nielsen Marketing Cloud y Gracenote Ads. Gracenote sigue con los metadatos de contenido, y Jascent es una unidad nueva de IA. Nielsen cerró la compra de DoubleVerify el 30 de noviembre por unos US$2,150 millones. El anuncio no dice desde cuándo aplica la división.",
      cifras: [
        { v: "4", t: "negocios en que se divide Nielsen" },
        { v: "US$2,150M", t: "valor aproximado de la compra de DoubleVerify" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu agencia usa Ad Intel o Nielsen ONE, tu contacto pasa a ser DV. Toca preguntar qué pasa con los contratos y con los datos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/nielsen-splits-in-four-as-doubleverify-takes-over-its-advertiser-tools/" }]
    },
    {
      id: "geminiads", dep: "medios", peso: "secundaria",
      etiquetas: ["Google", "Gemini", "IA conversacional"],
      titular: "Google busca un director de ingeniería pa’ «llevar la publicidad a la app de Gemini»",
      corto: "Google busca quién lleve anuncios a Gemini",
      cuerpo: "Una oferta de empleo de Google DeepMind, reportada el 7 de diciembre por Search Engine Roundtable, busca un director de ingeniería pa’ «bring advertising to the Gemini app». Describe un plan de varios años con detección de intención, integración con la subasta, creatividad generativa y entrega rápida, y pide que el contenido comercial se distinga del resto. El salario en EE. UU. va de US$307,000 a US$427,000. Google había dicho por más de un año que no tenía planes de anuncios en Gemini, que pasó de mil millones de usuarios activos al mes este otoño. Philipp Schindler dijo que AI Mode es el foco principal y que «no estamos apurando nada».",
      cifras: [
        { v: "1,000M+", t: "usuarios activos mensuales de Gemini" },
        { v: "US$307K–427K", t: "rango salarial del puesto en EE. UU." }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/nielsen-splits-in-four-as-google-hires-to-bring-ads-into-the-gemini-app/" }]
    },

    {
      id: "hinge", dep: "creatividad", peso: "principal",
      etiquetas: ["Insight", "Humor", "Gen Z"],
      titular: "Hinge se ríe del «modo investigador» de la Gen Z, que le busca la quinta pata a cada perfil antes de la primera cita",
      corto: "Hinge se ríe del «modo investigador» de la Gen Z",
      cuerpo: "Hinge lanzó este lunes «More Than A Profile», una campaña con piezas de 30 y 60 segundos que le pide a la Gen Z dejar de analizar tanto los perfiles. Sale de sus encuestas: más de la mitad de los usuarios Gen Z ha tenido una conexión fuerte con alguien que al principio pensaba que no era su tipo. En «Car Guy?», una mujer y un hombre sacan conclusiones por detalles de una foto; en «Have I Seen This Before?», dos mujeres se interrogan por sus respuestas en la app. La hizo el equipo creativo interno con el dúo de directores Matias & Mathias, y corre en streaming, cine y redes en EE. UU., Canadá, Reino Unido y Australia hasta marzo de 2027.",
      cifras: [
        { v: "+50 %", t: "de los usuarios Gen Z ha conectado con alguien que no creía su tipo" },
        { v: "81 %", t: "de los jóvenes en la app cree que la pareja ideal le ayudaría a lograr sus metas" },
        { v: "Mar 2027", t: "hasta cuándo corre la campaña" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los creativos?",
      toca: "La idea no sale de la app, sale de una manía que to’ el mundo reconoce: hacer zoom a la foto y armar una teoría. Ese «modo investigador» es un insight con nombre propio, y con humor se cuenta sin regañar a nadie.",
      hacer: "Esta semana, en una sesión de 45 minutos, escoge un cliente y anota tres manías de su consumidor que la gente reconozca en cinco segundos. Ponle nombre a la mejor y escribe un guion de 30 segundos con ella.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/how-hinge-turns-gen-z-dating-insights-into-relatable-campaigns/876391/" }]
    },
    {
      id: "echo", dep: "creatividad", peso: "secundaria",
      etiquetas: ["IA", "Talento", "Ogilvy"],
      titular: "Ogilvy y CAA explican Echo: anuncios con réplicas digitales de famosos, con permiso y aviso incluido",
      corto: "Ogilvy y CAA explican Echo, anuncios con famosos hechos con IA",
      cuerpo: "Según Marketing Brew, Echo, la plataforma que Ogilvy y la agencia de talentos CAA anunciaron el mes pasado, va a crear anuncios con réplicas digitales de famosos que lo aprueben. Los talentos de CAA que entren pasan por un escaneo de cara, cuerpo, movimiento, voz y actuación, y son dueños de esos archivos. Cada perfil dice qué está dispuesto a hacer el famoso: territorio, canales y duración. Los anuncios llevarán un aviso de que el famoso aprobó el uso de IA. Ogilvy trabaja en un proyecto que podría salir este mes. CAA advierte que no es pa’ pagar menos: «no es pa’ que la marca trabaje con un famoso por una fracción del precio».",
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/ogilvy-caa-echo-ai-generated-celeb-ad-platform" }]
    },

    {
      id: "pinterest2027", dep: "planning", peso: "principal",
      etiquetas: ["Tendencias", "Pinterest", "2027"],
      titular: "Pinterest Predicts 2027: la gente le quita el timón al algoritmo, y las pijamadas de adultos suben 240 %",
      corto: "Pinterest 2027: la gente le quita el timón al algoritmo",
      cuerpo: "Pinterest publicó su pronóstico de 21 tendencias pa’ 2027. Dice que la gente está cansada de que el algoritmo decida por ella y que busca escoger lo suyo, dentro y fuera de la pantalla. El informe cruza más de 80,000 millones de búsquedas al mes con lo que la gente guarda y compra, y Pinterest asegura 90 % de acierto en los últimos siete años. Entre las tendencias: las pijamadas de adultos («Slumber Squads»), con guardados de «adult sleepover» +240 % y búsquedas de pijamas iguales pa’ amigos +340 %; el hotel en casa pa’ la Gen X y los baby boomers, con borlas de puerta +215 %; y el combo de morado y rojo «Royalberry». Según Adweek, 71 % de las tendencias las empuja la Gen Z.",
      cifras: [
        { v: "+240 %", t: "guardados de «adult sleepover» en Pinterest" },
        { v: "21", t: "tendencias pa’ 2027" },
        { v: "80,000M+", t: "búsquedas mensuales que usa el informe" },
        { v: "71 %", t: "de las tendencias las empuja la Gen Z, según Adweek" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Si la gente quiere decidir y no que le decidan, las marcas que proponen planes de verdad (juntarse, recibir en casa, hacerlo uno mismo) tienen más chance que las que solo empujan contenido. Y hay tendencias pa’ to’ las edades, no solo pa’ la Gen Z.",
      hacer: "Antes del viernes, cruza las 21 tendencias con la categoría de tus tres clientes principales, escoge una por cliente y llévala al plan de 2027 con una idea concreta pa’l primer trimestre.",
      fuentes: [
        { nombre: "Pinterest Newsroom", url: "https://newsroom.pinterest.com/news/pinterest-predicts-2027/" },
        { nombre: "Adweek", url: "https://www.adweek.com/brand-marketing/pinterest-predicts-a-2027-of-beans-glitter-and-grown-up-sleepovers-ulta-and-diet-coke-are-in/" }
      ]
    },
    {
      id: "dentsu", dep: "planning", peso: "secundaria",
      etiquetas: ["Forecast", "Dentsu", "2027"],
      titular: "Dentsu sube a 6.5 % el crecimiento de la publicidad en 2026, y el retail media ya le pasa a la TV en 2027",
      corto: "Dentsu: la publicidad crece 6.5 % en 2026 y 6.3 % en 2027",
      cuerpo: "Dentsu subió su proyección de crecimiento de la inversión publicitaria mundial de 2026 a 6.5 %, desde 5 % en mayo, con US$1.09 billones. Pa’ 2027 espera 6.3 %. Lo digital pasaría por primera vez de 70 % del total y traería 96.3 % del dinero nuevo. El social pagado crece 15.6 % este año y 11 % el próximo; el retail media llegaría a US$196,700 millones en 2027, por encima de los US$179,000 millones de la TV total, según las cifras del informe. La TV abierta baja 2.2 % en 2027. Brasil es el único mercado de América Latina con cifras: crece 10.5 % en 2026.",
      cifras: [
        { v: "6.3 %", t: "crecimiento esperado de la publicidad mundial en 2027" },
        { v: "96.3 %", t: "del dinero nuevo de 2027 sería digital" },
        { v: "−2.2 %", t: "TV abierta en 2027" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/dentsu-raises-its-2026-ad-growth-forecast-to-6-5-after-a-year-of-spectacle/" }]
    },

    {
      id: "siegeia", dep: "data", peso: "principal",
      etiquetas: ["Search", "IA", "Atribución"],
      titular: "Los enlaces de las respuestas de IA de Google reciben 17 % menos clics, pero el tráfico de IA convierte casi el doble",
      corto: "Respuestas de IA de Google: 17 % menos clics",
      cuerpo: "Un estudio de Siege Media sobre 143 propiedades de Search Console, publicado el 3 de diciembre, encontró que de septiembre a noviembre el CTR mediano de AI Overviews y AI Mode fue 1.07 %, contra 1.46 % de los resultados normales: cerca de 17 % menos clics por sitio. Pero varía mucho: la IA le ganó al resultado normal en 43 % de los sitios y en todas las páginas menos la de inicio; en blogs y guías fue 1.4 veces más alta. Los visitantes que llegan desde asistentes de IA (ChatGPT, Perplexity, Gemini, Copilot, Claude) convirtieron 1.96 veces más que los de Google orgánico, en 50 sitios con GA4. Es una muestra pequeña de clientes de una agencia que vende GEO.",
      cifras: [
        { v: "−17 %", t: "clics en enlaces de respuestas de IA frente a resultados normales (mediana por sitio)" },
        { v: "1.96×", t: "conversión del tráfico de asistentes de IA frente a Google orgánico" },
        { v: "143", t: "sitios analizados" },
        { v: "−28 %", t: "clics de Google interanual en el sitio mediano (agosto a noviembre)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Un CTR de IA de to’ el sitio mezcla la página de inicio, que vive de búsquedas de marca, con los artículos. Si lo reportas junto, el cliente ve un número feo que no dice nada. Y si solo cuentas clics, te pierdes que el tráfico de IA compra más.",
      hacer: "Esta semana, en el dashboard de SEO de tu cliente principal, separa el CTR de las funciones de IA por tipo de página (inicio, producto, blog) y agrega una columna con la conversión del tráfico que llega desde asistentes de IA.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/links-in-googles-ai-answers-get-clicked-17-less-often-siege-media-finds/" }]
    },
    {
      id: "searchconsole", dep: "data", peso: "secundaria",
      etiquetas: ["Search Console", "Marca", "Reportes"],
      titular: "Search Console cuenta menos búsquedas como de marca desde el 5 de diciembre",
      corto: "Search Console cuenta menos búsquedas de marca",
      cuerpo: "Google cambió el sistema con IA que clasifica las búsquedas de Search Console como de marca o sin marca, por «mejoras de precisión». Desde el 5 de diciembre, los sitios que usan ese filtro pueden ver menos clics e impresiones de marca, aunque el tráfico real y las posiciones no cambien. Google dice que el cambio no afecta a la búsqueda, no da cifras y no dice si recalculó los datos anteriores, así que las comparaciones de un año a otro pueden mezclar las dos formas de contar.",
      cifras: [{ v: "5 dic", t: "fecha desde la que aplica la nueva clasificación" }],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-search-console-counts-fewer-searches-as-branded-from-december-5/" }]
    },

    {
      id: "pomelli", dep: "content", peso: "principal",
      etiquetas: ["Google", "IA", "Video"],
      titular: "Pomelli de Google convierte unas cuantas fotos de tu negocio en un video promocional, y es gratis",
      corto: "Pomelli hace videos promocionales con tus fotos, gratis",
      cuerpo: "Google Labs anunció el 7 de diciembre tres formatos de video en Pomelli, su herramienta experimental de mercadeo pa’ pequeñas y medianas empresas. Los videos promocionales convierten fotos del local, de un trabajo o de un producto en un video vertical de varias escenas, con música y texto en los colores y letras de la marca. Los resúmenes escogen los mejores momentos de clips grabados con el celular, y las imágenes en movimiento convierten una foto fija en un clip corto en bucle. Es gratis por ahora, funciona en inglés, pa’ mayores de 18 años y con cuentas de Gmail. Google no dice la duración de los videos, qué modelo usa, si llevan marca de agua ni la licencia de la música.",
      cifras: [
        { v: "3", t: "formatos nuevos: promocional, resumen e imagen en movimiento" },
        { v: "US$0", t: "costo actual de Pomelli" },
        { v: "Inglés", t: "único idioma por ahora" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El cliente pequeño que nunca tiene presupuesto pa’ producir video ahora puede tener un Reel decente con las fotos que ya tiene. Pero como Google no aclara la licencia de la música ni el uso comercial, no se publica nada sin revisar eso primero.",
      hacer: "Esta semana, coge las fotos de un cliente pequeño (un colmado, un salón, una tienda), haz dos videos de prueba en Pomelli y compáralos con el último Reel que hizo el equipo. Antes de publicar, cambia la música por una con licencia.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-pomelli-turns-a-few-shop-photos-into-a-free-promo-video/" }]
    },
    {
      id: "ytinsights", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Tendencias", "Creadores"],
      titular: "YouTube estrena YouTube Insights, un panel de tendencias y creadores pa’ marcas y agencias",
      corto: "YouTube Insights: tendencias y creadores en un panel",
      cuerpo: "YouTube lanzó YouTube Insights, una ampliación del Insights Finder de Google. Muestra las tendencias de la plataforma, los temas de conversación que van subiendo, los creadores emergentes y datos por sector y por marca. La IA de Google resume cada tendencia en texto, y se puede bajar hasta qué creadores lideran la conversación, su alcance y su interacción. También trae datos del contenido propio, como el cruce de audiencias, y perfiles demográficos y de intereses. Se está abriendo pa’ anunciantes y agencias que califiquen.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-launches-platform-insights-dashboard/876629/" }]
    },

    {
      id: "cibao", dep: "rd", peso: "principal", para: ["planning", "medios"],
      etiquetas: ["Economía regional", "PIB", "Cibao"], fecha: "8 dic 2026",
      titular: "El Cibao generó cerca del 80 % del crecimiento de 2025, y el Gran Santo Domingo casi no se movió",
      corto: "El Cibao generó cerca del 80 % del crecimiento de 2025",
      cuerpo: "Santo Domingo.— Según el informe sobre el PIB regional 2016-2025 del Ministerio de Hacienda y Economía, citado por Diario Libre, las cuatro regiones del Cibao crecieron 5.2 % en 2025, más del doble del promedio nacional de 2.1 %, y generaron cerca del 80 % de la expansión. El Cibao Noroeste creció 14.9 % y el Cibao Sur explicó 36.3 % del aumento, empujados por bares y restaurantes, minas, inmobiliarias y agro. La región Ozama (Distrito Nacional y provincia Santo Domingo) bajó de 3.4 % en 2024 a 0.3 % en 2025, por la caída de la construcción, y su peso en el PIB pasó de 41.1 % en 2016 a 39.6 %. El Cibao Sur ya tiene el PIB por habitante más alto: RD$882,000 al año.",
      cifras: [
        { v: "~80 %", t: "del crecimiento de 2025 lo generó el Cibao" },
        { v: "5.2 %", t: "crecimiento de las cuatro regiones del Cibao, contra 2.1 % nacional" },
        { v: "0.3 %", t: "crecimiento de la región Ozama en 2025" },
        { v: "RD$882,000", t: "PIB por habitante del Cibao Sur, el más alto del país" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Muchos planes de medios se arman como si el país fuera la capital. El dato dice que el dinero nuevo está en el Cibao, con bares, restaurantes e inmobiliarias al frente, y que el Cibao Sur tiene más ingreso por persona que Santo Domingo.",
      hacer: "Esta semana, saca el reparto por región del plan 2027 de tus clientes de consumo y servicios, compáralo con el dato del Cibao y propón mover una parte a medios regionales de Santiago, La Vega y el Noroeste.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/08/el-cibao-aporto-el-80--del-crecimiento-economico-2025/3742881" }]
    },
    {
      id: "banreservas85", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Campaña", "Banca", "Aniversario"], fecha: "7 dic 2026",
      titular: "Banreservas cumple 85 y lo celebra buscando 85 historias de superación, con RD$100,000 pa’ cada una",
      corto: "Banreservas lanza «Los 85 Invencibles»",
      cuerpo: "Santo Domingo.— El Banco de Reservas lanzó «Los 85 Invencibles», una campaña por su aniversario 85 que va a escoger 85 historias de superación y le dará RD$100,000 a cada protagonista. Las categorías son emprendimiento, vivienda, bancarización o reinserción financiera, estudios y sectores productivos. Pueden participar clientes y no clientes mayores de 18 años con cédula, vivan donde vivan, y se puede postular la historia de otra persona con su permiso. Las postulaciones van hasta el 26 de febrero de 2027 en banreservas.com/85invencibles.",
      cifras: [
        { v: "85", t: "historias que va a premiar" },
        { v: "RD$100,000", t: "para cada ganador" },
        { v: "26 feb 2027", t: "cierre de las postulaciones" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Igual que Dove con sus 70, Banreservas usa el aniversario pa’ hablar de la gente y no de sí mismo. Y la campaña va a producir 85 historias reales que alimentan las redes por meses.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391141/banreservas-lanza-campana-los-85-invencibles-para-premiar-historias-de-superacion/" }]
    },
    {
      id: "saludprecios", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["ONE", "Precios", "Salud"], fecha: "8 dic 2026",
      titular: "Los precios de los servicios de salud suben 22.18 % en un año, casi seis veces el promedio",
      corto: "Los servicios de salud suben 22.18 % en un año",
      cuerpo: "Santo Domingo.— Según el Índice de Precios del Productor del sector Servicios de la ONE, que sigue a unas 160 empresas, los precios de los servicios de salud subieron 22.18 % en el año hasta octubre, casi seis veces el promedio del sector servicios (3.81 %). El transporte aéreo subió 9.47 % y el terrestre 6.66 %. En cambio, las agencias de viajes y operadores turísticos bajaron 3.26 %, las actividades deportivas y recreativas 3.33 %, y el alojamiento acumula una caída de 7.67 % entre enero y octubre.",
      cifras: [
        { v: "22.18 %", t: "subida interanual de los precios de servicios de salud a octubre" },
        { v: "−7.67 %", t: "alojamiento, de enero a octubre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ clientes de seguros, clínicas y farmacias, el precio va a pesar en el mensaje de 2027. Pa’ hoteles, el precio a la baja es una señal de competencia fuerte.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/08/precios-de-los-servicios-de-salud-aumentan-2218--en-un-ano-en-rd/3740574" }]
    },
    {
      id: "canasta", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Banco Central", "Canasta", "Consumo"], fecha: "8 dic 2026",
      titular: "La canasta familiar pasa de RD$50,500 y cerraría el año con más de RD$2,000 de aumento",
      corto: "La canasta familiar pasa de RD$50,500",
      cuerpo: "Santo Domingo.— Con datos del Banco Central, Diario Libre reporta que la canasta familiar nacional costó en promedio RD$50,503.64 en noviembre, RD$248.60 más que en octubre y RD$2,365.30 más que en noviembre de 2025. Entre enero y noviembre subió RD$1,961.80, a un ritmo de RD$178.30 por mes, y podría cerrar el año con un aumento de unos RD$2,140. Casi 58 % de la subida del año se dio entre abril y octubre, cuando la inflación pasó de 5 %.",
      cifras: [
        { v: "RD$50,503.64", t: "costo promedio de la canasta familiar en noviembre" },
        { v: "RD$1,961.80", t: "aumento de enero a noviembre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La gente llega a la Navidad con la cuenta apretada. Los mensajes de valor y las promociones claras van a pegar más que el lujo.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/macroeconomia/2026/12/08/aumento-de-la-canasta-familiar-superaria-los-rd2000-en-2026/3742699" }]
    },
    {
      id: "luismiguel", dep: "rd", peso: "secundaria", para: ["medios", "planning"],
      etiquetas: ["Conciertos", "Entretenimiento", "Banca"], fecha: "7 dic 2026",
      titular: "Luis Miguel vende boletas desde el 14 de diciembre pa’ su concierto de octubre de 2027 en el Olímpico",
      corto: "Luis Miguel abre la preventa el 14 de diciembre",
      cuerpo: "Santo Domingo.— Luis Miguel cantará el 23 de octubre de 2027 en el Estadio Olímpico Félix Sánchez, con producción de ED Live y Fénix Entertainment. La preventa es el 14 y el 15 de diciembre, con 15 % de descuento pa’ tarjetas VISA de Banco BHD, Banco Caribe y Banco Popular, y la venta general arranca el 16 de diciembre, también con VISA, por Uepa Tickets. Se pueden comprar hasta ocho boletas por transacción. Los precios no se han dado a conocer.",
      cifras: [
        { v: "14 dic", t: "arranca la preventa" },
        { v: "15 %", t: "descuento con VISA de BHD, Caribe y Popular en la preventa" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una boleta de concierto como regalo de Navidad: los bancos con la preventa y las marcas que patrocinen tienen diez meses de conversación por delante.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/07/anuncian-fechas-de-ventas-de-boletas-para-concierto-de-luis-miguel/3742903" }]
    }
  ],

  pizarra: ["impresiones", "hinge", "pinterest2027", "siegeia", "pomelli", "cibao"],

  frases: [
    { dep: "medios", texto: "Desde enero, Amazon cuenta las impresiones cuando el anuncio aparece en pantalla, y espera 63 % menos. No es que rindió menos: es que se cuenta distinto.", uso: "para explicar los reportes de enero" },
    { dep: "data", texto: "Los enlaces de las respuestas de IA de Google reciben 17 % menos clics, pero el que llega desde un asistente de IA compra casi el doble.", uso: "para conversaciones de SEO y medición" },
    { dep: "planning", texto: "Pinterest dice que en 2027 la gente quiere escoger, no que el algoritmo escoja por ella. Las pijamadas de adultos suben 240 %.", uso: "para la presentación de tendencias 2027" },
    { dep: "rd", texto: "El Cibao generó cerca del 80 % del crecimiento de 2025, y la capital creció apenas 0.3 %. El plan no puede ser puro Santo Domingo.", uso: "para defender medios regionales" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Amazon y Google cambian el conteo de impresiones" },
      { id: "creatividad", texto: "Hinge y el «modo investigador»" },
      { id: "planning", texto: "Las 21 tendencias de Pinterest pa’ 2027" },
      { id: "data", texto: "Los clics de las respuestas de IA de Google" },
      { id: "content", texto: "Los videos gratis de Pomelli" },
      { id: "rd", texto: "Zoom a RD: el Cibao y el 80 % del crecimiento" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "impresiones", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "pinterest2027", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Enero es pa’ aterrizar las tendencias de Pinterest en el primer trimestre: la gente quiere planes fuera de la pantalla, como las pijamadas de adultos, con guardados +240 %."
    },
    data: {
      tipo: "secreto", nota: "siegeia", titulo: "Destapa el expediente",
      texto: "En 143 sitios, los enlaces de las respuestas de IA de Google recibieron [[17 % menos clics]] que los resultados normales, pero el tráfico de asistentes de IA convirtió [[1.96 veces]] más que el de Google orgánico."
    },
    content: {
      tipo: "prompt", nota: "pomelli", titulo: "Arma tu guion pa’ Pomelli",
      intro: "Voy a usar Pomelli de Google pa’ hacer un video promocional vertical con fotos de un negocio pequeño. Ayúdame con lo siguiente:",
      opciones: [
        "Dime qué fotos tomar y en qué orden pa’ que el video cuente una historia",
        "Escríbeme tres textos cortos en inglés pa’ las escenas, con el tono de la marca",
        "Dame una lista de lo que debo revisar antes de publicar: música, licencias y aviso de IA"
      ],
      cierre: "Señala qué partes de tu respuesta necesitan revisión humana antes de usarlas con el cliente."
    },
    rd: {
      tipo: "pregunta", nota: "cibao", titulo: "La pregunta del patio",
      p: "¿Qué parte del crecimiento económico de 2025 generó el Cibao, según el informe de PIB regional?",
      opciones: ["Cerca del 40 %", "Cerca del 80 %", "Cerca del 20 %"], correcta: 1,
      explicacion: "Las cuatro regiones del Cibao crecieron 5.2 % y generaron cerca del 80 % de la expansión, mientras la región Ozama creció apenas 0.3 %."
    }
  }
};
