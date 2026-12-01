/*
  El Pulso Publicitario · edición N.º 335 · 1 de diciembre de 2026
  ------------------------------------------------
  Estructura según la plantilla del 11 de septiembre de 2026.
*/
window.EDICION = {
  numero: 335,
  fechaISO: "2026-12-01",
  fecha: "Martes 1 de diciembre 2026",
  fechaCorta: "1 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Diciembre no se gana con el CPM más barato, sino sabiendo qué parte de lo que pagas llega de verdad a gente de verdad.",
    largo: "Arranca diciembre y los números de hoy apuntan pa’l mismo lado: la ANA encontró que, ajustado por calidad, el CTV subió casi 20 % en el tercer trimestre y solo 43.1 % de lo programático llegó a medios de calidad; DataDome vio que en el Viernes Negro el tráfico de agentes de IA en las tiendas creció más que el de la gente, y Google cuenta que la búsqueda de «política de devolución» se disparó más de 5,000 %. Aquí en el patio, de cada RD$100 que la familia gasta en comida, RD$37 se van pa’ comer fuera, y esta semana empieza a caer el doble sueldo. El consejo: antes de soltar el presupuesto de fin de año, pide el desglose de lo que compras y separa lo que ve una persona de lo que ve un robot.",
    corto: "Pide hoy el desglose de costos de una compra programática y revisa cuánto de lo que pagas se puede medir.",
    porDep: {
      medios: "El CPM barato puede salir caro: pide el desglose de tarifas del DSP y mira cuánto inventario no se puede medir antes de renovar.",
      creatividad: "KFC no hizo un anuncio de Dune, le inventó una especia número 12. Busca el detalle del producto que conecte con la historia, no solo el logo al lado.",
      planning: "La gente pregunta «¿esto es buena oferta?» y «¿esto es legítimo?» más que nunca. El brief de diciembre tiene que contestar eso antes que el precio.",
      data: "Si los agentes de IA ya llegan al carrito, tus tasas de abandono y conversión pueden estar infladas. Separa ese tráfico antes del reporte de cierre.",
      content: "Una canción de Navidad lleva 108 millones de videos en TikTok. Arma la pieza del cliente donde la gente ya está cantando, no al lado.",
      rd: "De cada RD$100 en comida, RD$37 se van pa’ comer fuera. Si tu cliente vende comida o pagos, diciembre y el doble sueldo son su temporada grande."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "La ANA: ajustado por calidad, el CTV subió casi 20 % y menos de la mitad de lo programático llega a medios de calidad · Nielsen cierra la compra de DoubleVerify" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "KFC manda al Coronel a Arrakis con una especia número 12 pa’ «Dune: Part Three» · Lightspeed se viste de los años 60 pa’ enamorar a los fundadores de la Gen Z" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Google: «política de devolución» sube más de 5,000 % en Viernes Negro y Gemini se llena de «¿es buena oferta?» · Chime gasta un séptimo en agencias desde que trajo el mercadeo pa’ la casa" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "DataDome: en Viernes Negro los agentes de IA crecieron 47 % y la gente 28 % · LinkedIn quita correos, empresa y cargo de la descarga de contactos desde el 20 de diciembre" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok abre la Navidad con un concierto en vivo de Mariah Carey patrocinado por Colgate · Ask YouTube llega a los en vivo" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "RD$37 de cada RD$100 en comida se van pa’ comer fuera · El Gobierno paga el doble sueldo desde el jueves 3 · Villa Navidad pasa de 50 mil visitas en su primer fin de semana · Las mujeres ya son mayoría en el empleo formal · Alerta de estafas digitales navideñas" }
  },

  notas: [
    {
      id: "anacalidad", dep: "medios", peso: "principal",
      etiquetas: ["Programática", "CTV", "ANA"],
      titular: "El CTV sube 2 % en el papel, pero casi 20 % si cuentas solo lo que se puede medir",
      corto: "El CTV de calidad sube casi 20 %",
      cuerpo: "El Programmatic Transparency Benchmark de la ANA, con TAG TrustNet y Fiducia, revisó US$175.5 millones en inversión, 23,100 millones de impresiones y 102 anunciantes en el tercer trimestre de 2026. El CPM promedio de CTV pasó de US$19.97 a US$20.37 (2 %), pero el «TrueCPM», que cuenta solo impresiones que cumplen criterios de calidad, subió de US$26.97 a US$32.26, casi 20 %. Lo que no se puede medir en CTV pasó de 16.9 % a 24 %. En to’ lo programático, solo 43.1 % de la inversión llegó a impresiones medibles, visibles, sin fraude detectado y fuera de sitios hechos pa’ anuncios, frente a 45.1 % el trimestre anterior. Los costos de transacción subieron por tercer trimestre seguido, hasta 28.5 %, empujados por las tarifas de los DSP.",
      cifras: [
        { v: "~20 %", t: "subió el CPM de CTV ajustado por calidad (de US$26.97 a US$32.26)" },
        { v: "43.1 %", t: "de la inversión programática llegó a medios de calidad en el 3.er trimestre" },
        { v: "24 %", t: "de la inversión en CTV fue a inventario que no se puede medir" },
        { v: "28.5 %", t: "de la inversión se fue en costos de transacción" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El CTV es el ambiente programático más grande del estudio (41.6 % de la inversión) y es justo donde más se perdió la vista. Si al cliente le enseñas solo el CPM, le estás enseñando la mitad del cuento. La ANA recomienda pedir el desglose de cada tarifa y contratos directos con acceso a los datos a nivel de impresión.",
      hacer: "Esta semana pídele al DSP o a la mesa de compra el desglose de tarifas de una campaña de CTV del cliente y calcula qué parte de la inversión no se pudo medir. Llévalo a la reunión de presupuesto 2027.",
      fuentes: [
        { nombre: "Digiday", url: "https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/" },
        { nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/less-than-half-of-programmatic-ad-spend-reaches-quality-media-report/875694/" }
      ]
    },
    {
      id: "nielsendv", dep: "medios", peso: "secundaria",
      etiquetas: ["Medición", "Nielsen", "DoubleVerify"],
      titular: "Nielsen cierra la compra de DoubleVerify antes de tiempo: la TV y la verificación digital ya son una casa",
      corto: "Nielsen cierra la compra de DoubleVerify",
      cuerpo: "Nielsen completó la compra de DoubleVerify, un negocio en efectivo de US$2,150 millones anunciado en agosto, antes del primer trimestre de 2027 que se había proyectado. DV mantiene su nombre y opera como empresa privada, independiente de los otros negocios de Nielsen. La idea es juntar los datos de audiencia de Nielsen con la verificación de DV en TV, CTV, redes y hasta anuncios en modelos de lenguaje. Antes, Integral Ad Science también pasó a manos privadas, en un negocio de US$1,900 millones cerrado en diciembre de 2025.",
      cifras: [
        { v: "US$2,150M", t: "valor de la compra de DoubleVerify, en efectivo" },
        { v: "US$1,900M", t: "lo que valió la salida de IAS de la bolsa en 2025" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Las dos grandes verificadoras ya no cotizan en bolsa y una de ellas ahora es de quien mide la TV. Vale preguntar si cambian los paquetes, los precios o las integraciones del cliente.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/convergent-tv/nielsen-closes-doubleverify-deal-adding-digital-measurement-to-its-tv-centric-mix/" }]
    },

    {
      id: "kfcdune", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "KFC", "Alianza de cine"],
      titular: "KFC manda al Coronel pa’ Arrakis y le suma una especia número 12 a su receta por «Dune»",
      corto: "KFC lleva al Coronel a Arrakis",
      cuerpo: "KFC se convirtió en el primer socio de comida rápida en EE. UU. de «Dune: Part Three», que llega a los cines el 18 de diciembre. Todo gira alrededor de una «12th Spice», una especia nueva que se suma a las 11 hierbas y especias de la marca y juega con la especia de la saga: canela, chiles y notas terrosas. En un spot de 30 segundos, el Coronel Sanders llega a Arrakis con el traje del desierto y los ojos azules de la película. La campaña incluye empaques, coleccionables (un tenedor-cuchara inspirado en el Crysknife), una limonada azul en vaso de edición limitada, activaciones en redes y un gusano gigante encima de un local de Los Ángeles hasta el 1 de diciembre.",
      cifras: [
        { v: "12.ª", t: "especia que se suma a las 11 hierbas y especias de KFC" },
        { v: "30 s", t: "duración del spot del Coronel en Arrakis" },
        { v: "18 dic", t: "estreno de «Dune: Part Three» en cines" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La alianza no es pegar un logo al lado del póster: KFC encontró un punto en común real, la obsesión por una especia, y lo convirtió en producto, empaque y experiencia. Así una alianza con una película deja de ser un aviso y se vuelve una razón pa’ ir a la tienda.",
      hacer: "En la próxima lluvia de ideas pa’ un cliente con alianza de entretenimiento, escribe en una línea qué tienen en común la marca y la historia. Si no sale, no hay alianza; si sale, conviértelo en producto, no solo en anuncio.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/kfc-sends-the-colonel-to-arrakis-with-multichannel-dune-collaboration/875822/" }]
    },
    {
      id: "lightspeed", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Rebranding", "Retrofuturismo", "Gen Z"],
      titular: "Lightspeed se viste de los años 60 pa’ enamorar a los fundadores de la Gen Z",
      corto: "Lightspeed se pone retrofuturista",
      cuerpo: "La firma de capital de riesgo Lightspeed Venture Partners estrenó su primer cambio de marca grande en años, con estética retrofuturista de los años 60: logo nuevo, la frase «Early believers in what’s next» y un filme de lanzamiento hecho con IA, que viene en camino, con un tren futurista llegando a un andén de metro de esa década. Lo trabajó con Day Job, la agencia de Los Ángeles detrás de la marca de David Protein Bars. Según su CMO, Josh Machiz, los fundadores jóvenes descubren inversionistas en YouTube, Instagram y TikTok, no en LinkedIn; por eso la firma ya produce cinco podcasts.",
      cifras: [{ v: "5", t: "podcasts que ya produce Lightspeed como parte de su operación de medios" }],
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/brand-marketing/lightspeed-ventures-retrofuturist-rebrand/" }]
    },

    {
      id: "googlebf", dep: "planning", peso: "principal",
      etiquetas: ["Consumidor", "Google", "Gemini"],
      titular: "Viernes Negro según Google: «política de devolución» sube más de 5,000 % y Gemini se llena de «¿esto es buena oferta?»",
      corto: "Google: la gente busca cómo devolver",
      cuerpo: "Google publicó en Cyber Monday las tendencias de su Viernes Negro, comparado con el de 2025. En Search, las búsquedas de «return policy for online orders» subieron más de 5,000 %, un récord; el interés en «deals» llegó a su punto más alto en cinco años, «same day pickup» subió 110 %, «doorbusters» 40 % y «is the mall open» 64 %. En Gemini, las preguntas de «¿esto es buena oferta?» crecieron 190 %, las de si algo «vale la pena» 165 % y las de si una marca es legítima 160 %. Las preguntas con tope de precio subieron 98 %, y el tope más usado fue «menos de US$100». Google aconseja tener descripciones claras, políticas de devolución fáciles de encontrar e inventario local al día.",
      cifras: [
        { v: "+5,000 %", t: "búsquedas de «return policy for online orders» frente al Viernes Negro de 2025" },
        { v: "+190 %", t: "preguntas a Gemini de «¿esto es buena oferta?»" },
        { v: "+160 %", t: "preguntas a Gemini sobre si una marca es legítima" },
        { v: "+110 %", t: "interés en «same day pickup»" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El comprador de esta temporada llega desconfiado: quiere saber si puede devolver, si la oferta es real y si la marca es seria antes de pagar. Eso es un insight pa’l brief de diciembre: la confianza vende tanto como el descuento. Ojo: Google no da volúmenes ni países, así que úsalo como señal, no como forecast.",
      hacer: "Antes del viernes, revisa con un cliente de e-commerce que su política de devolución, su retiro en tienda y sus datos de contacto salgan en la primera pantalla. Mete esos tres puntos en el brief de las piezas de diciembre.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-return-policy-for-online-orders-searches-up-5-000-on-black-friday/" }]
    },
    {
      id: "chime", dep: "planning", peso: "secundaria",
      etiquetas: ["Agencias", "In-house", "Fintech"],
      titular: "Chime trae su mercadeo pa’ la casa y dice que ya gasta un séptimo en agencias",
      corto: "Chime gasta un séptimo en agencias",
      cuerpo: "Vineet Mehra, director de crecimiento y mercadeo de Chime, contó a Marketing Dive que la fintech manejó en casa su campaña con la MLS y su campaña navideña «The Most Rewarding Time of the Year», con John Cena, esta última con algo de apoyo creativo de la agencia American Haiku. Según su cálculo, Chime gasta una séptima parte de lo que pagaba antes en honorarios y fees de agencia, y ese dinero se va a programas pa’l consumidor. Mehra dirige también equipos de ingenieros y diseñadores.",
      cifras: [
        { v: "1/7", t: "de lo que Chime gastaba antes en honorarios de agencia, según su CMO" },
        { v: "1.8M", t: "miembros activos nuevos de Chime en el último año" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cada caso de in-house que sale bien pone a otro cliente a preguntar. Mejor tener lista la respuesta de qué aporta la agencia que un equipo interno no puede.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/why-chime-took-its-marketing-in-house-and-what-it-has-learned-so-far/874935/" }]
    },

    {
      id: "datadome", dep: "data", peso: "principal",
      etiquetas: ["Agentes de IA", "Medición", "Retail"],
      titular: "En Viernes Negro los robots corrieron más que la gente: agentes de IA +47 %, humanos +28 %",
      corto: "Agentes de IA +47 %, gente +28 %",
      cuerpo: "DataDome, empresa que vende protección contra bots, publicó datos preliminares de las tiendas que protege: en Viernes Negro el tráfico de agentes de IA creció 47 % frente a los días anteriores a las ofertas, mientras el tráfico humano subió 28 %. Las visitas de agentes a las páginas de carrito y pago crecieron 77 %. Muse, el agente de Meta, fue 53 % del tráfico de agentes en tiendas y 49 % de sus visitas al carrito y al pago ese día, y 58 % el fin de semana siguiente. ChatGPT trajo 95 % de las sesiones de compra que llegaron referidas por asistentes de IA. Son cifras sin auditar, sin volúmenes y sin decir qué días se usaron de base.",
      cifras: [
        { v: "+47 %", t: "creció el tráfico de agentes de IA en tiendas, frente a +28 % del humano" },
        { v: "+77 %", t: "visitas de agentes a carrito y pago" },
        { v: "53 %", t: "del tráfico de agentes fue de Muse, de Meta" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Si un agente llena un carrito y no paga, tu tasa de abandono sube y no fue culpa de nadie. Estas visitas pueden torcer el embudo, la conversión y hasta los modelos de fraude que se entrenaron con gente. Los reportes de cierre de año necesitan separar quién es persona y quién es robot.",
      hacer: "Esta semana revisa en la analítica de un cliente de e-commerce si puedes filtrar el tráfico de agentes de IA (por user agent o por la herramienta antibots). Si no se puede, ponlo como nota en el reporte de diciembre.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/ai-agents-outgrew-human-visitors-47-to-28-on-black-friday-datadome-finds/" }]
    },
    {
      id: "linkedin", dep: "data", peso: "secundaria",
      etiquetas: ["Privacidad", "LinkedIn", "Datos"],
      titular: "LinkedIn quita el correo, la empresa y el cargo de tus contactos en la descarga de datos desde el 20 de diciembre",
      corto: "LinkedIn recorta la descarga de contactos",
      cuerpo: "Desde el 20 de diciembre de 2026, el archivo de conexiones que LinkedIn deja descargar ya no traerá el correo, la empresa actual ni el cargo de tus contactos. Seguirá trayendo el nombre, la URL del perfil y la fecha en que conectaron. LinkedIn dice que el cambio protege la privacidad de las conexiones. Hasta el 20 de diciembre todavía se puede bajar el archivo completo.",
      cifras: [{ v: "20 dic", t: "fecha desde la que se recorta la descarga de conexiones" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si algún equipo comercial o de B2B arma bases de prospectos con esa descarga, se le acaba el atajo. Buen momento pa’ revisar de dónde salen esas listas y si cumplen con el consentimiento.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/linkedin-implements-restrictions-on-personal-data-access/875937/" }]
    },

    {
      id: "mariahtiktok", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "En vivo", "Navidad"],
      titular: "TikTok abre la Navidad con Mariah Carey en vivo, y Colgate se pega al concierto",
      corto: "TikTok abre la Navidad con Mariah Carey",
      cuerpo: "TikTok transmitió el lunes 30 de noviembre «Mariah Carey’s Christmastime LIVE», un estreno exclusivo en TikTok LIVE de su concierto navideño en el O2 Arena de Londres. Según la plataforma, «All I Want for Christmas Is You» ya inspiró 108 millones de videos que la usan de banda sonora, con 162,000 millones de vistas. La app también estrenó una experiencia especial con un Search Hub, sorpresas escondidas y un marco de perfil exclusivo. El evento lo patrocinó Colgate.",
      cifras: [
        { v: "108M", t: "videos en TikTok con «All I Want for Christmas Is You»" },
        { v: "162,000M", t: "vistas acumuladas de esos videos" },
        { v: "94 %", t: "de las canciones que entraron al Billboard Global 200 en 2025 se hicieron virales antes en TikTok" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "La canción de diciembre ya tiene su autopista armada en TikTok, y Colgate demostró que una marca puede montarse en el momento sin hacer el concierto. Pa’ content, la temporada no se inventa: se acompaña con el sonido que la gente ya está usando.",
      hacer: "Esta semana arma con el cliente una lista de tres sonidos navideños que estén creciendo en TikTok (revisa el Creative Center) y produce una pieza corta con uno de ellos antes del 10 de diciembre.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-kicks-off-the-holidays-with-mariah-carey-livestream/875930/" }]
    },
    {
      id: "askyoutube", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "IA", "En vivo"],
      titular: "Ask YouTube llega a los en vivo: la gente le pregunta a la IA lo que pasa en pantalla sin pausar",
      corto: "Ask YouTube llega a los en vivo",
      cuerpo: "YouTube extendió Ask YouTube, su chatbot de IA pa’ los usuarios, a algunas transmisiones en vivo. Neal Mohan, CEO de YouTube, explicó en X que ahora se puede preguntar por lo que está pasando en pantalla o profundizar en un tema sin pausar. Por ahora solo funciona en lives seleccionados. En septiembre ya se había abierto a preguntas de compras.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Si la audiencia le pregunta a la IA durante el live del cliente, lo que se dice y se enseña en pantalla tiene que estar claro: nombres de productos, precios y datos bien dichos.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-expands-ai-chatbot-to-livestreams/875938/" }]
    },

    {
      id: "comerfuera", dep: "rd", peso: "principal", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Consumo", "Adecor", "Gastronomía"], fecha: "30 nov 2026 · Santo Domingo",
      titular: "De cada RD$100 que la familia gasta en comida, RD$37 se van pa’ comer fuera",
      corto: "RD$37 de cada RD$100 van pa’ comer fuera",
      cuerpo: "En el XXVI aniversario de la Asociación de Establecimientos de Comida Casual y de Servicio Rápido (Adecor), la economista Jacqueline Mora presentó un estudio: las comidas fuera del hogar son el 12 % del gasto de consumo de las familias dominicanas y el 37.1 % de lo que gastan en alimentación. De ese gasto, 30.2 % es comida comprada a otros hogares, 13.6 % comedores y fondas, 9.2 % cafeterías y 6.6 % picapollos; los restaurantes son 5.4 %, las pizzerías 3.7 % y las cadenas de comida rápida 0.7 %. Los datos salen de la encuesta de gastos de 2018, antes del boom del delivery. Las 37 empresas de Adecor tienen más de 970 establecimientos y facturan más de RD$31,000 millones al año.",
      cifras: [
        { v: "RD$37", t: "de cada RD$100 en alimentación se van pa’ comer fuera" },
        { v: "30.2 %", t: "del gasto en comida fuera es comida comprada a otros hogares" },
        { v: "RD$31,000M+", t: "facturación anual de las 37 empresas de Adecor" },
        { v: "4.3 %", t: "del PIB: lo que aportaron bares y restaurantes en 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La competencia de las cadenas no es solo la otra cadena: es la doña que vende almuerzo, la fonda y el picapollo. Y como el dato es de antes del delivery, lo más seguro es que hoy pese más. Eso cambia el mensaje, el precio y dónde poner la pauta.",
      hacer: "Si tienes un cliente de comida, bebida o pagos, llévale esta semana el desglose de Adecor y propón una pieza o una oferta que le hable al que hoy compra en la fonda o al vecino, no solo al cliente de la cadena.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/11/30/de-cada-rd100-en-alimentacion-rd37-son-para-comer-fuera-en-rd/3736102" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/11/empresas-de-comida-rapida-facturan-mas-de-rd31000-millones-al-ano/" }
      ]
    },
    {
      id: "doblesueldo", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Temporada", "Regalía", "Consumo"], fecha: "1 dic 2026",
      titular: "Llegó diciembre: el Gobierno empieza a pagar el doble sueldo el jueves 3",
      corto: "El doble sueldo cae desde el jueves 3",
      cuerpo: "El Gobierno iniciará el pago de la regalía pascual el jueves 3 de diciembre, con un desembolso total de RD$35,619,302,872 pa’ servidores públicos, pensionados y miembros de las Fuerzas Armadas y la Policía Nacional, sin contar lo que moverá el sector privado con el sueldo 13. Con eso arranca la temporada de compras, cenas, fiestas de empresa y viajes al pueblo.",
      cifras: [{ v: "RD$35,619M", t: "regalía pascual que paga el Gobierno desde el 3 de diciembre" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es la fecha pa’ marcar en el plan: el dinero entra a la calle desde el jueves y el pico de compras viene detrás. La pauta de diciembre tiene que estar arriba antes, no después.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/01/llega-el-mas-esperado-diciembre-el-mes-del-doble-sueldo-de-saldar-deudas-del-teteo-y-el-compartir-familiar/" }]
    },
    {
      id: "villanavidad", dep: "rd", peso: "secundaria", para: ["creatividad", "content", "medios"],
      etiquetas: ["Navidad", "Experiencias", "Tendencia"], fecha: "28–29 nov 2026",
      titular: "Villa Navidad pasa de 50 mil visitas en su primer fin de semana",
      corto: "Villa Navidad: 50 mil en un fin de semana",
      cuerpo: "Más de 50 mil personas visitaron Villa Navidad en Santo Domingo y Santiago en su primer fin de semana. La quinta edición del parque navideño, gratis, va con el concepto «Blanca Navidad»: en Santo Domingo, alrededor del Arena Banreservas, en el Centro Olímpico; en Santiago, en los jardines del Gran Teatro del Cibao. Trae Castillo de Luces, Bosque Azul, Duendelandia, la Casa del Grinch, el Paseo de Santa y un desfile de personajes to’s los días a las 7:00 de la noche.",
      cifras: [{ v: "50 mil+", t: "visitantes en el primer fin de semana, en dos ciudades" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Donde se juntan 50 mil familias en un fin de semana hay foto, video y conversación. Pa’ content y medios, es un escenario natural de la temporada.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/11/mas-de-50-mil-personas-visitan-villa-navidad-en-santo-domingo-y-santiago-durante-su-primer-fin-de-semana/" }]
    },
    {
      id: "mujerestss", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Empleo", "TSS", "Audiencias"], fecha: "30 nov 2026",
      titular: "Las mujeres ya son mayoría en el empleo formal: 50.4 % de los cotizantes de la TSS",
      corto: "Mujeres: 50.4 % del empleo formal",
      cuerpo: "Según la Tesorería de la Seguridad Social, a septiembre había 2,131,737 empleos formales: 1,075,924 mujeres (50.4 %) y 1,055,813 hombres. En el Estado las mujeres son 56 %; en el sector privado, 47 % de 1,356,025 cotizantes.",
      cifras: [{ v: "50.4 %", t: "de los cotizantes formales de la TSS son mujeres" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ las marcas de banca, seguros, autos y tecnología, la mujer asalariada y formal ya es la mitad del público con nómina. Vale revisar si los perfiles de audiencia lo reflejan.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390415/las-mujeres-ya-superan-a-los-hombres-en-sector-laboral-formal-dominicano/" }]
    },
    {
      id: "estafasnavidad", dep: "rd", peso: "secundaria", para: ["data", "content"],
      etiquetas: ["Ciberseguridad", "Fraude", "Navidad"], fecha: "30 nov 2026",
      titular: "Sisap avisa: tiendas falsas, boletos baratos y marcas suplantadas son las estafas de la temporada",
      corto: "Sisap alerta de estafas navideñas",
      cuerpo: "La empresa de ciberseguridad Sisap advirtió que en fin de año aumentan las estafas digitales: tiendas en línea falsas con descuentos que no existen, anuncios que piden pago adelantado por artículos que nunca llegan, ofertas falsas de boletos, paquetes y hoteles, mensajes que se hacen pasar por bancos, aerolíneas o mensajerías, y gente que se hace pasar por un familiar pa’ pedir transferencias.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu cliente es banco, aerolínea o courier, su nombre es de los que usan pa’ engañar. Que sus canales oficiales digan clarito cómo se comunican y cómo no.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390386/advierten-aumento-de-estafas-digitales-durante-fiestas-navidenas-compras-viajes-y-transferencias-bajo-mira-de-ciberdelincuentes/" }]
    }
  ],

  pizarra: ["anacalidad", "kfcdune", "googlebf", "datadome", "mariahtiktok", "comerfuera"],

  frases: [
    { dep: "medios", texto: "El CPM de CTV subió 2 %, pero si cuentas solo lo que se puede medir, subió casi 20 %: lo barato está saliendo caro.", uso: "para conversaciones de presupuesto y transparencia" },
    { dep: "creatividad", texto: "KFC no le pegó su logo a «Dune»: le inventó una especia número 12 a su receta.", uso: "para conversaciones de alianzas y entretenimiento" },
    { dep: "planning", texto: "En Viernes Negro la búsqueda de «política de devolución» subió más de 5,000 %: el comprador llega desconfiado.", uso: "para conversaciones de brief y consumidor" },
    { dep: "data", texto: "En las tiendas, el tráfico de agentes de IA creció 47 % y el de la gente 28 %: ojo con quién llena el carrito.", uso: "para conversaciones de medición y analítica" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El CTV de calidad sube casi 20 %" },
      { id: "creatividad", texto: "KFC lleva al Coronel a Arrakis" },
      { id: "planning", texto: "Google: la gente busca cómo devolver" },
      { id: "data", texto: "Agentes de IA +47 %, gente +28 %" },
      { id: "content", texto: "Mariah Carey en vivo en TikTok" },
      { id: "rd", texto: "Zoom a RD: RD$37 de cada RD$100 pa’ comer fuera" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "anacalidad", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "googlebf", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Diciembre arranca con un comprador desconfiado: «política de devolución» subió más de 5,000 % y las preguntas de «¿esto es legítimo?» a Gemini, 160 %. Pon la devolución y el retiro en tienda en la primera pantalla."
    },
    data: {
      tipo: "secreto", nota: "datadome", titulo: "Destapa el expediente",
      texto: "En Viernes Negro, el tráfico de agentes de IA en las tiendas creció [[47 %]] frente a 28 % del humano, y Muse, de Meta, fue [[53 %]] de ese tráfico."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "askyoutube", titulo: "Prepara tu live pa’ Ask YouTube",
      intro: "Voy a hacer un live en YouTube pa’ mi cliente y la audiencia podría preguntarle a Ask YouTube lo que sale en pantalla. Ayúdame con lo siguiente:",
      opciones: [
        "Anticipa las diez preguntas que la gente le haría a la IA sobre el producto",
        "Revisa el guion y dime qué nombres, precios o datos podrían quedar confusos",
        "Sugiéreme qué textos en pantalla ayudan a que las respuestas salgan correctas"
      ],
      cierre: "Señala qué partes de tu respuesta necesitan revisión humana antes de aplicarlas."
    },
    rd: {
      tipo: "pregunta", nota: "comerfuera", titulo: "La pregunta del patio",
      p: "Según el estudio presentado a Adecor, de cada RD$100 que una familia dominicana gasta en alimentación, ¿cuántos van pa’ comer fuera?",
      opciones: ["RD$12", "RD$37", "RD$5"], correcta: 1,
      explicacion: "Son RD$37 (37.1 %). El 12 % es lo que pesa la comida fuera en todo el gasto de consumo del hogar, y los restaurantes son 5.4 % del gasto en comida fuera."
    }
  }
};
