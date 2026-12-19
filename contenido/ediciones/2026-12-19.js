/*
  El Pulso Publicitario · edición N.º 353 · 19 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 353,
  fechaISO: "2026-12-19",
  fecha: "Sábado 19 de diciembre 2026",
  fechaCorta: "19 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El cliente ya puede hacer solo lo que antes nos pagaba. Lo que nos queda es lo que una herramienta no sabe: contexto, criterio y calle.",
    largo: "Hoy la semana cierra con un mensaje claro. OpenAI lanzó ChatGPT for Marketing pa’ que el departamento de mercadeo haga briefs, planes y piezas desde un mismo lugar. Aquí en el patio, el ministro de Turismo dijo que su gestión eliminó los contratos con agencias publicitarias y contrata directo por las oficinas de promoción. Y Robert Half dice que 65 % de los empleadores de mercadeo paga más por destrezas de IA. Na’ de eso es pa’ asustarse: es pa’ moverse. La agencia que sigue en la mesa es la que trae lo que la herramienta no tiene: el dato local, el criterio y la idea que suena a aquí.",
    corto: "Esta semana, escoge un cliente y escribe en una página qué le das tú que ChatGPT for Marketing no le puede dar.",
    porDep: {
      medios: "Omnicom cerró el año con US$7,400 millones de ventaja. Si tu cliente está en un holding grande, pregunta qué le toca de esa escala.",
      creatividad: "Target le habla distinto al que compra tarde. Haz una pieza pa’l cliente que deja los regalos pa’ última hora.",
      planning: "Según WARC, más de la mitad del dinero nuevo de publicidad en 2026 se fue a redes. Revisa si el plan 2027 de tu cliente refleja eso.",
      data: "Desde el 1 de enero, California pide etiqueta pa’ las personas hechas con IA en anuncios. Haz la lista de piezas con caras sintéticas.",
      content: "Antes de conectar ChatGPT a las cuentas del cliente, revisa en qué plan está: en Plus y Pro el contenido puede usarse pa’ entrenar.",
      rd: "Turismo ya no contrata agencias publicitarias pa’ promover el país. Si tu cliente vive del turismo, ofrécele lo que Mitur no le va a hacer."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "COMvergence: Omnicom Media cierra 2026 con US$76,900 millones en billings · Jounce: casi un tercio de las pujas programáticas no llega al estándar del comprador" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Target le hace una «academia» al que compra los regalos tarde · Kraft Mac & Cheese regala su polvo de queso pa’ ponérselo a las palomitas" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "WARC: la publicidad mundial sube 12.5 % en 2026 y las redes se llevan más de la mitad del dinero nuevo · Robert Half: el mercadeo paga más por IA" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Amazon Ads se prepara pa’ la ley de California sobre personas hechas con IA · Microsoft destapa redes de videos políticos con IA que buscan dinero de anuncios" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "OpenAI lanza ChatGPT for Marketing, conectado a casi 50 herramientas" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Collado: Turismo eliminó los contratos con agencias publicitarias · la DGII vigila el «fronteo» en redes · 37 % de los empleos, expuesto a la IA · Zeekr llega en 2027 · los dominicanos ausentes llegan con merengue" }
  },

  notas: [
    {
      id: "omnicom-billings", dep: "medios", peso: "principal",
      etiquetas: ["Holdings", "COMvergence", "Omnicom"],
      titular: "Omnicom Media cierra 2026 como el grupo de medios más grande del mundo, con US$7,400 millones de ventaja",
      corto: "Omnicom Media, el más grande de 2026",
      cuerpo: "Según el análisis preliminar de 2026 de la firma independiente COMvergence, citado por Omnicom en un comunicado del 15 de diciembre, Omnicom Media terminaría el año con US$76,900 millones en billings globales, US$7,400 millones por encima del segundo grupo. OMD sería la red de agencias más grande del mundo, con US$26,400 millones. En negocios nuevos, el grupo ganó y retuvo más de US$11,000 millones este año y encabezaría el ranking de COMvergence con US$7,000 millones netos. Entre las cuentas ganadas en el cuarto trimestre están los medios de Coca-Cola en Norteamérica, Lufthansa, Lavazza, Polestar, Lidl en EMEA y L’Oréal en DACH. Son proyecciones: el ranking final sale en 2027.",
      cifras: [
        { v: "US$76,900M", t: "en billings globales proyectados pa’ Omnicom Media en 2026" },
        { v: "US$7,400M", t: "de ventaja sobre el segundo grupo" },
        { v: "US$26,400M", t: "de OMD, la red de agencias más grande" },
        { v: "US$7,000M", t: "netos en negocios nuevos, primero en el ranking" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Con la compra de IPG ya digerida, Omnicom concentra un volumen que pesa en cada negociación con plataformas y medios. Muchas marcas que se manejan en RD tienen su cuenta regional en uno de estos holdings, y esa escala puede traducirse en tarifas, datos o herramientas que el equipo local debería estar aprovechando.",
      hacer: "Esta semana, hacer la lista de clientes atados a un holding global y preguntarle a cada contacto regional qué condiciones de 2027 bajan al mercado dominicano.",
      fuentes: [
        { nombre: "PR Newswire vía Finviz", url: "https://finviz.com/news/433863/new-comvergence-report-projects-omnicom-media-will-top-2026-global-media-group-ranking-with-close-to-77-billion-in-billings-leading-its-nearest-competitor-by-74-billion" },
        { nombre: "MediaPost", url: "https://mediapost.com/publications/article/420116/report-ipg-fortified-omnicom-takes-2026-billings.html" }
      ]
    },
    {
      id: "jounce-spo", dep: "medios", peso: "secundaria",
      etiquetas: ["Programática", "Supply path", "Jounce"],
      titular: "Casi un tercio de las pujas programáticas no llega a lo que el comprador quiere, según Jounce",
      corto: "Un tercio de las pujas, por debajo del estándar",
      cuerpo: "El reporte de diciembre de Jounce Media sobre rutas de suministro, reseñado por Digiday, encontró que casi un tercio de las solicitudes de puja que van de los exchanges a los DSP no cumple con lo que prefieren los compradores: 13.5 % viene de cadenas que fallan el mínimo y 17.8 % pasa por una reventa de un salto. Más de 90 % de los encuestados prefiere la ruta directa cuando tiene una opción equivalente. La reventa está en 35 % de las subastas de display y en 22 % de las de video. Havas Media Network, por su lado, bajó de más de 40 SSP a cinco y armó acuerdos directos con unos 200 publishers.",
      cifras: [
        { v: "13.5 %", t: "de las solicitudes de puja vienen de cadenas que fallan el mínimo del comprador" },
        { v: "35 %", t: "de las subastas de display son de reventa" },
        { v: "40 → 5", t: "SSP en el roster de Havas Media Network" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cada salto de más en la cadena es un chin de presupuesto que no llega al medio. Recortar SSP y buscar la ruta directa ya no es manía de los grandes: es lo que está pidiendo el mercado.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/programmatics-supply-chain-falls-short-of-buyers-demands-as-agencies-seek-to-tighten-control/" }]
    },

    {
      id: "target-giftology", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Target", "Navidad"],
      titular: "Target le monta una academia al que deja los regalos pa’ última hora",
      corto: "Target le habla al que compra tarde",
      cuerpo: "Target extendió su campaña navideña «Academy of Giftology» pa’ alcanzar a los que compran los regalos a última hora. El spot principal, de 30 segundos, salió el 13 de diciembre y tiene a Pat Regan, guionista de «Hacks», como un consejero escolar que ayuda a la gente a encontrar regalos sin tiempo. Lo dirigió Lucia Aniello, cocreadora de «Hacks», con D’Arcy Carden en el elenco. Mythology ayudó con el concepto general y Day One Agency con el contenido social de creadores. La campaña arrancó a principios de noviembre con piezas pa’ padres y pa’ los que dicen que no quieren na’. El vicepresidente de creatividad de Target dijo que lo que piensa el cliente en noviembre «es muy diferente» a lo de diciembre.",
      cifras: [
        { v: "30 s", t: "el spot del rezagado, estrenado el 13 de diciembre" },
        { v: "60 %", t: "de los consumidores encuestados dice que regalar con intención lo llena emocionalmente" },
        { v: "+5.6 %", t: "de ventas comparables de Target en el tercer trimestre" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La misma campaña puede tener capítulos por momento de compra. El que compra en noviembre planifica; el que compra el 23 de diciembre necesita que le resuelvan. Target cambió el tono sin cambiar la plataforma.",
      hacer: "Antes del lunes, escribir con un cliente de retail un copy pa’l que compra tarde, con horario, entrega o tarjeta de regalo, y subirlo en redes del 21 al 24.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/how-target-is-tailoring-its-holiday-ads-to-reach-last-minute-shoppers/886280/" }]
    },
    {
      id: "kraft-polvo", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Activación", "Kraft Mac & Cheese", "Cine"],
      titular: "Kraft Mac & Cheese saca su polvo de queso de la caja y lo manda pa’ las palomitas del cine",
      corto: "Kraft regala su polvo de queso pa’ las palomitas",
      cuerpo: "Kraft Mac & Cheese abrió el viernes 18 de diciembre un sorteo nacional en EE. UU. de paquetes edición limitada de su polvo de queso naranja, presentado como el mejor acompañante pa’ las palomitas. Los ganadores, escogidos al azar, también reciben la caja azul. La marca amarró la promoción al estreno de una película en cines, sin decir cuál en la nota de Food Network. En Canadá, KD repartió el polvo gratis en cines Cineplex del 18 al 20 de diciembre.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Un ingrediente que la gente ya conoce, sacado de su contexto, se vuelve noticia sin producto nuevo. Pa’ creatividad es recordatorio de que a veces la idea está en cómo se usa lo que ya está en la mesa.",
      fuentes: [
        { nombre: "Food Network", url: "https://www.foodnetwork.com/fn-dish/news/kraft-mac-and-cheese-popcorn-powder" },
        { nombre: "MobileSyrup", url: "https://mobilesyrup.com/2026/12/15/cineplex-is-teaming-up-with-kraft-dinner-for-dunesday-weekend" }
      ]
    },

    {
      id: "warc-social", dep: "planning", peso: "principal",
      etiquetas: ["Forecast", "WARC", "Redes"],
      titular: "WARC: la publicidad mundial sube 12.5 % en 2026, y las redes se llevan más de la mitad del dinero nuevo",
      corto: "WARC: las redes se llevan la mitad del dinero nuevo",
      cuerpo: "El pronóstico de WARC Media del 14 de diciembre pone la inversión publicitaria mundial de 2026 en US$1.35 billones, 12.5 % más que el año anterior. Las redes sociales suben 23.9 % hasta US$403,500 millones, y el video social crece 30.6 %. Según el cálculo de PPC Land, las redes capturan cerca de US$78,000 millones de los aproximadamente US$150,000 millones que crece el mercado. Pa’ 2027, WARC bajó su proyección a 7.9 % (US$1.46 billones), con redes creciendo 15 %. Viajes y transporte sube 25.8 % en 2026, con su gasto en redes subiendo 51 %. Entre los riesgos, WARC menciona un choque energético en el Medio Oriente y una posible corrección en la inversión en IA.",
      cifras: [
        { v: "+12.5 %", t: "de inversión publicitaria mundial en 2026, hasta US$1.35 billones" },
        { v: "US$403,500M", t: "en redes sociales en 2026, 23.9 % más" },
        { v: "+7.9 %", t: "de crecimiento proyectado pa’ 2027, por debajo del 8.4 % de octubre" },
        { v: "+51 %", t: "del gasto en redes de la categoría viajes y transporte" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Si más de la mitad del crecimiento se va a redes, el plan que todavía trata lo social como complemento se está quedando atrás. Y con 2027 creciendo menos, cada peso va a tener que justificarse mejor. Pa’ turismo, la categoría que más dispara en social, el dato es oro.",
      hacer: "Esta semana, poner al lado del plan 2027 de cada cliente su porcentaje en redes y compararlo con el crecimiento de 23.9 % que reporta WARC.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/half-the-ad-markets-new-money-goes-to-social-media-warc-figures-show/" },
        { nombre: "WARC", url: "https://www.warc.com/en/article/global-ad-spend-forecast-q-4-2026-7f3e9fa570ed47a7b5ac01c9374337fc" }
      ]
    },
    {
      id: "robert-half", dep: "planning", peso: "secundaria",
      etiquetas: ["Talento", "Salarios", "IA"],
      titular: "El mercadeo paga más por saber de IA: 65 % de los empleadores ofrece un premio",
      corto: "65 % paga más por destrezas de IA",
      cuerpo: "La guía salarial 2027 de Robert Half, reseñada por Marketing Dive el 18 de diciembre, dice que 65 % de los empleadores de mercadeo y creatividad paga más por destrezas de IA y 38 % pagaría más por IA que por otras destrezas técnicas. Los salarios del área subirían 1.8 % en 2027, pero los que más suben son los especialistas en automatización de mercadeo (3.9 %), los de analítica (3.5 %) y los gerentes de mercadeo digital (3 %). Robert Half también advierte que hay menos pasantías pagadas y que eso puede dejar a las empresas sin talento en cinco a diez años.",
      cifras: [
        { v: "65 %", t: "de los empleadores de mercadeo paga más por destrezas de IA" },
        { v: "+3.9 %", t: "de salario pa’ especialistas en automatización de mercadeo en 2027" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El talento que sabe automatizar y analizar ya cuesta más afuera, y esa presión llega al patio. Pa’ planificar 2027 hay que contar con formar gente propia, no solo con contratarla.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/marketing-salaries-reflect-ai-premium-what-the-numbers-say/886288/" }]
    },

    {
      id: "amazon-etiqueta-ia", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "IA", "Amazon Ads"],
      titular: "Amazon Ads se pone al día con California: los anuncios con personas hechas con IA llevan etiqueta desde el 1 de enero",
      corto: "Amazon: etiqueta pa’ personas hechas con IA",
      cuerpo: "Amazon Ads reescribió el 17 de diciembre su página de ayuda sobre personas generadas con IA en anuncios pa’ cubrir, además de Nueva York, la ley SB 1050 de California, que entra en vigor el 1 de enero de 2027 con multas de hasta US$2,500 por violación. La casilla al subir piezas ahora dice que el material incluye una persona o voz ficticia hecha con IA que el cliente podría creer real. Si la pieza se hizo con las herramientas de IA de Amazon, Amazon la detecta y pone el aviso; si se hizo afuera, el anunciante la declara; y si es creatividad servida por terceros, el aviso tiene que ir dentro del anuncio. La ley de Nueva York, vigente desde junio, multa con US$1,000 la primera vez y US$5,000 las siguientes.",
      cifras: [
        { v: "1 ene 2027", t: "entra en vigor la SB 1050 de California" },
        { v: "US$2,500", t: "de multa máxima por violación en California" },
        { v: "US$5,000", t: "por cada violación repetida en Nueva York" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Si la agencia produce con caras o voces sintéticas pa’ clientes que pautan en EE. UU., la responsabilidad depende de por dónde sube la pieza. Sin un inventario de qué tiene IA y qué no, el riesgo cae en la marca, y después en la agencia.",
      hacer: "Antes del 31 de diciembre, marcar en el archivo de cada cliente que paute en EE. UU. las piezas con personas o voces hechas con IA y decidir dónde va el aviso.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/amazon-ads-with-ai-made-people-need-a-california-label-from-january-1/" },
        { nombre: "Amazon Ads", url: "https://advertising.amazon.com/help/GZZX6RJVMWBVBB6W" }
      ]
    },
    {
      id: "microsoft-granjas", dep: "data", peso: "secundaria",
      etiquetas: ["Seguridad de marca", "IA", "Microsoft"],
      titular: "Microsoft destapa redes de videos políticos hechos con IA que persiguen el dinero de los anuncios",
      corto: "Microsoft: videos con IA tras el dinero de anuncios",
      cuerpo: "El Microsoft Threat Analysis Center publicó el 17 de diciembre un informe sobre cómo la IA cambia las operaciones de influencia extranjera. Describe redes de personas y grupos pequeños que producen videos políticos y noticias fabricadas pa’ ganar vistas, seguidores e ingresos de anuncios. Uno de los casos, que Microsoft llama Storm-3260, operaba más de 50 cuentas de YouTube con más de 7 millones de seguidores combinados. Microsoft no reveló cuánto dinero ganaron ni con qué redes de anuncios.",
      cifras: [
        { v: "50+", t: "cuentas de YouTube en la red Storm-3260" },
        { v: "7M+", t: "seguidores combinados de esas cuentas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si estas redes viven de anuncios, alguna marca las está pagando sin saberlo. Revisar listas de exclusión y reportes de ubicación es parte del trabajo de data, no un extra.",
      fuentes: [
        { nombre: "Microsoft On the Issues", url: "https://blogs.microsoft.com/on-the-issues/2026/12/17/when-propaganda-becomes-entertainment-how-ai-is-changing-foreign-influence-operations/" },
        { nombre: "PPC Land", url: "https://ppc.land/microsoft-ai-political-video-network-with-7m-followers-chased-ad-money/" }
      ]
    },

    {
      id: "chatgpt-marketing", dep: "content", peso: "principal",
      etiquetas: ["IA", "OpenAI", "Herramientas"],
      titular: "OpenAI se mete en el departamento de mercadeo con ChatGPT for Marketing",
      corto: "Llega ChatGPT for Marketing",
      cuerpo: "OpenAI lanzó ChatGPT for Marketing, un espacio de trabajo donde el equipo sube las guías de marca, plantillas, definiciones de audiencia y trabajos anteriores. Con eso, ChatGPT ayuda con investigación de mercado, briefs con audiencia y mensaje, planificación de canales y piezas editables. Se conecta con casi 50 herramientas, entre ellas Adobe, Canva, Figma, HubSpot, Salesforce, Shopify y Mailchimp. Está en los planes Plus, Pro, Business, Enterprise y Edu, no en Go ni en el gratis. OpenAI no entrena con datos de Business o Enterprise por defecto, pero en Plus y Pro el contenido, incluido el de apps conectadas, puede usarse si el usuario no lo desactiva. Una ejecutiva de Taboola dijo que montar una campaña bajó de una o dos horas a menos de diez minutos.",
      cifras: [
        { v: "~50", t: "herramientas conectadas, de Adobe y Canva a HubSpot y Shopify" },
        { v: "<10 min", t: "pa’ montar una campaña en Taboola, antes de una a dos horas" },
        { v: "5 planes", t: "Plus, Pro, Business, Enterprise y Edu; fuera Go y el gratis" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El cliente va a poder sacar su propio brief y sus piezas base sin llamar a la agencia. El valor de content se mueve a lo que la herramienta no sabe: la conversación local, el criterio y la ejecución en cada red. Y ojo con los datos del cliente según el plan.",
      hacer: "Esta semana, probar ChatGPT for Marketing con la guía de marca de un cliente en cuenta Business, comparar su brief con el del equipo y anotar qué le faltó.",
      fuentes: [
        { nombre: "Adweek", url: "https://www.adweek.com/media/with-chatgpt-for-marketing-openai-makes-a-direct-play-for-the-marketing-department/" },
        { nombre: "PPC Land", url: "https://ppc.land/openai-takes-chatgpt-into-marketing-as-anthropic-exposes-390-army-job-ads/" }
      ]
    },

    {
      id: "collado-agencias", dep: "rd", peso: "principal", para: ["medios", "planning", "creatividad"],
      etiquetas: ["Turismo", "Mitur", "Agencias"], fecha: "17 dic 2026 · Nueva York",
      titular: "Collado dice que Turismo eliminó los contratos con agencias publicitarias y contrata directo",
      corto: "Mitur ya no contrata agencias publicitarias",
      cuerpo: "Nueva York.— En su encuentro con la prensa dominicana, el ministro de Turismo, David Collado, dijo que su administración eliminó los contratos con agencias publicitarias pa’ hacer las contrataciones directamente a través de las oficinas de promoción turística en distintos países. Afirmó que ha hecho 124 presentaciones internacionales o roadshows y defendió institucionalizar la promoción con un comité público-privado de marketing, cuya conversión en fideicomiso se está evaluando. También adelantó que en el verano de 2027 abrirían los primeros hoteles de Pedernales, y el presidente de Arajet, Víctor Pacheco, anunció tres vuelos adicionales pa’l próximo año, sin decir a qué ciudades.",
      cifras: [
        { v: "124", t: "presentaciones internacionales o roadshows en la gestión de Collado" },
        { v: "3", t: "vuelos nuevos de Arajet anunciados pa’ 2027" },
        { v: "Verano 2027", t: "apertura prevista de los primeros hoteles de Pedernales" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El anunciante más visible del país dice que compra sin agencia. Pa’ las agencias dominicanas eso cambia la conversación con el sector turismo: el valor no está en intermediar la compra, sino en lo que el cliente no puede hacer solo. Y el comité público-privado de marketing es una mesa que vale la pena seguir de cerca.",
      hacer: "Esta semana, preparar pa’ un cliente de hotelería o aerolínea una propuesta corta que se monte sobre las rutas nuevas de 2027, con lo que Mitur no le va a hacer: su marca, su data y su venta.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/economia/20261217/david-collado-anuncia-nuevas-conexiones-aereas-proyecta-expansion-sector-turistico-2027_934113.html" }]
    },
    {
      id: "dgii-fronteo", dep: "rd", peso: "secundaria", para: ["content", "data"],
      etiquetas: ["Redes", "DGII", "Regulación"], fecha: "17 dic 2026",
      titular: "Ojo con el «fronteo»: la DGII tiene gente mirando las redes",
      corto: "La DGII vigila el «fronteo» en redes",
      cuerpo: "El director general de Impuestos Internos, Pedro Urrutia, dijo en el programa radial «Esto No Tiene Nombre» que la DGII tiene un departamento que monitorea las redes sociales y las publicaciones de jóvenes que presumen dinero o bienes, ante posibles sospechas de lavado. Aclaró que muchas veces ese contenido no refleja la realidad de quien lo publica, pero que puede traer consecuencias si el estilo de vida no cuadra con lo declarado. Urrutia aprovechó pa’ invitar a los jóvenes a formalizar su actividad económica.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ content y data es un aviso doble: el lujo de mentira en redes tiene lectura fiscal, y los creadores que contratan las marcas también están en el radar. La debida diligencia con influencers ya no es solo de reputación.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/economia/20261217/dgii-advierte-fronteo-redes-sociales-levantar-sospechas-lavado-dinero_934153.html" }]
    },
    {
      id: "ia-empleo-rd", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["IA", "Empleo", "Datos"], fecha: "19 dic 2026",
      titular: "El 37 % de los empleos dominicanos está expuesto a la IA generativa, cinco puntos más que la región",
      corto: "37 % de los empleos en RD, expuesto a la IA",
      cuerpo: "Un reportaje de Diario Libre recoge estimaciones del Banco Mundial y la OIT: 37 % de los empleos en República Dominicana está expuesto a la IA generativa, cinco puntos por encima del promedio regional. De ese total, 4 % tiene potencial de automatización, 15 % podría ganar productividad y en 18 % el impacto es incierto. Los centros de contacto daban 37,218 empleos directos en zonas francas al cierre de 2025, y entre abril y junio de 2026 el país registró 14,203 empleados de oficina menos que un año antes.",
      cifras: [
        { v: "37 %", t: "de los empleos en RD expuesto a la IA generativa" },
        { v: "37,218", t: "empleos directos en centros de contacto de zonas francas en 2025" },
        { v: "−14,203", t: "empleados de oficina entre abril y junio de 2026, interanual" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ planning es contexto de consumidor: hay segmentos con trabajo en transición, y eso mueve cómo y en qué gastan. Pa’ data, el dato es base pa’ cualquier conversación de IA con el cliente.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/empleo/2026/12/19/como-la-inteligencia-artificial-cambiara-el-empleo-en-rd/3753625" }]
    },
    {
      id: "zeekr-rd", dep: "rd", peso: "secundaria", para: ["creatividad", "medios", "planning"],
      etiquetas: ["Lanzamiento", "Autos eléctricos", "Viamar"], fecha: "18 dic 2026",
      titular: "Zeekr llega en 2027 con cuatro eléctricos de la mano de Viamar",
      corto: "Zeekr llega a RD en 2027",
      cuerpo: "La marca china de vehículos eléctricos Zeekr, del grupo Geely, empezará a vender en República Dominicana en el primer semestre de 2027 con cuatro modelos, y después sumará dos híbridos enchufables. Grupo Viamar, su distribuidor, presentó los vehículos en el Autódromo Las Américas y abrirá una sala exclusiva en Naco. No se informaron precios. Entre 2021 y 2025, el país importó 9,689 eléctricos y 14,270 híbridos, según Aduanas; en 2025 el valor de los eléctricos importados cayó 34 % y el de los híbridos subió 54.7 %.",
      cifras: [
        { v: "4", t: "modelos eléctricos en la oferta inicial" },
        { v: "+54.7 %", t: "en el valor de híbridos importados en 2025" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un lanzamiento de categoría con el mercado de eléctricos frenado y los híbridos subiendo: ahí hay trabajo de posicionamiento, de medios y de lectura de consumidor pa’l primer semestre.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/18/zeekr-llegara-a-republica-dominicana-en-2027-con-cuatro-modelos/3753476" }]
    },
    {
      id: "ausentes-aila", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Diáspora", "Navidad", "Temporada"], fecha: "18 dic 2026",
      titular: "Con merengue y panderines: los dominicanos ausentes llegan pa’ la Navidad",
      corto: "Los dominicanos ausentes llegan con merengue",
      cuerpo: "Cientos de dominicanos residentes en el extranjero fueron recibidos el viernes en el Aeropuerto Internacional de Las Américas con merengue, bachata, obsequios y panderines, en la celebración del Día del Dominicano Ausente y la temporada navideña. La organizó el Departamento Aeroportuario con el Ministerio de Relaciones Exteriores, y la música estuvo a cargo de la orquesta de Jandy Ventura.",
      tocaTitulo: "¿Y eso qué?",
      toca: "La diáspora ya está aterrizando, y con ella el consumo de fin de año. Aeropuertos, carreteras y radio son puntos de contacto de estas dos semanas.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20261218/musica-merengue-alegria-reciben-miles-dominicanos-ausentes-americas_934268.html" }]
    }
  ],

  pizarra: ["omnicom-billings", "target-giftology", "warc-social", "amazon-etiqueta-ia", "chatgpt-marketing", "collado-agencias"],

  frases: [
    { dep: "content", texto: "OpenAI ya no le vende ChatGPT solo a la gente: ahora se lo vende al departamento de mercadeo, con la guía de marca adentro.", uso: "para conversaciones de IA y el rol de la agencia" },
    { dep: "planning", texto: "Según WARC, de cada dos pesos nuevos que entraron a la publicidad este año, más de uno se fue pa’ las redes.", uso: "para conversaciones de plan 2027" },
    { dep: "data", texto: "Desde el 1 de enero, en California, una cara hecha con IA en un anuncio tiene que decir que es de IA.", uso: "para conversaciones de producción con IA" },
    { dep: "rd", texto: "El ministro de Turismo dice que su gestión eliminó los contratos con agencias publicitarias: el valor de la agencia ya no puede ser intermediar.", uso: "para conversaciones con clientes de turismo" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Omnicom, el grupo de medios más grande" },
      { id: "creatividad", texto: "La academia de Target pa’l que compra tarde" },
      { id: "planning", texto: "WARC: las redes se llevan la mitad" },
      { id: "data", texto: "Etiqueta pa’ las caras hechas con IA" },
      { id: "content", texto: "ChatGPT for Marketing" },
      { id: "rd", texto: "Zoom a RD: Turismo sin agencias" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "omnicom-billings", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "warc-social", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Arranca 2027 revisando cuánto pesa lo social en el plan: según WARC, las redes crecen 23.9 % en 2026 y 15 % en 2027, mientras el mercado total sube 7.9 %."
    },
    data: {
      tipo: "secreto", nota: "amazon-etiqueta-ia", titulo: "Destapa el expediente",
      texto: "La SB 1050 de California entra en vigor el [[1 de enero de 2027]] y multa con hasta [[US$2,500 por violación]] los anuncios con personas hechas con IA que no lo avisen."
    },
    content: {
      tipo: "prompt", nota: "chatgpt-marketing", titulo: "Arma tu pedido pa’ ChatGPT for Marketing",
      intro: "Con la guía de marca, las audiencias y los trabajos anteriores de mi cliente cargados en ChatGPT for Marketing, ayúdame con lo siguiente:",
      opciones: [
        "Hazme una investigación rápida de mercado de la categoría",
        "Escribe un brief con audiencia objetivo y mensaje principal",
        "Propón una planificación de canales pa’ la campaña",
        "Saca piezas editables pa’ redes a partir del brief"
      ],
      cierre: "Al final, dime qué partes dependen de datos locales de República Dominicana que tú no tienes y que el equipo debe revisar."
    },
    rd: {
      tipo: "pregunta", nota: "collado-agencias", titulo: "La pregunta del patio",
      p: "Según David Collado, ¿cómo contrata ahora el Ministerio de Turismo su promoción en el exterior?",
      opciones: ["Con una sola agencia internacional", "Directo, a través de sus oficinas de promoción turística", "Con un concurso abierto entre agencias dominicanas"], correcta: 1,
      explicacion: "Collado dijo en Nueva York que su gestión eliminó los contratos con agencias publicitarias y contrata directamente mediante las oficinas de promoción turística en distintos países."
    }
  }
};
