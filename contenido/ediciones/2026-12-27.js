/*
  El Pulso Publicitario · edición N.º 361 · 27 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 361,
  fechaISO: "2026-12-27",
  fecha: "Domingo 27 de diciembre 2026",
  fechaCorta: "27 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Enero premia al que llega con los papeles listos: la cuenta verificada, la pieza etiquetada y la oferta a la medida del bolsillo.",
    largo: "Hoy casi to’ se resume en preparación. Google documenta un camino pa’ que cuentas con más de US$1,000 invertidos usen el formulario que se abre desde el titular, pero hay que estar verificado. Pensilvania ya pide avisar cuando un anuncio hecho con IA pueda confundir, y Google puso su etiqueta en ocho lugares. Y aquí en el patio, la gente se movió como nunca en Navidad, pero en enero toca pagar lo que se compró en diciembre. El consejo pa’ esta semana floja: coge un cliente y déjale tres cosas resueltas antes del día 2. Cuenta verificada, inventario de piezas con IA y una oferta de enero que no le apriete el bolsillo a nadie.",
    corto: "Antes del 2 de enero, déjale a un cliente la cuenta verificada, las piezas con IA identificadas y una oferta que no apriete.",
    porDep: {
      medios: "Aprovecha estos días pa’ verificar cuentas. Es un trámite aburrido que en enero te puede abrir formatos.",
      creatividad: "La idea que nadie pidió también se presenta. Si es buena y cabe en una valla, el cliente la entiende en segundos.",
      planning: "En enero la gente quiere cuidarse y ahorrar a la vez. Busca la idea que le resuelva las dos.",
      data: "Un número recién salido puede ser provisional. Ponle fecha de corte a cada reporte.",
      content: "Antes de montarte en la ola del letrero a mano, pregúntate si tu marca tiene algo que corregir de verdad.",
      rd: "El que vende aquí tiene que aceptar efectivo, transferencia y paciencia. El plan de enero arranca por ahí."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google baja la vara pa’l formulario que se abre desde el titular · Gemini ya puede pausar campañas y mover presupuestos, si tu cuenta es personal" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Parker llevó a Times Square una idea que nació en LinkedIn · X pelea en los tribunales por el pajarito de Twitter" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "La Gen Z gasta más en deportes y en 2027 quiere arreglar sus finanzas · «Last Christmas» gana su tercera Navidad en el Reino Unido" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Pensilvania y Turquía entran a la lista de Google pa’ etiquetar anuncios con IA · El costo final de Amazon llega un mes después · Holanda frena las gafas de Meta" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Los negocios piden perdón por la IA con letreros a mano · Threads les da más aire a los posts con enlace" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "4.6 millones de desplazamientos en Navidad · Casi to’ las microempresas cobran en efectivo · Cuántos días dan las tiendas pa’ cambiar un regalo · La cuenta de enero · Dónde se llenan los hoteles · Una sola clave pa’ los portales del Estado · Yailin y las fiestas que ella no anunció" }
  },

  notas: [
    {
      id: "formulariogoogle", dep: "medios", peso: "principal",
      etiquetas: ["Google Ads", "Leads", "Búsqueda"],
      titular: "Google baja la vara: con más de US$1,000 invertidos y la cuenta verificada, tu titular puede abrir un formulario",
      corto: "Google baja la vara pa’l titular con formulario",
      cuerpo: "Google agregó en diciembre una sección de requisitos a su página de formularios de clientes potenciales. Pa’ usar la versión en que el titular del anuncio abre el formulario, pide más de US$1,000 invertidos en la cuenta, o más de US$15,000 entre todas, y pasar la verificación de anunciante. Ojo, que hay contradicción: la página de políticas todavía menciona US$50,000 y presenta la ruta más baja como una alternativa que Google puede conceder. PPC Land encontró esa ruta en las cuatro páginas que revisó. Los formularios básicos, los de botón o extensión, no llevan ese requisito de gasto.",
      cifras: [
        { v: "US$1,000", t: "de inversión en la cuenta, como piso, pa’ que el titular abra el formulario" },
        { v: "US$15,000", t: "es la alternativa si se suman todas las cuentas" },
        { v: "60 días", t: "como máximo guarda Google los contactos que recoges" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Pa’l cliente chiquito que vive de que lo llamen, un formulario sin salir de Google le ahorra una página web lenta. Pero la sección todavía no estaba en la versión en español el 27 de diciembre, así que guíate por la de inglés. Alcohol, salud, juegos de azar y política quedan fuera.",
      hacer: "Haz la lista de clientes que buscan contactos, revisa cuáles pasan de US$1,000 y arranca la verificación de anunciante.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-wants-1-000-of-ad-spend-before-a-headline-can-open-a-form/" }]
    },
    {
      id: "geminiads", dep: "medios", peso: "secundaria",
      etiquetas: ["Gemini", "Google Ads", "IA"],
      titular: "Gemini ya puede pausar una campaña de Google Ads y mover el presupuesto, pero las cuentas de trabajo se quedan fuera",
      corto: "Gemini pausa campañas, si la cuenta es personal",
      cuerpo: "Una página de ayuda de Google explica que, en cuentas elegibles, Gemini puede pausar o reactivar una campaña y ajustar el presupuesto diario desde el chat. Primero te enseña los cambios y espera que los confirmes. También resume resultados y explica por qué un anuncio no está saliendo. Hay que conectar una cuenta personal de Google: las de trabajo y las de estudio no entran. Google no aclara cuáles cuentas son elegibles, y sus propias páginas se contradicen sobre si funciona en la app del celular.",
      cifras: [
        { v: "18 meses", t: "guarda Gemini el historial si no cambias el ajuste" },
        { v: "3 años", t: "pueden conservar los revisores humanos algunos chats, aunque los borres" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El riesgo aquí es de orden: alguien del equipo moviendo el presupuesto de un cliente desde su Gmail personal. Y Google advierte que Gemini se puede equivocar.",
      hacer: "Revisa quién tiene acceso Estándar o Administrador con un correo personal y decide si se queda.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/gemini-can-pause-a-google-ads-campaign-work-accounts-need-not-apply/" }]
    },

    {
      id: "parkerpen", dep: "creatividad", peso: "principal",
      etiquetas: ["Exterior", "Copy", "IA"],
      titular: "De un post en LinkedIn a Times Square: Parker cogió la idea que nadie le encargó y la volvió valla",
      corto: "Parker: de LinkedIn a Times Square",
      cuerpo: "En su recuento del 26 de diciembre sobre la creatividad humana en 2026, Creative Bloq rescata este caso de septiembre. El redactor Kushagra Oberoi publicó en LinkedIn un anuncio de práctica pa’ los bolígrafos Parker, con una puya a la IA. La comunidad One Minute Briefs y Andrew Tindall, de System1, lo volvieron un reto abierto y llegaron unas 350 propuestas. Ganó un cartel con un bolígrafo y una sola palabra: «Think». Newell Brands, dueña de Parker, licenció las ideas y puso las 10 finalistas en una pantalla de Times Square, cada una con el crédito de su autor.",
      cifras: [
        { v: "350", t: "propuestas llegaron al reto, más o menos" },
        { v: "10", t: "ideas terminaron en Times Square" },
        { v: "+17 %", t: "en efectividad de marca a largo plazo sacaron los anuncios hechos por gente frente a los identificados como IA, según Ipsos y la Universidad de Syracuse" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Parker no inventó la conversación: la vio, se movió rápido y le dio crédito y licencia a la gente. Y la idea ganadora cabe en una palabra.",
      hacer: "Hazle a un cliente un anuncio que no te pidió: un producto, una palabra y una valla. Llévaselo en la primera reunión de enero.",
      fuentes: [
        { nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/7-times-human-creativity-beat-ai-in-2026" },
        { nombre: "afaqs!", url: "https://www.afaqs.com/news/advertising/sellmethispen-parker-pen-turns-a-spec-ad-into-a-times-square-billbaord-12510302" }
      ]
    },
    {
      id: "pajaritox", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Branding", "X", "Marcas registradas"],
      titular: "X botó el pajarito hace más de tres años, pero demanda al que lo quiere recoger",
      corto: "X demanda por el pajarito de Twitter",
      cuerpo: "X Corp. demandó a la firma legal LegalForce por usar el pájaro de Twitter, según Reuters, citada por Creative Bloq. Su fundador, Raj Abhyanker, quiere usarlo en una marca de ropa y accesorios, y su firma pidió revisar tres registros de X ante la oficina de marcas de EE. UU. La demanda sostiene que el logo no está abandonado. Es la segunda pelea del año por lo mismo: antes fue contra Operation Bluebird.",
      cifras: [{ v: "3", t: "registros del pajarito están en disputa ante la oficina de marcas" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un logo viejo sigue teniendo dueño y valor. Si tu cliente guardó un símbolo en la gaveta, pregúntale al abogado si el registro sigue al día antes de revivirlo.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/elon-musk-is-fighting-over-the-twitter-logo-again" }]
    },

    {
      id: "resoluciones2027", dep: "planning", peso: "principal",
      etiquetas: ["Consumidor", "Gen Z", "Enero"],
      titular: "En EE. UU., la Gen Z gastó 17.4 % más en tiendas deportivas, y casi la mitad de los jóvenes quiere arreglar sus finanzas",
      corto: "En 2027, la gente quiere salud y chelitos",
      cuerpo: "El Bank of America Institute miró en qué gastaron sus clientes hasta noviembre pa’ ver si cumplieron sus resoluciones de 2026 en EE. UU. En tiendas deportivas, el gasto por hogar de la Gen Z subió 17.4 %, después de caer 5.5 % en 2025. En viajes subió 11.3 %, aunque parte se debe a los precios. Pa’ 2027, una encuesta del mismo banco pone el bienestar físico de primero, con 52 %, y las finanzas detrás, con 40 %. Entre la Gen Z y los millennials, 46 % quiere mejorar sus finanzas.",
      cifras: [
        { v: "17.4 %", t: "subió el gasto por hogar de la Gen Z en tiendas deportivas" },
        { v: "52 %", t: "pone el bienestar físico entre sus prioridades de 2027" },
        { v: "46 %", t: "de la Gen Z y los millennials quiere mejorar sus finanzas" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Son datos de EE. UU., pero la tensión se entiende aquí: cuidarse cuesta y ahorrar también es meta. El que venda gimnasio, banco o comida compite por el mismo propósito.",
      hacer: "Escribe pa’ un cliente un insight de enero que junte salud y bolsillo, y busca un dato local que lo confirme.",
      fuentes: [{ nombre: "Yahoo Finance", url: "https://finance.yahoo.com/media-advertising/articles/years-resolutions-may-not-stick-181518390.html" }]
    },
    {
      id: "lastchristmas", dep: "planning", peso: "secundaria",
      etiquetas: ["Música", "Nostalgia", "Streaming"],
      titular: "«Last Christmas» perdió en 1984 y ya ganó tres Navidades: 19.8 millones de reproducciones en una semana",
      corto: "«Last Christmas» gana su tercera Navidad",
      cuerpo: "La canción de Wham! es el número uno de la Navidad 2026 en el Reino Unido, igual que en 2023 y 2024. Ninguna otra grabación ha ganado más de dos veces. Le ganó a la versión nueva de «Step Into Christmas», de Elton John con CMAT, que iba delante la semana antes. En el Top 40, 34 canciones son navideñas; el 4 de diciembre eran 23.",
      cifras: [
        { v: "19.8 M", t: "de reproducciones en el Reino Unido en la semana" },
        { v: "34 de 40", t: "canciones de la lista son navideñas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La gente vuelve a la misma canción to’ los años. En diciembre, lo conocido puede ganarle a lo nuevo, y eso sirve pa’ defender que una campaña buena se repita.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/wham-lost-christmas-in-1984-they-have-now-won-it-three-times/" }]
    },

    {
      id: "etiquetaia", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "IA", "Google Ads"],
      titular: "Pensilvania ya puede multar el anuncio con IA que confunde, y Google sube a ocho los lugares donde la etiqueta sale en la pieza",
      corto: "La etiqueta de IA de Google llega a ocho lugares",
      cuerpo: "La ley de Pensilvania entró en vigor el 21 de diciembre: si un anuncio usa contenido sintético que le crea una impresión falsa al consumidor, hay que avisarlo de forma clara, y también cuenta el audio. Google agregó ese estado y a Turquía a su lista. Ya estaban la Unión Europea, India, Nueva York, California, Corea del Sur y Vietnam. En campañas dirigidas a esos lugares, la imagen o el video que marques como hecho con IA lleva un aviso encima. El detalle: la etiqueta es solo visual, y el anuncio marcado puede no salir en bocinas inteligentes ni con la pantalla apagada.",
      cifras: [
        { v: "US$3,000", t: "es la multa civil máxima en Pensilvania" },
        { v: "8", t: "lugares donde Google pone el aviso dentro del anuncio" },
        { v: "US$2,500", t: "por violación, hasta, en California desde el 1 de enero" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Si tu cliente le habla a la diáspora en Nueva York o Pensilvania, esto le toca. Google aclara que usar su etiqueta no garantiza que cumplas la ley: la responsabilidad es del anunciante.",
      hacer: "Saca las campañas que apuntan a EE. UU. y anota cuáles piezas tienen imagen, video o voz hecha con IA.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/googles-ai-ad-labels-reach-pennsylvania-and-turkiye-nobody-can-hear-them/" }]
    },
    {
      id: "amazoncosto", dep: "data", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Medición", "Reportes"],
      titular: "¿Cuánto costó la campaña de verdad? En Amazon, la cifra ajustada llega como un mes después",
      corto: "Amazon: el costo final tarda un mes",
      cuerpo: "Amazon abrió el 24 de diciembre, en beta, dos fuentes de datos pa’ sus socios. Una trae el costo ya cuadrado con los proveedores de inventario; la otra, el rendimiento por audiencia. El costo cuadrado de un día suele llegar un mes más tarde y Amazon puede corregir los últimos 70 días. En la de audiencias, las filas no se suman, porque una misma persona puede estar en varios segmentos. Amazon no recomienda usarlas todavía en producción.",
      cifras: [
        { v: "70 días", t: "hacia atrás puede corregir Amazon los datos" },
        { v: "≈ 1 mes", t: "tarda en llegar el costo cuadrado de un día" }
      ],
      toca: "El cierre de diciembre que mandes en enero puede cambiar.",
      hacer: "Ponle «cifras provisionales» y fecha de corte al reporte de diciembre de los clientes que pautan en Amazon.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/what-did-the-ads-really-cost-amazons-answer-takes-about-a-month/" }]
    },
    {
      id: "gafasmeta", dep: "data", peso: "secundaria",
      etiquetas: ["Privacidad", "Meta", "GDPR"],
      titular: "Un tribunal de Países Bajos le ordena a Meta parar la venta de sus gafas inteligentes",
      corto: "Países Bajos frena las gafas de Meta",
      cuerpo: "El tribunal entendió que Meta no protegió la privacidad de la gente que sale grabada sin saberlo y que viola el GDPR al procesar esas imágenes. También le ordenó dejar de procesar grabaciones de residentes del país y de usarlas pa’ entrenar IA. Tiene hasta el 18 de enero pa’ cumplir. El juez puso en duda que la lucecita que avisa la grabación sea suficiente.",
      cifras: [{ v: "€10 M", t: "es el tope de las penalidades si Meta no cumple" }],
      toca: "Si tienes en carpeta una activación o un creador grabando con gafas, pide permiso claro a quien salga en el video. La lucecita sola no convenció al tribunal.",
      fuentes: [{ nombre: "The Verge", url: "https://www.theverge.com/tech/1062676/meta-glasses-ban-sales-court-netherlands" }]
    },

    {
      id: "letrerosmano", dep: "content", peso: "principal",
      etiquetas: ["Tendencias", "Redes", "IA"],
      titular: "La disculpa del momento va a mano: negocios publican letreros escritos pidiendo perdón por usar IA",
      corto: "Letreros a mano pa’ pedir perdón por la IA",
      cuerpo: "Creative Bloq cuenta que se volvió viral un formato bien sencillo: el negocio sube la foto de un letrero escrito a mano, se disculpa por sus volantes hechos con IA y promete no hacerlo más. Suelen arrancar con «Ha llegado a nuestra atención…». El mismo medio avisa que ya hay quien lo hace más por el algoritmo que por arrepentimiento.",
      cifras: [{ v: "50 %", t: "de los encuestados por Gartner en EE. UU., en marzo, prefiere marcas que eviten la IA generativa en lo que ve el consumidor" }],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Funciona porque se ve humano y se hace en cinco minutos. Pero una disculpa falsa se nota rápido. Si la marca nunca tuvo ese problema, coge la forma y cambia el mensaje.",
      hacer: "Prueba un post con letrero a mano que diga algo verdadero: el horario del 31, un agradecimiento o un error corregido.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/7-times-human-creativity-beat-ai-in-2026" }]
    },
    {
      id: "threadsenlaces", dep: "content", peso: "secundaria",
      etiquetas: ["Threads", "Alcance", "Enlaces"],
      titular: "Threads quiere que tus enlaces lleguen más lejos, mientras Facebook los tiene a dieta",
      corto: "Threads les da más aire a los enlaces",
      cuerpo: "Mustafa Lokhandwala, director de producto de Threads, explicó que el sistema ahora detecta mejor los enlaces malos o engañosos y toma en cuenta más temprano qué tan probable es que abras uno. Eso le da más oportunidad al post con enlace. También se puede poner un pódcast o un Substack directo en el perfil. En Facebook la cosa va al revés: en septiembre, a muchas páginas les avisaron que solo tendrían dos posts con enlace al mes sin suscripción a Meta One.",
      cifras: [
        { v: "2 al mes", t: "posts con enlace para muchas páginas de Facebook sin Meta One" },
        { v: "1.3 %", t: "de la audiencia de Facebook en EE. UU. ve los posts con enlace, según el reporte de Meta del primer trimestre" }
      ],
      hacer: "Publica el mismo enlace en Threads y en Facebook esta semana y compara los clics, no los «me gusta».",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/threads-wants-to-improve-the-reach-of-link-posts/886390/" }]
    },

    {
      id: "movilidadnavidad", dep: "rd", peso: "principal", para: ["medios", "planning"],
      etiquetas: ["Exterior", "Movilidad", "Navidad"], fecha: "26 dic 2026",
      titular: "To’ el mundo pa’ la carretera: 4.6 millones de desplazamientos en tres días, 13.3 % más que en 2025",
      corto: "4.6 millones de desplazamientos en Navidad",
      cuerpo: "RD Vial contó 927,116 pasos de vehículos por los peajes entre el 23 y el 25 de diciembre, 108,746 más que el año pasado. De ahí sale el estimado de 4,635,580 desplazamientos: calcula cinco personas por vehículo, y una misma persona puede contar varias veces. Es el tercer año seguido subiendo, con 86.6 % más que en 2023. El peaje será gratis desde las 6:00 a. m. del 31 de diciembre hasta la misma hora del 1 de enero.",
      cifras: [
        { v: "927,116", t: "pasos de vehículos por los peajes en tres días" },
        { v: "+13.3 %", t: "frente a la Navidad de 2025" },
        { v: "+86.6 %", t: "frente a 2023" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Pa’ los de exterior y radio, es un argumento con número: la carretera del 31 trae público. Usa el dato de vehículos, que es el contado; el de personas es un estimado.",
      hacer: "Confirma hoy qué vallas y cuñas de carretera tienen tus clientes activas pa’l 31, y manda a revisar las luces.",
      fuentes: [
        { nombre: "Noticias SIN", url: "https://noticiassin.com/pais/nacional/2026/12/26/movilidad-navidena-crece-13-3-y-supera-4-6-millones-2196062/" }
      ]
    },
    {
      id: "efectivomicro", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Pagos", "Microempresas", "Consumo"], fecha: "24 dic 2026",
      titular: "El efectivo sigue siendo el rey: 98.7 % de las microempresas lo cobra y apenas 7.4 % acepta tarjeta",
      corto: "98.7 % de las microempresas cobra en efectivo",
      cuerpo: "Lo dice el estudio de Fondomicro sobre micro y pequeñas empresas 2025-2026. La transferencia ya es otra cosa: la acepta 39.5 % de las microempresas. El cobro en línea se queda en 2.8 %, y 16.1 % recibe moneda extranjera, posiblemente en negocios ligados al turismo.",
      cifras: [
        { v: "98.7 %", t: "recibe pagos en efectivo contra entrega" },
        { v: "39.5 %", t: "acepta transferencia bancaria" },
        { v: "7.4 %", t: "acepta tarjeta de débito o crédito" }
      ],
      toca: "Una promo «pagando con tu tarjeta» deja fuera a casi to’ los negocios chiquitos. La transferencia es el puente.",
      hacer: "Si tu cliente vende en colmados o a negocios pequeños, agrega efectivo y transferencia a la mecánica de su próxima promoción.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/392862/el-98-7-de-las-microempresas-recibe-pagos-en-efectivos/" }]
    },
    {
      id: "cambioregalo", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Retail", "Consumidor", "Servicio"], fecha: "26 dic 2026",
      titular: "¿No te sirvió el regalo? Sirena da 15 días, Aliss y PriceSmart 30, y el reloj casi siempre corre desde la compra",
      corto: "Cuántos días hay pa’ cambiar un regalo",
      cuerpo: "Revista Mercado comparó las políticas publicadas por las cadenas. En Plaza Lama son 72 horas pa’ electrodomésticos. Ninguna de las seis cadenas con locales aquí menciona en esa página una extensión por Navidad. Si el artículo salió dañado es otra historia: la Ley 358-05 obliga al vendedor a responder. Si fue por talla o por gusto, manda la política de la tienda.",
      cifras: [
        { v: "15 días", t: "da Sirena desde la compra" },
        { v: "30 días", t: "dan Aliss y PriceSmart" }
      ],
      toca: "Es la pregunta de la semana en los comentarios de cualquier tienda, y el que va a cambiar puede salir con algo más.",
      hacer: "Publica en las redes de tu cliente de retail una pieza con plazo, qué llevar y qué no se cambia. Déjala fijada hasta el 10 de enero.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/market-brief/finanzas/como-devolver-un-regalo-de-navidad-rd-plazo-por-tienda/" }]
    },
    {
      id: "cuentaenero", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Crédito", "Consumo", "Enero"], fecha: "26 dic 2026",
      titular: "Se estrena en diciembre y se paga en enero: las tarjetas personales suman RD$130,687 millones",
      corto: "Estrenar en diciembre, pagar en enero",
      cuerpo: "El Día repasa cómo el doble sueldo se va en ropa, cena, regalos y deudas, y cómo lo que falta sale de tarjetas, préstamos o fiado. Las cifras son de la Superintendencia de Bancos, al cierre de septiembre, y no dicen cuánto fue por Navidad. El organismo también emitió una circular contra el sobreendeudamiento: subir el límite de una tarjeta o preaprobar un crédito dependerá de evaluar si la persona puede pagar.",
      cifras: [
        { v: "RD$130,687 M", t: "saldo de las tarjetas de crédito personales" },
        { v: "RD$149,680", t: "deuda promedio por persona en créditos de consumo" },
        { v: "19 %", t: "tasa de interés promedio de esos créditos en pesos" }
      ],
      toca: "En enero la gente anda haciendo cuentas. Y si tu cliente es un banco, la regla nueva le toca el mensaje de «ya estás preaprobado».",
      hacer: "Revisa el tono de tus piezas de enero: que ofrezcan orden y alivio, no más compromiso.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/estrenar-en-diciembre-y-pagar-en-enero-el-otro-costo-de-la-navidad-dominicana/" }]
    },
    {
      id: "hotelespolo", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Hoteles", "Temporada"], fecha: "26 dic 2026",
      titular: "Punta Cana recibe más gente, pero La Romana y Bayahíbe son las que más llenan el hotel",
      corto: "La Romana y Bayahíbe, los hoteles más llenos",
      cuerpo: "En noviembre, La Romana tuvo 87 % de ocupación hotelera y Bayahíbe 85 %, por encima de Bávaro-Punta Cana, que marcó 78 %. El Gran Santo Domingo quedó en 59 % y Santiago en 52 %, según las cifras de Turismo que recoge Revista Mercado. En volumen no hay discusión: por el aeropuerto de Punta Cana entraron 468,691 pasajeros ese mes, tres veces lo de Las Américas.",
      cifras: [
        { v: "87 %", t: "de ocupación en La Romana en noviembre" },
        { v: "59 %", t: "en el Gran Santo Domingo" }
      ],
      toca: "Pa’ hablarle al turista, el este es el sitio. Pa’ un cliente hotelero de la capital o de Santiago, hay cuartos que vender.",
      hacer: "Si llevas un hotel de ciudad, arma una oferta de fin de semana de enero pa’l público local.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/zonas-con-mas-turistas-en-rd-en-navidad-ocupacion-por-polo/" }]
    },
    {
      id: "cuentaunica", dep: "rd", peso: "secundaria", para: ["data"],
      etiquetas: ["Identidad digital", "Ogtic", "Gobierno"], fecha: "26 dic 2026",
      titular: "Una sola clave y tu cara: así funciona la Cuenta Única pa’ entrar a los portales del Estado",
      corto: "Cuenta Única: una clave pa’ el Estado",
      cuerpo: "La Ogtic explica que el ciudadano entra con su número de cédula y una misma contraseña. Pa’ registrarse hay que pasar una prueba de vida: el sistema compara la cara con la foto de la cédula. Por ahora sirve en Becas Tu Futuro, Gob.do, Soy Yo RD y el portal de la Dirección General de Cine, y otras instituciones entrarán poco a poco.",
      cifras: [{ v: "4", t: "portales la aceptan por ahora" }],
      toca: "La gente se va a ir acostumbrando a entrar con una sola cuenta. Compáralo con el registro de tu cliente: si pide diez campos, ahí se le está yendo gente.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/politica/gobierno/2026/12/26/cuenta-unica--asi-podra-acceder-a-varios-servicios-del-estado/3756752" }]
    },
    {
      id: "yailinfechas", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Música urbana", "Eventos", "Talentos"], fecha: "26 dic 2026",
      titular: "Yailin avisa: si la presentación no está en su Instagram, no la des por confirmada",
      corto: "Yailin: solo vale lo que anuncie ella",
      cuerpo: "La cantante advirtió sobre promociones que usan su nombre y su imagen sin autorización, después de que circularan anuncios de conciertos cancelados. Un productor la acusó de incumplir. Su mánager, Anabelle Bratini, respondió que ese evento se canceló por mutuo acuerdo en abril de 2025 y que no se había fijado otra fecha.",
      toca: "En temporada de fiestas, un flyer con la cara equivocada le explota al patrocinador también.",
      hacer: "Antes de poner el logo de un cliente en un afiche, pide la confirmación escrita del talento y el enlace a su anuncio oficial.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/conciertos/20261226/yailin-advierte-sobre-promociones-presentaciones-autorizadas_935082.html" }]
    }
  ],

  pizarra: ["formulariogoogle", "parkerpen", "resoluciones2027", "etiquetaia", "letrerosmano", "movilidadnavidad"],

  frases: [
    { dep: "creatividad", texto: "Los anuncios hechos por gente salieron 17 % más efectivos pa’ la marca a largo plazo que los identificados como hechos con IA.", uso: "pa’ defender el presupuesto de producción" },
    { dep: "data", texto: "Usar la etiqueta de IA de Google no garantiza que cumplas la ley. La responsabilidad sigue siendo del anunciante.", uso: "pa’ pedirle a un cliente el inventario de sus piezas con IA" },
    { dep: "planning", texto: "En EE. UU., 46 % de la Gen Z y los millennials quiere arreglar sus finanzas en 2027.", uso: "pa’ arrancar una reunión de enero con un banco" },
    { dep: "rd", texto: "Solo 7.4 % de las microempresas dominicanas acepta tarjeta, pero 39.5 % ya acepta transferencia.", uso: "pa’ revisar la mecánica de una promoción de consumo masivo" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El titular que abre un formulario" },
      { id: "creatividad", texto: "La idea de Parker que nadie encargó" },
      { id: "planning", texto: "Las resoluciones de 2027" },
      { id: "data", texto: "La etiqueta de IA en ocho lugares" },
      { id: "content", texto: "Los letreros escritos a mano" },
      { id: "rd", texto: "Zoom a RD: to’ el mundo pa’ la carretera" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "formulariogoogle", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "resoluciones2027", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Pa’ 2027, 52 % pone el bienestar físico entre sus prioridades y 40 % el financiero, según Bank of America. Enero pide un mensaje que cuide el cuerpo y el bolsillo."
    },
    data: {
      tipo: "secreto", nota: "etiquetaia", titulo: "Destapa el expediente",
      texto: "Desde el [[21 de diciembre]], un anuncio con contenido sintético que confunda al consumidor en Pensilvania puede costar una multa civil de hasta [[US$3,000]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "efectivomicro", titulo: "La pregunta del patio",
      p: "¿Qué parte de las microempresas dominicanas acepta transferencia bancaria?",
      opciones: ["7.4 %", "39.5 %", "98.7 %"], correcta: 1,
      explicacion: "Cuatro de cada diez, según Fondomicro. La tarjeta se queda en 7.4 % y el efectivo lo recibe 98.7 %."
    }
  }
};
