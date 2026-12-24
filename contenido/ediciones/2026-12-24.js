/*
  El Pulso Publicitario · edición N.º 358 · 24 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 358,
  fechaISO: "2026-12-24",
  fecha: "Jueves 24 de diciembre 2026",
  fechaCorta: "24 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "La gente sigue comprando, pero compara más: el que explique bien por qué vale lo que cuesta empieza 2027 con ventaja.",
    largo: "En EE. UU. el gasto navideño creció 5 %, y lo que se vende en línea va tres veces más rápido que la tienda. Aquí en el patio, el comercio subió 7.9 % en noviembre, pero en la bomba mucha gente se está pasando de la premium a la regular porque la diferencia ya se siente. Las dos cosas caben en la misma cartera: hay dinero, y hay cuidado. El consejo de hoy es corto porque es Nochebuena: piensa en un cliente y escribe, en una frase, por qué alguien pagaría un chin más por su marca. Si no te sale, ya tienes el tema de la primera reunión de enero. Y ahora sí: ¡feliz Nochebuena!",
    corto: "Escribe en una frase por qué alguien pagaría un chin más por la marca de tu cliente. Si no te sale, ese es el tema de enero.",
    porDep: {
      medios: "Una campaña automática no es una campaña sin dueño. Antes de mudarla, confirma que las conversiones se están midiendo bien.",
      creatividad: "Si el producto tiene fama de ser la opción aburrida, no lo escondas. Ponlo frente al crítico más duro que encuentres.",
      planning: "Mira el dato con y sin inflación antes de llevarlo a la reunión. El titular dice una cosa y el bolsillo, otra.",
      data: "Escribe cuánto tiempo guardas cada dato y por qué. Si nadie puede contestar, ese dato no debería estar ahí.",
      content: "Mandar un producto de regalo y pagar un contenido son dos cosas distintas. Decide cuál quieres antes de pedir alcance.",
      rd: "Esta noche la gente está en la mesa, no en el feed. Si la marca va a hablar, que acompañe y no interrumpa."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google manda las campañas Smart nuevas a Performance Max · Merchant Center les enseña a las agencias quién va perdiendo en la búsqueda con IA · Nielsen se queda midiendo a NBCUniversal y Peacock" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Stella Artois sienta su cerveza sin alcohol frente a los criticones de «Emily in Paris» · El diseño de 2027 viene torcido, cálido y con prueba de que lo hizo gente · Adobe pone un botón pa’ apagar la IA" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "El gasto navideño en EE. UU. sube 5 %, el doble que en 2025 · Comprar con IA crece, pero un jefe de agencia pide calma pa’ 2027" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "La FTC les escribe a cuatro apps y sitios por los datos de menores · Meta prueba reconocer al cliente que vuelve hasta 90 días después" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "El contenido pagado alcanza casi siete veces lo que alcanza el regalado, según Digiday · En TikTok Live, 1 % de los que regalan pone 92 % del valor" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "La gasolina regular le gana terreno a la premium · La economía crece 5.1 % en noviembre y el comercio, 7.9 % · Las remesas se mudan al banco · Las canciones de la Navidad dominicana · Mafe Films llega a ViX · Alquilar traje sigue vivo · Harry Potter, de madrugada" }
  },

  notas: [
    {
      id: "smartpmax", dep: "medios", peso: "principal",
      etiquetas: ["Google Ads", "Performance Max", "Pymes"],
      titular: "Google le cierra la puerta a la campaña más fácil: las Smart nuevas ahora se van pa’ Performance Max",
      corto: "Google manda las Smart a Performance Max",
      cuerpo: "La ayuda de Google Ads ahora dice que las campañas Smart, las que un negocito montaba en 15 minutos, fueron «actualizadas a Performance Max», y manda ahí al que quiera crear una nueva. PPC Land revisó 16 páginas de ayuda en inglés el 23 de diciembre, y 14 ya traían el aviso; la página principal en español todavía tenía el texto viejo. Las campañas Smart que ya existen se pueden seguir manejando, y Google no ha dicho si las va a convertir ni cuándo. El cambio pesa: la guía de Google pide al menos 15 conversiones en 30 días pa’ que Performance Max dé resultados estables.",
      cifras: [
        { v: "15", t: "conversiones en 30 días, el mínimo que pide Google pa’ resultados estables en Performance Max" },
        { v: "14 de 16", t: "páginas de ayuda en inglés ya traen el aviso" },
        { v: "Sin fecha", t: "límite anunciada pa’ las campañas Smart que ya existen" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Muchas pymes entraron a Google por ahí, a veces sin medir ninguna conversión. En Performance Max eso se paga: sin medición, el gasto puede quedar limitado y el sistema aprende a ciegas.",
      hacer: "Buscar en las cuentas de clientes pequeños cuáles siguen en campañas Smart, y revisar si llegan a 15 conversiones al mes antes de mudarlas.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-easiest-ad-campaign-now-comes-with-a-forwarding-address/" }]
    },
    {
      id: "merchantagencias", dep: "medios", peso: "secundaria",
      etiquetas: ["Google", "Búsqueda con IA", "Retail"],
      titular: "Google les enseña a las agencias cuáles clientes van detrás de la competencia en la búsqueda con IA",
      corto: "Google muestra quién va detrás en la búsqueda con IA",
      cuerpo: "Merchant Center for Agencies ahora documenta una página de «AI Insights» que junta a toda la cartera en una sola pantalla. Compara la cuota de voz de cada cliente en AI Mode y AI Overviews con el promedio de sus competidores, y deja filtrar por fecha, país y categoría. Tiene sus límites: solo cuenta tráfico orgánico y consultas en inglés, en cinco países (EE. UU., Canadá, Australia, India y Nueva Zelanda), y la agencia no puede escoger a los competidores. Mide apariciones, no clics ni ventas.",
      cifras: [
        { v: "5 países", t: "tienen datos; RD no está en la lista" },
        { v: "Orgánico", t: "nada más: los anuncios pagados no entran en la cuenta" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tienes un cliente que vende en EE. UU., aquí hay una conversación nueva. Pa’ los demás, sirve pa’ ir viendo qué te van a pedir cuando llegue.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-shows-agencies-which-clients-trail-rivals-in-ai-search/" }]
    },
    {
      id: "nielsennbcu", dep: "medios", peso: "secundaria",
      etiquetas: ["Medición", "Streaming", "Nielsen"],
      titular: "Nielsen amarra a Comcast y NBCUniversal: medirá TV, streaming y celular, con Peacock en vivo incluido",
      corto: "Nielsen medirá a NBCUniversal y Peacock",
      cuerpo: "Nielsen firmó un acuerdo de varios años pa’ medir a Comcast, NBCUniversal y Peacock en TV lineal, streaming y móvil. Cubre la señal nacional, las estaciones locales y los canales gratis con anuncios (FAST). Peacock usará la medición de Nielsen pa’ transmisiones en vivo y anuncios, y NBCUniversal también licenciará sus datos por persona y de audiencias avanzadas. No dijeron cuánto cuesta ni cuántos años dura.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Con una misma vara pa’ la tele y el streaming se hace más fácil comparar un partido en NBC con el mismo partido en Peacock. Si tu cliente pauta allá, pide el dato junto, no en dos reportes.",
      fuentes: [
        { nombre: "TheWrap", url: "https://www.thewrap.com/industry-news/business/nielsen-multi-year-measurement-deal-comcast-nbcuniversal/" },
        { nombre: "TheDesk", url: "https://thedesk.net/2026/12/nielsen-comcast-nbc-universal-measurement-agreement/" }
      ]
    },

    {
      id: "stellaemily", dep: "creatividad", peso: "principal",
      etiquetas: ["Netflix", "Sin alcohol", "Campaña"],
      titular: "Stella Artois le sirve su cerveza sin alcohol al público más criticón: la agencia de «Emily in Paris»",
      corto: "Stella Artois se mide con los de «Emily in Paris»",
      cuerpo: "Stella Artois y Netflix sacaron «A Taste Above Judgment», con Sylvie, Luc y Julien, los de la agencia ficticia de «Emily in Paris», que hoy estrena su sexta y última temporada. En una pieza, Julien y Luc cambian la ropa a la medida por suéteres navideños feos con tal de tomarse una Stella; en la otra, Sylvie llega a una galería dispuesta a criticarlo to’ y se le ablanda el juicio con la cerveza. La hizo GUT New York con el estudio creativo de Netflix. En EE. UU., Reino Unido y Canadá sale la 0.0 %, y en México y Brasil, la Pure Gold. Canadá verá el anuncio antes que la cerveza, que llega a principios de 2027.",
      cifras: [
        { v: "290M+", t: "de vistas suman las cinco temporadas anteriores, entre 2023 y mediados de 2026" },
        { v: "5", t: "mercados, con dos cervezas distintas según el país" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "A una cerveza sin alcohol siempre le cae la duda de si sabe igual. La marca no la esquivó: se la dio a probar a unos personajes famosos por juzgar. Cuando el crítico cambia de opinión, no hay que explicar más na’.",
      hacer: "Escribir la crítica más repetida contra un producto de tu cliente y buscar quién sería su juez más duro. Bocetar una escena donde ese juez cambie de opinión.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/canada-gets-the-stella-artois-ad-before-it-gets-the-beer/" }]
    },
    {
      id: "diseno2027", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Tendencias", "Diseño", "2027"],
      titular: "El diseño de 2027 viene torcido y cálido, y va a tener que probar que lo hizo gente",
      corto: "Diseño 2027: torcido, cálido y con prueba",
      cuerpo: "Creative Bloq les preguntó a directores creativos pa’ dónde va el diseño gráfico en 2027. La primera respuesta: la perfección ya no impresiona, porque la IA la hace en segundos. Pero parecer hecho a mano tampoco basta, porque la IA también aprende a imitar los defectos; por eso el proceso pasa a ser parte del producto, como el video en que Apple mostró cómo hizo su nuevo logo de Music con sonido y líquido. Otras apuestas: tomar prestado el formato de otra categoría, empaques que se sientan en la mano y una valla tan bien hecha que la pondrías en tu sala.",
      listaTitulo: "Lo que piden los creativos",
      lista: [
        "Mostrar el detrás de cámaras: quién lo hizo, cómo y con qué.",
        "Preguntarse cuál categoría ya le enseñó a la gente el gesto que necesitas.",
        "Dejar de repetir el logo en 40 mockups y enseñar cómo vive la marca.",
        "Usar la nostalgia pa’ llamar la atención, pero dar una razón nueva pa’ comprar."
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Son opiniones, no datos, pero grabar el proceso cuesta poco. Pon un celular en el próximo rodaje y ya tienes otra pieza.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/features/wonky-warm-and-borrowed-the-big-graphic-design-trends-for-2027" }]
    },
    {
      id: "adobeapaga", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Adobe", "IA", "Fotografía"],
      titular: "Adobe le pone un botón de apagar a la IA de Photoshop, y el New York Times levanta su veto",
      corto: "Photoshop ya deja apagar la IA",
      cuerpo: "Photoshop y Lightroom ya traen una opción pa’ apagar las funciones de IA generativa. Llegó poco después de que el New York Times les prohibiera a sus fotógrafos freelance usar Photoshop 2027, porque ciertas herramientas podían dejar una foto marcada como hecha con IA en los metadatos. El periódico ya permite las versiones nuevas, siempre que la opción esté apagada. En la Mac está en Settings > Generative AI; en Windows, en Edit > Preferences > Generative AI. Illustrator e InDesign la reciben en enero.",
      cifras: [
        { v: "Enero", t: "llega la opción a Illustrator e InDesign" },
        { v: "Primavera 2027", t: "les toca a otras apps, como Premiere y After Effects" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Borrar un objeto con la herramienta equivocada puede ponerle etiqueta de IA a la foto en Instagram. Si el cliente exige cero IA, apágala antes de abrir el archivo.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/adobe-listened-nyt-lifts-photoshop-ban-after-addition-of-ai-off-switch" }]
    },

    {
      id: "gastonavideno", dep: "planning", peso: "principal",
      etiquetas: ["Consumo", "Navidad", "Visa"],
      titular: "En EE. UU. se soltaron los bolsillos: el gasto navideño sube 5 %, el doble que en 2025, y lo digital va tres veces más rápido que la tienda",
      corto: "El gasto navideño en EE. UU. sube 5 %",
      cuerpo: "Visa calcula que las ventas navideñas en EE. UU. crecieron 5 % en las siete semanas desde el 1 de noviembre, contra 2.5 % en la temporada de 2025. Las compras en línea subieron 9.8 % y las de tienda, 3.2 %, aunque la tienda todavía se lleva 71.1 % del dinero. Ojo con la inflación: descontada, el alza queda en 1.7 %, según dijo el economista de Visa Michael Brown a la AP. En nuestra región, Perú creció 11.3 %, Chile 7.8 % y Brasil 5.5 %; RD no está en el estudio. Mastercard, con su propia medición, da 5.7 % pa’ EE. UU.",
      cifras: [
        { v: "+5 %", t: "gasto navideño en EE. UU.; fue 2.5 % en 2025" },
        { v: "+9.8 %", t: "en línea, contra 3.2 % en tienda" },
        { v: "1.7 %", t: "de alza cuando se le quita la inflación" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Allá vive buena parte de la diáspora, así que ese ánimo también cuenta pa’ remesas, viajes y regalos. Y el reparto sirve de guía: lo digital crece más, pero la tienda sigue mandando.",
      hacer: "Pedirle a un cliente de retail sus ventas del 1 de noviembre al 20 de diciembre, separadas en tienda y en línea, y compararlas con 2025 antes de cerrar el plan de enero.",
      fuentes: [
        { nombre: "Visa", url: "https://corporate.visa.com/en/sites/visa-perspectives/newsroom/vca-2026-retail-spend-monitor.html" },
        { nombre: "AP / Anchorage Daily News", url: "https://www.adn.com/business-economy/2026/12/22/holiday-shoppers-step-up-spending-at-a-surprising-pace-despite-some-economic-pressures/" }
      ]
    },
    {
      id: "comprasia", dep: "planning", peso: "secundaria",
      etiquetas: ["IA", "Comercio", "2027"],
      titular: "Comprar con IA sube 70 % en EE. UU., pero un jefe de agencia pide calma: «no soy optimista» pa’ 2027",
      corto: "Comprar con IA crece, pero sin prisa",
      cuerpo: "Dos datos que hay que leer juntos. Adweek cita a McKinsey: más de la mitad de los consumidores del mundo usa IA pa’ comprar, según una encuesta de junio a unas 21,000 personas, y en EE. UU. la tasa de compras completadas con IA subió 70 % en un año. Del otro lado, Paul Frampton-Calero, CEO de Goodway Group, dijo en el podcast Next in Media que no es optimista con las compras por agentes en 2027: le ve más futuro en dos o tres años y cree que se ha exagerado el impacto a corto plazo.",
      cifras: [
        { v: "50 %+", t: "de los consumidores usa IA pa’ comprar, según McKinsey" },
        { v: "+70 %", t: "la tasa de compras completadas con IA en EE. UU." }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Crecer 70 % desde una base chiquita sigue siendo chiquito. Hoy la gente usa la IA más pa’ comparar que pa’ pagar: ten la información del producto clara y deja el gran presupuesto pa’ después.",
      fuentes: [
        { nombre: "Adweek", url: "https://www.adweek.com/commerce/7-moves-that-shaped-agentic-shopping-in-2026/" },
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/daily-news-roundup/thursday-24122026/" }
      ]
    },

    {
      id: "ftcmenores", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Menores", "FTC"],
      titular: "La FTC les manda carta a cuatro apps y sitios: digan qué hacen con los datos de los niños y cuándo los borran",
      corto: "La FTC aprieta con los datos de menores",
      cuerpo: "La Comisión Federal de Comercio de EE. UU. les advirtió el 22 de diciembre a cuatro operadores de apps y sitios que podrían estar dirigidos a menores. No dijo cuáles son. Les señala dos huecos en sus avisos de privacidad: no traen una política escrita de cuánto tiempo guardan los datos, y no explican pa’ qué usan los identificadores persistentes, como los que siguen a un aparato de un sitio a otro. La regla COPPA permite usarlos sin permiso de los padres solo pa’ operaciones internas, nunca pa’ segmentar anuncios ni armar perfiles. La carta no declara culpable a nadie, pero cada violación puede costar hasta US$53,088.",
      cifras: [
        { v: "US$53,088", t: "la multa máxima por cada violación" },
        { v: "4", t: "operadores avisados, sin nombres" },
        { v: "22 abr 2026", t: "entró completa la regla nueva" }
      ],
      listaTitulo: "Lo que tiene que decir el aviso",
      lista: [
        "Pa’ qué se recogen los datos del menor y por qué hace falta guardarlos.",
        "En qué plazo se borran.",
        "Qué operaciones internas usan identificadores, y cómo se evita que terminen en publicidad segmentada."
      ],
      hacer: "Si un cliente tiene app, juego o sitio pa’ niños, pedir la lista de píxeles y SDK instalados y confirmar que el aviso diga cuándo se borra cada dato.",
      fuentes: [
        { nombre: "FTC", url: "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-warns-four-companies-about-compliance-childrens-privacy-law" },
        { nombre: "PPC Land", url: "https://ppc.land/ftc-warns-four-firms-over-what-their-kids-privacy-notices-leave-out/" }
      ]
    },
    {
      id: "meta90", dep: "data", peso: "secundaria",
      etiquetas: ["Meta", "Atribución", "Píxel"],
      titular: "Meta quiere reconocer al cliente que vuelve: un ajuste nuevo empareja sus visitas hasta 90 días después",
      corto: "Meta reconoce al cliente por 90 días",
      cuerpo: "Algunos anunciantes están viendo en Events Manager una opción pa’ emparejar más eventos con sus clientes, según reportó el especialista Jon Loomer. Funciona así: alguien compra y deja su nombre, correo o teléfono. Si vuelve al sitio en los próximos 90 días con el mismo navegador, aunque solo mire un producto, Meta puede usar esos datos guardados en la cookie pa’ saber que es la misma persona.",
      cifras: [{ v: "90 días", t: "pa’ reconocer a un cliente que ya dejó sus datos" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Los números pueden mejorar sin que la campaña haya cambiado. Si lo prendes, anota la fecha en el reporte y verifica que el aviso de privacidad del cliente lo cubra.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/meta-adds-more-data-to-help-connect-ads-to-conversions/886665/" }]
    },

    {
      id: "pagadoregalado", dep: "content", peso: "principal",
      etiquetas: ["Creadores", "Formatos", "Digiday"],
      titular: "Regalar producto no es lo mismo que pagar: el contenido pagado promedia 334,055 vistas y el regalado, 48,008",
      corto: "Pagado contra regalado: 334,055 vistas a 48,008",
      cuerpo: "Digiday analizó 1,755 publicaciones de 20 campañas de marca con creadores. Las pagadas promediaron 334,055 vistas y las de producto regalado, 48,008. Entre las pagadas, la foto o el video de estilo, donde el producto se ve bonito y sin explicación, fue lo que más alcanzó: 707,646 vistas, contra 250,764 de las demostraciones. Pero hay una vuelta: en las demostraciones, el contenido regalado logró mejor interacción que el pagado. Digiday aclara que las marcas suelen ponerle pauta a lo pagado, así que la comparación no es pareja.",
      cifras: [
        { v: "334,055", t: "vistas promedio del contenido pagado" },
        { v: "48,008", t: "vistas promedio del producto regalado" },
        { v: "707,646", t: "vistas promedio del contenido de estilo pagado" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Cada formato tiene su trabajo. La demostración de quien recibió el producto suena más sincera, y la pieza de estilo rinde cuando hay presupuesto detrás.",
      hacer: "Separar los contenidos de creadores de 2026 en pagados y regalados, y dentro de cada grupo, en demostración y estilo. Comparar vistas e interacción antes de repartir el presupuesto de enero.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/digiday-research-how-content-formats-shape-creator-campaign-performance/" }]
    },
    {
      id: "tiktoklive", dep: "content", peso: "secundaria",
      etiquetas: ["TikTok Live", "Creadores", "Ingresos"],
      titular: "En TikTok Live, 1 % de los que regalan pone 92 % del valor, y el en vivo típico deja US$15.37",
      corto: "TikTok Live vive de 1 % de los que regalan",
      cuerpo: "TikMonitor siguió 203,159 transmisiones de TikTok Live en 2026 y encontró que casi to’ el dinero viene de muy poca gente: desde abril, 1 % de los que mandan regalos puso 92 % del valor. La mitad de los en vivos dejó US$15.37 o menos, y uno de cada diez no ganó nada. El tiempo ayuda: casi la mitad de los que duraron 15 minutos o menos salió en cero, mientras que los de cuatro a ocho horas ganaban típicamente US$36.97 por hora. Son estimados, y la muestra solo incluye a los creadores que siguen los usuarios de la herramienta.",
      cifras: [
        { v: "92 %", t: "del valor viene de 1 % de los que regalan" },
        { v: "US$15.37", t: "la mediana de ingresos por transmisión" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ una marca, el en vivo no se justifica por los regalos. Dale otra meta, como preguntas contestadas o pedidos por WhatsApp, y págale al creador una tarifa clara.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/23/tiktok-live-gift-percentage-tik-monitor/" }]
    },

    {
      id: "gasolinaregular", dep: "rd", peso: "principal", para: ["planning", "creatividad", "data"],
      etiquetas: ["Consumo", "Precios", "Combustibles"], fecha: "24 dic 2026",
      titular: "En la bomba se nota el bolsillo: la gasolina regular pasa de 30 % a 39 % del consumo entre febrero y noviembre",
      corto: "La gasolina regular le gana terreno a la premium",
      cuerpo: "Santo Domingo.— El dominicano no dejó de echar gasolina, pero está cambiando la que echa. Según el centro de estudios DASA, citado por El Día, la regular pasó de 30 % a 39 % del consumo de gasolina entre febrero y noviembre. La razón está en la diferencia: comprar 10 galones de regular en vez de premium ahorraba RD$176 en febrero y RD$438 en noviembre. El economista Abraham José Victoria lo llama «downtrading», o sea, seguir comprando lo mismo pero en su versión más barata. En total, el consumo de gasolina subió 4.9 % de enero a noviembre.",
      cifras: [
        { v: "30 % → 39 %", t: "el peso de la gasolina regular, de febrero a noviembre" },
        { v: "RD$438", t: "se ahorran en 10 galones de regular; en febrero eran RD$176" },
        { v: "+4.9 %", t: "el consumo total de gasolina en 11 meses" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Cuando la diferencia de precio se siente, la gente baja un escalón sin salir de la categoría. Eso le puede pasar a cualquier cliente con versión premium: cerveza, detergente, plan de datos.",
      hacer: "Calcular la diferencia de precio en pesos entre la versión premium de un cliente y la opción más barata, hoy y en febrero. Si creció, preparar un mensaje que explique qué compra ese dinero extra.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/consumo-de-combustibles-aumenta-5-y-cambia-la-preferencia-entre-gasolinas/" }]
    },
    {
      id: "imaenoviembre", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Economía", "Banco Central", "Comercio"], fecha: "23 dic 2026",
      titular: "La economía dominicana crece 5.1 % en noviembre, y el comercio va por encima con 7.9 %",
      corto: "La economía crece 5.1 % en noviembre",
      cuerpo: "Santo Domingo.— El Banco Central informó que la actividad económica creció 5.1 % en noviembre frente al mismo mes de 2025. El acumulado del año queda en 4.8 %, por encima del 4.5 % previsto. El comercio subió 7.9 %, empujado por los supermercados, los hipermercados y los vehículos de motor. Hoteles, bares y restaurantes crecieron 4.6 %. Son cifras preliminares.",
      cifras: [
        { v: "5.1 %", t: "creció la economía en noviembre" },
        { v: "7.9 %", t: "creció el comercio" },
        { v: "4.8 %", t: "el acumulado de enero a noviembre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es un buen dato pa’ poner en contexto las ventas de un cliente de retail: si creció menos que el comercio, toca preguntar por qué antes de armar el 2027.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/la-economia-dominicana-crecio-5-1-en-noviembre/" }]
    },
    {
      id: "remesasbanco", dep: "rd", peso: "secundaria", para: ["planning", "medios", "data"],
      etiquetas: ["Remesas", "Banca", "Diáspora"], fecha: "23 dic 2026",
      titular: "Las remesas se están mudando al banco: las remesadoras bajan de 96.1 % a 62.9 % desde 2010",
      corto: "Las remesas se mudan al banco",
      cuerpo: "Entre enero y octubre entraron US$10,598.4 millones en remesas, 7.3 % más que en el mismo período de 2025. Pero cambió la puerta por donde llegan: las instituciones financieras pasaron de manejar 3.9 % en 2010 a 37.1 % en octubre de 2026, según datos del Banco Central que reporta Diario Libre. El envío promedio es de US$275.5, contra US$250.1 en 2020.",
      cifras: [
        { v: "US$10,598.4M", t: "en remesas de enero a octubre" },
        { v: "37.1 %", t: "ya llega por instituciones financieras" },
        { v: "US$275.5", t: "el envío promedio" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Hay pelea por ese cliente en dos países a la vez. Un banco tiene que convencer al que manda allá y al que recibe aquí, con mensajes distintos.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/23/remesadoras-pierden-terreno-como-canal-de-pago-de-las-divisas/3756669" }]
    },
    {
      id: "cancionesnavidad", dep: "rd", peso: "secundaria", para: ["creatividad", "medios", "content"],
      etiquetas: ["Música", "Radio", "Navidad"], fecha: "24 dic 2026",
      titular: "¿Por qué «Volvió Juanita» suena a Navidad si no nació navideña? La radio tuvo mucho que ver",
      corto: "Así se volvieron navideñas ciertas canciones",
      cuerpo: "Diario Libre repasa las canciones que marcan la Navidad dominicana, de «Salsa pa’ tu lechón», que Johnny Ventura grabó en 1972, a «Volvió Juanita», de la colombiana Esther Forero, en la voz de Milly Quezada. Varias no se hicieron pa’ estas fechas. El locutor Raphy D’Oleo lo explica: las emisoras necesitaban música pa’ llenar la programación, esas melodías tienen un dejo de tristeza y los dominicanos de afuera estaban regresando. Por eso pegaron también «Dominicano ausente» y «Déjame volver».",
      tocaTitulo: "¿Y eso qué?",
      toca: "Lo que hace navideña a una canción es lo que la gente siente cuando suena: volver a casa. Ese es un mejor punto de partida pa’ una campaña que otro cascabel.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/24/las-canciones-que-marcaron-la-navidad-dominicana/3757381" }]
    },
    {
      id: "mafevix", dep: "rd", peso: "secundaria", para: ["medios", "creatividad"],
      etiquetas: ["Cine dominicano", "Streaming", "ViX"], fecha: "23 dic 2026",
      titular: "Tres películas dominicanas de Mafe Films ya están en ViX, y en 2027 llegan a Prime Video",
      corto: "Mafe Films llega a ViX y a Prime Video",
      cuerpo: "«El tiburón», «La batalla de los ángeles» y «¿Qué más puedes hacerme?» están disponibles desde el 18 de diciembre en ViX pa’ Estados Unidos y Latinoamérica. En el primer trimestre de 2027 entran a Amazon Prime Video en Latinoamérica, Estados Unidos y España. Es la primera vez que la productora de la familia Germán llega a esos servicios, de la mano de la distribuidora Media Solutions Partners, de Madrid.",
      cifras: [
        { v: "3", t: "películas dominicanas en ViX desde el 18 de diciembre" },
        { v: "1T 2027", t: "llegan a Prime Video en tres mercados" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El cine de aquí ahora puede llegarle a la diáspora en su propia pantalla. Una marca que participe en una película tiene más vida después de la sala: pregúntalo al negociar.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/12/23/mafe-films-lleva-peliculas-dominicanas-a-vix-y-amazon/3757039" }]
    },
    {
      id: "alquilertrajes", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Moda", "Consumo", "Retail"], fecha: "23 dic 2026",
      titular: "Ni las tiendas en línea han podido con el alquiler de trajes: la gente quiere tocar y probarse la ropa",
      corto: "El alquiler de trajes sigue vivo",
      cuerpo: "Diario Libre visitó varios negocios de alquiler en el Gran Santo Domingo. En vestidos, la cuenta es fácil: en Statement Gala alquilar cuesta entre RD$3,000 y RD$5,000, y comprar uno en tiendas de ropa va de RD$5,290 a RD$16,900. En trajes de hombre no siempre sale más barato: alquilar en Leonardo 5th Avenue va de RD$8,973 a RD$14,000, y hay trajes en venta desde RD$7,994.45. Aun así, el negocio dice que sigue creciendo, y una clienta contó que confía más porque ya tuvo malas experiencias comprando por internet.",
      cifras: [
        { v: "RD$3,000–5,000", t: "el alquiler de un vestido de gala" },
        { v: "RD$8,973–14,000", t: "el alquiler de un traje de hombre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La confianza se paga. Si tu cliente vende ropa en línea, un video con medidas reales y una política de cambio clara contestan la duda que manda a la gente a la tienda.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/23/el-alquiler-de-trajes-se-resiste-a-pasar-de-moda/3745660" }]
    },
    {
      id: "potterrd", dep: "rd", peso: "secundaria", para: ["content", "medios"],
      etiquetas: ["Streaming", "HBO Max", "Agenda"], fecha: "25 dic 2026",
      titular: "Harry Potter llega de madrugada: la serie estrena en RD el 25 a las 4:00 a. m., y después toca to’s los domingos",
      corto: "Harry Potter estrena en RD el 25 a las 4:00 a. m.",
      cuerpo: "Revista Mercado sacó el horario dominicano de la nueva serie de HBO Max: los dos primeros episodios salen el 25 de diciembre a las 4:00 de la mañana. Los otros seis se estrenan cada domingo a las 9:00 de la noche, desde el 3 de enero hasta el 7 de febrero de 2027. Es una adaptación nueva de los libros, con Dominic McLaughlin como Harry.",
      cifras: [
        { v: "4:00 a. m.", t: "del 25 de diciembre, hora de RD" },
        { v: "Domingos 9 p. m.", t: "del 3 de enero al 7 de febrero" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Son seis domingos seguidos con la gente comentando lo mismo a la misma hora. Prepara al equipo de comunidad pa’ participar con ingenio, sin usar personajes ni imágenes de la serie sin permiso.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/actualidad/la-serie-de-harry-potter-llega-a-hbo-max-en-navidad-a-que-hora-se-estrena-en-rd-y-quien-es-quien/" }]
    }
  ],

  pizarra: ["smartpmax", "stellaemily", "gastonavideno", "ftcmenores", "pagadoregalado", "gasolinaregular"],

  frases: [
    { dep: "planning", texto: "El gasto navideño en EE. UU. subió 5 %, pero sin la inflación queda en 1.7 %. Los dos números van en la misma lámina.", uso: "pa’ presentar el contexto de consumo sin exagerar" },
    { dep: "creatividad", texto: "Stella Artois no discutió con el que duda de la cerveza sin alcohol: se la sirvió a los personajes más criticones de Netflix.", uso: "pa’ defender una idea que mira la objeción de frente" },
    { dep: "content", texto: "El contenido pagado promedió 334,055 vistas y el regalado, 48,008. Mandar una caja no es un plan de creadores.", uso: "pa’ pedir presupuesto pa’ creadores" },
    { dep: "rd", texto: "La gasolina regular pasó de 30 % a 39 % del consumo en nueve meses: la gente no dejó de comprar, bajó un escalón.", uso: "pa’ hablar de precio con una marca premium" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Las Smart se van a Performance Max" },
      { id: "creatividad", texto: "Stella Artois y «Emily in Paris»" },
      { id: "planning", texto: "El gasto navideño sube 5 %" },
      { id: "data", texto: "La FTC y los datos de menores" },
      { id: "content", texto: "Contenido pagado contra regalado" },
      { id: "rd", texto: "Zoom a RD: de la premium a la regular" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "smartpmax", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "gastonavideno", titulo: "Arranca la hoja", mes: "Enero",
      revela: "El gasto navideño en EE. UU. creció 5 % y lo digital, 9.8 %, según Visa. Antes de cerrar el plan de enero, compara las ventas de tu cliente en tienda y en línea con las de 2025."
    },
    data: {
      tipo: "secreto", nota: "ftcmenores", titulo: "Destapa el expediente",
      texto: "La FTC les escribió a [[cuatro operadores]] de apps y sitios por los datos de menores, y cada violación puede costar hasta [[US$53,088]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "gasolinaregular", titulo: "La pregunta del patio",
      p: "¿Cuánto pesaba la gasolina regular en el consumo total de gasolina en noviembre?",
      opciones: ["30 %", "39 %", "52 %"], correcta: 1,
      explicacion: "Subió de 30 % en febrero a 39 % en noviembre, según DASA. La diferencia con la premium pasó de RD$176 a RD$438 en 10 galones."
    }
  }
};
