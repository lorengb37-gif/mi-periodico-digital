/*
  El Pulso Publicitario · edición N.º 338 · 4 de diciembre de 2026
  ------------------------------------------------
  Estructura: la misma de ediciones/2026-09-11.js (plantilla).
*/
window.EDICION = {
  numero: 338,
  fechaISO: "2026-12-04",
  fecha: "Viernes 4 de diciembre 2026",
  fechaCorta: "4 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Cuando el regulador o el fisco se meten en la conversación, gana la agencia que ya tenía el plan B escrito y no la que lo improvisa.",
    largo: "Hoy la noticia la ponen los que ponen las reglas: Google apaga Shopping en Italia por una medida cautelar, Bruselas le dice a Meta que no frenó los anuncios estafa y, aquí en el patio, la DGII le recuerda a los creadores que el contenido pagado también se declara. Al mismo tiempo, el dinero se mueve: TikTok Shop vendió más de US$1,000 millones con creadores, BMW cambió de agencia y las marcas prueban microdramas por menos de lo que cuesta un spot. El consejo es sencillo: por cada canal que pesa en tu plan, ten escrito qué haces si mañana lo apagan o le cambian las reglas.",
    corto: "Por cada canal grande de tu plan, escribe hoy qué haces si mañana lo apagan. Un chin de previsión te salva la Navidad.",
    porDep: {
      medios: "Si un solo formato carga la mitad de tus ventas, ya tienes un riesgo. Ten listo a dónde mover ese dinero en 48 horas.",
      creatividad: "Un cambio de agencia en una marca grande es una señal: los clientes quieren social y lanzamientos en la misma mesa. Enséñale que tú los juntas.",
      planning: "Los asistentes de compra con IA se multiplican. Mete en el forecast que una parte del descubrimiento ya no pasa por tu buscador ni por tu web.",
      data: "Antes de prometer atribución exacta este trimestre, cuéntale al cliente qué señales se están perdiendo con la IA y cómo lo vas a compensar.",
      content: "Antes de pagar un post suelto, piensa en una serie corta: la Navidad es buen momento pa’ probar un piloto barato y medirlo.",
      rd: "Si trabajas con creadores dominicanos, pon en el contrato quién factura, quién declara y cómo se identifica la publicidad. Mejor hoy que en una auditoría."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google apaga Shopping ads en Italia desde el 16 de diciembre · Amazon DVA+ no revisa los anuncios que aloja el publisher" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "McCann gana la cuenta creativa global de BMW y sale Jung von Matt · Reese’s y Saatchi & Saatchi siembran una finca de arbolitos de mantequilla de maní" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "TikTok Shop sube más de 85 % en Black Friday y los creadores mueven más de US$1,000 millones · Los retailers corren a montar su propio asistente de compra con IA" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Bruselas acusa a Meta de no frenar los anuncios estafa y la multa podría llegar a 6 % · IAB: 78 % de los anunciantes ya no conecta bien el descubrimiento con la compra" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Las marcas usan la Navidad pa’ probar microdramas · GPTZero: 42 % de los posts de LinkedIn muestran señales de IA" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "La DGII y los creadores de contenido · La JCE abre plazos pa’ su reglamento biométrico · El Licey transmite en inglés con mujeres · Festival Presidente 11 y 12 de diciembre · Banreservas y las remesas · Noche Larga de Museos · RD crecería 4.6 %" }
  },

  notas: [
    {
      id: "shoppingitalia", dep: "medios", peso: "principal",
      etiquetas: ["Google Ads", "Shopping", "Europa"],
      titular: "Google apaga los anuncios de Shopping en Italia nueve días antes de Navidad",
      corto: "Google apaga Shopping en Italia el 16 de diciembre",
      cuerpo: "Google le escribió el 3 de diciembre a los anunciantes: a más tardar la mañana del miércoles 16 de diciembre, hora de Italia, quita de forma temporal los Shopping ads que ven los usuarios italianos en Google Search, imágenes y Google Lens. Entran los Shopping ads de comerciantes, los de servicios de comparación (CSS) y los anuncios de inventario local. Google lo atribuye a «una solicitud de medida cautelar» sobre Shopping ads, sin decir quién la pidió, y no da fecha de regreso. Los listados gratis, los anuncios de texto en Search, YouTube Shopping y Display siguen corriendo, y Google habla de una experiencia de Shopping renovada en el Espacio Económico Europeo en enero de 2027.",
      cifras: [
        { v: "16 dic", t: "fecha en que Google quita los Shopping ads para usuarios en Italia" },
        { v: "3 formatos", t: "Shopping de comerciantes, Shopping de CSS y anuncios de inventario local" },
        { v: "Ene 2027", t: "mes en que Google promete una experiencia de Shopping renovada en el EEE" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Es la prueba de que un formato que carga media temporada se puede apagar por una decisión legal en una semana. El que tiene clientes que venden a Europa necesita a dónde mover ese dinero de una vez, y todos deberíamos saber cuánto depende cada plan de un solo formato.",
      hacer: "Esta semana, saca de cada cliente de e-commerce qué parte de las ventas viene de Shopping o Performance Max y deja escrito a qué campañas pasaría ese dinero si el formato se apaga.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-to-halt-shopping-ads-in-italy-nine-days-before-christmas/" }]
    },
    {
      id: "dvaplus", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Programática", "Calidad"],
      titular: "Amazon DVA+ no revisa los anuncios que aloja el publisher, y solo te da impresiones y clics",
      corto: "DVA+ no revisa los anuncios del publisher",
      cuerpo: "Amazon actualizó el 2 de diciembre la página de ayuda de los anuncios alojados por el publisher en Google Ad Manager. En DVA+, el producto que reemplazó el nombre Amazon DSP para display, video y audio, estos anuncios corren solo en acuerdos programáticos garantizados con sitios de terceros. Amazon se salta su propia moderación y su escaneo de malware: la responsabilidad pasa al publisher. Además, no hay vista previa, no hay métricas de visibilidad ni de interacción con video, y el reporte junta todo en un solo anuncio por grupo.",
      cifras: [
        { v: "2", t: "métricas disponibles: impresiones y clics" },
        { v: "10 min", t: "lo que tarda el acuerdo en aparecer en DVA+; la señal de listo puede tardar hasta una hora" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si compras así, la calidad y la verificación las tienes que cuadrar tú con el publisher, porque Amazon no lo hace por ti.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazons-dva-skips-its-own-ad-review-when-publishers-host-the-ad/" }]
    },

    {
      id: "bmwmccann", dep: "creatividad", peso: "principal",
      etiquetas: ["Cuentas", "BMW", "McCann"],
      titular: "McCann se queda con el volante creativo de BMW en el mundo y sale Jung von Matt",
      corto: "McCann gana la cuenta creativa global de BMW",
      cuerpo: "Después de una revisión competitiva, McCann ganó la cuenta creativa global de BMW y sustituye a Jung von Matt. Según Alkisti Stolp, CEO de McCann Alemania, la agencia va a supervisar la comunicación global de la marca, desde los lanzamientos de producto hasta las campañas pensadas primero pa’ redes. Stolp y Till Eckel, cofundador de la agencia independiente Twentyrising, que ayudó en el pitch, serán los patrocinadores ejecutivos. McCann ya manejaba BMW Motorrad y BMW Financial Services.",
      cifras: [
        { v: "US$820M", t: "inversión global de BMW en medios en 2025" },
        { v: "3", t: "negocios de BMW con McCann: la marca global, Motorrad y Financial Services" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "El encargo junta lanzamientos y campañas de redes en una sola mesa, y McCann lo ganó con una independiente al lado. Los clientes grandes están pidiendo una idea que funcione igual en el comercial y en el feed.",
      hacer: "Antes del viernes, toma la campaña más grande de un cliente y arma en una página cómo vive esa idea como lanzamiento y como pieza de redes. Llévala a la próxima reunión.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/agencies/mccann-takes-the-wheel-as-bmws-global-creative-agency/" }]
    },
    {
      id: "reeses", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Navidad", "Saatchi & Saatchi"],
      titular: "Reese’s siembra una finca de arbolitos de mantequilla de maní pa’ la Navidad",
      corto: "Reese’s monta su finca de arbolitos",
      cuerpo: "Reese’s lanzó su campaña navideña alrededor de sus Peanut Butter Trees. Saatchi & Saatchi New York hizo la creatividad: dos piezas, «Oh Tiny Trees» y «Tree Farmer», en cortes de 6 y 15 segundos para TV lineal, streaming y redes pagas y orgánicas, más una serie episódica en redes que arrancó el 3 de diciembre. MiltonOne, la unidad de Publicis para Hershey, lleva los medios ganados, los creadores y una activación en Nueva York.",
      cifras: [
        { v: "70 %", t: "de los estadounidenses es más propenso a comprar dulces con formas navideñas (National Confectioners Association)" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un producto de temporada con su propio universo: la forma del dulce es la idea, y de ahí salen el spot, la serie y la activación.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/reeses-reimagines-christmas-traditions-with-peanut-butter-tree-farm/876208/" }]
    },

    {
      id: "tiktokshop", dep: "planning", peso: "principal",
      etiquetas: ["TikTok Shop", "Black Friday", "Creadores"],
      titular: "TikTok Shop sube más de 85 % en Black Friday y los creadores venden más de US$1,000 millones",
      corto: "TikTok Shop: creadores venden US$1,000M+",
      cuerpo: "TikTok reportó que las compras en TikTok Shop en EE. UU. subieron más de 85 % frente al año pasado entre Black Friday y Cyber Monday. Más de 10 millones de clientes compraron en esos cuatro días, las ventas en vivo crecieron más de 255 % y más de 2.5 millones de creadores participaron en las iniciativas de venta, con más de US$1,000 millones en ventas. Belleza, muebles, moda de hombre, bisutería y coleccionables fueron de lo que más se vendió.",
      cifras: [
        { v: "+85 %", t: "compras en TikTok Shop EE. UU. en Black Friday–Cyber Monday vs. 2025" },
        { v: "US$1,000M+", t: "en ventas movidas por más de 2.5 millones de creadores" },
        { v: "+255 %", t: "ventas en transmisiones en vivo" },
        { v: "10M+", t: "clientes en los cuatro días" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El comercio social ya no es una prueba: en la temporada más importante del año, los creadores y el en vivo empujaron ventas de verdad. Eso cambia cómo se reparte el presupuesto de fin de año entre medios, creadores y punto de venta.",
      hacer: "Esta semana, compara con cada cliente de retail cuánto de sus ventas de noviembre llegó por redes y creadores, y propón una prueba de venta en vivo pa’ la segunda quincena de diciembre.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-shop-drove-more-than-1b-in-early-holiday-sales-in-the-us/876379/" }]
    },
    {
      id: "asistentes", dep: "planning", peso: "secundaria",
      etiquetas: ["IA", "Retail", "Comercio"],
      titular: "Target, Walmart e Instacart corren a montar su propio asistente de compra con IA",
      corto: "Los retailers montan su propio asistente de IA",
      cuerpo: "Con ChatGPT, Gemini y los AI Overviews cambiando cómo se busca y se compra, los retailers lanzan asistentes propios: Ask Target (en beta desde octubre), Clementine de Instacart (que prueba productos patrocinados adentro), Sparky de Walmart, el AI Beauty de Sephora, Ask Magic Apron de Home Depot y Mylow de Lowe’s. Según el CEO de Target, Michael Fiddelke, quienes usan Ask Target compran a casi el doble de la tasa de los demás, aunque los volúmenes todavía son bajos. Forrester calcula que 1 de cada 20 consumidores pasará a comprar por IA conversacional.",
      cifras: [
        { v: "2x", t: "tasa de compra de quienes usan Ask Target, según su CEO" },
        { v: "5 %", t: "de los consumidores pasaría a comprar por IA conversacional (Forrester)" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El embudo se reparte entre muchos asistentes, y varios ya traen anuncios adentro: hay que planificar pa’ un descubrimiento que no pasa por la web de la marca.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/as-ai-shopping-assistants-multiply-retailers-race-to-take-back-the-purchase-funnel/" }]
    },

    {
      id: "metaestafas", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "Meta", "DSA"],
      titular: "Bruselas acusa a Meta de no frenar los anuncios estafa, y la multa podría llegar a 6 % de su facturación",
      corto: "Bruselas: Meta no frenó los anuncios estafa",
      cuerpo: "La Comisión Europea publicó el 3 de diciembre sus conclusiones preliminares: Meta habría violado la Ley de Servicios Digitales (DSA) porque no protegió a los usuarios de Facebook e Instagram de los anuncios estafa. Según la Comisión, Meta no evaluó bien la gravedad ni la probabilidad del riesgo, no tomó medidas suficientes contra las cuentas falsas que publican estos anuncios en volumen y sus herramientas para denunciarlos se quedan cortas. Todavía no hay decisión ni multa: Meta puede responder por escrito. Si se confirma, la multa puede llegar a 6 % de su facturación mundial, unos US$12,060 millones según el cálculo de PPC Land.",
      cifras: [
        { v: "6 %", t: "de la facturación mundial anual: la multa máxima bajo la DSA" },
        { v: "US$12,060M", t: "techo estimado por PPC Land con los ingresos de Meta de 2025" },
        { v: "947 días", t: "entre la apertura del caso (30 abr 2024) y las conclusiones preliminares" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Los anuncios estafa dejaron de ser un tema de soporte: ahora son un riesgo legal pa’ la plataforma y de reputación pa’ las marcas que aparecen al lado.",
        "Las suplantaciones de marca en temporada de compras son justo el tipo de anuncio que los reguladores tienen en la mira."
      ],
      hacer: "Esta semana, busca en la Biblioteca de Anuncios de Meta anuncios que usen el nombre o el logo de tus clientes, documenta los que encuentres y arma con el cliente un protocolo de denuncia pa’ diciembre.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/meta-faces-eu-fine-of-up-to-6-over-scam-ads-on-facebook-and-instagram/" }]
    },
    {
      id: "iabsenales", dep: "data", peso: "secundaria",
      etiquetas: ["Medición", "IAB", "Atribución"],
      titular: "IAB: 78 % de los anunciantes dice que los agentes de IA le borran el camino entre el descubrimiento y la compra",
      corto: "IAB: la IA borra el camino a la compra",
      cuerpo: "Un estudio del IAB hecho por Advertiser Perceptions, con 350 responsables de medición de marcas y agencias de EE. UU., encontró que 78 % ya no conecta bien la primera interacción con la compra por culpa del auge de los agentes. El 61 % dice que las plataformas de IA quitan o no comparten señales importantes del consumidor, y 39 % reporta pérdida de datos de búsqueda. Los canales que más ven en riesgo son la búsqueda pagada (56 %) y la orgánica (54 %).",
      cifras: [
        { v: "78 %", t: "no logra conectar la primera interacción con la compra" },
        { v: "61 %", t: "dice que las plataformas de IA quitan o no comparten señales" },
        { v: "56 %", t: "ve en riesgo la búsqueda pagada" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La atribución de 2027 va a tener huecos más grandes, sobre todo en search. Toca avisar al cliente antes de que lo note en el reporte.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/ai-agents-obscure-advertisers-view-into-customer-journey-data-report/876282/" }]
    },

    {
      id: "microdramas", dep: "content", peso: "principal",
      etiquetas: ["Creadores", "Formatos", "Navidad"],
      titular: "Las marcas usan la Navidad pa’ probar microdramas, y un piloto sale entre US$12,000 y US$15,000",
      corto: "Las marcas prueban microdramas en Navidad",
      cuerpo: "Digiday contó 13 marcas con microdramas esta Navidad. Crocs, Superdrug, Anthropologie y Bob Evans lanzaron sus propias series en lugar de spots tradicionales; Dove, Olipop, Breyers y Betty Crocker salen en una comedia romántica de la app Fetch. Anthropologie estrenó «The Holiday Party», una microcomedia de Pooja Tripathi, y la serie de ocho episodios de Sour Jacks con streamers pasó de 15 millones de vistas en un mes. YouTube y Meta añadieron herramientas de series a sus feeds de video corto desde el verano.",
      cifras: [
        { v: "US$12K–15K", t: "costo de un piloto de 5 a 7 episodios con talento y producción (Channelfore)" },
        { v: "13", t: "marcas con microdramas esta Navidad, según el conteo de Digiday" },
        { v: "15M+", t: "vistas de «Sour Jacks Showdown» en un mes" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El trato con creadores pasa del post patrocinado a la serie por encargo, y a veces la marca negocia la propiedad intelectual y la primera opción pa’ la segunda temporada. Es un formato barato pa’ probar en temporada y escalar si funciona.",
      hacer: "Esta semana, escribe con un creador aliado la sinopsis de una serie navideña de 5 episodios de un minuto pa’ un cliente, con presupuesto y la métrica que decide si hay segunda temporada.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/future-of-marketing-briefing-brands-are-using-christmas-to-pilot-microdramas/" }]
    },
    {
      id: "linkedinia", dep: "content", peso: "secundaria",
      etiquetas: ["LinkedIn", "IA", "Contenido"],
      titular: "GPTZero: 42 % de los posts de LinkedIn muestran señales de IA",
      corto: "42 % de los posts de LinkedIn huelen a IA",
      cuerpo: "Un reporte de GPTZero, que revisó 43 millones de publicaciones con su extensión de navegador, encontró señales de IA en 42 % de los posts de LinkedIn analizados entre junio y octubre, y en 25 % de los de Facebook. En todo el conjunto, el contenido hecho con IA pasó de cerca de 10 % en febrero a poco más de 19 % en octubre. Ojo con el método: la gente pasa más tiempo leyendo LinkedIn, y eso puede inflar la comparación.",
      cifras: [
        { v: "42 %", t: "de los posts de LinkedIn con señales de IA (jun–oct)" },
        { v: "43M", t: "publicaciones analizadas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si casi la mitad del feed suena igual, la voz propia de la marca y del ejecutivo vale más que nunca en LinkedIn.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/more-than-40-of-linkedin-posts-flagged-as-ai-generated/876372/" }]
    },

    {
      id: "creadoresdgii", dep: "rd", peso: "principal", para: ["content", "data", "medios"],
      etiquetas: ["Creadores", "DGII", "Impuestos"], fecha: "4 dic 2026",
      titular: "Ojo, creadores: pa’ la DGII, el que hace publicidad en redes es un profesional independiente y tiene que declarar",
      corto: "DGII: el creador que vende publicidad declara",
      cuerpo: "Santo Domingo.— La DGII considera que los influencers pueden ser profesionales independientes cuando sus servicios en redes tienen que ver con mercadeo y publicidad, y que quien tenga actividad económica gravada debe inscribirse en el RNC y declarar sus ingresos, costos y gastos en el IR-1. Si no lo hace, puede venir una fiscalización con revisión de cuentas y facturas, cobro de impuestos, multas y hasta un proceso penal si hay delito tributario. La DGII no cierra perfiles ni congela cuentas de redes de forma automática. El tema llega tras investigaciones sobre la promoción de apuestas: 12 plataformas promovidas en Instagram por al menos 15 figuras públicas.",
      cifras: [
        { v: "IR-1", t: "la declaración jurada anual donde el creador reporta ingresos, costos y gastos" },
        { v: "12", t: "plataformas de apuestas promovidas en Instagram por al menos 15 figuras públicas" },
        { v: "7", t: "operadores que aparecen como autorizados en el reporte" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La agencia que contrata creadores es parte de la cadena: si el pago no tiene factura ni retención, el riesgo también le toca a la marca. Y lo de las apuestas recuerda que no todo cliente que paga bien es buena compañía pa’ un creador.",
      hacer: "Esta semana, revisa los contratos con creadores y exige RNC, factura y la retención que aplique, más una cláusula que deje claro cómo se identifica el contenido pagado.",
      fuentes: [
        { nombre: "N Digital", url: "https://n.com.do/2026/12/04/eres-creador-de-contenido-en-rd-esto-puede-pasar-con-tus-cuentas-si-no-declaras-tus-ingresos-ante-la-dgii/" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/ojo-si-eres-creador-de-contenido-en-rd/" }
      ]
    },
    {
      id: "jcebiometria", dep: "rd", peso: "secundaria", para: ["data"],
      etiquetas: ["Privacidad", "JCE", "Biometría"], fecha: "3 dic 2026",
      titular: "Bancos, Indotel y Altice le piden cambios al reglamento biométrico de la JCE, y abren plazos hasta enero",
      corto: "La JCE abre plazos pa’ su reglamento biométrico",
      cuerpo: "En la audiencia pública del borrador de reglamento sobre datos biométricos, el Banco Central pidió revisar el delegado de protección de datos, la vigencia del consentimiento y los plazos de conservación; la Superintendencia de Bancos pidió evitar duplicidades con el régimen general y revisar los dos años de vigencia del consentimiento; Indotel pidió que se reconozcan sus facultades de validación y Altice que se precisen las de la JCE. El presidente de la JCE, Román Jáquez Liranzo, fijó un primer plazo del 7 al 11 de diciembre y un segundo del 14 de diciembre al 8 de enero de 2027.",
      cifras: [
        { v: "7–11 dic", t: "primer plazo de observaciones" },
        { v: "8 ene 2027", t: "cierre del segundo plazo" },
        { v: "72 horas", t: "máximo pa’ notificar incidentes de seguridad, según el borrador" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cualquier cliente que quiera validar identidad con rostro o huella va a tener que pasar por la plataforma de la JCE y no podrá armar su propia base con esos datos.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/politica/jce/2026/12/03/instituciones-sugieren-modificaciones-al-reglamento-sobre-datos/3739475" }]
    },
    {
      id: "liceyingles", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Béisbol", "Lidom", "YouTube"], fecha: "3 dic 2026",
      titular: "El Licey transmite su primer juego completo en inglés, y con un equipo de puras mujeres",
      corto: "El Licey transmite en inglés con mujeres",
      cuerpo: "Los Tigres del Licey transmitieron por su canal oficial de YouTube su primer juego entero en inglés, frente a las Águilas Cibaeñas, con un equipo solo de mujeres: Penélope Márquez en la narración y Paloma Almonte y Rosa Cuevas en los comentarios.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Un equipo de la Lidom abriendo su propio canal pa’ otra audiencia es inventario nuevo pa’ marcas que le hablan a la diáspora y al turista.",
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/licey-hace-historia-al-transmitir-en-ingles/" }
      ]
    },
    {
      id: "festivalpresidente", dep: "rd", peso: "secundaria", para: ["creatividad", "medios", "content"],
      etiquetas: ["Música", "Eventos", "CND"], fecha: "11 y 12 dic 2026",
      titular: "Festival Presidente 2026: Juan Luis Guerra y Calvin Harris el viernes, Katy Perry y Don Omar el sábado",
      corto: "Festival Presidente: Juan Luis Guerra y Katy Perry",
      cuerpo: "Santo Domingo.— Cervecería Nacional Dominicana y SD Concerts confirmaron el cartel del Festival Presidente, el 11 y 12 de diciembre en el Estadio Olímpico Félix Sánchez y sus alrededores, con dos tarimas y puertas abiertas desde las 2:00 p. m. El viernes encabezan Juan Luis Guerra y Calvin Harris, con Beéle, Danny Ocean, Milly Quezada y Elena Rose, entre otros. El sábado mandan Katy Perry y Don Omar, con Omar Courtz, Aria Vega y Yiyo Sarante.",
      cifras: [
        { v: "2 días", t: "viernes 11 y sábado 12 de diciembre" },
        { v: "2 tarimas", t: "en la mitad del Centro Olímpico Juan Pablo Duarte" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es el evento de marca más grande de la semana que viene: conversación en redes asegurada y una ciudad llena pa’ cualquier pieza de exterior o activación cerca del Olímpico.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/03/festival-presidente-2026-con-juan-luis-guerra-y-katy-perry/3739448" }
      ]
    },
    {
      id: "remesasbr", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Remesas", "Banca", "Diáspora"], fecha: "3 dic 2026",
      titular: "Banreservas pasa de US$2,000 millones en remesas y espera cerrar el año cerca de US$2,400 millones",
      corto: "Banreservas va por US$2,400M en remesas",
      cuerpo: "Banreservas recibió US$2,138 millones en remesas hasta noviembre y proyecta cerrar 2026 cerca de US$2,400 millones, 29.8 % más que en 2025, mientras el mercado nacional crece alrededor de 7.2 %. De enero a octubre tuvo 18.29 % de las remesas del país y en octubre pasó de 20 %. Proyecta 9.1 millones de transacciones este año, frente a 6.86 millones en 2025.",
      cifras: [
        { v: "US$2,400M", t: "remesas que Banreservas proyecta al cierre de 2026" },
        { v: "+29.8 %", t: "crecimiento proyectado vs. 2025" },
        { v: "9.1M", t: "transacciones de remesas proyectadas en 2026" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390831/banreservas-supera-los-us2000-millones-en-remesas-y-proyecta-cerrar-2026-cerca-de-us2400-millones/" }]
    },
    {
      id: "nochemuseos", dep: "rd", peso: "secundaria", para: ["content", "planning"],
      etiquetas: ["Cultura", "Navidad", "Agenda"], fecha: "4–6 dic 2026",
      titular: "Noche Larga de Museos en versión navideña: nueve museos gratis este fin de semana",
      corto: "Nueve museos gratis este fin de semana",
      cuerpo: "Del viernes 4 al domingo 6 de diciembre, nueve museos abren gratis en la versión navideña de la Noche Larga de Museos: en la Ciudad Colonial (Atarazanas Reales, Alcázar de Colón y Fortaleza de Santo Domingo) de 10:00 a. m. a 10:00 p. m., y en la Plaza de la Cultura, el Faro a Colón, Santiago, Tamboril, Moca y Puerto Plata hasta las 9:00 p. m.",
      cifras: [{ v: "9", t: "museos con entrada gratis del 4 al 6 de diciembre" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Plan familiar y gratis pa’ el fin de semana: buen gancho de contenido pa’ marcas de turismo interno, transporte y comida.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/04/buscas-planes-para-este-fin-de-semana-nueve-museos-ofreceran-entrada-gratuita/" }]
    },
    {
      id: "crecimiento46", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Economía", "BHD", "Proyecciones"], fecha: "3 dic 2026",
      titular: "Molina Achécar: 2026 fue un año de incertidumbre como el 2020, pero RD crecerá entre 4.6 % y 4.7 %",
      corto: "RD crecería entre 4.6 % y 4.7 % en 2026",
      cuerpo: "Luis Molina Achécar, presidente del Centro Financiero BHD, dijo en un almuerzo navideño que 2026 fue «un año de incertidumbre» comparable solo con 2020, pero que la economía dominicana cerraría con un crecimiento de 4.6 % a 4.7 %. La inflación pasó el techo de 5 % del Banco Central, aunque él espera que no lo supere al cierre del año.",
      cifras: [
        { v: "4.6–4.7 %", t: "crecimiento esperado de la economía en 2026" },
        { v: "5 %", t: "techo de inflación del Banco Central, que se rebasó este año" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390860/molina-achecar-2026-fue-un-ano-de-incertidumbre-solo-comparable-con-2020-pero-rd-crecera-4-6/" }]
    }
  ],

  pizarra: ["shoppingitalia", "bmwmccann", "tiktokshop", "metaestafas", "microdramas", "creadoresdgii"],

  frases: [
    { dep: "medios", texto: "Google va a apagar Shopping en Italia nueve días antes de Navidad: ningún formato es tan seguro como pa’ no tener plan B.", uso: "para conversaciones de riesgo y diversificación de medios" },
    { dep: "planning", texto: "En TikTok Shop, más de 2.5 millones de creadores movieron más de US$1,000 millones en un solo fin de semana largo.", uso: "para conversaciones de comercio social" },
    { dep: "data", texto: "El 78 % de los anunciantes dice que la IA le está borrando el camino entre el descubrimiento y la compra.", uso: "para conversaciones de atribución" },
    { dep: "content", texto: "Un piloto de microdrama de cinco a siete episodios cuesta entre US$12,000 y US$15,000, menos que muchos spots.", uso: "para proponer series con creadores" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Google apaga Shopping en Italia" },
      { id: "creatividad", texto: "McCann gana BMW" },
      { id: "planning", texto: "El fin de semana de TikTok Shop" },
      { id: "data", texto: "Bruselas contra los anuncios estafa de Meta" },
      { id: "content", texto: "Los microdramas de Navidad" },
      { id: "rd", texto: "Zoom a RD: la DGII y los creadores" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "shoppingitalia", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "tiktokshop", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "La segunda quincena de diciembre es pa’ vender en vivo: en Black Friday, las ventas en vivo de TikTok Shop subieron más de 255 % y los creadores movieron más de US$1,000 millones."
    },
    data: {
      tipo: "secreto", nota: "metaestafas", titulo: "Destapa el expediente",
      texto: "Bruselas dice que Meta no protegió a sus usuarios de los anuncios estafa. Si se confirma, la multa puede llegar a [[6 % de su facturación mundial]], unos [[US$12,060 millones]] según PPC Land."
    },
    rd: {
      tipo: "pregunta", nota: "festivalpresidente", titulo: "La pregunta del patio",
      p: "¿Quién encabeza el sábado 12 del Festival Presidente junto a Don Omar?",
      opciones: ["Calvin Harris", "Katy Perry", "Juan Luis Guerra"], correcta: 1,
      explicacion: "Katy Perry y Don Omar mandan el sábado; Juan Luis Guerra y Calvin Harris abren el viernes 11 en el Estadio Olímpico."
    }
  }
};
