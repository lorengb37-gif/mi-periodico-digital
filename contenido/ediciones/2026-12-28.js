/* El Pulso Publicitario · edición N.º 362 · 28 de diciembre de 2026 */
window.EDICION = {
  numero: 362,
  fechaISO: "2026-12-28",
  fecha: "Lunes 28 de diciembre 2026",
  fechaCorta: "28 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "La última semana del año se gana en los detalles: una celda vacía, un dato mal escrito o un post programado a destiempo salen caros.",
    largo: "Hoy casi to’ se decide en lo chiquito. En Amazon DSP, una celda en blanco bloquea las apps de TV que tú querías comprar. En Google Ads, una dirección IP cifrada puede afectar a quién se le acredita la venta. Meta dice que el CPM toca su punto más bajo de la temporada después del 21 de diciembre, pero abaratar la impresión no garantiza el resultado. Y aquí, con una noticia tan seria como la de Cuba en portada, un chiste de Inocentes programado hace dos semanas puede caer mal. Antes de cerrar la computadora, coge una hora y revisa lo que está corriendo solo.",
    corto: "Coge una hora hoy y revisa to’ lo que está corriendo solo: pautas, cargas de datos y posts programados.",
    porDep: {
      medios: "Antes de subir una hoja masiva, que otra persona la lea. Lo que se sube no tiene botón de deshacer.",
      creatividad: "Si tu idea no aguanta un afiche con una sola imagen y un título, todavía le falta trabajo.",
      planning: "Separa el costo de la impresión del costo del resultado. En estos días no se mueven juntos.",
      data: "Pregunta qué campos deben ir cifrados y cuáles no. La respuesta no es la misma pa’ to’s.",
      content: "Pa’ fin de año, celebra algo del cliente o de su gente. El descuento puede esperar a enero.",
      rd: "El jueves la gente estará en el Malecón, en el hotel o en su casa. Escoge a cuál le hablas."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Amazon DSP deja escoger apps de TV por hoja masiva · Reportan suspensiones de perfiles de negocio en Google · Un veterano de Publicis habla de precios de streaming" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Los afiches de cine que ganaron en 2026 · Autodesk dice que en 2027 el reto de la IA es la consistencia" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Meta le pone números al Q5 · El que conversa con la IA de una tienda compra más, pero ya compraba más" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Google Ads avisa cuando la dirección IP llega mal · Japón pregunta pa’ quién trabaja el asistente de compras con IA" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "«Boom Clap», bizcochos con logros y 12 uvas: el fin de año en TikTok · Mosseri desmiente el castigo al «link en la bio»" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Dónde se recibe el 2027 y a qué precio · La noticia de Cuba y tus posts programados · El monorriel de Santiago · Jostin La Voz y la ley · Round Robin · Importaciones · Gastos educativos · Vladimir Jáquez" }
  },

  notas: [
    {
      id: "amazontvapps", dep: "medios", peso: "principal",
      etiquetas: ["Amazon DSP", "CTV", "Operación"],
      titular: "Amazon DSP ya te deja escoger las apps de TV en una hoja de cálculo, pero ojo: si dejas la celda en blanco, las bloquea",
      corto: "Amazon DSP: la celda en blanco bloquea la app",
      cuerpo: "Las hojas de operaciones masivas de Amazon DSP ahora aceptan una lista de apps de streaming donde quieres que salga tu video. Antes esas columnas solo servían pa’ bloquear. La nota de Amazon es del 23 de diciembre y dice que está disponible en to’ el mundo. El detalle está en la columna de dirección: ahí va «Include» o «Exclude», y si la dejas vacía, el sistema entiende «Exclude». En una misma línea no se pueden mezclar las dos. Aplica solo a líneas de video.",
      cifras: [
        { v: "1,000", t: "filas de órdenes y líneas aguanta cada archivo, como máximo" },
        { v: "2 MB", t: "es el peso máximo del archivo .xlsx" },
        { v: "0", t: "opciones de deshacer automático: lo que subes reemplaza lo que había" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El que maneja muchas líneas de CTV se ahorra un montón de clics. Pero una lista de apps buenas con la celda vacía te deja la campaña corriendo en to’ menos donde el cliente pidió.",
      hacer: "Exporta una hoja nueva, llena la columna de dirección en cada línea de video y guarda copia de la configuración actual antes de subirla.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/amazons-ad-spreadsheets-can-now-pick-tv-apps-a-blank-cell-bans-them/" }
      ]
    },
    {
      id: "perfilesgoogle", dep: "medios", peso: "secundaria",
      etiquetas: ["Google", "Búsqueda local"],
      titular: "Negocios reportan que Google les suspendió el perfil en plena Navidad, y nadie sabe todavía si fue un error",
      corto: "Reportan perfiles de Google suspendidos",
      cuerpo: "Search Engine Roundtable contó unas 200 menciones de suspensiones de perfiles de negocio en los foros de Google en pocos días. Los reportes empezaron alrededor del 23 de diciembre. Nick Meagher, que maneja perfiles de clientes, cita un rastreo de suspensiones que subió más de 350 % en un día y que a su equipo le cayeron siete, to’s con dirección en oficinas compartidas o virtuales. Pero otro índice, el de Steady Demand, no muestra un alza significativa, y Google no ha explicado nada.",
      cifras: [{ v: "200", t: "menciones de suspensiones, más o menos, contó el medio en los foros de Google" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si el perfil se cae, el negocio puede desaparecer del mapa justo cuando la gente busca qué está abierto. El consejo de Meagher es no crear un perfil duplicado y tener los papeles listos antes de apelar.",
      hacer: "Entra hoy a los perfiles de tus clientes con tienda y confirma que siguen activos y con el horario del 31 y el 1.",
      fuentes: [{ nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/reports-google-business-profile-suspensions-42863.html" }]
    },
    {
      id: "muszynski", dep: "medios", peso: "secundaria",
      etiquetas: ["Negociación", "Streaming", "Publicis"],
      titular: "Después de unos 40 años comprando medios, John Muszynski se retira y dice que el streaming todavía no tiene el precio que debe",
      corto: "Un veterano opina del precio del streaming",
      cuerpo: "John Muszynski, presidente de Publicis Media Exchange en EE. UU., conversó con Digiday antes de retirarse. Cuenta que el streaming arrancó con precios altísimos pa’ la poca audiencia que tenía, más cargos extra por segmentar. Dice que ya hubo un ajuste y que hoy se parece más a oferta y demanda, aunque «todavía no llegamos». También defiende las relaciones: con un buen vínculo, el vendedor te abre mejores oportunidades.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Vas a negociar enero en estos días. Su regla sirve igual en Santo Domingo: poner el anuncio frente a la gente correcta, en buen contexto y a buen precio.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/publicis-investment-vet-john-muszynski-finally-goes-on-the-record-before-stepping-down/" }]
    },

    {
      id: "afiches2026", dep: "creatividad", peso: "principal",
      etiquetas: ["Diseño", "Cine", "Dirección de arte"],
      titular: "Los afiches de cine que se robaron el 2026 tienen algo en común: una sola idea, y bien hecha",
      corto: "Los afiches de 2026: una idea y ya",
      cuerpo: "Creative Bloq escogió sus mejores afiches de cine del año, cansado de las cabezas flotantes y del Photoshop flojo. El de «Digger», con Tom Cruise, arma el cuerpo del personaje con las letras del título, en un guiño a Saul Bass. El de «Wicker» imita las portadas de novelas románticas viejas. El de «Tony», sobre Anthony Bourdain a los 19 años, apuesta por mucho texto y un título rojo sencillo. Y «Werwulf», de Robert Eggers, dividió a la gente por una mano que no cuadra con la luna, y por eso mismo se recuerda.",
      cifras: [
        { v: "19 años", t: "tiene Anthony Bourdain en la historia que cuenta «Tony»" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Un afiche es la prueba más honesta de un concepto. Las cuatro piezas funcionan porque alguien tomó una decisión y la defendió: letra, parodia, texto o incomodidad.",
      hacer: "Coge la campaña que presentas en enero y hazla afiche: una imagen, un título, sin logo gigante. Si no se entiende, vuelve al concepto.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/features/the-best-movie-posters-of-2026" }]
    },
    {
      id: "autodesk2027", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Producción", "Animación", "IA"],
      titular: "Autodesk mira el 2027: ya la IA hace la imagen linda, ahora le toca que el personaje salga igual en la próxima toma",
      corto: "2027: la IA tiene que ser consistente",
      cuerpo: "Matt Sivertson, de Autodesk, compartió con Creative Bloq siete predicciones pa’ animación y cine. Dice que el próximo paso es poner varios modelos y herramientas a trabajar juntos, y lograr que personajes, luces y escenarios se mantengan iguales de una toma a otra. También cree que la confianza del público será una barrera más grande que la tecnología, y que las productoras chiquitas tendrán más fácil explicar cómo usaron la IA. Tenlo claro: Autodesk vende Flow Studio, una de esas herramientas.",
      cifras: [{ v: "7", t: "tendencias de CG, animación y cine propone Autodesk pa’ 2027" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cuando un proveedor te enseñe una toma espectacular hecha con IA, pídele tres seguidas con el mismo personaje. Ahí se sabe si sirve pa’ una campaña.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/features/the-big-cg-and-animation-trends-that-will-shape-2027-according-to-autodesk" }]
    },

    {
      id: "metaq5", dep: "planning", peso: "principal",
      etiquetas: ["Temporadas", "Meta", "Q5"],
      titular: "Meta le pone números al Q5: el CPM cae a su punto más bajo de la temporada después del 21 de diciembre",
      corto: "Meta: el CPM más barato llega con el Q5",
      cuerpo: "Meta actualizó el 23 de diciembre su guía del Q5, que pa’ ellos va del 21 de diciembre al 15 de enero. Está hecha pa’ desarrolladores de juegos, pero trae datos de todas las industrias. Según su gráfico de la temporada pasada, el costo por resultado llegó a cerca de 1.5 veces el nivel de octubre el 24 de diciembre y volvió a lo normal el 26. En Europa estima caídas máximas de CPM de 30 % en viajes, 24 % en comercio electrónico y 19 % en consumo masivo. No da estimados de precio pa’ América Latina.",
      cifras: [
        { v: "1.5×", t: "el nivel de octubre costó cada resultado el 24 de diciembre, en su punto más alto" },
        { v: "30 %", t: "es la caída máxima de CPM que estima en viajes en Europa" },
        { v: "15 ene", t: "termina el Q5, según el calendario de Meta" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La impresión barata y el cliente barato no son lo mismo. La propia guía recomienda subir la inversión del 26 de diciembre al 2 de enero y apretar las pujas del 4 al 15, cuando la conversión se afloja. Y recuerda que Meta es quien vende el anuncio.",
      hacer: "Compara el CPM y el costo por resultado de tus cuentas del 26 al 28 contra la primera semana de diciembre, y mueve presupuesto solo si bajaron los dos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/metas-q5-guide-for-game-makers-landed-two-days-after-q5-began/" }]
    },
    {
      id: "clarityagentes", dep: "planning", peso: "secundaria",
      etiquetas: ["Comercio", "IA", "Consumidor"],
      titular: "El que conversa con la IA de una tienda compra más, pero hay un detallito: ya compraba más desde antes",
      corto: "La IA de la tienda vende… al que ya compraba",
      cuerpo: "Microsoft Clarity analizó 19,962 tiendas en línea con su asistente de IA en la semana del Viernes Negro. Los que lo usaron compraron en 6.4 % de los casos, contra 4.1 % de compradores parecidos que no lo usaron. Suena durísimo, hasta que miras las tres semanas anteriores: ya iban 4.8 % contra 3.0 %, casi la misma ventaja. Microsoft mismo aclara que son diferencias observadas y que no prueban que el asistente causó la compra.",
      cifras: [
        { v: "6.4 %", t: "de conversión entre los que usaron el asistente, contra 4.1 % del grupo parecido" },
        { v: "1 de 36", t: "compradores usó el asistente esa semana, más o menos" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es la trampa de siempre: el que hace preguntas ya viene con ganas de comprar. Si un cliente quiere un asistente en su web, el argumento tiene que salir de una prueba con grupo de control.",
      fuentes: [
        { nombre: "Microsoft Clarity", url: "https://clarity.microsoft.com/blog/brand-agents-black-friday/" },
        { nombre: "PPC Land", url: "https://ppc.land/shoppers-who-used-a-stores-ai-bought-more-they-already-did/" }
      ]
    },

    {
      id: "ipgoogleads", dep: "data", peso: "principal",
      etiquetas: ["Google Ads", "Medición", "Conversiones"],
      titular: "Google Ads ahora te avisa si la dirección IP llega mal, y cifrarla cuenta como error",
      corto: "Google Ads: la IP va sin cifrar",
      cuerpo: "Google agregó a su página de ayuda la alerta «Fix IP Address Format», pa’ quien sube ventas o contactos de fuera de línea con la dirección IP por Data Manager. Salta si la IP viene cifrada (hash), si hay varias en una fila, si trae puertos, corchetes o espacios, o si dice algo como «N/A». El correo y el teléfono sí se acostumbra cifrarlos, y por eso es fácil equivocarse. Google advierte que una IP defectuosa puede afectar la atribución. La alerta aparece en la ayuda en inglés; PPC Land no la encontró en otras 20 versiones de idioma que revisó.",
      cifras: [
        { v: "1", t: "dirección IP por fila, en texto normal, IPv4 o IPv6" },
        { v: "24 horas", t: "puede tardar Google en procesar la carga" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de data?",
      toca: "La IP ayuda a emparejar la venta cuando el identificador del clic falta o viene flojo. Y hay un error que la alerta no agarra: mandar la IP de tu servidor en vez de la del cliente. La IP es un dato personal, así que confirma primero que tienes permiso pa’ usarla.",
      hacer: "Abre el diagnóstico de Data Manager, busca la alerta y revisa con el programador que la IP sea la del cliente, sola y sin cifrar.",
      fuentes: [
        { nombre: "Google Ads (ayuda)", url: "https://support.google.com/google-ads/answer/18206965" },
        { nombre: "PPC Land", url: "https://ppc.land/scrambled-ip-addresses-now-set-off-an-alarm-in-google-ads/" }
      ]
    },
    {
      id: "japonia", dep: "data", peso: "secundaria",
      etiquetas: ["Regulación", "IA", "Consumidor"],
      titular: "Japón se pregunta pa’ quién trabaja el asistente de compras con IA: ¿pa’ ti o pa’ el que le paga?",
      corto: "Japón vigila al asistente de compras",
      cuerpo: "La Comisión del Consumidor de Japón emitió una opinión el 23 de diciembre, un día después del informe de un panel de 10 expertos. Advierte que un chatbot puede aprender tus dudas y tu ánimo, y empujarte hacia una compra sin que te des cuenta. Uno de los casos hipotéticos es un asistente que compra la comida de la semana en una tienda con la que tiene acuerdo de afiliado, y no te lo dice. El informe no obliga a nadie ni pone multas: propone revelar esos riesgos y guardar registros que se puedan auditar.",
      cifras: [
        { v: "76.4 %", t: "de 1,442 usuarios de IA encuestados la usa pa’ buscar e investigar" },
        { v: "23.3 %", t: "la usa pa’ hablar de sus preocupaciones" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu cliente tiene un bot que recomienda productos, la pregunta le va a llegar. Decir claro cuándo hay un acuerdo comercial cuesta poco y evita un lío.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/japan-asks-who-the-ai-shopping-helper-really-works-for/" }
      ]
    },

    {
      id: "finaniotiktok", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Tendencias", "Año Nuevo"],
      titular: "Confeti con «Boom Clap», bizcochos llenos de logros y 12 uvas debajo de la mesa: así despide el año TikTok",
      corto: "«Boom Clap» y bizcochos: el fin de año en TikTok",
      cuerpo: "La tendencia grande es doblar «Boom Clap», de Charli XCX, mientras alguien dispara confeti justo en el «boom». El rastreador Virlo le contaba cerca de mil millones de vistas en casi 1,300 videos al 24 de diciembre. Detrás vienen el bizcocho de logros, con una banderita por cada cosa que conseguiste en el año; las 12 uvas a medianoche, a veces debajo de la mesa pa’ atraer el amor; y el cambio de pijama a ropa de fiesta en un solo corte. New Engen recomienda subir ese último un día antes del 31.",
      cifras: [
        { v: "1,000 M", t: "de vistas, más o menos, le contaba Virlo a «Boom Clap»" },
        { v: "12", t: "uvas, una por cada mes del año" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El bizcocho es el más fácil pa’ una marca: no depende de una canción y celebra a la gente. Con «Boom Clap», primero confirma que la canción esté autorizada pa’ uso comercial. Y el confeti, lejos de la cara.",
      hacer: "Graba hoy un bizcocho con cinco logros de los clientes o del equipo, y súbelo entre el 30 y el 31.",
      fuentes: [
        { nombre: "Hashtag Daily Trends", url: "https://hashtagdailytrends.com/new-years-eve-tiktok-trends-2026-boom-clap-grapes/" },
        { nombre: "New Engen", url: "https://newengen.com/insights/new-years-tiktok-instagram-trends/" }
      ]
    },
    {
      id: "linkenbio", dep: "content", peso: "secundaria",
      etiquetas: ["Instagram", "Alcance"],
      titular: "El jefe de Instagram lo repite: decir «link en la bio» no te quita alcance, sonar a vendedor sí puede",
      corto: "«Link en la bio» no castiga el alcance",
      cuerpo: "Adam Mosseri respondió en Threads a un mito viejo: que palabras como «link in bio», «sale» o «algorithm» bajan el alcance. Dice que es falso y que Instagram no tiene una lista secreta de palabras prohibidas. Lo que sí pasa, según él, es que a un post demasiado promocional la gente le da menos «me gusta», lo comenta menos y lo comparte menos, y por eso llega a menos gente.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Ya puedes dejar de escribir «l1nk en b1o». El problema casi siempre está en el post, y se arregla con una idea que alguien quiera mandarle a un amigo.",
      hacer: "Busca tus tres posts promocionales con menos compartidos y reescribe el arranque de uno sin mencionar la oferta.",
      fuentes: [{ nombre: "Net Influencer", url: "https://www.netinfluencer.com/instagram-head-rejects-link-in-bio-reach-penalty-points-to-overly-promotional-posts/" }]
    },

    {
      id: "fiestas2027", dep: "rd", peso: "principal", para: ["planning", "medios", "content"],
      etiquetas: ["Año Nuevo", "Eventos", "Consumo"], fecha: "31 dic 2026",
      titular: "Del Malecón gratis a la gala de US$650: así se recibe el 2027 en el patio",
      corto: "El 2027 se recibe gratis o por US$650",
      cuerpo: "Revista Mercado juntó 14 fiestas de fin de año. La de Telemicro en el Malecón es gratis, arranca a las 9:00 p. m. del jueves 31 y trae a Omega, Manny Cruz y José Peña Suazo, entre muchos más. En Punta Cana y Cap Cana los precios van desde US$60 más impuestos hasta US$650 más cargos. Santiago no tenía fiesta pública anunciada al sábado 26. Y ojo con la vuelta: el Metro cierra a las 8:00 p. m. del 31 y abre a las 8:00 a. m. del 1. Al 26 no se había anunciado la reapertura de la plaza Güibia, donde se monta la tarima, así que confirma el punto exacto.",
      cifras: [
        { v: "14", t: "fiestas en la lista: una gratis, nueve con precio publicado y cuatro donde hay que preguntar" },
        { v: "US$60–650", t: "por adulto en Punta Cana y Cap Cana, sin impuestos ni cargos" },
        { v: "8:00 p. m.", t: "cierra el Metro el 31, una hora antes de la fiesta del Malecón" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Hay un hueco clarito: mucha gente sin Metro pa’ volver. Una marca de transporte, seguros o bebidas tiene ahí un mensaje útil, sobre todo con pruebas de alcoholemia anunciadas.",
      hacer: "Prepara pa’ un cliente un post de servicio que salga el 30: horarios, cómo volver y la recomendación de no guiar si bebes.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/lifestyle/experiencias/donde-recibir-el-ano-nuevo-2027-rd-fiestas-precios/" }]
    },
    {
      id: "cubaposts", dep: "rd", peso: "secundaria", para: ["content", "medios"],
      etiquetas: ["Seguridad de marca", "Redes"], fecha: "28 dic 2026",
      titular: "La noticia de Cuba ocupa las portadas de hoy, así que revisa lo que dejaste programado, empezando por el chiste de Inocentes",
      corto: "Con Cuba en portada, revisa tus posts",
      cuerpo: "Estados Unidos lanzó en la madrugada de este lunes un ataque contra el puerto de La Habana. El presidente Donald Trump lo llamó «ataque de precisión» y Cuba lo calificó de «agresión». La autoridad aérea estadounidense restringió los vuelos de sus aerolíneas en el espacio aéreo cubano hasta la tarde de hoy, según elDinero. Los medios dominicanos lo tienen en primera plana, y «cuba» aparece entre las búsquedas en tendencia del país en Google Trends. To’ esto cae en 28 de diciembre, Día de los Inocentes.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Una marca no tiene que opinar del tema. Pero un post en broma, o un anuncio de viajes pegado a esa noticia, puede verse fuera de lugar. Es una revisión de media hora.",
      hacer: "Pausa hoy las bromas programadas y revisa al lado de qué noticias está saliendo la pauta de tus clientes de turismo y aerolíneas.",
      fuentes: [
        { nombre: "elDinero", url: "https://eldinero.com.do/392930/la-autoridad-aerea-de-ee-uu-restringe-vuelos-con-cuba-por-la-operacion-militar/" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/estados-unidos-ataco-cuba/" },
        { nombre: "Google Trends RD", url: "https://trends.google.com/trending?geo=DO" }
      ]
    },
    {
      id: "monorriel", dep: "rd", peso: "secundaria", para: ["medios", "planning"],
      etiquetas: ["Santiago", "Transporte"], fecha: "28 dic 2026",
      titular: "El monorriel de Santiago costaría RD$35 y el Gobierno habla de febrero, aunque ya se le han pasado siete fechas",
      corto: "El monorriel de Santiago apunta a febrero",
      cuerpo: "El tren probó siete estaciones, de Espaillat a la Central, y la obra va en 95.7 %, según la Vicepresidencia. La tarifa estimada es de RD$35 integrada con el teleférico. El ministro de la Presidencia habló de febrero, y el director del Fitram, del primer trimestre de 2027. No hay un día fijo, y Revista Mercado cuenta al menos siete anuncios de fecha que no se cumplieron.",
      cifras: [
        { v: "200,000", t: "viajes al día proyecta Fitram; el teleférico movía unos 1,700 usuarios diarios en octubre de 2025" },
        { v: "RD$35", t: "es la tarifa integrada que se estima" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Un tren nuevo cambia por dónde pasa la gente en Santiago, y eso mueve el valor de la publicidad exterior. Pero con ese historial de fechas, no amarres plata a un día.",
      hacer: "Marca en un mapa las vallas y tiendas de tus clientes cerca de esas siete estaciones, y tenlo listo pa’ cuando haya fecha.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/monorriel-de-santiago-tarifa-rd35-estaciones-que-falta/" }]
    },
    {
      id: "jostinlavoz", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Música típica", "Menores", "Eventos"], fecha: "27 dic 2026",
      titular: "Jostin La Voz tiene al país hablando de merengue típico, y el ministro de Trabajo explica dónde puede cantar un artista menor de edad",
      corto: "Jostin La Voz: dónde puede cantar un menor",
      cuerpo: "El 25 de diciembre, el joven cantante de Los Simpáticos Típicos interpretó sus temas desde afuera de una discoteca en Tenares porque, por su edad, no podía entrar. El ministro Eddy Olivares, que le pone 16 años, aclaró que puede seguir su carrera con las protecciones de ley, pero no presentarse donde se consuma alcohol, como bares y discotecas, por el artículo 23 de la Ley 136-03. Fefita La Grande pidió una forma digna y segura de presentarlo; Vakeró respaldó que no lo dejaran entrar y elogió su talento.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Si a tu cliente le interesa el típico, mira la ley antes que la agenda del artista. Con un menor importan el lugar, el horario, el permiso de la familia y que no haya una marca de alcohol de por medio.",
      hacer: "Ponle a tu contrato de talentos una casilla de edad y otra de tipo de lugar, y pásalas por el abogado.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/27/que-dijo-el-ministro-del-trabajo-sobre-caso-de-jostin-la-voz/3759537" }
      ]
    },
    {
      id: "roundrobin", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Pelota", "LIDOM"], fecha: "27 dic 2026",
      titular: "Arrancó el Round Robin y el Escogido le gana al Licey 7-4 con un rally en la décima",
      corto: "El Escogido gana el primero del Round Robin",
      cuerpo: "Los Leones hicieron cuatro carreras en la décima entrada pa’ llevarse el primer clásico capitalino de la semifinal en el Quisqueya. En San Pedro, las Estrellas les ganaron a las Águilas. Quedan juegos hasta el 18 de enero: cada equipo tiene 18 partidos, y los dos mejores van a la Serie Final. Pa’ ir al estadio, el abono más barato del Escogido cuesta RD$6,300 y el del Licey, RD$9,000, por nueve juegos cada uno.",
      cifras: [
        { v: "18", t: "juegos por equipo, hasta el 18 de enero" },
        { v: "RD$6,300", t: "cuesta el abono más barato del Escogido" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Son tres semanas de conversación diaria, justo cuando muchas marcas se apagan por la cuesta de enero. El que tenga algo que decir después de cada juego va a encontrar menos ruido.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/27/lidom-escogido-hace-rally-de-cuatro-en-la-decima-y-vence-al-licey/3759678" },
        { nombre: "Diario Libre (calendario)", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/27/lidom-cuatro-equipos-18-juegos-y-dos-boletos-arranca-el-rr/3759038" },
        { nombre: "Ensegundos.do", url: "https://ensegundos.do/2026/12/24/cuanto-cuestan-los-abonos-del-licey-y-el-escogido-para-el-round-robin" }
      ]
    },
    {
      id: "importaciones", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Economía", "Aduanas"], fecha: "28 dic 2026",
      titular: "El país importó 11.63 % más hasta noviembre, y casi la mitad fue pa’ consumir",
      corto: "Importamos 11.63 % más hasta noviembre",
      cuerpo: "Entre enero y noviembre, RD importó US$30,727.86 millones, según datos de Aduanas que publica Listín Diario. Los bienes de consumo fueron 49.27 % del total. En lo que entró por despacho a consumo, los combustibles pesan 23.80 % y los vehículos terrestres, 9.76 %. De ahí mismo, 37.28 % vino de Estados Unidos y 19.94 % de China.",
      cifras: [
        { v: "US$30,728 M", t: "importó el país entre enero y noviembre" },
        { v: "+11.63 %", t: "frente al mismo período de 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Más producto entrando suele querer decir más marcas peleando por la misma góndola. Es un buen dato de contexto, aunque habla de valor en dólares y no de unidades vendidas.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/economia/20261228/combustibles-vehiculos-terrestres-mas-importado-2026_935214.html" }]
    },
    {
      id: "gastoseducativos", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["DGII", "Educación"], fecha: "24 dic 2026",
      titular: "La DGII sube el tope pa’ deducir gastos educativos, y colegios y universidades tienen tema pa’ enero",
      corto: "Sube el tope de gastos educativos",
      cuerpo: "La Norma General 05-2026 lleva el límite general de deducción de 20 % a 25 %, y el de personas con discapacidad o trastornos del neurodesarrollo, de 25 % a 30 %. Cubre inscripción, colegiatura y mensualidades, incluida la educación técnica. Hace falta comprobante fiscal a nombre de quien pide la deducción, y los asalariados la solicitan con el formulario IR-18 a más tardar el último día laborable de febrero.",
      cifras: [
        { v: "25 %", t: "es el nuevo límite general; antes era 20 %" },
        { v: "Febrero", t: "último día laborable: la fecha tope pa’ los asalariados" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Mucha gente no sabe que puede pedir ese dinero de vuelta. Explicarlo bien vale más que otro anuncio de inscripciones abiertas.",
      hacer: "Propónle a un colegio, universidad o banco un carrusel de cinco pasos, revisado por su contador, antes del 15 de enero.",
      fuentes: [{ nombre: "Hoy", url: "https://hoy.com.do/economia/dgii-amplia-limites-deducir-gastos-educativos-impuesto-sobre-renta_1112701.html" }]
    },
    {
      id: "vladimirjaquez", dep: "rd", peso: "secundaria", para: ["content", "medios"],
      etiquetas: ["Creadores", "YouTube"], fecha: "23 dic 2026",
      titular: "Vladimir Jáquez cierra el año con más de cinco millones de seguidores contando historias de vida, sin colgarse del lío del día",
      corto: "Vladimir Jáquez pasa de cinco millones",
      cuerpo: "Las plataformas de «Más Allá de las Redes» suman más de cinco millones de seguidores y suscriptores, y su canal de YouTube anda cerca de 1.3 millones de suscriptores y 230 millones de reproducciones. El programa ganó el Soberano a Mejor Programa Digital en 2025. Ahora estrenó «Biografías», un documental semanal que abrió con Jessica Pereira y Bulin 47.",
      cifras: [
        { v: "5 M+", t: "de seguidores y suscriptores entre todas sus plataformas" },
        { v: "230 M", t: "de reproducciones en YouTube, más o menos" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Es una prueba criolla de que la historia larga también junta gente. Y un video que no depende de la noticia puede seguir sumando vistas meses después, con tu cliente adentro.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/vladimir-jaquez-exito/" }]
    }
  ],

  pizarra: ["amazontvapps", "afiches2026", "metaq5", "ipgoogleads", "finaniotiktok", "fiestas2027"],

  frases: [
    { dep: "medios", texto: "En las hojas de Amazon DSP, una celda en blanco significa bloquear. Y no hay botón de deshacer.", uso: "pa’ pedir una segunda revisión antes de subir cambios" },
    { dep: "planning", texto: "Según Meta, el 24 de diciembre cada resultado costó 1.5 veces lo de octubre, y el 26 ya había vuelto a lo normal.", uso: "pa’ decidir cuándo mover presupuesto en estos días" },
    { dep: "data", texto: "El que usó la IA de la tienda compró más, pero tres semanas antes ya compraba más.", uso: "pa’ pedir un grupo de control antes de celebrar" },
    { dep: "rd", texto: "El Metro cierra a las 8:00 p. m. del 31 y la fiesta del Malecón empieza a las 9:00.", uso: "pa’ vender una idea de servicio con transporte o seguros" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "La celda en blanco de Amazon DSP" },
      { id: "creatividad", texto: "Los mejores afiches de 2026" },
      { id: "planning", texto: "Los números del Q5 de Meta" },
      { id: "data", texto: "La IP que va sin cifrar" },
      { id: "content", texto: "El fin de año en TikTok" },
      { id: "rd", texto: "Zoom a RD: dónde se recibe el 2027" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "amazontvapps", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "metaq5", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Pa’ Meta, el Q5 va del 21 de diciembre al 15 de enero. Su guía recomienda subir la inversión del 26 al 2 de enero y apretar las pujas del 4 al 15."
    },
    data: {
      tipo: "secreto", nota: "ipgoogleads", titulo: "Destapa el expediente",
      texto: "Pa’ que Google Ads acepte la dirección IP de una venta, tiene que ir [[sin cifrar]] y a razón de [[una por fila]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "fiestas2027", titulo: "La pregunta del patio",
      p: "¿A qué hora cierra el Metro de Santo Domingo el 31 de diciembre?",
      opciones: ["6:00 p. m.", "8:00 p. m.", "12:00 de la medianoche"], correcta: 1,
      explicacion: "Cierra una hora antes de que arranque la fiesta del Malecón y vuelve a abrir a las 8:00 a. m. del 1 de enero."
    }
  }
};
