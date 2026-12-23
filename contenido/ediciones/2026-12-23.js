/*
  El Pulso Publicitario · edición N.º 357 · 23 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 357,
  fechaISO: "2026-12-23",
  fecha: "Miércoles 23 de diciembre 2026",
  fechaCorta: "23 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Enero trae reglas nuevas: el que deja su lista hecha antes de Nochebuena arranca el año sin apagar fuegos.",
    largo: "Mientras la gente busca el lechón, el calendario de 2027 se está llenando. En enero, Google saca a los agentes de IA no autorizados de DV360. El día 1 cambia la ley de vendedores de datos en Vermont. El 31, Amazon borra sus reportes viejos. Y desde el 31 de marzo, como muy temprano, lo que la gente le cuente a Muse podrá personalizar anuncios de Meta. Aquí en el patio, el Round Robin arranca el domingo 27 y no espera a que vuelvas de vacaciones. El consejo de hoy: saca media hora, pon esas fechas en un calendario compartido y escribe un nombre al lado de cada una. Después, a cenar tranquilo.",
    corto: "Pon las fechas de enero en un calendario compartido, con un responsable al lado de cada una. Después, a cenar tranquilo.",
    porDep: {
      medios: "Antes de automatizar una tarea, pregunta por cuál puerta entra. La API oficial es más lenta de montar, pero no te tumba la cuenta.",
      creatividad: "Mira el nombre de tu cliente al pie de la letra. A veces la idea está ahí, esperando que alguien la tome en serio.",
      planning: "No des por perdido un canal porque suena viejo. Busca primero quién lo está usando y cómo llegó hasta ahí.",
      data: "Pregunta de dónde sale cada segmento que compras. Si el proveedor no sabe contestar, ya tienes la respuesta.",
      content: "Si un solo creador te trae casi to’ las ventas, no tienes un programa: tienes una dependencia. Reparte.",
      rd: "En estos días la gente está en la calle, en la mesa y en el play. Acompáñala con algo útil, no con un anuncio más."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google saca de DV360 a los agentes de IA sin permiso desde enero · Amazon Ads borra sus reportes viejos el 31 de enero · Telemundo termina 2026 como la cadena en español más vista de EE. UU." },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Jetstar pone a una mujer de estrella en un árbol y pide «me gusta» · Etihad Rail viste un tren de gusano de «Dune»" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "La Gen Z va 35 % más al cine que en 2022, con TikTok empujando · Aldi le entrega su creatividad en 10 mercados a Publicis" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Vermont mete cookies y segmentos en su ley de vendedores de datos · Meta usará resúmenes de Muse pa’ personalizar anuncios" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Google le pone un tope de 70 % a la dependencia de un solo creador · El meme de «Doomsday» se dispara en TikTok · Google borra un post que admitía menos clics por la IA" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "RD pasa de 12 millones de visitantes · La cena de Nochebuena sube cerca de 8 % · Villa Navidad supera el millón y medio · Round Robin desde el 27 · Telemicro protesta por el canal 3 · Dalvin y Bulin 47, los virales del año · Cima Sabor Navideño" }
  },

  notas: [
    {
      id: "dv360agentes", dep: "medios", peso: "principal",
      etiquetas: ["Google", "DV360", "Agentes de IA"],
      hilo: "Fechas de enero",
      titular: "Google les cierra la puerta de DV360 a los agentes de IA: desde enero, solo entran con permiso",
      corto: "Google saca a los agentes de IA de DV360",
      cuerpo: "Google les avisó a los clientes de Display & Video 360 que en enero de 2027 cambia las reglas de sus plataformas. Sin su permiso expreso, no se podrán usar agentes de IA, navegadores automáticos ni otras herramientas pa’ entrar, sacar datos o modificar campañas desde la interfaz. Eso incluye los scripts propios que manejan la pantalla y también el acceso de solo lectura. La regla cubre además Campaign Manager 360, Search Ads 360, Google Ad Manager y Authorized Buyers. Google Ads no aparece en la lista de productos. La salida son las API oficiales y las integraciones autorizadas. PPC Land señala lo que falta: el día exacto, el texto final y cómo se pide el permiso.",
      cifras: [
        { v: "Enero 2027", t: "entra la regla; Google no dio el día exacto" },
        { v: "Solo lectura", t: "también cuenta: sacar datos con un agente queda prohibido sin permiso" },
        { v: "API", t: "oficiales e integraciones autorizadas, el camino que Google deja abierto" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Mucha agencia resolvió reportes con un script o un agente que entra a la pantalla como si fuera una persona. La política actual ya le permite a Google suspender o cerrar cuentas, así que ese atajo puede salir caro.",
      hacer: "Hacer una lista de los scripts, extensiones y agentes que entran a DV360, CM360 o SA360, y pausar los que no usen la API oficial.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-to-ai-agents-hands-off-dv360-use-the-service-entrance/" }]
    },
    {
      id: "amazonreportes", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Reportes", "Costos"],
      hilo: "Fechas de enero",
      titular: "Amazon Ads aplaza un cambio de cargos hasta abril, pero los reportes viejos sí se borran el 31 de enero",
      corto: "Amazon borra reportes viejos el 31 de enero",
      cuerpo: "Amazon movió del 1 de enero al 1 de abril de 2027 la fecha en que los cargos regulatorios empiezan a contar dentro del presupuesto de display, video y audio. Aplica a anuncios servidos en Reino Unido, Francia, España, Italia, Austria y Turquía. Lo que no se movió es la mudanza de reportes: las páginas viejas de sponsored ads y Amazon DSP pasan a solo lectura el 18 de enero, y el 31 se borran los reportes guardados, las programaciones y el histórico que quede ahí.",
      cifras: [
        { v: "18 ene", t: "los reportes viejos pasan a solo lectura" },
        { v: "31 ene", t: "se borran reportes, programaciones e histórico" },
        { v: "1 abr", t: "nueva fecha pa’ los cargos regulatorios dentro del presupuesto" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si un cliente vende en Amazon, ese histórico es la base pa’ comparar 2027. Descárgalo antes de que la fecha te coja de vacaciones.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazons-january-ad-fee-change-slips-to-april-the-report-deletion-does-not/" }]
    },
    {
      id: "telemundo", dep: "medios", peso: "secundaria",
      etiquetas: ["TV hispana", "Mundial", "Audiencias"],
      titular: "Telemundo le gana a Univision en 2026: el Mundial la pone de número uno por primera vez",
      corto: "Telemundo, la más vista en español en EE. UU.",
      cuerpo: "Telemundo termina 2026 como la cadena en español más vista de EE. UU. en audiencia total, algo que no había logrado nunca. Según datos de Nielsen que cita Adweek, promedió 624,000 televidentes en el día completo y 202,000 adultos de 18 a 49 años: 27 % y 8 % por encima de Univision hasta el 6 de diciembre. El Mundial fue el empujón, con 6.3 millones de televidentes por partido entre Telemundo y Peacock, 143 % más que en 2022. Más de 100 anunciantes nuevos invirtieron en la cadena este año.",
      cifras: [
        { v: "624,000", t: "televidentes promedio en el día completo" },
        { v: "6.3M", t: "por partido del Mundial entre Telemundo y Peacock" },
        { v: "100+", t: "anunciantes nuevos en 2026" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ un cliente que le habla a la diáspora, vale la pena volver a pedir cotización a las dos cadenas. Eso sí: pregunta cómo queda el promedio sin el Mundial.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/convergent-tv/fifa-world-cup-2026-helps-telemundo-become-no1-spanish-language-network/" }]
    },

    {
      id: "jetstar", dep: "creatividad", peso: "principal",
      etiquetas: ["Activación", "En vivo", "Navidad"],
      titular: "Jetstar cogió su nombre al pie de la letra: puso a una mujer de estrella en un árbol de ocho metros",
      corto: "Jetstar pone una estrella de verdad en su árbol",
      cuerpo: "La aerolínea australiana Jetstar buscó una estrella y la encontró en Tamika McCoy, ganadora de un concurso. La montó en la punta de un árbol de Navidad de ocho metros en la terminal de cruceros de Sídney, con una meta: conseguir 180,000 «me gusta» en una transmisión en vivo de cuatro horas pa’ ganarse un año de vuelos gratis. A las tres horas ya llevaba más de 20 veces esa cantidad. La idea es de la agencia Thinkerbell, y su jefe de social la explicó fácil: Jetstar tiene una estrella en el nombre y los árboles tienen una arriba.",
      cifras: [
        { v: "20x", t: "la meta de «me gusta», a las tres horas" },
        { v: "180,000", t: "«me gusta» era la meta original" },
        { v: "4 horas", t: "duraba la transmisión en vivo" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La mecánica se entiende en una frase, y cada persona que mira puede ayudar con un toque. Ahí está la fuerza: el público no ve la activación, la empuja.",
      hacer: "Escoger un cliente, escribir su nombre en una pizarra y sacar cinco ideas que lo tomen literal. Quedarse con la que el público pueda empujar en vivo.",
      fuentes: [{ nombre: "Campaign Brief", url: "https://campaignbrief.com/jetstar-puts-a-human-on-top-of-a-christmas-tree-in-new-be-a-star-activation-via-thinkerbell/" }]
    },
    {
      id: "etihaddune", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Cine", "Exterior", "Dune"],
      titular: "Etihad Rail viste un tren de gusano gigante y lo suelta por el desierto donde se filmó «Dune»",
      corto: "Un tren se vuelve gusano de «Dune»",
      cuerpo: "Pa’l estreno de «Dune: Part Three», la empresa de trenes Etihad Rail convirtió un tren de pasajeros en un gusano de arena que cruza el desierto de Liwa, en Abu Dabi, el mismo que hizo de planeta Arrakis en las tres películas. Un equipo de 30 personas trabajó una semana y forró cuatro vagones con 965 metros cuadrados de vinil; solo la cabeza tomó más de 70 horas. La marca tiene su razón: acaba de abrir dos estaciones nuevas, y con ellas la gente puede llegar a esos paisajes.",
      cifras: [
        { v: "965 m²", t: "de vinil sobre cuatro vagones" },
        { v: "70+ horas", t: "pa’ diseñar y construir la cabeza" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La alianza funciona porque el producto lleva al lugar de la película. Antes de pegarte a un estreno, busca qué tiene tu cliente que ver con la historia.",
      fuentes: [{ nombre: "Famous Campaigns", url: "https://www.famouscampaigns.com/2026/12/etihad-rail-turns-a-train-into-a-giant-dune-sandworm/" }]
    },

    {
      id: "genzcine", dep: "planning", peso: "principal",
      etiquetas: ["Gen Z", "Cine", "TikTok"],
      titular: "¿Que los jóvenes no van al cine? La Gen Z va 35 % más que en 2022, y TikTok tiene mucho que ver",
      corto: "La Gen Z vuelve al cine, empujada por TikTok",
      cuerpo: "Cinema United, el gremio de las salas de cine de EE. UU., publicó su informe de 2026 y dice que la Gen Z promedió 6.2 visitas al cine este año, 35 % más que en 2022. También cita un informe de TikTok según el cual 50 millones de estadounidenses vieron una película en 2026 después de ver un video sobre ella en la app. Tubefilter pide cogerlo con cuidado: el gremio defiende su negocio, y encuestas como la de Deloitte han encontrado que muchos jóvenes prefieren lo que ven en YouTube antes que las películas de Hollywood.",
      cifras: [
        { v: "6.2", t: "visitas al cine promedió la Gen Z en 2026" },
        { v: "+35 %", t: "frente a 2022, según Cinema United" },
        { v: "50M", t: "de estadounidenses vieron una película tras un video en TikTok, según la plataforma" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El cine y TikTok pueden trabajar juntos: uno despierta las ganas y el otro da la experiencia. Los datos son de afuera y de parte interesada, así que aquí hay que validarlos.",
      hacer: "Pedirles a las salas locales la asistencia de 2026 por edad y armar un plan de prueba que combine creadores en TikTok con pauta en pantalla.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/22/gen-z-movie-habits-tiktok-cinema-united/" }]
    },
    {
      id: "aldipublicis", dep: "planning", peso: "secundaria",
      etiquetas: ["Cuentas", "Publicis", "Retail"],
      titular: "Aldi le da su creatividad a Publicis en 10 mercados y se despide de BMF después de casi 25 años",
      corto: "Publicis gana la creatividad global de Aldi",
      cuerpo: "Aldi Süd escogió a Publicis como su agencia creativa global tras una licitación con seis finalistas. El grupo llevará la creatividad en 10 de sus 11 países; no dijeron cuál se queda fuera. En Australia eso termina una relación de casi 25 años con BMF, que creó la plataforma «Good Different» y ganó el Grand Effie local en 2020 y 2024. Publicis Media ya tenía los medios globales desde septiembre de 2025, así que ahora creatividad y medios quedan en la misma casa. Aldi mencionó, entre otras cosas, la capacidad en IA y el conocimiento de cada mercado.",
      cifras: [
        { v: "10", t: "mercados cubre el nuevo acuerdo" },
        { v: "~25 años", t: "duró BMF con la cuenta en Australia" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Ni un historial de Effies blinda una cuenta cuando el cliente decide juntarlo to’. Si tu cliente es regional, pregunta temprano si viene una consolidación.",
      fuentes: [{ nombre: "Campaign Brief", url: "https://campaignbrief.com/aldi-parts-ways-with-bmf-after-almost-25-years-as-publicis-wins-global-creative-account/" }]
    },

    {
      id: "vermontdatos", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "Data brokers", "Segmentos"],
      hilo: "Fechas de enero",
      titular: "En Vermont, las cookies y los segmentos de audiencia entran en la ley de vendedores de datos desde el 1 de enero",
      corto: "Vermont regula cookies y segmentos",
      cuerpo: "La Fiscalía General de Vermont publicó el 22 de diciembre una guía de 16 páginas sobre la Ley 138, que amplía quién cuenta como vendedor de datos (data broker). Ahora entran los ID de cookies, de publicidad móvil y de TV conectada, además de perfiles, puntajes y segmentos de audiencia, aunque digan estar anonimizados. Quien venda o licencie datos de gente con la que no tiene relación directa debe registrarse, pagar US$900 al año y poner una fianza de US$20,000. No registrarse cuesta US$200 por día, sin tope. El que compra segmentos solo pa’ sus propias campañas no tiene que registrarse, pero el vendedor tendrá que verificar quién es y pa’ qué los quiere.",
      cifras: [
        { v: "US$900", t: "la tarifa anual; antes era US$100" },
        { v: "US$20,000", t: "de fianza, un requisito nuevo" },
        { v: "US$200/día", t: "por no registrarse, sin tope anual" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Decir que un dato está «anonimizado» no saca a nadie de esta ley.",
        "Recoger datos con una cookie no cuenta como tener relación directa con la persona.",
        "Los compradores van a recibir más preguntas de sus proveedores: identidad, propósito y un solo uso."
      ],
      hacer: "Pedirle a cada proveedor de audiencias de terceros con datos de EE. UU. que diga por escrito de dónde salen y si está registrado en Vermont.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/vermonts-data-broker-law-reaches-cookie-ids-and-ad-segments-on-january-1/" }]
    },
    {
      id: "museintereses", dep: "data", peso: "secundaria",
      etiquetas: ["Meta", "IA", "Privacidad"],
      titular: "Lo que le cuentes a Muse podrá llegar a tus anuncios de Instagram y Facebook, desde el 31 de marzo o después",
      corto: "Meta llevará datos de Muse a los anuncios",
      cuerpo: "Meta estrenó «Interests», una función opcional de Muse, su agente de IA, que comparte un resumen de los intereses y preferencias de compra del usuario con Instagram y Facebook. No pasa la conversación completa. Viene encendida pa’ los usuarios nuevos de Muse que ya tienen otros perfiles en su cuenta de Meta; según Axios, los que ya usaban la app tienen que activarla. El resumen se puede ver, editar y desconectar. Meta dice que deja fuera la información muy personal y que no lo usará pa’ personalizar anuncios antes del 31 de marzo de 2027.",
      cifras: [
        { v: "31 mar", t: "de 2027, lo más temprano que se usaría en anuncios" },
        { v: "Encendida", t: "por defecto pa’ usuarios nuevos con otros perfiles de Meta" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Conversar con una IA pasa a ser una señal pa’ pautar. Meta habla de «la mayoría de las regiones» sin nombrarlas, así que todavía no se sabe si RD está incluida.",
      fuentes: [
        { nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/meta-will-scan-muse-interactions-for-ad-targeting-data/886651/" },
        { nombre: "PPC Land", url: "https://ppc.land/muse-chat-summaries-head-to-instagram-with-ads-no-earlier-than-march-31/" }
      ]
    },

    {
      id: "creador70", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "Creadores", "Afiliados"],
      titular: "Google avisa: si un solo creador te trae más del 70 % de las ventas de una categoría, tienes un problema",
      corto: "Un creador con 70 % de tus ventas es un riesgo",
      cuerpo: "Merchant Center tiene un reporte que agrupa por categoría de producto las ventas que llegan por afiliados de YouTube, con diez métricas: creadores que etiquetaron, clics, pedidos, comisiones y conversión, entre otras. La ayuda de Google marca tres alertas: que un creador pase del 70 % de las ventas de una categoría, que una categoría importante y con inventario lleve 60 días sin una sola etiqueta, y que una con mucho tráfico convierta menos de 1 %. Recomienda diversificar con tarifas fijas y mandarles muestras a los creadores. PPC Land aclara que Google no explica de dónde salen esos números.",
      cifras: [
        { v: "70 %", t: "de las ventas en un solo creador: riesgo, según Google" },
        { v: "60 días", t: "sin etiquetas en una categoría con inventario" },
        { v: "1 %", t: "de conversión, el piso pa’ una categoría con tráfico" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El programa no está en todos los países, pero la regla sirve pa’ cualquier campaña con creadores: si uno se enferma, se pelea o sube la tarifa, no se te puede caer la venta.",
      hacer: "Sumar las ventas o clics que trajo cada creador en 2026. Si uno pasa del 70 %, buscar dos más pa’l primer trimestre.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/when-one-youtube-creator-drives-70-of-sales-google-calls-it-a-risk/" }]
    },
    {
      id: "memedoomsday", dep: "content", peso: "secundaria",
      etiquetas: ["TikTok", "Tendencias", "Memes"],
      titular: "El meme de la semana en TikTok: Robert Downey Jr. hablando de «Doomsday» y tú hablando de tu obsesión",
      corto: "El meme de «Doomsday» se dispara en TikTok",
      cuerpo: "Del 14 al 20 de diciembre, el formato con más publicaciones en los datos de Virlo fue el meme de la entrevista de «Doomsday», con 750, casi seis veces las 128 de la semana anterior. Se dobla con los labios un clip de Robert Downey Jr. hablando de la película pa’ contar esa obsesión tuya que a nadie más le importa. Los ganchos de curiosidad o misterio fueron los más confiables: 44.8 % pasó el puntaje de viralidad que usa la herramienta, contra 23.5 % de las afirmaciones atrevidas, que fueron las más usadas. Virlo es una empresa privada y mide su propia muestra, no todo TikTok.",
      cifras: [
        { v: "750", t: "publicaciones con el meme en una semana" },
        { v: "44.8 %", t: "de los ganchos de curiosidad pasó el puntaje de viralidad" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El formato es fácil de adaptar a la obsesión de cada marca, pero el audio sale de una entrevista. Revisa los derechos antes de usarlo en una cuenta comercial.",
      fuentes: [{ nombre: "Virlo", url: "https://virlo.ai/trending-on-tiktok-this-week/2026-12-14" }]
    },
    {
      id: "googleborra", dep: "content", peso: "secundaria",
      etiquetas: ["Google", "IA", "Tráfico"],
      titular: "Google publicó que la IA les quita clics a los sitios web, y después borró el post",
      corto: "Google borra un post sobre clics e IA",
      cuerpo: "Un post de Google del 15 de diciembre decía que, cuando un asistente de IA resume la respuesta, mucha menos gente hace clic pa’ ver la fuente. Y si la IA no puede leer tu página, no hay penalidad que notar: simplemente «no estás». Google lo borró y le dijo a TechCrunch que estaba planteado de forma muy amplia y no reflejaba la guía de su buscador. Social Media Today suma un dato de Ahrefs: en noviembre, los sitios más citados en los resúmenes de IA de Google en EE. UU. fueron YouTube, Reddit, Facebook, Google e Instagram.",
      tocaTitulo: "¿Y eso qué?",
      toca: "El contenido en redes también alimenta lo que contesta la IA. Un video de YouTube bien explicado puede servirle a tu cliente más allá de las vistas.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/google-says-ai-overviews-are-eating-into-referral-traffic/886670/" }]
    },

    {
      id: "docemillones", dep: "rd", peso: "principal", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Turismo", "Mitur", "Récord"], fecha: "21 dic 2026",
      titular: "¡Wepa! RD pasa de 12 millones de visitantes en un año por primera vez",
      corto: "RD pasa de 12 millones de visitantes",
      cuerpo: "Santo Domingo.— El país llegó el lunes 21 de diciembre a 12,001,039 visitantes, 7.9 % más que en el mismo período de 2025, según informó el ministro de Turismo, David Collado. Es la primera vez que se pasa de 12 millones en un año: en 2024 fueron 11.2 millones y en 2025, 11.7 millones. Collado proyecta cerrar 2026 con 12.5 millones.",
      cifras: [
        { v: "12,001,039", t: "visitantes hasta el 21 de diciembre" },
        { v: "+7.9 %", t: "frente al mismo período de 2025" },
        { v: "12.5M", t: "la proyección de cierre de Collado" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es un público que consume y se mueve por el país. Muchas marcas locales lo dejan completo en manos de los hoteles, cuando también come, compra y usa el celular en la calle.",
      hacer: "Escoger un cliente de consumo que no pauta pa’l turista y llevarle una idea con un solo punto de contacto: aeropuerto, carretera o Ciudad Colonial.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/22/rd-supera-los-12-millones-de-visitantes-en-turismo/3756625" }]
    },
    {
      id: "cena2026", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Consumo", "Nochebuena", "Precios"], fecha: "23 dic 2026",
      titular: "La cena de Nochebuena sale cerca de 8 % más cara: una sencilla ya va por RD$7,000",
      corto: "La cena de Nochebuena sube cerca de 8 %",
      cuerpo: "Santo Domingo.— Listín Diario comparó precios pa’ una familia de cinco: la cena sencilla que en 2025 costaba entre RD$6,000 y RD$6,500 ahora ronda los RD$7,000. La libra de cerdo asado pasó de RD$400–500 a RD$550–750, y la pierna fresca, de RD$105–125 a RD$135–160. En las casas donde se juntan varias generaciones, la cuenta puede ir de RD$10,000 a RD$15,000.",
      cifras: [
        { v: "RD$7,000", t: "ronda la cena sencilla pa’ cinco" },
        { v: "RD$550–750", t: "la libra de cerdo asado" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Con el bolsillo apretado, una receta que rinda o una idea pa’ las sobras del 25 cae mejor que otro mensaje de «feliz Navidad».",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/economia/20261223/cena-nochebuena-cuesta-cerca-8-mas-2025_934760.html" }]
    },
    {
      id: "villanavidad", dep: "rd", peso: "secundaria", para: ["creatividad", "medios", "planning"],
      etiquetas: ["Navidad", "Experiencias", "Familia"], fecha: "20 dic 2026",
      titular: "Villa Navidad pasa del millón y medio de visitantes, y todavía le queda hasta el 6 de enero",
      corto: "Villa Navidad pasa de 1.5 millones",
      cuerpo: "Entre Santo Domingo y Santiago, el parque navideño gratis superó el millón y medio de visitantes al cierre del domingo 20 de diciembre. Solo ese día fueron más de 115 mil, con Manny Cruz en tarima. A principios de mes contábamos aquí que había pasado de 50 mil en su primer fin de semana. Esta quinta edición sigue hasta el 6 de enero y apunta a récord. El Indotel tiene un domo inmersivo de 360 grados en la capital y una aldea con lentes inteligentes en Santiago.",
      cifras: [
        { v: "1.5M+", t: "de visitantes hasta el 20 de diciembre" },
        { v: "115 mil+", t: "personas solo el domingo 20" }
      ],
      fuentes: [{ nombre: "Hoy", url: "https://hoy.com.do/vivir/villa-navidad-supera-millon-medio-visitantes-proyecta-record-asistencia_1112685.html" }]
    },
    {
      id: "roundrobin", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Pelota", "Lidom", "Calendario"], fecha: "27 dic 2026 – 18 ene 2027",
      titular: "Saquen la agenda: el Round Robin arranca el 27 con Licey y Escogido en el Quisqueya",
      corto: "El Round Robin arranca el domingo 27",
      cuerpo: "Lidom publicó el calendario de la semifinal: 36 partidos del 27 de diciembre al 18 de enero, 18 por equipo. El domingo abren Leones contra Tigres en el Quisqueya y Águilas contra Estrellas en San Pedro, los dos a las 5:00 p. m. La primera pausa llega después del 30 de diciembre y se vuelve el 2 de enero. Hoy miércoles toca el draft de reingreso, donde los cuatro equipos se refuerzan con jugadores de los Gigantes y los Toros.",
      cifras: [
        { v: "36", t: "partidos en la semifinal" },
        { v: "5", t: "fechas de descanso en el calendario" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Los días sin juego también se planifican. Deja las piezas de redes aprobadas antes del domingo, que después no hay quien firme.",
      fuentes: [{ nombre: "Acento", url: "https://acento.com.do/deportes/calendario-del-round-robin-de-lidom-2026-2027-fechas-partidos-y-draft-de-reingreso-9812635.html" }]
    },
    {
      id: "telemicrocanal3", dep: "rd", peso: "secundaria", para: ["medios"],
      etiquetas: ["TV abierta", "Indotel", "Canal 3"], fecha: "22 dic 2026",
      titular: "El canal 3 tiene pleito: Telemicro llama ilegal la decisión del Indotel a favor de ACD Media",
      corto: "Telemicro protesta por el canal 3",
      cuerpo: "Hay novedad con el canal 3, que el Indotel autorizó transferir a ACD Media con la resolución 114/2026, del 26 de noviembre. El Grupo de Medios Telemicro dice que la decisión es ilegal, alega que tiene derechos sobre la frecuencia desde 1994 y asegura que nadie le notificó: se enteró por la prensa el 16 de diciembre. También le pidió al presidente Abinader que intervenga.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Antes de comprometer presupuesto de 2027 en esa señal, pide por escrito qué pasa con la pauta si el caso cambia.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/tv/20261222/indotel-aprueba-canal-3-favor-acd-media-telemicro-califica-ilegal-decision_934647.html" }]
    },
    {
      id: "virales2026", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Música", "Viral", "Talento"], fecha: "22 dic 2026",
      titular: "De Madrid pa’l mundo: Bulin 47 y Dalvin La Melodía, los dos virales de la música dominicana en 2026",
      corto: "Bulin 47 y Dalvin, los virales de 2026",
      cuerpo: "El Día escogió a dos artistas que crecieron a fuerza de redes. Bulin 47 pegó «Dame hombro», que salió de una improvisación callejera en Madrid con el creador colombiano Kevin Wai: el video oficial, del 8 de octubre, pasó de 150 millones de vistas en YouTube en poco más de dos meses y la canción llegó al sexto lugar de lo más buscado en Shazam en noviembre, según Flow Magazine. Dalvin La Melodía, desde la bachata, ganó Revelación del Año en Premios Soberano. Los dos estarán en «Top 13», el especial de Isaura Taveras, el 1 de enero a las 9:00 p. m. por Color Visión.",
      cifras: [
        { v: "150M+", t: "de vistas del video de «Dame hombro»" },
        { v: "6.º", t: "en Shazam a nivel mundial en noviembre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El video que lo cambió todo salió de un momento sin guion con un creador de otro país. Deja un espacio pa’ lo espontáneo en tu próximo plan de contenido, y revisa bien la letra antes de asociar una marca.",
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/dalvin-la-melodia-y-bulin-47-los-dos-fenomenos-virales-que-se-impusieron-en-la-musica-dominicana-en-2026/" },
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/tv/20261222/dalvin-melodia-melissa-santos-bulin-47-protagonistas-top-13_934662.html" }
      ]
    },
    {
      id: "cimanavidad", dep: "rd", peso: "secundaria", para: ["medios", "creatividad"],
      etiquetas: ["Radio", "Navidad", "Marca sonora"], fecha: "23 dic 2026",
      titular: "Desde 1982, la Navidad dominicana suena a Cima Sabor Navideño",
      corto: "Cima Sabor Navideño suena desde 1982",
      cuerpo: "Listín Diario le dedica un reportaje al «aguinaldo radial» de Cima 100, creado por Roberto Vargas Mejía y estrenado el 15 de octubre de 1982. Cada octubre, sus alarmas y las voces de locutores como Nelson Brudys y Yoryi Castillo avisan que llegó la temporada en la 100.5 FM. La programación prefiere los clásicos a la moda: «Salsa pa’ tu lechón», de Johnny Ventura; «Trulla navideña», del Conjunto Quisqueya, y «Volvió Juanita», de Milly Quezada.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Más de cuatro décadas con el mismo sonido y la misma fecha: eso es construir marca con constancia. ¿Qué sonido de tu cliente reconocería la gente con los ojos cerrados?",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/radio/20261223/cima-sabor-navideno-larga-tradicion-radio-dominicana_934679.html" }]
    }
  ],

  pizarra: ["dv360agentes", "jetstar", "genzcine", "vermontdatos", "creador70", "docemillones"],

  frases: [
    { dep: "medios", texto: "Desde enero, un agente de IA que entre a DV360 sin permiso de Google está fuera de las reglas, aunque solo vaya a leer datos.", uso: "pa’ revisar automatizaciones con el equipo" },
    { dep: "creatividad", texto: "Jetstar tiene una estrella en el nombre y los árboles tienen una arriba. Con esa idea pasó 20 veces su meta de «me gusta».", uso: "pa’ defender una idea sencilla" },
    { dep: "content", texto: "Google lo puso en números: si un creador trae más del 70 % de las ventas de una categoría, hay que diversificar.", uso: "pa’ pedir presupuesto pa’ más creadores" },
    { dep: "rd", texto: "RD pasó de 12 millones de visitantes en un año por primera vez, y ese público también compra fuera del hotel.", uso: "pa’ abrirle los ojos a un cliente de consumo" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Los agentes de IA fuera de DV360" },
      { id: "creatividad", texto: "La estrella de Jetstar" },
      { id: "planning", texto: "La Gen Z de vuelta en el cine" },
      { id: "data", texto: "Vermont y los vendedores de datos" },
      { id: "content", texto: "El riesgo del creador único" },
      { id: "rd", texto: "Zoom a RD: 12 millones de visitantes" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "dv360agentes", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "genzcine", titulo: "Arranca la hoja", mes: "Enero",
      revela: "La Gen Z promedió 6.2 visitas al cine en 2026, según Cinema United. Enero es buen momento pa’ pedirles a las salas de aquí sus datos por edad y probar pantalla grande con creadores."
    },
    data: {
      tipo: "secreto", nota: "vermontdatos", titulo: "Destapa el expediente",
      texto: "Desde el 1 de enero, un vendedor de datos en Vermont debe poner una fianza de [[US$20,000]], y si no se registra paga [[US$200 por día]], sin tope."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "docemillones", titulo: "La pregunta del patio",
      p: "¿Cuánto creció la llegada de visitantes a RD frente al mismo período de 2025?",
      opciones: ["3.1 %", "7.9 %", "15 %"], correcta: 1,
      explicacion: "Creció 7.9 %: el país llegó a 12,001,039 visitantes el 21 de diciembre, y es la primera vez que pasa de 12 millones en un año."
    }
  }
};
