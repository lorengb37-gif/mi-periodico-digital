/*
  El Pulso Publicitario · edición N.º 355 · 21 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 355,
  fechaISO: "2026-12-21",
  fecha: "Lunes 21 de diciembre 2026",
  fechaCorta: "21 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes de cerrar el año, revisa lo que compras, lo que mides y lo que publicas: ahí está el riesgo que nadie está mirando.",
    largo: "La semana de Navidad arranca con tareas de revisión. Stagwell encontró campañas corriendo en 55 SSPs y miles de dominios que nadie había escogido. YouTube cuenta las vistas de otra manera y los CPM de creadores cayeron de US$39.61 a US$23.74. Universal Music demandó a dos marcas por usar canciones sin licencia en cientos de posts, incluidos los de creadores y de una agencia. Y aquí en el patio, el bono navideño mueve RD$1,500 por tarjeta en una red donde más del 95 % de los comercios son colmados y supermercados pequeños. El consejo de hoy: antes del 31, saca el reporte de dominios, cambia las vistas por métricas que se puedan defender y revisa la música de cada post de la cuenta.",
    corto: "Antes del 31: reporte de dominios, métricas que se puedan defender y música con licencia en cada post.",
    porDep: {
      medios: "Saca el reporte de dominios de tu DSP y escoge uno al azar. Si nadie sabe por qué está ahí, ya tienes tarea pa’ enero.",
      creatividad: "La nostalgia funciona, pero el permiso del dueño de la obra se pide meses antes. Si la idea usa una película o un personaje, habla con el dueño de los derechos desde el brief.",
      planning: "En 2027 vas a competir con la inteligencia propia de cada cliente, no con la IA de siempre. Empieza a juntar los datos del cliente que nadie más tiene.",
      data: "Una canción en un post de marca necesita licencia del sonido y de la composición. Que eso quede escrito en el contrato con cada creador.",
      content: "No le vendas al cliente vistas de YouTube a partir de agosto como si fueran las de antes. Llévale vistas comprometidas, tiempo de visualización y ventas.",
      rd: "En diciembre el colmado manda: bono navideño, pollo y precios. La marca de consumo masivo que esté en el punto de venta se lleva la Nochebuena."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Los compradores retoman el control de la programática: Stagwell y su campaña de 55 SSPs · LinkedIn: CTV sube 50 % la interacción de ServiceNow · Perion se queda sin rival y va a votación el 31" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Muppets, «Mi pobre angelito» y Ferris Bueller: la nostalgia con permiso manda en los anuncios navideños · Nike vende casi 100,000 Air Force 1 con «GTA VI»" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "WPP, Horizon y Forrester dicen qué va a mover a las agencias de medios en 2027 · Las películas de Marvel se ven 12 % más en EE. UU. sin estreno nuevo" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Universal Music demanda a Ryze y Jovani por música en cientos de posts de marca · Wyden revive la prohibición de anuncios segmentados y Hochul veta dos leyes de privacidad" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Desde el cambio de YouTube, los CPM de creadores bajan de US$39.61 a US$23.74 · YouTube deja crear efectos para Shorts conversando con la IA" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Bono navideño de RD$1,500 en 10,000 comercios · 60.8 % de los vehículos importados son usados · Altice se recupera del corte del ARCOS-1 · 24.2 millones de pollos pa’ diciembre · Precios en el Merca · Vicente García sinfónico" }
  },

  notas: [
    {
      id: "programatica", dep: "medios", peso: "principal",
      etiquetas: ["Programática", "Curación", "Agentes de IA"],
      hilo: "Revisa antes de cerrar",
      titular: "Los compradores quieren el timón de la programática, y Stagwell encontró campañas corriendo en 55 SSPs",
      corto: "Programática: el comprador retoma el control",
      cuerpo: "En la edición de diciembre del Digiday Programmatic Marketing Summit, en Nashville, el tema que dominó fue que el lado comprador está retomando el control del mercado programático: la optimización de la ruta de suministro se está convirtiendo en curación propia de inventario, y los agentes de IA abren la puerta pa’ manejar mejor las compras. Wayne Blodwell, de Stagwell Media, contó que al llegar a la agencia sacó los reportes de a dónde iba el dinero y encontró campañas que corrían en 55 SSPs y en cientos de miles de dominios, con un equipo que se recostaba demasiado en las recomendaciones del DSP. En tres meses lanzaron «Control», pa’ que el anunciante fije sus propias reglas de seguridad, idoneidad, suministro y audiencias. Su consejo: saca el reporte de dominios, escoge uno al azar y pregúntate si lo conoces. Por su lado, Butler/Till mantiene a una persona revisando cada cambio que hace el agente y espera que los agentes manejen más del 10 % de sus compras a principios del próximo año.",
      cifras: [
        { v: "55 SSPs", t: "por los que corría una sola campaña cuando Blodwell llegó a Stagwell" },
        { v: "3 meses", t: "lo que tardó Stagwell en lanzar «Control» pa’ que el anunciante ponga sus reglas" },
        { v: "+10 %", t: "de las compras de Butler/Till que manejarían agentes de IA al arrancar el año" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Si tu plan programático depende de lo que el DSP recomienda, no sabes bien dónde sale la marca. Ahora que los agentes van a comprar más, el que no tenga sus reglas escritas va a tener menos control.",
      hacer: "Esta semana, sacar el reporte de dominios de la campaña programática más grande, revisar 20 dominios al azar y armar una lista de inclusión y exclusión pa’ arrancar enero.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/digiday-programmatic-marketing-summit-december-2026-recap-as-ai-reshapes-programmatic-the-buy-side-wants-control/" }]
    },
    {
      id: "linkedinctv", dep: "medios", peso: "secundaria",
      etiquetas: ["CTV", "LinkedIn", "B2B"],
      titular: "LinkedIn saca números de su CTV: ServiceNow sube 50 % la interacción y baja 27 % el costo por clic",
      corto: "LinkedIn presume su CTV con ServiceNow y Atlassian",
      cuerpo: "LinkedIn compartió datos nuevos de sus anuncios en CTV, que lanzó en 2024 con espacios en Paramount, Roku y Samsung. Atlassian los usó pa’ ganar exposición y logró un aumento de 120 % en la interacción de la parte baja del embudo. ServiceNow los metió en su estrategia de embudo completo y consiguió 50 % más de interacción y 27 % menos en el costo por clic. LinkedIn recomienda ver el CTV como el primer paso: alcanzar en la TV al comité de compra y luego impactar de nuevo a esa audiencia con anuncios en el feed y formularios de Lead Gen. Cita además un estudio de Kantar según el cual combinar el CTV con otros formatos de LinkedIn duplica su efectividad pa’ crecer el reconocimiento.",
      cifras: [
        { v: "+120 %", t: "en la interacción de la parte baja del embudo de Atlassian" },
        { v: "−27 %", t: "en el costo por clic de ServiceNow, con 50 % más de interacción" },
        { v: "2x", t: "más efectivo pa’ crecer el reconocimiento al combinar CTV con otros formatos, según Kantar" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Son casos que presenta la misma plataforma, pero muestran una fórmula clara pa’ clientes B2B: TV pa’ abrir la conversación y el feed pa’ cerrar el lead.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/linkedin-shares-new-ctv-ad-stats/886392/" }]
    },
    {
      id: "perion", dep: "medios", peso: "secundaria",
      etiquetas: ["Ad Tech", "Fusiones", "Retail media"],
      titular: "Perion se queda sin pretendiente alterno y la oferta de Affle de US$11.70 por acción va a votación el 31",
      corto: "Perion va a votación con la oferta de Affle",
      cuerpo: "El postor sin nombre que había presentado una propuesta no vinculante por Perion la retiró, según anunció la empresa el 20 de diciembre. Queda sola la oferta de Affle: US$11.70 por acción en efectivo, unos US$420 millones, con una prima de 34.5 %. Perion, israelí y listada en Nasdaq, opera tecnología de anuncios en CTV, pantallas de exterior digital y redes de retail media. Los accionistas votan el 31 de diciembre y la junta sigue recomendando aprobar. Según el cálculo de PPC Land, el cierre podría llegar alrededor del 30 de enero de 2027.",
      cifras: [
        { v: "US$11.70", t: "por acción en efectivo, unos US$420 millones" },
        { v: "34.5 %", t: "de prima sobre el precio" },
        { v: "31 dic", t: "día de la votación de los accionistas" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/perions-only-rival-bidder-exits-leaving-affles-11-70-offer-alone/" }]
    },

    {
      id: "nostalgia", dep: "creatividad", peso: "principal",
      etiquetas: ["Navidad", "Nostalgia", "Propiedad intelectual"],
      titular: "Muppets, «Mi pobre angelito» y Ferris Bueller: la Navidad de 2026 se hizo con nostalgia, y con permiso",
      corto: "La nostalgia con permiso manda en Navidad",
      cuerpo: "Marketing Brew habló con las marcas detrás de varios anuncios navideños que reviven películas y series. Walmart hizo «A Who Knew Carol», su versión de «The Muppet Christmas Carol»: la planificación arrancó entre finales de primavera y principios de verano, con Disney involucrado desde el principio. De esa alianza salió un Muppet nuevo, Bagsby, basado en la funda azul de Walmart, y tres fantasmas nuevos. McDonald’s trajo de vuelta a Macaulay Culkin como Kevin, de «Mi pobre angelito»; Home Instead juntó a Jennifer Grey y Charlie Sheen 40 años después de «Ferris Bueller’s Day Off», y Quince puso a David Schwimmer con un suéter rojo, un guiño a «Friends». Según Dakota Kate Isaacs, de Quince, una cara conocida activa ese sentimiento rápido y se comparte con facilidad.",
      cifras: [
        { v: "Bagsby", t: "el Muppet nuevo que Walmart creó con Disney a partir de su funda azul" },
        { v: "40 años", t: "después de «Ferris Bueller», Jennifer Grey y Charlie Sheen vuelven juntos pa’ Home Instead" },
        { v: "Primavera", t: "cuando Walmart empezó a planificar su anuncio navideño con Disney" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La nostalgia llama la atención y se comparte rápido, pero usar una película o un personaje de verdad exige pedir el permiso con meses de anticipación. Si no se puede, queda el guiño que solo entienden los que saben, como hizo Quince.",
      hacer: "En la próxima sesión de ideas pa’ 2027, escoger para un cliente una película, novela o personaje que su público ame, y definir si se hace con licencia (y a quién hay que llamar) o como un guiño sin usar la obra.",
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/nostalgic-ip-holiday-ads-strategy-walmart-quince-home-away" }]
    },
    {
      id: "nikegta", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Colaboración", "Nike", "Videojuegos"],
      titular: "Nike se monta en «GTA VI» y vende casi 100,000 Air Force 1 en una semana, aunque el trimestre le salió flojo",
      corto: "Nike vende casi 100,000 Air Force 1 con «GTA VI»",
      cuerpo: "La colección «Vice City», que Nike hizo con «GTA VI», el Miami Heat y Cactus Jack, la marca de Travis Scott, debutó el 18 de noviembre en un juego del Heat. La camiseta se agotó antes de que terminara el partido, en lo que la NBA reportó como un récord de venta de camisetas en un solo juego, y el Heat facturó US$1.5 millones en ventas en el lugar esa noche. Nike dijo que vendió casi 100,000 pares de Air Force 1 en una semana. Aun así, el trimestre fue flojo: los ingresos bajaron 11 %, a US$11,000 millones, y la ganancia neta cayó 31 %.",
      cifras: [
        { v: "~100,000", t: "pares de Air Force 1 vendidos en una semana" },
        { v: "US$1.5M", t: "en ventas del Heat en el lugar la noche del estreno" },
        { v: "−11 %", t: "en los ingresos trimestrales de Nike, a US$11,000 millones" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/nike-finds-a-win-in-grand-theft-auto-merch-even-as-it-reports-revenue-miss/" }]
    },

    {
      id: "agencias2027", dep: "planning", peso: "principal",
      etiquetas: ["Agencias", "2027", "IA"],
      titular: "¿Qué va a mover a las agencias de medios en 2027? WPP, Horizon y Forrester responden",
      corto: "Lo que va a mover a las agencias en 2027",
      cuerpo: "Digiday les preguntó a ejecutivos de agencias qué va a influir más en las agencias de medios en 2027. Lauren Wetzel, de WPP, dice que cuando todo el mundo use IA, la diferencia va a estar en la calidad de la inteligencia: datos propios del cliente y señales en vivo, no modelos estándar que producen estrategias estándar. Bob Lord, de Horizon Media, apuesta a la transparencia en tres frentes: los datos (que el cliente sea dueño de los suyos), las decisiones (saber cómo y por qué decide una persona o un agente) y lo comercial (saber cómo gana dinero la agencia). Jay Pattisall, de Forrester, prevé que en 2027 la compra de medios con agentes se generalice y que las agencias sean más pequeñas, con su gente dedicada a los objetivos, la estrategia y las reglas.",
      cifras: [
        { v: "3", t: "transparencias que pide Horizon: de datos, de decisiones y comercial" },
        { v: "2027", t: "el año en que Forrester ve la compra de medios con agentes en todas partes" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Si la IA va a ser igual pa’ todos, la ventaja de la agencia es lo que sabe del cliente y nadie más tiene. El planner que organice esos datos va a ser el que defina la estrategia.",
      hacer: "Antes del cierre del año, hacer con cada cliente grande una lista de los datos propios que tiene y no está usando (ventas, CRM, encuestas) y escoger uno pa’ probar en el primer trimestre.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/media-buying-briefing-agency-leaders-predict-what-to-expect-in-2027/" }]
    },
    {
      id: "marvel", dep: "planning", peso: "secundaria",
      etiquetas: ["Streaming", "Audiencias", "Disney"],
      titular: "Las películas de Marvel se ven 12 % más en EE. UU. sin estreno nuevo, y los adolescentes suben 41 %",
      corto: "Marvel sube 12 % en streaming sin estreno",
      cuerpo: "Con datos de Nielsen, Disney informó que el tiempo que se pasa viendo películas de Marvel en streaming en EE. UU. subió 12 % de enero a octubre de 2026 frente al mismo período de 2025, aunque este año no llegó ninguna película nueva a streaming. En octubre, el alza fue de 42 %, hasta 2,200 millones de minutos. Por edades, los adolescentes de 12 a 17 años subieron 41 %, los de 18 a 24 años 33 % y los niños de 2 a 11 años 17 %. PPC Land advierte que la otra cifra de Disney, 2,600 millones de horas de «contenido Marvel», no dice de dónde sale y no se puede comparar.",
      cifras: [
        { v: "+12 %", t: "en tiempo visto de películas de Marvel en EE. UU., enero a octubre" },
        { v: "+41 %", t: "entre adolescentes de 12 a 17 años" },
        { v: "2,200M", t: "de minutos en octubre, 42 % más" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una franquicia vieja puede crecer en audiencia joven sin estrenar nada. Es un buen argumento pa’ no descartar el catálogo cuando se planifica con jóvenes.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/marvel-films-stream-12-more-in-the-us-with-no-new-title-added-in-2026/" }]
    },

    {
      id: "umg", dep: "data", peso: "principal",
      etiquetas: ["Derechos de autor", "Música", "Social"],
      hilo: "Revisa antes de cerrar",
      titular: "Universal Music demanda a dos marcas por usar sus canciones en cientos de posts, y en la mira están también los creadores y la agencia",
      corto: "Universal Music demanda a marcas por música en redes",
      cuerpo: "Ocho empresas de Universal Music Group presentaron dos demandas por derechos de autor en días seguidos. El 17 de diciembre fue contra Ryze, una marca de café de hongos, por «cientos de usos no autorizados» en Instagram y TikTok, incluidos más de 200 posts publicados después de que se confirmó que recibió la advertencia. Según la demanda, el programa de creadores de Ryze y una agencia que trabaja con la marca produjeron videos con música sin licencia. El 18 de diciembre fue contra Jovani, una marca de vestidos de gala, por más de 540 posts con al menos 187 grabaciones en Facebook, Instagram y TikTok. Universal pide hasta US$150,000 por obra si la infracción fue intencional. Las reglas de Meta prohíben el uso comercial de música sin licencia, y TikTok limita su biblioteca general al uso personal: las empresas deben usar la Commercial Music Library.",
      cifras: [
        { v: "540+", t: "posts de Jovani con música de Universal, según la demanda" },
        { v: "US$150,000", t: "máximo por obra que pide Universal si la infracción fue intencional" },
        { v: "200+", t: "posts que Ryze publicó después de confirmarse la advertencia" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Una canción en un post de marca necesita dos licencias: la de la grabación y la de la composición, que pueden tener dueños distintos.",
        "Que la canción esté en la app no quiere decir que la marca la pueda usar: las bibliotecas generales son pa’ uso personal.",
        "El caso de Ryze va a probar si la marca responde por la música que ponen los creadores pagados y la agencia."
      ],
      hacer: "Esta semana, revisar los últimos 30 posts de cada cliente con música, confirmar que la canción viene de la biblioteca comercial o tiene licencia, y agregar una cláusula de música a los contratos con creadores.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/umg-sues-ryze-and-jovani-over-music-in-hundreds-of-brand-social-posts/" }]
    },
    {
      id: "wyden", dep: "data", peso: "secundaria",
      etiquetas: ["Regulación", "EE. UU.", "Privacidad"],
      titular: "Wyden revive la prohibición de anuncios segmentados y Hochul veta dos leyes de privacidad en Nueva York",
      corto: "Wyden revive la prohibición de anuncios segmentados",
      cuerpo: "El senador Ron Wyden presentó el 17 de diciembre el proyecto S. 6041, que según su título prohibiría la publicidad segmentada por parte de anunciantes e intermediarios; Cory Booker se sumó al día siguiente, pero el texto todavía no se ha publicado. El título es el mismo de la ley de 2023, que permitía anuncios contextuales y segmentación por estado, ciudad o DMA, y daba hasta US$5,000 por violación. El Congreso actual termina el 3 de enero. El mismo fin de semana, la gobernadora de Nueva York, Kathy Hochul, vetó el 19 de diciembre una ley que prohibía usar algoritmos y datos personales pa’ cobrarle precios distintos a cada consumidor, y otra de privacidad de datos de salud.",
      cifras: [
        { v: "S. 6041", t: "el proyecto de Wyden, presentado el 17 de diciembre" },
        { v: "3 ene", t: "día en que termina el Congreso actual" },
        { v: "2", t: "leyes de privacidad vetadas por Hochul el 19 de diciembre" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-post-admitting-ai-answers-cut-clicks-vanishes-as-hochul-vetoes-bills/" }]
    },

    {
      id: "youtubevistas", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "Creadores", "Medición"],
      hilo: "Revisa antes de cerrar",
      titular: "Desde que YouTube cuenta las vistas de otra manera, los CPM de creadores bajaron de US$39.61 a US$23.74",
      corto: "Las vistas de YouTube ya no valen lo mismo",
      cuerpo: "En agosto, YouTube empezó a contar una vista apenas arranca el video, como TikTok e Instagram. Según Digiday, algunos creadores reportaron vistas públicas más de 400 % por encima de antes del cambio. The Outloud Group reporta que los CPM bajaron de US$39.61 a US$23.74, unos 40 %, pero las tarifas de los creadores no bajaron. Agentio dice que las vistas comprometidas fueron unos 60 % menos que las nuevas vistas. Brad Hoos, de The Outloud Group, dice que ya no se puede comparar el YouTube de julio con el de ahora y calcula que las aguas se calmen en enero de 2027. Mary Rose Daily, de Props, recomienda medir YouTube por leads, clientes y ventas.",
      cifras: [
        { v: "US$39.61 → 23.74", t: "CPM de creadores desde el cambio de agosto, según The Outloud Group" },
        { v: "~60 %", t: "menos vistas comprometidas que vistas nuevas, según Agentio" },
        { v: "400 %+", t: "más vistas públicas que reportaron algunos creadores después del cambio" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Si negocias con creadores por vistas, puedes estar pagando lo mismo por menos atención. Y si comparas el año contra el anterior, el número de vistas de YouTube ya no sirve.",
      hacer: "Esta semana, cambiar en el brief de creadores la métrica de «vistas» por vistas comprometidas, tiempo de visualización y clics, y ponerle una nota al reporte anual que explique el cambio de agosto.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/the-youtube-view-count-change-is-yet-another-reminder-to-ditch-vanity-metrics/" }]
    },
    {
      id: "effectmaker", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube Shorts", "IA", "Efectos"],
      titular: "YouTube deja crear efectos pa’ Shorts conversando con la IA",
      corto: "YouTube crea efectos de Shorts con IA",
      cuerpo: "La app Effect Maker de YouTube ahora tiene un botón «build AI effect»: el creador le dice al sistema lo que quiere que haga el efecto, parte de plantillas básicas y lo ajusta conversando con la IA. Los efectos los pueden usar él y otros creadores en Shorts. Funciona con Nano Banana 2, el modelo de imágenes de Google. Effect Maker está disponible en la mayoría de las regiones, pero la parte de IA no está en la Unión Europea ni en el Reino Unido. Snapchat, Meta y TikTok ya tienen herramientas parecidas.",
      cifras: [
        { v: "Nano Banana 2", t: "el modelo de Google detrás de los efectos" },
        { v: "UE y R. U.", t: "donde todavía no está la parte de IA" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-adds-ai-assisted-effects-creation-for-shorts/886395/" }]
    },

    {
      id: "bononavideno", dep: "rd", peso: "principal", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Consumo", "Navidad", "Colmados"], fecha: "20 dic 2026",
      titular: "El bono navideño de RD$1,500 se gasta en 10,000 comercios, y más del 95 % son colmados y supermercados pequeños",
      corto: "El bono navideño se gasta en el colmado",
      cuerpo: "Santo Domingo.— Las personas que recibieron la tarjeta del Bono Navideño 2026 pueden usar los RD$1,500 en los comercios afiliados a la Red de Abastecimiento Social (RAS) y otros habilitados por Supérate pa’ comprar alimentos y bienes priorizados: colmados, supermercados, tiendas departamentales y mayoristas. La RAS tiene unos 10,000 establecimientos en todo el país, y más del 95 % son colmados y supermercados pequeños. El Gobierno dice que el bono llega a más de 2.7 millones de personas. La tarjeta no sirve en ferreterías, gasolineras ni comercios del sector automotriz, y los comercios no pueden cobrar recargos, dar efectivo a cambio ni cambiar los precios.",
      cifras: [
        { v: "RD$1,500", t: "por tarjeta del Bono Navideño 2026" },
        { v: "~10,000", t: "comercios en la Red de Abastecimiento Social" },
        { v: "95 %+", t: "son colmados y supermercados pequeños" },
        { v: "2.7M+", t: "personas que recibe el bono, según el Gobierno" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En los días antes de Nochebuena, el gasto de millones de hogares pasa por el colmado del barrio. Las marcas de consumo masivo que estén en ese anaquel, con material de punto de venta, tienen ventaja.",
      hacer: "Esta semana, con los clientes de alimentos y bebidas, revisar si están en los colmados de la RAS y activar material de punto de venta o una promoción de canasta navideña hasta el 24 de diciembre.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/nacional/2026/12/20/uso-del-bono-navideno-2026-en-comercios-afiliados/3754557" }]
    },
    {
      id: "vehiculosusados", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Automotriz", "Aduanas", "Consumo"], fecha: "20 dic 2026",
      titular: "De cada diez vehículos que entraron al país en 2026, seis son usados",
      corto: "60.8 % de los vehículos importados son usados",
      cuerpo: "Santo Domingo.— De enero a noviembre de 2026 entraron al país 83,158 vehículos usados y 53,600 nuevos, según las estadísticas de la Dirección General de Aduanas (DGA). Los usados fueron el 60.81 % del total importado y los nuevos, el 39.19 %.",
      cifras: [
        { v: "83,158", t: "vehículos usados importados de enero a noviembre" },
        { v: "53,600", t: "vehículos nuevos en el mismo período" },
        { v: "60.81 %", t: "del total importado fueron usados" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ las cuentas de autos, seguros, financiamiento y repuestos, el comprador de usado es la mayoría. Ese público tiene que estar en el plan, no solo el del carro de agencia.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/vehiculos-usados-2/" }]
    },
    {
      id: "alticearcos", dep: "rd", peso: "secundaria", para: ["data", "medios", "content"],
      etiquetas: ["Telecom", "Internet", "Altice"], fecha: "20 dic 2026",
      titular: "Un cable submarino deja lento el internet de Altice un domingo, y la empresa lo regulariza en la tarde",
      corto: "Altice se recupera del corte del cable ARCOS-1",
      cuerpo: "Santo Domingo.— Altice Dominicana informó la tarde del domingo 20 de diciembre que regularizó su servicio de internet, afectado desde temprano por la avería del cable submarino internacional ARCOS-1, de un proveedor externo. Desde la mañana, usuarios reportaron intermitencias y lentitud. La empresa dijo que recuperó toda la capacidad internacional afectada y que mantendrá monitoreo mientras el proveedor termina la reparación. No dijo si compensará a los usuarios.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Una caída de internet un domingo de diciembre afecta lanzamientos, transmisiones en vivo y ventas en línea. Conviene tener un plan B pa’ publicaciones y campañas importantes.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/telecomunicaciones/2026/12/20/altice-dominicana-informa-regularizacion-del-servicio-de-internet/3754829" }]
    },
    {
      id: "pollos", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Consumo", "Navidad", "Alimentos"], fecha: "20 dic 2026",
      titular: "Pa’ la cena hay pollo: avicultores garantizan 24.2 millones en diciembre y sueltan dos millones de libras congeladas",
      corto: "24.2 millones de pollos pa’ diciembre",
      cuerpo: "Santo Domingo.— La Asociación Dominicana de Avicultura (ADA) informó que la producción nacional envía al mercado en diciembre unos 24.2 millones de pollos frescos, un promedio de 780,000 por día, según los datos de incubación que reporta el Conaprope. Pa’ los días de mayor consumo, del 21 al 24 de diciembre se liberan dos millones de libras de pollo congelado, unas 500,000 libras diarias.",
      cifras: [
        { v: "24.2M", t: "de pollos frescos al mercado en diciembre" },
        { v: "780,000", t: "pollos por día, en promedio" },
        { v: "2M lb", t: "de pollo congelado del 21 al 24 de diciembre" }
      ],
      fuentes: [
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/pollos-9/" },
        { nombre: "Listín Diario", url: "https://listindiario.com/economia/20261220/avicultores-garantizan-abastecimiento-estabilidad-precios-pollo-temporada-navidena_934417.html" }
      ]
    },
    {
      id: "merca", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Precios", "Consumo", "Navidad"], fecha: "19 dic 2026",
      titular: "En el Merca, la gente compra pa’ la Navidad, pero preocupada: «una vez que suben, no vuelven a bajar»",
      corto: "En el Merca preocupan los precios",
      cuerpo: "Santo Domingo.— En un recorrido de Listín Diario por el Merca de Santo Domingo, la mayoría de los compradores dijo que los precios subieron durante todo 2026 y más en estas fechas. Entre los precios del mercado: arroz superselecto a RD$38 y premium a RD$45 la libra, habichuela negra a RD$60 al detalle, guandules a RD$65, pollo a RD$70 la libra al por mayor y pierna de cerdo a RD$160. Los vendedores, por su parte, se quejaron del poco movimiento comercial.",
      cifras: [
        { v: "RD$45", t: "la libra de arroz premium en el Merca" },
        { v: "RD$160", t: "la pierna de cerdo" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El consumidor llega a la Nochebuena cuidando cada peso. Un mensaje de ahorro o de rendimiento conecta más que uno de lujo.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/economia/20261219/merca-santo-domingo-enfrenta-navidad-compradores-preocupados-precios_934269.html" }]
    },
    {
      id: "vicentegarcia", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Música", "Teatro Nacional", "Tendencia"], fecha: "21 dic 2026",
      titular: "Vicente García llena dos noches del Teatro Nacional con su versión sinfónica",
      corto: "Vicente García sinfónico llena el Teatro Nacional",
      cuerpo: "Santo Domingo.— Vicente García se presentó el fin de semana con casa llena en dos funciones en la sala Carlos Piantini del Teatro Nacional Eduardo Brito, acompañado por la Orquesta Filarmónica de Santo Domingo, con producción y dirección musical de Amaury Sánchez. Durante casi dos horas cantó temas como «Carmesí», con Lena Dardelet, «Bajo el flamboyán» y «Te soñé», en una propuesta que mezcló ritmos autóctonos, sonidos del Caribe y arreglos de orquesta.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Lo dominicano con sello de calidad llena teatros. Es una pista pa’ marcas que quieran asociarse a la identidad local sin caer en lo típico.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/vicente-garcia-protagoniza-dos-noches-memorables-en-su-tierra/" }]
    }
  ],

  pizarra: ["programatica", "nostalgia", "agencias2027", "umg", "youtubevistas", "bononavideno"],

  frases: [
    { dep: "medios", texto: "Saca el reporte de dominios, escoge uno al azar y pregúntate si lo conoces. Si no, ya sabes dónde está el problema.", uso: "pa’ conversaciones de programática y seguridad de marca" },
    { dep: "content", texto: "Desde agosto, una vista en YouTube no es la misma de antes: los CPM bajaron de US$39.61 a US$23.74, pero las tarifas de los creadores no.", uso: "pa’ negociaciones con creadores" },
    { dep: "data", texto: "Que la canción esté en la app no quiere decir que la marca la pueda usar: Universal ya demandó por más de 540 posts.", uso: "pa’ conversaciones de riesgo legal en redes" },
    { dep: "planning", texto: "Cuando todo el mundo use la misma IA, gana la agencia que tenga los datos que nadie más tiene.", uso: "pa’ conversaciones de estrategia 2027" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El comprador retoma la programática" },
      { id: "creatividad", texto: "La nostalgia con permiso en Navidad" },
      { id: "planning", texto: "Lo que viene pa’ las agencias en 2027" },
      { id: "data", texto: "Universal demanda por música en posts" },
      { id: "content", texto: "Las vistas de YouTube ya no son las mismas" },
      { id: "rd", texto: "Zoom a RD: el bono navideño en el colmado" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "programatica", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "marvel", titulo: "Arranca la hoja", mes: "Enero",
      revela: "En enero, cuando se arman los planes con jóvenes, no descartes el catálogo: las películas de Marvel se vieron 12 % más en EE. UU. sin estreno nuevo, y entre adolescentes subieron 41 %."
    },
    data: {
      tipo: "secreto", nota: "umg", titulo: "Destapa el expediente",
      texto: "Universal Music demandó a Jovani por más de [[540 posts]] con su música y pide hasta [[US$150,000 por obra]] si la infracción fue intencional."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "effectmaker", titulo: "Arma tu pedido pa’ Effect Maker",
      intro: "Con el botón «build AI effect» de Effect Maker de YouTube, ayúdame a crear un efecto pa’ Shorts de mi cliente:",
      opciones: [
        "Escoge una plantilla básica que vaya con la marca",
        "Describe en palabras sencillas lo que el efecto tiene que hacer en pantalla",
        "Propón tres ajustes pa’ refinar el efecto conversando con la IA",
        "Dame una idea pa’ que otros creadores usen el efecto en sus Shorts"
      ],
      cierre: "Antes de publicarlo, dime qué revisar pa’ que respete la marca y recuerda que la parte de IA no está disponible en la UE ni en el Reino Unido."
    },
    rd: {
      tipo: "pregunta", nota: "bononavideno", titulo: "La pregunta del patio",
      p: "¿Qué parte de los comercios de la Red de Abastecimiento Social son colmados y supermercados pequeños?",
      opciones: ["Cerca de la mitad", "Más del 95 %", "Alrededor del 60 %"], correcta: 1,
      explicacion: "De unos 10,000 comercios de la RAS, más del 95 % son colmados y supermercados pequeños. Ahí se gastan los RD$1,500 del bono navideño."
    }
  }
};
