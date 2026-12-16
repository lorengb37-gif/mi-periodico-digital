/*
  El Pulso Publicitario · edición N.º 350 · 16 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 350,
  fechaISO: "2026-12-16",
  fecha: "Miércoles 16 de diciembre 2026",
  fechaCorta: "16 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El que controla la puerta controla el negocio. Antes de comprar, pregunta quién filtra, quién verifica y quién decide.",
    largo: "Hoy to’ gira alrededor de la puerta. iProspect quiere que el filtro de lo que se compra en programática pase al lado del que vende, con PMPs que podrían llegar al 70 % de la inversión de algunos clientes. Francia le cobró a Meta €275 millones por cerrarle la puerta a un verificador independiente durante casi seis años. Y la Unión Europea dice que la plataforma que no baje una estafa avisada le va a tener que pagar al banco. En el patio, la puerta que se abre es la de los puertos: casi 30,000 cruceristas en un día y 80 cruceros más antes de que se acabe el año. El consejo: en cada plan de esta semana, apunta quién filtra el inventario, quién mide y quién responde si algo sale mal.",
    corto: "En cada plan de esta semana, apunta quién filtra el inventario, quién mide y quién responde si algo sale mal.",
    porDep: {
      medios: "Si tu programática todavía va casi toda por open exchange, prueba un PMP con filtro en el SSP en el primer trimestre y compáralo con lo de siempre.",
      creatividad: "Una idea que saca a la gente de la pantalla también es una idea. Corona lo hizo con cartas por correo: piensa qué puede tocar tu cliente con la mano.",
      planning: "La TV de la casa ya es YouTube también. Cuando armes el plan de 2027, separa lo que se ve en el celular de lo que se ve en la sala.",
      data: "Pide por escrito quién verifica tus campañas en cada plataforma. Francia acaba de demostrar que esa puerta no siempre estuvo abierta pa’ to’ el mundo.",
      content: "Los asistentes de IA de las plataformas ayudan, pero no conocen al cliente. Úsalos pa’ ordenar ideas y deja la decisión en manos del equipo.",
      rd: "Diciembre en RD tiene sus propios picos: cruceros, pelota y aguinaldos. Ponle fecha a cada uno en el calendario del cliente antes de que pase."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "iProspect ve los PMPs llegando al 70 % de la programática de algunos clientes · Dollar General abre pantallas de exterior cerca de sus más de 21,000 tiendas · Amazon quita los controles de costo de Sponsored Brands el 1 de marzo" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Corona Non-Alcoholic manda cartas por correo pa’l Dry January · OpenAI vende ChatGPT con tráilers de cine filmados en 35 mm" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "YouTube en la TV: más de 2,000 millones de horas de Shorts al mes · 75 % de los mercadólogos espera que los agentes de IA cambien la compra, pero solo 4 % se ha preparado" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Francia multa a Meta con €275 millones por dejar fuera a un verificador de anuncios · La UE pondrá a las plataformas a pagarle al banco por las estafas que no bajen" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok estrena Promi, un agente de IA pa’ aconsejar a quien promociona · LinkedIn saca planes Plus y Pro pa’ que las páginas de empresa pongan a hablar a sus ejecutivos" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Casi 30,000 cruceristas en un día y 80 cruceros más antes de fin de año · RD sigue en el mismo grupo en preparación pa’ la IA, según BCG · la DGII evalúa flexibilidad hasta marzo pa’ la facturación electrónica · Vladimir Guerrero Jr. ya está en el róster del Licey · Frank Ceara quiere de vuelta las mañanitas · la importación de cerdo crece 28.7 %" }
  },

  notas: [
    {
      id: "iprospect-pmp", dep: "medios", peso: "principal",
      etiquetas: ["Programática", "PMP", "iProspect"],
      titular: "iProspect le da la vuelta a la programática: los PMPs podrían llevarse el 70 % de la inversión de algunos clientes",
      corto: "iProspect: los PMPs, hasta 70 % de la programática",
      cuerpo: "En una muestra pequeña de clientes de iProspect, de Dentsu, el 65 % de la inversión programática va por open exchange y el 35 % por PMPs, la mayoría en CTV. Jacob Beck, vp de precision de la agencia, espera que eso se voltee en 2027: «probablemente más de 70 % a través de PMPs», dijo en el Programmatic Marketing Summit de Digiday en Nashville. La apuesta es la «containerization»: el filtro de cada impresión se hace dentro del SSP con el brief del anunciante (audiencia, objetivos, datos propios, temporadas) antes de que salga la puja, y el DSP trabaja con un inventario más limpio. Beck no dio el tamaño de la muestra ni montos. En una prueba en el Reino Unido pa’ Hilton, con Index Exchange y Chalice, el costo por reserva bajó y las reservas subieron, según Beck, sin cifras exactas. Cada equipo de la agencia tiene que tener hipótesis y plan de prueba pa’ Q1 o Q2 a más tardar.",
      cifras: [
        { v: "70 %+", t: "de la programática por PMPs que Beck espera en 2027 pa’ algunos clientes" },
        { v: "65 / 35", t: "reparto actual entre open exchange y PMPs en la muestra de iProspect" },
        { v: "5 o 6", t: "SSPs con los que trabaja iProspect, donde evalúa montar un container en cada uno" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El filtro se está mudando del lado del comprador al lado del que vende. Eso cambia con quién negocias, qué datos compartes y cómo comparas resultados. Si to’ tu programática va por open exchange, vas a estar comparando contra agencias que ya compran con el inventario pre-filtrado.",
      hacer: "Escoger esta semana un cliente de performance y armar una prueba de PMP filtrado en el SSP pa’ Q1, con el costo por resultado del open exchange como base.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/why-dentsus-iprospect-sees-pmps-taking-70-of-programmatic-spend-for-some-clients/" }]
    },
    {
      id: "dollargeneral", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "DOOH", "Dollar General"],
      titular: "Dollar General saca su red de anuncios a la calle: pantallas cerca de más de 21,000 tiendas",
      corto: "Dollar General lleva su retail media al exterior",
      cuerpo: "Dollar General Media Network se juntó con la ad tech Big Happy pa’ vender campañas de exterior digital (DOOH), con gráficos 3D hechos a la medida, en pantallas cerca de sus más de 21,000 tiendas. Big Happy calcula más de 29,000 millones de impresiones mensuales disponibles a cinco millas o menos de las tiendas, y dice que produce los anuncios 3D en menos de 21 días. «Le da al anunciante otra oportunidad de influir en la compra antes de que el comprador entre a la tienda», dijo Austin Leonard, vp de la red, a Adweek. Es la primera jugada grande de la red en DOOH; antes ya había lanzado una red de radio.",
      cifras: [
        { v: "29,000M+", t: "impresiones DOOH al mes a cinco millas de las tiendas, según Big Happy" },
        { v: "21,000+", t: "tiendas de Dollar General" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El retail media ya no se queda dentro de la tienda ni de la web. Es una idea que se puede llevar a cualquier cadena del patio que tenga datos de compra y pantallas cerca.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/commerce/dollar-general-brings-ads-to-screens-near-its-stores/" }]
    },
    {
      id: "amazon-sb", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Search", "Pujas"],
      titular: "Amazon apaga los controles de costo de Sponsored Brands el 1 de marzo de 2027",
      corto: "Amazon quita los cost controls de Sponsored Brands",
      cuerpo: "Una página de ayuda revisada de Amazon Ads, visible el 15 de diciembre en los sitios de EE. UU., Reino Unido y Alemania, dice que los controles de costo de Sponsored Brands se retiran el 1 de marzo de 2027. Esa función, lanzada el 8 de agosto de 2024, dejaba que el sistema ajustara las pujas pa’ sostener un CPC promedio objetivo. Desde marzo, los targets que sigan con control de costo pasan a usar su propia puja. Amazon no anunció un reemplazo ni explicó la razón. En la misma ronda de cambios aparece en beta abierta, pa’ algunos anunciantes de Norteamérica, un grupo de anuncios de audio consolidado.",
      cifras: [
        { v: "1 mar 2027", t: "fecha en que se retiran los controles de costo de Sponsored Brands" },
        { v: "76 días", t: "desde el 15 de diciembre hasta la fecha límite, según PPC Land" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazon-will-drop-its-sponsored-brands-cost-controls-on-march-1-2027/" }]
    },

    {
      id: "corona-dryish", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Corona", "Dry January"],
      titular: "Corona Non-Alcoholic se va a la vieja escuela: un club de cartas por correo pa’l Dry January",
      corto: "Corona manda cartas pa’l Dry January",
      cuerpo: "Corona Non-Alcoholic lanzó en EE. UU. el «Dry-ish Dispatch Mail Club», que le manda a los ganadores de un sorteo cuatro semanas de actividades sin pantalla por correo, con cinco cosas en cada envío: stickers, hojas de actividades y, en el primero, una tarjeta digital de US$25 pa’ un six-pack. Lo hizo con Hannah Gustafson, fundadora de The Tiny Project, una comunidad de arte por correo. Hasta el 27 de diciembre se puede participar, y quien no gane recibe actividades por email en el Corona Beach Club. La marca cita que las búsquedas de «snail mail club» en Google subieron 2,950 % en el año y que la categoría sin alcohol creció 12 % entre enero y septiembre de 2026.",
      cifras: [
        { v: "+2,950 %", t: "búsquedas de «snail mail club» en Google, año contra año, según la marca" },
        { v: "+12 %", t: "categoría sin alcohol en EE. UU., enero a septiembre de 2026, según el Beer Institute" },
        { v: "90 %+", t: "de los que compran 0.0 % también compran bebidas con alcohol, según datos que cita Corona" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La idea junta dos «detox»: menos alcohol y menos celular. Y lo resuelve con algo que se toca con la mano, en un momento en que to’ el mundo compite por la misma pantalla. Es un formato barato de copiar pa’ cualquier marca con un propósito de enero.",
      hacer: "Esta semana, llevarle a un cliente con producto sin alcohol, saludable o de bienestar una idea de enero que se pueda tocar: correo, kit o caja, con su versión digital pa’ los que no ganen.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/corona-boosts-non-alcoholic-brand-with-dry-january-snail-mail-club/877277/" }]
    },
    {
      id: "openai-trailers", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "OpenAI", "Cine"],
      titular: "OpenAI vende ChatGPT con tráilers de cine filmados en 35 mm y con actores de verdad",
      corto: "ChatGPT se anuncia con tráilers de cine",
      cuerpo: "«Make a Day Do Anything», la nueva campaña de ChatGPT, la creó Isle of Any y la dirigió el colectivo francés Megaforce. Usa un solo día como historia y el formato de tráiler de película, filmado en 35 mm con actores reales en locaciones. «School Day», de una mamá a la que le cierran la escuela sin aviso, salió en noviembre; «Closing Day», de unos amigos que quieren comprar la tienda donde trabajan, salió el 15 de diciembre. Cada tráiler tiene «clips» de 30 segundos que enseñan funciones puntuales. La pauta va en cines, TV abierta y CTV, video online, social y creadores, y coincide con Dots, el nuevo asistente proactivo de ChatGPT Plus.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Hasta la marca más tecnológica del momento escoge película, actores y locación pa’ que se le vea lo humano. Y el esquema de dos niveles, tráiler de marca más clips de producto, sirve pa’ cualquier cliente.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/creativity/openais-new-ads-turn-a-single-day-into-a-movie-trailer-to-humanize-chatgpt/" }]
    },

    {
      id: "youtube-ctv", dep: "planning", peso: "principal",
      etiquetas: ["CTV", "YouTube", "Audiencias"],
      titular: "YouTube se adueña de la sala: más de 2,000 millones de horas de Shorts al mes en la TV",
      corto: "YouTube: 2,000M de horas de Shorts al mes en TV",
      cuerpo: "YouTube compartió sus datos de 2026 en TV conectada. La gente ve más de 2,000 millones de horas de Shorts al mes en el televisor, y en octubre se vieron más de 900 millones de horas de podcasts en la TV, sobre todo de crimen real y comedia. Las vistas de deportes en la sala subieron más de 50 % año contra año, con el Mundial 2026 como gran evento, y por tercer año seguido la sala fue más del 50 % del tiempo visto en vivo de Coachella. Las microdramas en TV subieron más de 90 % en el primer semestre. Social Media Today recuerda que Google reportó en octubre que la CTV ya es más de un tercio de los ingresos publicitarios de YouTube.",
      cifras: [
        { v: "2,000M+", t: "horas de Shorts al mes vistas en televisores" },
        { v: "900M+", t: "horas de podcasts vistas en TV en octubre de 2026" },
        { v: "+50 %", t: "vistas de deportes en la sala, año contra año" },
        { v: "+90 %", t: "vistas de microdramas en TV, primer semestre de 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El video corto y el podcast ya no son solo cosa del celular: también se ven en grupo en la sala. Eso cambia cómo se cuenta el alcance y qué creatividad se pide pa’ cada pantalla.",
      hacer: "En el plan 2027 de un cliente con pauta en YouTube, pedir el reporte por tipo de dispositivo y separar la meta de alcance en TV de la de celular.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-shares-stats-on-connected-tv-usage-in-2026/885980/" }]
    },
    {
      id: "agentes-encuesta", dep: "planning", peso: "secundaria",
      etiquetas: ["IA", "Comercio agéntico", "Encuesta"],
      titular: "75 % de los mercadólogos cree que los agentes de IA van a cambiar la compra, pero solo 4 % se ha preparado",
      corto: "Agentes de IA: 75 % lo espera, 4 % está listo",
      cuerpo: "Una encuesta de NewtonX pa’ Adweek a 250 líderes de mercadeo, mitad marcas y mitad agencias, hecha del 26 de octubre al 4 de noviembre, encontró que el 75 % espera que los agentes de IA cambien de forma importante cómo la gente descubre y compra productos en dos años. Solo el 4 % dice que su organización ya construyó o lanzó algo pa’ eso. El 74 % cree que los agentes van a favorecer a las marcas conocidas, el 56 % espera que las marcas pierdan relación directa con el cliente y apenas el 9 % pone el comercio agéntico entre sus tres prioridades de IA pa’ 2027.",
      cifras: [
        { v: "75 % vs. 4 %", t: "los que esperan el cambio frente a los que ya se prepararon" },
        { v: "74 %", t: "cree que los agentes van a favorecer a las marcas conocidas" },
        { v: "9 %", t: "lo pone entre sus tres prioridades de IA pa’ 2027" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La brecha entre lo que se dice y lo que se hace es grande. Pa’ un planner, es una conversación fácil de abrir con el cliente: ¿qué ve un agente de IA cuando busca tu producto?",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/commerce/75-of-marketers-say-ai-agents-will-reshape-shopping-by-2028-only-4-have-built-for-it/" }]
    },

    {
      id: "meta-francia", dep: "data", peso: "principal",
      etiquetas: ["Competencia", "Meta", "Verificación"],
      titular: "Francia le cobra a Meta €275 millones por cerrarle la puerta a un verificador de anuncios",
      corto: "Francia multa a Meta con €275M",
      cuerpo: "La Autorité de la concurrence de Francia multó a Meta con €275 millones por abuso de posición dominante en la publicidad display en redes sociales en Francia, un mercado de €4,180 millones en 2025 donde Meta tiene más del 60 %. La decisión 26-D-11, anunciada el 15 de diciembre, dice que Meta le negó a Adloox, verificadora de anuncios de París, la entrada a sus programas de verificación desde octubre de 2016 hasta agosto de 2022, con criterios que no eran objetivos ni transparentes, y que la trató distinto a otros verificadores que sí admitió. La autoridad citó un correo interno de Meta de 2017: admitir a Adloox no era estratégico, «pero probablemente matará su negocio». Meta tiene que publicar un resumen en Le Monde y Stratégies, y puede apelar ante la Corte de Apelación de París.",
      cifras: [
        { v: "€275M", t: "multa de la Autorité de la concurrence a Meta" },
        { v: "2016–2022", t: "años en que Meta le negó la entrada a Adloox" },
        { v: "60 %+", t: "participación de Meta en display en redes sociales en Francia" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Quién puede medir dentro de una plataforma ya es un tema de competencia, no solo de técnica.",
        "Los verificadores independientes ganan peso justo cuando las plataformas quieren medir y vender a la vez."
      ],
      hacer: "Esta semana, hacer la lista de quién verifica la entrega y la seguridad de marca de cada cliente en Meta, Google y TikTok, y marcar dónde la plataforma se mide sola.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/france-fines-meta-eur275m-for-shutting-an-ad-checker-out-of-its-partner-scheme/" }]
    },
    {
      id: "ue-estafas", dep: "data", peso: "secundaria",
      etiquetas: ["Regulación", "UE", "Fraude"],
      titular: "La UE aprueba que las plataformas le paguen al banco por las estafas que no bajen",
      corto: "UE: la plataforma paga si no baja la estafa",
      cuerpo: "El 15 de diciembre, el Parlamento Europeo aprobó de forma final el Reglamento de Servicios de Pago (PSR) y la tercera Directiva de Servicios de Pago (PSD3). Las plataformas a las que les avisen de contenido fraudulento y no lo quiten van a responder ante los bancos que le devolvieron el dinero a los clientes estafados. Las plataformas y buscadores más grandes, de 45 millones de usuarios mensuales en la UE pa’ arriba, tendrán que verificar que los anunciantes de servicios financieros tengan licencia. La mayoría de las reglas aplica 21 meses después de publicarse, lo que apunta a finales de 2028 como pronto. El eurodiputado Morten Løkkegaard citó un estimado de 15,000 millones de anuncios de alto riesgo al día.",
      cifras: [
        { v: "15,000M", t: "anuncios de alto riesgo al día, según el estimado que citó Løkkegaard" },
        { v: "21 meses", t: "tras la publicación pa’ que aplique la mayoría de las reglas" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/eu-forces-platforms-to-repay-banks-for-scams-they-fail-to-take-down/" }]
    },

    {
      id: "tiktok-promi", dep: "content", peso: "principal",
      etiquetas: ["IA", "TikTok", "Promote"],
      titular: "TikTok estrena Promi, un agente de IA que te aconseja con tu propia cuenta",
      corto: "TikTok estrena Promi, su agente pa’ promociones",
      cuerpo: "TikTok está lanzando Promi, un asistente de IA dentro de la sección Promote de la app que responde preguntas sobre objetivos de anuncios, presupuestos, desempeño y más, con consejos de la cuenta de cada quien. Entre las preguntas sugeridas están cómo conseguir más vistas o cómo escoger el objetivo correcto de una campaña, y trae accesos directos a cupones, rechazos de anuncios y estado de las órdenes. Las imágenes las publicó el investigador de apps Jonah Manzano. No es el primer asistente: TikTok prueba Tako desde 2023, tiene un Seller Assistant y en junio de 2026 lanzó el agente Symphony dentro de Symphony Creative Studio.",
      cifras: [
        { v: "Promote", t: "sección de la app donde vive el nuevo agente" },
        { v: "Desde 2023", t: "TikTok prueba asistentes de IA, empezando por Tako" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Mucho cliente pequeño promociona desde la app sin pasar por la agencia. Si TikTok le da un asesor de IA gratis, la agencia tiene que aportar lo que la IA no sabe: la marca, el contexto y la estrategia.",
      hacer: "Cuando Promi aparezca en una cuenta del equipo, hacerle tres preguntas de un cliente real y comparar sus respuestas con lo que el equipo recomendaría.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-adds-ai-powered-promotions-agent/885990/" }]
    },
    {
      id: "linkedin-premium", dep: "content", peso: "secundaria",
      etiquetas: ["LinkedIn", "B2B", "Ejecutivos"],
      titular: "LinkedIn saca planes Plus y Pro pa’ que las empresas pongan a hablar a sus jefes",
      corto: "LinkedIn estrena páginas Premium Plus y Pro",
      cuerpo: "LinkedIn agregó dos planes nuevos de Premium Company Page, Plus y Pro, con una sección «Meet the Leaders» pa’ destacar a los ejecutivos de la empresa, datos del alcance de sus posts y más analítica de quién interactúa con la página. Según LinkedIn, los CEO publican el doble de seguido y generan 4 veces la interacción de un post promedio. El plan Pro trae botones de llamada a la acción en la página, en los posts y en la búsqueda. Las invitaciones mensuales a seguidores de páginas parecidas suben de 300 en Essentials a 1,000 en Plus y 2,000 en Pro. Los precios arrancan en US$99.99 al mes y LinkedIn reporta 125 % de crecimiento anual en suscriptores.",
      cifras: [
        { v: "4x", t: "interacción de los posts de CEO frente a un post promedio, según LinkedIn" },
        { v: "300 · 1,000 · 2,000", t: "invitaciones al mes en Essentials, Plus y Pro" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/linkedin-launches-new-premium-company-page-plans/885979/" }]
    },

    {
      id: "cruceros", dep: "rd", peso: "principal", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Turismo", "Cruceros", "Apordom"], fecha: "15 dic 2026",
      titular: "Llueven los cruceros: casi 30,000 pasajeros en un día y 80 barcos más antes de que se acabe el año",
      corto: "29,238 cruceristas en un día y 80 cruceros más",
      cuerpo: "Santo Domingo.— En la jornada con más llegadas prevista pa’ diciembre, 29,238 pasajeros llegaron en nueve cruceros a siete terminales y fondeaderos, según la Autoridad Portuaria Dominicana (Apordom). Puerto Plata se llevó 18,055, el 61.8 %, con el MSC World America y el Norwegian Bliss en Taíno Bay y el Regal Princess y el Carnival Vista en Amber Cove. Los demás llegaron a Sans Souci en Santo Domingo, Cabo Rojo en Pedernales, Samaná, La Romana e Isla Catalina. Apordom proyecta otros 80 cruceros en los 17 días que le quedan al año: casi cinco barcos diarios.",
      cifras: [
        { v: "29,238", t: "pasajeros de crucero en un solo día" },
        { v: "61.8 %", t: "llegaron a Puerto Plata (18,055)" },
        { v: "80", t: "cruceros más proyectados antes de fin de año" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Son miles de visitantes que bajan unas horas y gastan rápido. Pa’ marcas de comida, bebida, souvenirs, transporte y pagos, el puerto es un punto de venta con fecha y hora conocidas.",
      hacer: "Pedir el calendario de cruceros de Apordom pa’ lo que queda de diciembre y proponerle a un cliente de consumo o turismo una activación en Puerto Plata en los días de más barcos.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391882/rd-recibe-casi-30-mil-cruceristas-en-un-solo-dia-y-espera-otros-80-cruceros-antes-de-finalizar-el-ano/" }]
    },
    {
      id: "bcg-ia", dep: "rd", peso: "secundaria", para: ["data", "planning"],
      etiquetas: ["IA", "BCG", "Tecnología"], fecha: "15 dic 2026",
      titular: "En preparación pa’ la IA, RD sigue en el mismo grupo que en 2024, según BCG",
      corto: "RD no sube de grupo en el índice de IA de BCG",
      cuerpo: "El informe «The AI Maturity Matrix 2026», de Boston Consulting Group, evaluó 79 economías. Según El Dinero, República Dominicana no subió de categoría desde 2024 y sigue entre los «Gradual Practitioners», junto con Argentina, Colombia y México: poca exposición a la transformación de la IA y una preparación que todavía hay que fortalecer. Solo ocho países subieron de grupo; de la región, Chile y Ecuador. «El principal desafío ya no es anunciar una estrategia, sino desarrollar las capacidades para ejecutarla a escala», dijo Marcial González, director de BCG. El informe le pide al país formar talento, reforzar la infraestructura de cómputo y energía y ponerle responsables y metas a la ejecución.",
      cifras: [
        { v: "79", t: "economías evaluadas por BCG" },
        { v: "−12 %", t: "movilidad internacional de talento en IA en 2025" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391913/republica-dominicana-sigue-rezagada-en-preparacion-para-la-inteligencia-artificial/" }]
    },
    {
      id: "dgii-efactura", dep: "rd", peso: "secundaria", para: ["data", "planning"],
      etiquetas: ["DGII", "Facturación electrónica"], fecha: "15 dic 2026",
      titular: "La DGII evalúa darle hasta marzo de 2027 al que no ha podido con la facturación electrónica",
      corto: "DGII: flexibilidad hasta marzo pa’ la e-factura",
      cuerpo: "La Dirección General de Impuestos Internos evalúa un período de flexibilidad hasta marzo de 2027 pa’ los contribuyentes que tienen dificultades con la facturación electrónica. Su director, Pedro Porfirio Urrutia Sangiovanni, dijo que conversa con representantes de varios sectores: «De enero a marzo, sin presión». Todavía falta definir el mecanismo y el respaldo jurídico de la medida.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Agencias, productoras y proveedores también facturan. Si un suplidor no está listo, el cierre de enero se puede complicar.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/15/dgii-evalua-extender-hasta-marzo-de-2027-el-plazo-para-adoptar-la-facturacion-electronica/" }]
    },
    {
      id: "vladdy-licey", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Lidom", "Béisbol", "Licey"], fecha: "16 dic 2026",
      titular: "El bate de US$500 millones ya está en el róster del Licey: Vladimir Guerrero Jr. se acerca a su debut",
      corto: "Vladimir Guerrero Jr. ya está en el róster del Licey",
      cuerpo: "Vladimir Guerrero Jr. jugó en la liga paralela y fue inscrito en el róster semanal del Licey, informó a Diario Libre el gerente general azul, Audo Vicente. Su debut podría ser este miércoles, el viernes o el sábado, según lo que se termine de hablar con su agente; también falta resolver el tema del seguro. Con su contrato de 14 años y US$500 millones con Toronto, sería el jugador con el contrato más valioso en jugar en cualquier liga del Caribe y el Pacífico mexicano. El Licey llega con la ofensiva colectiva más baja de la Lidom (.246).",
      cifras: [
        { v: "US$500M", t: "contrato de 14 años de Guerrero Jr. con Toronto" },
        { v: ".246", t: "promedio colectivo del Licey, el más bajo de la Lidom" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un debut así mueve audiencia en TV, radio y redes en plena recta final de la serie regular. Las marcas que patrocinan pelota deben tener contenido listo pa’l día que salga al terreno.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/16/vladimir-guerrero-jr-un-bate-de-us500-millones-en-roster-del-licey/3750816" }]
    },
    {
      id: "mananitas", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Navidad", "Cultura", "Tendencia"], fecha: "15–16 dic 2026",
      titular: "Frank Ceara quiere de vuelta las mañanitas, y «A las arandelas» ya va por más de un siglo",
      corto: "Frank Ceara pide rescatar las mañanitas",
      cuerpo: "El cantautor Frank Ceara le dijo a N Digital que hay que recuperar los villancicos, las serenatas y las mañanitas de la Navidad dominicana, cuando los grupos de amigos llegaban de madrugada a las casas de conocidos y terminaban con chocolate y churros. Por eso creó hace 15 años «Navidad entre Amigos». Según Ceara, la inseguridad es una de las razones de que se hayan perdido, y por eso insiste en hacer los recorridos entre amistades. Diario Libre, por su lado, repasa el origen de los aguinaldos: el poeta Juan Antonio Alix escribió en Santiago, el 16 de noviembre de 1908, «A las arandelas», considerado el aguinaldo dominicano más antiguo y conocido.",
      cifras: [
        { v: "15 años", t: "de «Navidad entre Amigos», el encuentro de Frank Ceara" },
        { v: "1908", t: "año de «A las arandelas», de Juan Antonio Alix" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La nostalgia navideña dominicana tiene canción, historia y gente que la defiende. Es material pa’ una pieza de marca que suene a aquí y no a Navidad importada.",
      fuentes: [
        { nombre: "N Digital", url: "https://n.com.do/2026/12/15/frank-ceara-busca-rescatar-los-villancicos-y-las-mananitas-que-se-han-perdido-en-la-navidad-dominicana/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cultura/2026/12/16/de-donde-vienen-los-aguinaldos-dominicanos/3749286" }
      ]
    },
    {
      id: "cerdo", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Consumo", "Navidad", "Agro"], fecha: "16 dic 2026",
      titular: "El cerdo de la Nochebuena viene de afuera: la importación sube 28.7 % a noviembre",
      corto: "La importación de cerdo crece 28.7 %",
      cuerpo: "Las compras de carne de cerdo en el exterior suman US$313.6 millones a noviembre, 28.7 % más que los US$244.9 millones del mismo período de 2025; solo en noviembre fueron US$35.5 millones, casi 40 % más, según la DGA. El ministro de Agricultura, Oliverio Espaillat, negó que se estén frenando permisos de importación, como advirtió la Unión Nacional de Importadores de Alimentos (Unida), y dijo que la demanda está abastecida. La peste porcina africana ha golpeado la producción local. El Gobierno armará una Comisión Nacional del Cerdo, que se reunirá a partir de enero de 2027.",
      cifras: [
        { v: "US$313.6M", t: "importación de carne de cerdo a noviembre" },
        { v: "+28.7 %", t: "frente al mismo período de 2025" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/agro/2026/12/16/niegan-trabas-a-importacion-de-cerdo-que-crece-28--a-noviembre/3750621" }]
    }
  ],

  pizarra: ["iprospect-pmp", "corona-dryish", "youtube-ctv", "meta-francia", "tiktok-promi", "cruceros"],

  frases: [
    { dep: "medios", texto: "iProspect quiere filtrar en el SSP antes de que salga la puja: el portero en la puerta, no el bartender adentro.", uso: "pa’ conversaciones de programática y PMPs" },
    { dep: "creatividad", texto: "Corona resolvió el Dry January con cartas por correo: menos alcohol y menos celular en una misma idea.", uso: "pa’ defender ideas fuera de la pantalla" },
    { dep: "planning", texto: "En la TV de la casa ya se ven más de 2,000 millones de horas de Shorts al mes. El video corto también se ve en la sala.", uso: "pa’ conversaciones de CTV y plan 2027" },
    { dep: "data", texto: "Francia le cobró a Meta €275 millones por no dejar entrar a un verificador. Quién mide también es un tema de competencia.", uso: "pa’ conversaciones de verificación y seguridad de marca" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Los PMPs de iProspect" },
      { id: "creatividad", texto: "Las cartas de Corona pa’l Dry January" },
      { id: "planning", texto: "YouTube en la TV de la sala" },
      { id: "data", texto: "La multa de Francia a Meta" },
      { id: "content", texto: "Promi, el agente de TikTok" },
      { id: "rd", texto: "Zoom a RD: los cruceros de diciembre" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "iprospect-pmp", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "youtube-ctv", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Cierra el plan 2027 pensando en la sala: los deportes en la TV de YouTube subieron más de 50 % y los Shorts ya pasan de 2,000 millones de horas al mes en el televisor."
    },
    data: {
      tipo: "secreto", nota: "meta-francia", titulo: "Destapa el expediente",
      texto: "La Autorité de la concurrence multó a Meta con [[€275 millones]] por negarle a Adloox la entrada a sus programas de verificación desde octubre de 2016 hasta [[agosto de 2022]]."
    },
    content: {
      tipo: "prompt", nota: "tiktok-promi", titulo: "Arma tu pregunta pa’ Promi",
      intro: "Con Promi, el asistente de IA de TikTok en la sección Promote, ayúdame con lo siguiente:",
      opciones: [
        "¿Cómo consigo más vistas en mi próxima promoción?",
        "¿Qué objetivo de campaña me conviene pa’ lo que quiero lograr?",
        "¿Cómo reparto el presupuesto de esta semana?",
        "¿Por qué me rechazaron un anuncio y cómo lo corrijo?"
      ],
      cierre: "Dime qué parte de tu respuesta depende de datos de mi cuenta y qué parte es un consejo general."
    },
    rd: {
      tipo: "pregunta", nota: "cruceros", titulo: "La pregunta del patio",
      p: "¿Qué parte de los 29,238 cruceristas del día llegó a Puerto Plata?",
      opciones: ["Una cuarta parte", "Más o menos la mitad", "Más del 60 %"], correcta: 2,
      explicacion: "Puerto Plata recibió 18,055 pasajeros, el 61.8 %, entre Taíno Bay y Amber Cove. El resto se repartió entre Santo Domingo, Pedernales, Samaná, La Romana e Isla Catalina."
    }
  }
};
