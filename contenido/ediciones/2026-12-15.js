/*
  El Pulso Publicitario · edición N.º 349 · 15 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 349,
  fechaISO: "2026-12-15",
  fecha: "Martes 15 de diciembre 2026",
  fechaCorta: "15 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Llegar es fácil; quedarse es lo que cuesta. Antes de meter un canal nuevo, define qué número tiene que mover pa’ que se gane el segundo mes.",
    largo: "Hoy el hilo es uno solo: probar está bien, pero hay que saber pa’ qué. La mitad de los anunciantes de ChatGPT no repite al mes siguiente, Dow Jones lo prueba midiendo cuánto le cuesta cada suscriptor, y Pinterest le recuerda a las marcas que el que se apaga después de Navidad le deja la cancha a otro. En el patio, desde mañana las fundas ya no son gratis y los supermercados tienen que explicárselo a la gente en plena temporada. El consejo: a cada prueba de esta semana ponle una métrica de éxito, una fecha de revisión y un responsable. Si no pasa la prueba, se apaga sin pena.",
    corto: "A cada prueba nueva ponle métrica, fecha de revisión y responsable. Si no se gana el segundo mes, se apaga.",
    porDep: {
      medios: "Antes de montar un piloto en ChatGPT, escribe qué costo por resultado tiene que dar pa’ seguir en enero.",
      creatividad: "Una secuela funciona cuando el público ya conoce a los personajes. Revisa qué historia de tu cliente aguanta un segundo capítulo.",
      planning: "No apagues la pauta el 26 de diciembre: la gente está planificando el año y el inventario está más barato.",
      data: "Si un cliente usa agentes de IA en WhatsApp, mira bien los términos de la plataforma: los reguladores ya están mirando.",
      content: "Cuando una plataforma te deja usar personajes ajenos, lee la letra pequeña: lo que subas también se lo pueden usar a ti.",
      rd: "La ley de fundas es un tema que la gente va a comentar en la fila del súper. La marca que lo explique claro y con chispa se gana la conversación."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "La mitad de los anunciantes de ChatGPT no repite al mes · Dow Jones prueba ChatGPT Ads pa’ conseguir suscriptores · Hidden Valley paga 27 % menos de CPM en CTV con datos de Walmart" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "La secuela del lobo de Intermarché saca 5.5 estrellas en System1 · Mariah Carey y Santa se toman un té pa’ Uber Courier" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Pinterest: no apaguen la pauta después de Navidad, que viene el Q5 · Chime hace más del 90 % de su creatividad en casa con IA" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "El regulador británico obliga a Meta a abrirle WhatsApp a los agentes de IA rivales · La CNIL lanza PANAME, una prueba gratis pa’ ver si un modelo de IA suelta datos personales" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Los videos de TikTok tendrán su espacio dentro de Disney+ · LinkedIn se pone más personal: suben los posts de bodas, nacimientos y duelos" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Se acabaron las fundas gratis · ADORA pide que alguien regule los contenidos en radio y digital · las canciones de los peloteros de Lidom · las frutas navideñas, más caras según dónde compres · empleo femenino · «Bajo el Mismo Sol» va a los Goya · RD ratifica protocolo de ciberdelincuencia" }
  },

  notas: [
    {
      id: "chatgpt-retencion", dep: "medios", peso: "principal",
      etiquetas: ["IA", "ChatGPT Ads", "Similarweb"],
      hilo: "ChatGPT Ads",
      titular: "ChatGPT Ads: llegan anunciantes a montones, pero la mitad no repite al mes siguiente",
      corto: "La mitad de los anunciantes de ChatGPT no repite",
      cuerpo: "Un informe de Similarweb, con datos del 30 de marzo al 5 de diciembre, contó 186,987 nombres de anunciantes en ChatGPT. Entran entre 43,800 y 54,000 nuevos cada mes, pero solo alrededor del 51 % de los activos en septiembre y en octubre volvió a anunciar al mes siguiente. En EE. UU. los anunciantes activos por semana llevan once semanas estancados entre 11,800 y 13,000. El CTR, que Similarweb da como dato orientativo, bajó de 1.32 % en EE. UU. a finales de julio a 0.51 % en la semana del 23 de noviembre. Mientras, el inventario se regó: EE. UU. pasó de 95 % de las impresiones en marzo a 19 % en noviembre, y ya hay anuncios en más de 90 países.",
      cifras: [
        { v: "~51 %", t: "de los anunciantes activos en septiembre y octubre repitió al mes siguiente" },
        { v: "186,987", t: "nombres de anunciantes contados por Similarweb al 5 de diciembre" },
        { v: "0.51 %", t: "CTR orientativo en EE. UU. en la semana del 23 de noviembre, frente a 1.32 % a finales de julio" },
        { v: "19 %", t: "de las impresiones en EE. UU. en noviembre; en marzo eran el 95 %" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El canal se está llenando de gente que prueba y se va. Si un cliente quiere entrar, la conversación no es si ChatGPT tiene alcance, es qué resultado tiene que dar pa’ que valga la pena quedarse. Con el inventario saliendo de EE. UU., la pregunta de cuándo llega a nuestra región ya no suena tan lejana.",
      hacer: "Antes de aprobar cualquier piloto en ChatGPT, fija con el cliente el costo por resultado mínimo y una fecha de revisión a los 30 días.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/chatgpts-advertisers-keep-arriving-half-of-them-dont-stay/" }]
    },
    {
      id: "dowjones", dep: "medios", peso: "secundaria",
      etiquetas: ["IA", "ChatGPT Ads", "Publishers"],
      hilo: "ChatGPT Ads",
      titular: "Dow Jones compra anuncios en ChatGPT pa’ buscar suscriptores nuevos",
      corto: "Dow Jones prueba ChatGPT Ads",
      cuerpo: "Dow Jones está comprando anuncios en ChatGPT pa’ llegar a audiencias nuevas y conseguir suscriptores, y mide costo por orden y costo por adquisición. M. Scott Havens, su director de crecimiento, dijo en la INMA Media Advertising Summit de Nueva York que los anuncios han sido «bastante efectivos» y que la gran pregunta es si esos lectores se quedan. No dio cifras de inversión, y aclaró que ese dinero no se le quitó a otras plataformas. Según Gabriel Dorosz, de INMA, la mayoría de los anunciantes todavía pone entre 1 % y 5 % de presupuesto de prueba en ChatGPT.",
      cifras: [{ v: "1 %–5 %", t: "presupuesto de prueba que pone la mayoría de los anunciantes en ChatGPT, según INMA" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Hasta un editor grande trata el canal como prueba medida por cohortes. Ese es el modelo a copiar: poquito presupuesto y una métrica de largo plazo.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/dow-jones-tests-chatgpt-ads-to-reach-new-audiences/" }]
    },
    {
      id: "hiddenvalley", dep: "medios", peso: "secundaria",
      etiquetas: ["CTV", "Retail media", "Walmart Connect"],
      titular: "Hidden Valley paga 27 % menos de CPM en CTV usando datos de compradores de Walmart",
      corto: "Hidden Valley: CTV 27 % más barato con datos de Walmart",
      cuerpo: "Magnite publicó el caso de Hidden Valley Ranch (Clorox): una campaña de 21 días en junio en el inventario de CTV de VIZIO, segmentada con audiencias de Walmart Connect, armada con la curaduría de Magnite, comprada vía Yahoo DSP y operada por OMD. Según el caso de Walmart Connect, el CPM salió 27 % más bajo que otras campañas de CTV de duración parecida, logró 55 % de alcance incremental más allá de la TV lineal (medido por iSpot) y los agregados al carrito en Walmart subieron 26 % frente al año anterior. No se publicaron la inversión ni el número de impresiones.",
      cifras: [
        { v: "−27 %", t: "de CPM frente a campañas de CTV de duración parecida" },
        { v: "+55 %", t: "de alcance incremental más allá de la TV lineal, según iSpot" },
        { v: "+26 %", t: "agregados al carrito en Walmart frente al año anterior" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/hidden-valley-ranch-paid-27-less-per-streaming-ad-using-walmart-data/" }]
    },

    {
      id: "intermarche", dep: "creatividad", peso: "principal",
      etiquetas: ["Navidad", "Intermarché", "System1"],
      titular: "El lobo de Intermarché vuelve en secuela y le gana al original: 5.5 estrellas en System1",
      corto: "La secuela del lobo de Intermarché supera al original",
      cuerpo: "Intermarché estrenó «Le Mal-Aimé 2», la secuela de su película navideña de 2025, otra vez con la agencia Romance y el estudio de animación Illogic Studios. Vuelven el lobo y sus amigos del bosque, con un lobito que dos castores sacan del río y que se lo come to’ menos la comida casera del lobo. En la prueba previa de System1 (Test Your Ad), la secuela subió de 5.0 a 5.5 estrellas en una escala de 1.0 a 5.9, y su Spike Rating pasó de 1.04 a 1.43. El 63 % sintió alegría, contra un promedio de 33 % en la TV francesa. Ojo: son pronósticos previos al lanzamiento, no ventas, y no se publicó el tamaño de la muestra.",
      cifras: [
        { v: "5.5", t: "estrellas en System1 para la secuela; el original de 2025 sacó 5.0" },
        { v: "+38 %", t: "en Spike Rating: de 1.04 a 1.43" },
        { v: "63 %", t: "sintió alegría, frente a 33 % de promedio en la TV francesa" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Casi nadie se atreve a hacerle secuela a un éxito navideño, por miedo a que no llegue al nivel del primero. Intermarché demuestra que si los personajes ya son queridos, el segundo capítulo arranca con ventaja. Eso vale pa’ cualquier marca con un personaje o una historia que la gente recuerda.",
      hacer: "Esta semana escoge la campaña más recordada de un cliente y esboza en una página cómo sería su segundo capítulo pa’ 2027.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/intermarches-wolf-sequel-outscores-the-2025-original-with-5-5-stars/" }]
    },
    {
      id: "ubercourier", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Navidad", "Uber", "Celebridades"],
      titular: "Mariah Carey y Santa se sientan a tomar té y a chismear en el anuncio de Uber Courier",
      corto: "Mariah Carey y Santa, de té pa’ Uber Courier",
      cuerpo: "Uber Courier, el servicio de Uber pa’ enviar y recibir paquetes, estrenó un spot navideño de Mother NY donde Mariah Carey y Santa Claus, dos de los que más trabajan en Navidad, por fin cogen un descanso. Con una versión jazz de «Winter Wonderland» de fondo, se cuentan sus cosas con una taza de té: Santa confiesa que Prancer, uno de sus renos, es «una diva», y Carey revisa su notificación de Uber Courier. Llega una semana después de la película de Uber sobre las preferencias de mujeres.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/creativity/mariah-carey-and-santa-spill-the-tea-in-uber-couriers-holiday-ad/" }]
    },

    {
      id: "pinterest-q5", dep: "planning", peso: "principal",
      etiquetas: ["Temporadas", "Pinterest", "Q5"],
      titular: "Pinterest a las marcas: después de Navidad no se apaguen, que viene el Q5",
      corto: "Pinterest: no apaguen la pauta en el Q5",
      cuerpo: "Pinterest le recordó a los anunciantes que los últimos días de diciembre, lo que la industria llama Q5, no son tiempo muerto: la gente está armando sus tableros de ideas y planificando las compras y metas del año. La plataforma dice que en ese período los costos de anuncios bajan, y que el año pasado el 55 % de sus usuarios semanales siguió comprando después de Navidad. También reporta que sus usuarios tienen 2.4 veces más probabilidad de hacer propósitos de Año Nuevo que quienes no la usan, y que ya va por 663 millones de usuarios activos al mes.",
      cifras: [
        { v: "55 %", t: "de los usuarios semanales de Pinterest siguió comprando después de Navidad el año pasado" },
        { v: "2.4 veces", t: "más probabilidad de hacer propósitos de Año Nuevo" },
        { v: "663 millones", t: "de usuarios activos al mes en el 3T 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Casi todos los planes se apagan el 26 de diciembre y vuelven a mediados de enero. Esa semana y pico es cuando la gente decide gimnasio, viajes, ahorro y comida sana, y la competencia está de vacaciones.",
      hacer: "Propón a un cliente de salud, viajes o finanzas una flight del 26 de diciembre al 10 de enero con mensajes de metas pa’l año.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/pinterest-highlights-q5-ad-opportunities/877318/" }]
    },
    {
      id: "chime", dep: "planning", peso: "secundaria",
      etiquetas: ["Agencias", "In-house", "IA"],
      titular: "Chime hace más del 90 % de su creatividad en casa con IA, y las agencias lo sienten en los fees",
      corto: "Chime se lleva la creatividad pa’ dentro",
      cuerpo: "Digiday reporta que la IA le está dando más peso a los equipos internos de mercadeo, y los fees de agencia lo están pagando. La fintech Chime lleva un año haciendo más del 90 % de su creatividad con un equipo interno de 14 personas. Su director de crecimiento y mercadeo, Vineet Mehra, dice que la IA les recortó 60 % del tiempo de producción y 30 % del costo, y que pasaron de unas 2,000 piezas de respuesta directa a casi 10,000. Ya no tienen agencia creativa fija: trabajan proyecto por proyecto. Su campaña navideña con John Cena la hicieron junto a la agencia American Haiku. Jay Wilson, de Gartner, advierte que los CFO y CEO cuestionan pagar tarifas premium por creatividad que creen que la IA puede automatizar.",
      cifras: [
        { v: "90 %+", t: "de la creatividad de Chime se hace en casa" },
        { v: "−60 %", t: "en tiempo de producción creativa" },
        { v: "~10,000", t: "piezas de respuesta directa este año, frente a 2,000 el anterior" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El cliente que tiene equipo interno con IA va a preguntar qué le das tú que él no pueda hacer. La respuesta tiene que estar lista antes de la renovación del contrato.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/ai-is-giving-in-house-marketing-teams-a-bigger-role-and-agency-fees-are-paying-the-price/" }]
    },

    {
      id: "cma-whatsapp", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "Reino Unido", "WhatsApp", "Agentes de IA"],
      titular: "El regulador británico obliga a Meta a dejar entrar en WhatsApp a los agentes de IA de la competencia",
      corto: "Reino Unido: WhatsApp tiene que abrirle la puerta a la IA rival",
      cuerpo: "La Autoridad de Competencia y Mercados del Reino Unido (CMA) emitió el 14 de diciembre directrices provisionales que obligan a Meta a dejar que asistentes y agentes de IA de terceros les escriban por WhatsApp a usuarios con números británicos (+44), con condiciones y tarifas no peores que las que tenían las demás empresas en la WhatsApp Business Platform el 8 de diciembre. Mientras reescribe sus términos, Meta no puede aplicar su restricción a proveedores de IA en esos números, y cualquier cambio de tarifas necesita permiso de la CMA. La investigación arrancó el 9 de diciembre. Las multas pueden llegar al 5 % de la facturación mundial. Las directrices no mencionan a Muse ni a Meta AI.",
      cifras: [
        { v: "+44", t: "todos los números británicos quedan cubiertos desde el 14 de diciembre" },
        { v: "5 %", t: "de la facturación mundial: tope de multa, más multas diarias" },
        { v: "3 años", t: "duración máxima de las directrices, hasta el 14 de diciembre de 2029" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "La mensajería se está volviendo el campo de batalla de los agentes de IA, y los reguladores no quieren que la dueña del canal se quede con to’.",
        "Las directrices solo hablan de acceso y tarifas: dónde aparece Muse dentro de WhatsApp sigue en investigación."
      ],
      hacer: "Haz una lista de los clientes que usan bots o agentes de IA en WhatsApp Business y revisa con el proveedor qué pasa si Meta cambia sus términos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/cma-forces-meta-to-treat-rival-ai-agents-like-any-other-whatsapp-business/" }]
    },
    {
      id: "paname", dep: "data", peso: "secundaria",
      etiquetas: ["Privacidad", "CNIL", "IA"],
      titular: "Francia lanza PANAME, una herramienta gratis pa’ ver si un modelo de IA se aprendió datos personales",
      corto: "La CNIL lanza PANAME pa’ auditar IA",
      cuerpo: "La CNIL, el regulador francés de privacidad, junto a Inria, PEReN y ANSSI, publicó PANAME 0.1.0, una librería de Python gratis y de código abierto (licencia MIT) que prueba si un modelo de IA memorizó datos personales de su entrenamiento. Trae 13 técnicas de inferencia de pertenencia y 3 de reconstrucción, y genera un informe en inglés o francés. Unas 30 empresas voluntarias la probaron antes del lanzamiento. Sus creadores aclaran que un resultado limpio no descarta una fuga y que el informe no es un certificado de cumplimiento.",
      cifras: [
        { v: "13 + 3", t: "técnicas de inferencia de pertenencia y de reconstrucción en la versión 0.1.0" },
        { v: "~30", t: "empresas voluntarias la probaron antes de salir" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/cnils-free-test-checks-whether-ai-models-give-away-personal-data/" }]
    },

    {
      id: "tiktok-disney", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Disney+", "Creadores"],
      titular: "Los videos de TikTok se mudan a Disney+, y los creadores podrán usar personajes de Disney",
      corto: "TikTok entra en Disney+",
      cuerpo: "TikTok amplió su alianza con Disney: sus videos cortos tendrán un espacio propio en Verts, la sección de video corto de la app móvil de Disney+, que se refrescará con frecuencia pa’ que los creadores lleguen a audiencias nuevas. En las próximas semanas, TikTok invitará a creadores escogidos al Disney Creator Ambassador Program, con visibilidad, eventos exclusivos y apoyo profesional. A cambio, los creadores podrán usar personajes y escenas de Disney en su contenido, pero al hacerlo le dan licencia a Disney pa’ reutilizar ese material en su app.",
      cifras: [
        { v: "Verts", t: "la sección de video corto de Disney+ donde vivirá el contenido de TikTok" },
        { v: "Agosto", t: "mes en que se anunció la primera parte de la alianza" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Un video de TikTok ya no se queda en TikTok: puede terminar en una app de streaming. Pa’ los creadores con los que trabajas es una vitrina nueva, pero también un tema de derechos que hay que tener claro en los contratos.",
      hacer: "Revisa esta semana los contratos con creadores y agrega una cláusula sobre contenido que una plataforma pueda reutilizar en otras apps.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-expands-its-partnership-with-disney/877319/" }]
    },
    {
      id: "linkedin-personal", dep: "content", peso: "secundaria",
      etiquetas: ["LinkedIn", "Formatos", "Orgánico"],
      titular: "LinkedIn se pone más personal: suben los posts de bodas, nacimientos y duelos",
      corto: "LinkedIn se pone más personal",
      cuerpo: "Un estudio de Bright Data, compartido por Business Insider, analizó 28,769 posts de LinkedIn de 2026 y encontró que los de matrimonios subieron 16.7 % frente a 2025, los de fallecimientos 15.3 % y los de nacimientos 11.3 %. Al mismo tiempo, un informe de GPTZero dice que el 42 % de los posts revisados de junio a octubre mostraba señales de IA. LinkedIn reportó en octubre que el tiempo en la plataforma subió 15 % interanual.",
      cifras: [
        { v: "+16.7 %", t: "posts sobre matrimonios frente a 2025" },
        { v: "42 %", t: "de los posts revisados mostraba señales de IA, según GPTZero" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/more-users-are-posting-personal-updates-on-linkedin/877321/" }]
    },

    {
      id: "fundas", dep: "rd", peso: "principal", para: ["planning", "creatividad", "content"],
      etiquetas: ["Consumo", "Regulación", "Medio Ambiente"], fecha: "16 dic 2026",
      titular: "Se acabaron las fundas gratis: desde este miércoles el colmado y el súper te las cobran",
      corto: "Desde mañana las fundas plásticas se cobran",
      cuerpo: "Desde el miércoles 16 de diciembre, los comercios del país ya no pueden regalar fundas plásticas de un solo uso. El Ministerio de Medio Ambiente emitió la resolución DJ-RA-1-2026-0027, que aplica la Ley 225-20, modificada por la Ley 98-25. Pa’ 2027 fija precios mínimos orientativos de RD$2.00 por funda de un solo uso y RD$1.00 pa’ las que tengan al menos 50 % de material reciclado certificado. Cada comercio pone su precio, pero no puede ser menor que lo que le costó, no puede regalarla ni meterla en el precio de otros productos, y tiene que salir aparte en el comprobante fiscal. Nadie puede obligarte a comprar funda, y se quedan fuera las de higiene pa’ frutas, carnes o productos a granel. La fiscalización sistemática empieza el 17 de febrero de 2027.",
      cifras: [
        { v: "RD$2.00", t: "precio mínimo orientativo por funda de un solo uso en 2027" },
        { v: "RD$1.00", t: "pa’ fundas con al menos 50 % de material reciclado certificado" },
        { v: "17 feb 2027", t: "arranca la fiscalización sistemática" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Llega en plena compra navideña, cuando el súper está más lleno. Supermercados, farmacias y tiendas tienen que explicarle a la gente el cambio, y las marcas pueden ponerse del lado del cliente con bolsas reutilizables y mensajes claros.",
      hacer: "Llévale esta semana a tus clientes de retail una pieza que explique el cobro de las fundas en tres líneas, más una idea de funda reutilizable con su marca.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/planeta/medioambiente/2026/12/14/prohibicion-entregar-fundas-plasticas-gratis-comienza-16-de-diciembre/3749612" },
        { nombre: "El Dinero", url: "https://eldinero.com.do/391803/este-martes-entra-en-vigor-la-ley-de-residuos-solidos-que-regula-uso-de-fundas-plasticas/" }
      ]
    },
    {
      id: "adora", dep: "rd", peso: "secundaria", para: ["medios", "data"],
      etiquetas: ["Medios", "Radio", "Regulación"], fecha: "15 dic 2026",
      titular: "La comisión que regula los contenidos en radio y espectáculos lleva meses sin director, y ADORA pide orden",
      corto: "ADORA pide que alguien regule los contenidos",
      cuerpo: "El Día reporta que la Comisión Nacional de Espectáculos Públicos y Radiofonía, del Ministerio de Cultura, casi no se ve y no tiene titular desde que José Antonio Aybar renunció, unos tres meses después de su nombramiento por el Decreto 289-25 del 3 de junio de 2025. Mientras, en espacios de radio y digitales crecen el lenguaje obsceno y los contenidos que promueven antivalores. Rosa Olga Medrano, presidenta de la Asociación Dominicana de Radiodifusoras (ADORA), pidió que la Comisión y el Ministerio de Cultura asuman su responsabilidad y haya sanciones. El reportaje también apunta a los sectores políticos y empresariales que financian esos espacios.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Si el regulador no actúa, la seguridad de marca le toca a la agencia. Saber en qué programas sale la pauta de cada cliente es parte del trabajo.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/estado-ha-relegado-responsabilidad-de-regular-contenidos-en-los-medios/" }]
    },
    {
      id: "lidom-canciones", dep: "rd", peso: "secundaria", para: ["content", "creatividad", "medios"],
      etiquetas: ["Béisbol", "Música", "Lidom"], fecha: "15 dic 2026",
      titular: "Del merengue al urbano: las canciones con que los peloteros de Lidom salen a batear",
      corto: "Las canciones de los peloteros de Lidom",
      cuerpo: "Diario Libre se metió en la música de los bateadores de Lidom. Cuando suena «El lápiz», de Los Hermanos Rosario, el Quisqueya sabe que viene Emilio Bonifacio, capitán del Licey, y su coordinador de entretenimiento dice que esa canción ya es como una marca. Randy Florentino, receptor del Escogido, cambió «Mesías», de Averly Morillo, por «Kikia», de Mestizo Is Back, y «Bby wow», de Karol G, Omer Fedi y Tainy. Su compañero José Marmolejos, candidato a Jugador Más Valioso, batea con «Bamboleo», de Sergio Vargas.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Con el torneo entrando en la recta final, la canción de cada pelotero es un activo que el fanático reconoce al primer compás. Pa’ content es material listo pa’ trends, y pa’ las marcas patrocinadoras, un gancho.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/15/las-canciones-de-los-peloteros-de-lidom-motivacion-identidad-y-mas/3742354" }]
    },
    {
      id: "frutas", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Consumo", "Navidad", "Precios"], fecha: "14 dic 2026",
      titular: "Las uvas rojas pueden costar RD$49 más la libra según el súper donde compres",
      corto: "Frutas navideñas: los precios cambian según el súper",
      cuerpo: "elDinero comparó los precios de las frutas navideñas (manzanas, uvas, peras y frutos secos) en cuatro cadenas de supermercados del Distrito Nacional. La mayor diferencia está en las uvas rojas: la libra cuesta RD$169 en La Sirena y Bravo, RD$179 en Plaza Lama y RD$218 en Supermercado Nacional, RD$49 más entre la más barata y la más cara.",
      cifras: [
        { v: "RD$49", t: "diferencia por libra de uvas rojas entre el súper más barato y el más caro" },
        { v: "4", t: "cadenas comparadas en el Distrito Nacional" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391791/como-andan-los-precios-de-las-frutas-navidenas-en-los-supermercados/" }]
    },
    {
      id: "empleo-mujeres", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Datos", "ONE", "Empleo"], fecha: "15 dic 2026",
      titular: "El empleo formal femenino crece 5.3 %, casi el doble que el de los hombres",
      corto: "El empleo formal femenino crece 5.3 %",
      cuerpo: "Según el Boletín Trimestral del Directorio de Empresas de la ONE, a septiembre de 2026 había 1,284,693 mujeres con empleo formal, un alza de 5.3 % en un año, mientras los hombres crecieron 2.9 % hasta 1,389,482. Los hombres siguen siendo mayoría en 13 de 21 sectores, pero las mujeres son el 80.3 % en actividades artísticas, de entretenimiento y recreativas, el 75.6 % en salud y el 56.1 % en actividades financieras y de seguros.",
      cifras: [
        { v: "+5.3 %", t: "crecimiento del empleo formal femenino a septiembre" },
        { v: "1,284,693", t: "mujeres ocupadas en el sector formal" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/empleo/2026/12/15/el-empleo-formal-femenino-crece-pero-hombres-dominan-sectores/3749356" }]
    },
    {
      id: "goya", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Cine", "Premios"], fecha: "15 dic 2026",
      titular: "¡Wepa! «Bajo el Mismo Sol» lleva a RD a los Premios Goya 2027",
      corto: "«Bajo el Mismo Sol» va a los Goya",
      cuerpo: "La película «Bajo el Mismo Sol», dirigida por Ulises Porra Guardiola y coproducida con España, consiguió su nominación a Mejor Película Iberoamericana en los Premios Goya 2027. La ceremonia será el 6 de febrero en Pamplona.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/el-cine-dominicano-con-bajo-el-mismo-sol-consigue-su-nominacion-a-los-premios-goya-2027/" }]
    },
    {
      id: "ciberdelincuencia", dep: "rd", peso: "secundaria", para: ["data"],
      etiquetas: ["Ciberseguridad", "Regulación"], fecha: "14 dic 2026",
      titular: "Abinader ratifica el protocolo pa’ compartir pruebas electrónicas con otros países",
      corto: "RD ratifica protocolo de ciberdelincuencia",
      cuerpo: "El presidente Luis Abinader ratificó el Segundo Protocolo adicional al Convenio sobre la Ciberdelincuencia, que busca agilizar la obtención de pruebas electrónicas en investigaciones penales y ampliar el intercambio de información digital con otros países. RD lo había firmado el 30 de enero de 2023; el Congreso lo aprobó con la Resolución 100-26 (Senado, 7 de octubre; Diputados, 3 de noviembre) y fue promulgado el 30 de noviembre.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/politica/gobierno/2026/12/14/luis-abinader-ratifica-segundo-protocolo-sobre-ciberdelincuencia/3749466" }]
    }
  ],

  pizarra: ["chatgpt-retencion", "intermarche", "pinterest-q5", "cma-whatsapp", "tiktok-disney", "fundas"],

  frases: [
    { dep: "medios", texto: "En ChatGPT entran anunciantes por miles, pero la mitad no vuelve al mes siguiente. Probar no es lo mismo que quedarse.", uso: "pa’ conversaciones de pilotos en IA conversacional" },
    { dep: "creatividad", texto: "Intermarché le hizo secuela a su lobo y la segunda parte sacó mejor nota que la primera.", uso: "pa’ defender plataformas creativas de largo plazo" },
    { dep: "planning", texto: "Pinterest lo dice claro: los últimos días de diciembre no son tiempo muerto, la gente está planificando el año.", uso: "pa’ vender pauta en el Q5" },
    { dep: "data", texto: "En el Reino Unido, Meta ya no puede cerrarle WhatsApp a los agentes de IA de la competencia.", uso: "pa’ conversaciones de agentes de IA y mensajería" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "La mitad de los anunciantes de ChatGPT no repite" },
      { id: "creatividad", texto: "La secuela del lobo de Intermarché" },
      { id: "planning", texto: "El Q5 de Pinterest" },
      { id: "data", texto: "WhatsApp abierto a la IA rival en el Reino Unido" },
      { id: "content", texto: "TikTok dentro de Disney+" },
      { id: "rd", texto: "Zoom a RD: se acabaron las fundas gratis" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "chatgpt-retencion", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "pinterest-q5", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "No apagues la pauta el 26: según Pinterest, el 55 % de sus usuarios semanales siguió comprando después de Navidad, y en el Q5 los costos de anuncios bajan."
    },
    data: {
      tipo: "secreto", nota: "cma-whatsapp", titulo: "Destapa el expediente",
      texto: "La CMA obliga a Meta a dejar que los agentes de IA rivales les escriban por WhatsApp a los números [[+44]], con tarifas no peores que las del [[8 de diciembre]]."
    },
    rd: {
      tipo: "pregunta", nota: "fundas", titulo: "La pregunta del patio",
      p: "¿Cuál es el precio mínimo orientativo de una funda plástica de un solo uso en 2027?",
      opciones: ["RD$1.00", "RD$2.00", "RD$5.00"], correcta: 1,
      explicacion: "Medio Ambiente fijó RD$2.00 pa’ las de un solo uso y RD$1.00 pa’ las que tengan al menos 50 % de material reciclado certificado. Cada comercio pone su precio, pero no puede ser menor que lo que le costó."
    }
  }
};
