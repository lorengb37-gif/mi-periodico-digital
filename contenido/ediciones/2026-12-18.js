/*
  El Pulso Publicitario · edición N.º 352 · 18 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 352,
  fechaISO: "2026-12-18",
  fecha: "Viernes 18 de diciembre 2026",
  fechaCorta: "18 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Un número bonito no es un resultado. Antes de celebrarlo, pregunta cómo se contó y si cambió la forma de contar.",
    largo: "Hoy to’ es cuestión de cómo se cuenta. Meta dice que en el Cyber 5 cada compra costó 13 % menos que en octubre, pero el CPM subió 36 % y su Pixel cambió la forma de medir el 12 de noviembre. YouTube ahora cuenta a to’ el que está frente al televisor, y su audiencia pública sube cerca de 50 % sin que cambie lo que se paga. Europa le cobra €1,910 millones a TikTok porque el diseño engancha demasiado, y Snapchat pide permiso pa’ leer el carrete de fotos y usarlo en anuncios. En el patio, el nuevo Código Penal castiga con hasta 10 años un fotomontaje con agravantes, y 8 de cada 10 dueños de vehículos todavía no han pagado el marbete. El consejo: esta semana, en cada reporte de cierre de año, pon al lado de cada cifra cómo se midió y si el método cambió en el periodo.",
    corto: "Esta semana, en cada reporte de cierre de año, pon al lado de cada cifra cómo se midió y si el método cambió.",
    porDep: {
      medios: "Si comparas costos de Meta o de YouTube entre octubre y diciembre, anota los cambios de medición del periodo antes de sacar conclusiones.",
      creatividad: "Chipotle desenterró un tuit de 2013 y lo volvió campaña. Busca en el archivo de tu cliente una promesa vieja que se pueda cumplir hoy.",
      planning: "El 56 % de la gente le daría más poder a un asistente de IA solo cuando confíe en él. La confianza de marca sigue siendo el plan.",
      data: "Europa ya multa el diseño que engancha. Revisa con tu cliente qué pantallas, filtros y premios usa pa’ retener a menores.",
      content: "El Recap de TikTok sale del 22 de diciembre al 6 de enero. Prepara la versión de marca antes de que se llene el feed.",
      rd: "Un fotomontaje con agravantes ahora puede costar hasta 10 años de cárcel. Revisa cómo tu equipo usa la IA con caras reales."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Meta: en el Cyber 5 cada compra costó 13 % menos, con CPM 36 % más alto · YouTube cuenta a todos los que ven la TV y su audiencia sube cerca de 50 % · Walmart junta creadores y retail media" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Chipotle cumple un pedido de Nathan Fielder de hace 13 años · «Avengers: Doomsday» junta marcas y Dave & Buster’s se vuelve Doom & Buster’s" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Omnicom Media: 56 % usaría un asistente de IA, pero solo le da poder si confía · Spotify suma un récord de 346 canciones al club del billón" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "La Comisión Europea multa a TikTok con €1,910 millones por diseño adictivo · Snapchat pide permiso pa’ leer el carrete de fotos y usarlo en anuncios" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok estrena Recap 2026, Autocut y Close Friends pa’ las Stories · LinkedIn deja poner tus «Influences» en el perfil" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "RD dedica Fitur 2027 a Oscar de la Renta · hasta 10 años por fotomontajes · Brugal Extra Viejo cumple 50 · 8 de cada 10 no han pagado el marbete · Cepal: RD crecerá 4.4 % · Indotel repartió más de un millón de cajas de TV digital" }
  },

  notas: [
    {
      id: "meta-cyber5", dep: "medios", peso: "principal",
      etiquetas: ["Meta", "Costos", "Medición"],
      titular: "Meta dice que en el Cyber 5 cada compra costó 13 % menos que en octubre, aunque el CPM subió 36 %",
      corto: "Meta: compras 13 % más baratas en el Cyber 5",
      cuerpo: "En un post de Meta for Business del 16 de diciembre, Meta comparó el Cyber 5 (26 al 30 de noviembre) contra la base del 1 al 28 de octubre, solo pa’ anuncios optimizados a compra. La mediana del costo por compra bajó 13 % (19 % en Cyber Monday), la tasa de conversión subió 49 % y el CPM subió 36 %. Por grupos, la conversión subió 86 % en retail, 84 % en consumo masivo y 63 % en moda. PPC Land hizo la cuenta y señala dos cosas: con esos CPM y conversiones, al mismo anunciante le daría una baja de cerca de 8.7 %, no 13 %; y desde el 12 de noviembre el Pixel de Meta empezó a medir algunas conversiones en el dispositivo del comprador, activado por defecto. El post no dice si los dos periodos se midieron igual. El consejo de Meta: no recortar mirando solo el CPM y no asumir que el Q5 saldrá más barato.",
      cifras: [
        { v: "−13 %", t: "de costo por compra en el Cyber 5 frente a octubre, según Meta" },
        { v: "+36 %", t: "de CPM en el mismo periodo" },
        { v: "+49 %", t: "de tasa de conversión (compras por impresión)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El CPM caro no es mala noticia si la compra sale más barata. Pero si el método de medir cambió a mitad del periodo, la comparación hay que leerla con lupa antes de presentársela al cliente.",
      hacer: "Sacar esta semana el costo por compra de Meta de un cliente de comercio en octubre y en el Cyber 5, y anotar en el reporte si su Pixel tenía activa la medición nueva desde el 12 de noviembre.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/meta-says-cyber-5-purchases-cost-advertisers-13-less-than-in-october/" }
      ]
    },
    {
      id: "youtube-coviewing", dep: "medios", peso: "secundaria",
      etiquetas: ["YouTube", "CTV", "Medición"],
      titular: "YouTube cuenta a to’ el que está frente al televisor y sus CPM se ven más baratos",
      corto: "YouTube cuenta el co-viewing y el CPM se ve más bajo",
      cuerpo: "Desde el mes pasado, cuando un video de YouTube corre en la pantalla grande, la plataforma estima a todas las personas que están en la sala viéndolo. Según Adweek, eso sube cerca de 50 % los conteos públicos de audiencia en TV. Lo que paga el anunciante no cambia, pero el alcance más grande baja el CPM cuando se calcula la eficiencia de la compra. Sumado al cambio de agosto, que cuenta la vista desde el primer cuadro, YouTube más que duplicó su audiencia reportada y bajó sus CPM a menos de la mitad, según datos de agencias. Los anunciantes todavía no aceptan garantías de compra basadas en sus números propios de co-viewing.",
      cifras: [
        { v: "≈50 %", t: "sube la audiencia pública de YouTube en TV con el conteo de co-viewing" },
        { v: "2×+", t: "audiencia reportada, sumando el cambio de agosto" }
      ],
      toca: "Si comparas CPM de YouTube con los de TV o de otras plataformas, puede que no estés comparando lo mismo. El número bajó por cómo se cuenta, no por lo que pagas.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/convergent-tv/youtubes-co-viewing-change-makes-its-cpms-look-cheaper/" }]
    },
    {
      id: "walmart-creadores", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "Creadores", "Walmart"],
      titular: "Walmart junta a sus creadores con Walmart Connect pa’ convertir contenido en anuncios en Meta y TikTok",
      corto: "Walmart junta creadores y retail media",
      cuerpo: "Walmart lanzó en piloto exclusivo Walmart Creator for Advertisers. El anunciante manda un brief, Walmart escoge creadores de su red que conocen la tienda y a su comunidad, y el contenido se pauta en Meta y TikTok con datos de audiencia de Walmart. Connect mide en circuito cerrado hasta la venta, en línea y en tienda. Procter & Gamble está entre los socios del piloto. Walmart citó a Madison & Wall: poner pauta detrás del contenido de creadores crecerá 44 % en 2026, a US$52,000 millones. Walmart Connect subió 36 % sus ingresos publicitarios en el tercer trimestre.",
      cifras: [
        { v: "US$52,000 millones", t: "en pauta detrás de contenido de creadores en 2026 (+44 %), según Madison & Wall" },
        { v: "+36 %", t: "de ingresos publicitarios de Walmart Connect en el 3T" }
      ],
      toca: "El retail media ya no se queda en la página de la tienda: sale a las redes con creadores y vuelve con la venta medida. Ese circuito es el que el cliente de consumo masivo va a pedir.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/walmart-weds-creator-network-connect-to-turn-social-content-into-ads/886143/" }]
    },

    {
      id: "chipotle-fielder", dep: "creatividad", peso: "principal",
      etiquetas: ["Chipotle", "Redes", "Archivo"],
      titular: "Chipotle desentierra un tuit de Nathan Fielder de 2013 y lo vuelve película de Navidad",
      corto: "Chipotle cumple un pedido de hace 13 años",
      cuerpo: "En 2013, el comediante y cineasta Nathan Fielder les pidió a sus seguidores en lo que era Twitter que le mandaran videos de amigos y familiares abriendo tarjetas de regalo de Chipotle. Ahora Chipotle sacó esos tuits y le pide a la gente que cumpla el pedido antes del 23 de diciembre, etiquetando a la marca en X, Instagram o TikTok, pa’ salir en un filme. La pieza se llama «You Can See Every Gift Card», un guiño a «You Can See Everything», el documental de Fielder que va por US$124.8 millones en taquilla mundial. El filme sale el 24 de diciembre a la 1:44 p. m., hora del Pacífico, justo 13 años después del pedido original. Hay 156 tarjetas de regalo pa’ los que comenten, una por cada mes desde 2013, y los primeros 15,000 que compren US$50 o más en tarjetas reciben un bono de US$10. La hizo GUT Miami.",
      cifras: [
        { v: "13 años", t: "entre el tuit de Fielder y la campaña" },
        { v: "156", t: "tarjetas de regalo, una por cada mes desde el pedido" },
        { v: "US$124.8 millones", t: "lleva en taquilla mundial «You Can See Everything»" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los creativos?",
      toca: "La idea no costó un concepto nuevo: estaba guardada en un tuit viejo. Con la fecha exacta y un número que cuenta la historia (156 meses), el archivo se vuelve campaña.",
      hacer: "Buscar esta semana en las redes de un cliente (o de una figura que lo menciona) una publicación vieja con un pedido o una promesa, y esbozar cómo cumplirla en enero.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/chipotle-helps-filmmaker-nathan-fielder-fulfill-2013-social-media-ask/886111/" }]
    },
    {
      id: "avengers-marcas", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Disney", "Marvel", "Alianzas"],
      titular: "«Avengers: Doomsday» junta a las marcas, y Dave & Buster’s se cambia el nombre a Doom & Buster’s",
      corto: "Avengers: 13 campañas a la medida",
      cuerpo: "«Avengers: Doomsday» llega a los cines el 18 de diciembre con un batallón de alianzas: Adidas, Visa, Secret de P&G, M&M’s, Enterprise, Dunkin’, Jack in the Box y KFC, entre otras. Disney armó 13 campañas a la medida con talento de la película y producción de cine; la de Dunkin’ la dirigió Peyton Reed, el de «Ant-Man». Dave & Buster’s se llama Doom & Buster’s hasta el 31 de enero, con experiencias en tienda, mercancía, tragos y lealtad. Según Sensor Tower, Jeep y Jack in the Box pusieron casi dos tercios de su inversión publicitaria en piezas de la película. Lylle Breier, de Disney, dice que les pidieron a las marcas pensar «más como cineastas».",
      cifras: [
        { v: "13", t: "campañas a la medida con talento y producción de la película" },
        { v: "≈2/3", t: "de la inversión de Jeep y Jack in the Box se fue a la película, según Sensor Tower" }
      ],
      toca: "Cuando un estreno grande se vuelve plataforma, la marca que se atreve a prestar su nombre o su espacio se lleva la conversación, no la que solo pone el logo.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/how-disneys-avengers-doomsday-assembled-the-worlds-mightiest-brands/886085/" }]
    },

    {
      id: "omnicom-agentes", dep: "planning", peso: "principal",
      etiquetas: ["IA", "Agentes", "Consumidor"],
      titular: "Omnicom Media: la gente quiere asistentes de IA, pero solo les da poder cuando confía",
      corto: "Agentes de IA: 56 % los quiere, pero con confianza",
      cuerpo: "Omnicom Media Intelligence y la consultora Credera prepararon el informe «Marketing in the Agentic Era», y Digiday lo vio primero. El 56 % de los consumidores se interesa en usar un asistente de IA con agentes y el 59 % cree que llegará a ser tan esencial como el celular. El 74 % lo usaría pa’ tareas del día a día, pero el 55 % prefiere que solo informe y recomiende, y el 56 % le daría más autonomía solo cuando confíe en él. Según Joanna O’Connell, de Omnicom Media, después del boca a boca, la recomendación del asistente pesaría más que un anuncio de la marca. El informe pide reforzar la presencia de la marca en entornos con IA, el papel de la marca, una hoja de ruta de transformación y una compra con agentes conectada a los datos del cliente.",
      cifras: [
        { v: "56 %", t: "se interesa en usar un asistente de IA con agentes" },
        { v: "59 %", t: "cree que será tan esencial como el celular" },
        { v: "55 %", t: "prefiere que el asistente solo informe y recomiende" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El asistente se vuelve un nuevo intermediario entre la marca y la compra, y la gente le va a dar poder poco a poco. La marca en la que ya confían sale ganando cuando el agente tiene que escoger.",
      hacer: "Preguntarle esta semana a ChatGPT, Gemini y Copilot por la categoría de un cliente, anotar qué marcas recomiendan y con qué argumentos, y llevar esa lista al plan de 2027.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/omnicom-media-and-consultancy-credera-dig-into-consumer-shift-and-marketer-reactions-to-agents/" }]
    },
    {
      id: "spotify-billions", dep: "planning", peso: "secundaria",
      etiquetas: ["Spotify", "Música", "Audiencias"],
      titular: "Spotify suma un récord de 346 canciones al club del billón, y Bad Bunny es el que más tiene",
      corto: "Spotify: 346 canciones nuevas al club del billón",
      cuerpo: "Spotify celebró los 10 años de su Billions Club, que arrancó cuando «One Dance» pasó los mil millones de reproducciones el 16 de diciembre de 2016. Hoy el club tiene 1,487 canciones de 809 artistas, con 2.49 billones de reproducciones. En 2026 entraron 346, un récord (el anterior fue 301 en 2024). Bad Bunny es el artista con más canciones en el club, 40, y fue el más escuchado de 2026 por quinta vez. En noviembre, 6 de cada 10 usuarios escucharon alguna canción del club, y 139 de esas canciones no están en inglés. Spotify quiere crecer el club como marca de eventos en vivo.",
      cifras: [
        { v: "346", t: "canciones entraron al club del billón en 2026, un récord" },
        { v: "6 de 10", t: "usuarios escucharon una canción del club en noviembre" },
        { v: "40", t: "canciones de Bad Bunny en el club, más que nadie" }
      ],
      toca: "Los éxitos grandes duran y se reparten a más gente que nunca, y buena parte no es en inglés. Pa’ una marca, una canción conocida sigue siendo un atajo pa’ conectar.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/a-record-346-songs-passed-1-billion-spotify-streams-in-2026/" }]
    },

    {
      id: "tiktok-ue", dep: "data", peso: "principal",
      etiquetas: ["Unión Europea", "DSA", "Menores"],
      titular: "Europa le cobra €1,910 millones a TikTok porque su app «funciona como una tragamonedas»",
      corto: "La UE multa a TikTok con €1,910 millones",
      cuerpo: "La Comisión Europea anunció el 17 de diciembre una multa de €1,910 millones contra TikTok, la más alta hasta ahora bajo la Ley de Servicios Digitales (DSA). Según la Comisión, TikTok no evaluó los riesgos de su diseño adictivo ni tomó medidas efectivas pa’ reducirlos. Se puede ver más de 500 videos al día, el 15 % de los menores pasa cuatro horas o más diarias en la app, y los límites de tiempo de pantalla no funcionaron. TikTok tiene hasta finales de mayo de 2027 pa’ presentar un plan que incluya desactivar el scroll infinito, pausas de pantalla efectivas y medidas pa’ que los menores no la usen de noche; si no cumple, puede haber multas periódicas. La decisión cubre a 189 millones de usuarios en la UE. Henna Virkkunen dijo que la app «funciona como una tragamonedas». TikTok va a apelar.",
      cifras: [
        { v: "€1,910 millones", t: "de multa, la más alta bajo la DSA" },
        { v: "15 %", t: "de los menores pasa 4 horas o más al día en TikTok" },
        { v: "mayo 2027", t: "plazo pa’ presentar el plan de cambios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Ya no se multa solo por los datos: se multa por el diseño que engancha. Si una plataforma cambia el scroll infinito en Europa, el tiempo de uso y el inventario de video se mueven, y lo mismo puede llegar a otros mercados.",
      hacer: "Revisar esta semana las campañas de un cliente dirigidas a menores de 18 y apuntar qué mecánicas (rachas, premios por tiempo, retos) dependen de mantener a la gente pegada a la pantalla.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/eu-fines-tiktok-eur1-91bn-for-addictive-design-as-newsweek-sues-openai/" },
        { nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/eu-commission-levies-2b-fine-against-tiktok/886269/" }
      ]
    },
    {
      id: "snapchat-carrete", dep: "data", peso: "secundaria",
      etiquetas: ["Snapchat", "Privacidad", "IA"],
      titular: "Snapchat pide permiso pa’ leer tu carrete de fotos con IA y usarlo en anuncios",
      corto: "Snapchat quiere leer el carrete de fotos",
      cuerpo: "Snapchat actualizó «Camera Roll understanding», una opción voluntaria que deja a la app aprender de las fotos, videos y capturas del carrete del teléfono pa’ personalizar contenido y anuncios. Por ahora está pa’ ciertos usuarios de 18 años o más con cuenta en EE. UU. Si la activas, Snap sube esas fotos y videos a sus servidores de forma continua, y la IA identifica lugares, actividades y objetos pa’ recaps, compras y recomendaciones de anuncios. Snap dice que se queda con lo que aprende de tus intereses y que el reconocimiento facial no es parte de la función, salvo que actives Face Tagging aparte.",
      cifras: [{ v: "18+", t: "edad mínima pa’ la función, solo en EE. UU. por ahora" }],
      toca: "Una señal de interés sacada de las fotos privadas es poderosa pa’ segmentar, pero también es de las que más preguntas trae de privacidad. Conviene saber de dónde salen las audiencias que se compran.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/snapchat-wants-to-scan-devices-for-user-information/886272/" }]
    },

    {
      id: "tiktok-navidad", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Navidad", "Stories"],
      titular: "TikTok trae Recap 2026, Autocut y Close Friends pa’ las Stories en plena Navidad",
      corto: "TikTok: Recap 2026, Autocut y Close Friends",
      cuerpo: "TikTok anunció funciones pa’ la temporada. Autocut arma un video de highlights con las fotos y videos que escojas del carrete, con plantillas del sistema. El Recap 2026 crea solo un clip con lo que subiste en el año, y si le das acceso al carrete arma una versión más personal pa’ editar y publicar; estará del 22 de diciembre al 6 de enero. También hay fondos pa’l perfil, fondos y burbujas festivas en los mensajes directos, la opción Close Friends pa’ que solo tu lista vea tus Stories (con un anillo morado en vez de azul) y una sección de Highlights pa’ guardar Stories en el perfil.",
      cifras: [
        { v: "22 dic – 6 ene", t: "fechas del Recap 2026 de TikTok" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de content?",
      toca: "El fin de año se va a llenar de recaps personales. Una marca que llega con su propio resumen, en el formato que la gente ya está usando, se mezcla con la conversación en vez de interrumpirla.",
      hacer: "Armar esta semana el recap 2026 de un cliente en TikTok con Autocut (sus mejores 8 a 10 momentos) y dejarlo programado pa’ salir entre el 22 y el 26 de diciembre.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-adds-holiday-personalization-features/886268/" }]
    },
    {
      id: "linkedin-influences", dep: "content", peso: "secundaria",
      etiquetas: ["LinkedIn", "Perfil", "B2B"],
      titular: "LinkedIn deja poner en el perfil a la gente, los libros y los podcasts que te formaron",
      corto: "LinkedIn estrena la sección «Influences»",
      cuerpo: "LinkedIn agregó la sección «Influences» al perfil. Ahí puedes poner a las personas que te han influido, en tres categorías y hasta 15 por categoría, aunque no estén en LinkedIn. Si la persona es miembro, le llega una notificación y puede pasarla a la sección de Recomendaciones de su perfil. También caben hasta cuatro libros y cuatro podcasts, que tienen que estar en Spotify y salen como enlaces activos. Social Media Today advierte que la notificación puede usarse como gancho pa’ llamar la atención de un contacto.",
      cifras: [
        { v: "15", t: "personas por categoría en «Influences»" },
        { v: "4 + 4", t: "libros y podcasts que se pueden mostrar" }
      ],
      toca: "Si tu cliente tiene un podcast en Spotify, ahora puede aparecer en los perfiles de LinkedIn de la gente que lo escucha. Es una vitrina B2B que no cuesta pauta.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/linkedin-is-letting-members-list-their-influences/886270/" }]
    },

    {
      id: "fitur-oscar", dep: "rd", peso: "principal", para: ["creatividad", "planning"],
      etiquetas: ["Turismo", "Fitur", "Moda"], fecha: "17 dic 2026",
      titular: "RD dedica su participación en Fitur 2027 a la vida y el legado de Oscar de la Renta",
      corto: "Fitur 2027, dedicada a Oscar de la Renta",
      cuerpo: "Santo Domingo.— El ministro de Turismo, David Collado, anunció que la participación de República Dominicana en Fitur 2027 estará dedicada a la vida y el legado del diseñador Oscar de la Renta. «A su vida y legado dedicaremos nuestra participación en Fitur 2027», escribió en X. La feria será del 20 al 24 de enero de 2027 en Ifema, Madrid. Oscar de la Renta nació en el país el 22 de julio de 1932, aprendió con Cristóbal Balenciaga y vistió a casi todas las primeras damas de EE. UU., de Jackie Kennedy a Michelle Obama. Murió el 20 de octubre de 2014.",
      cifras: [
        { v: "20–24 ene 2027", t: "fechas de Fitur en Ifema, Madrid" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El país va a vender destino con moda, elegancia y un nombre que el mundo conoce. Pa’ las marcas de turismo, hoteles y moda local, enero trae una conversación lista pa’ subirse.",
      hacer: "Proponerle esta semana a un cliente de turismo, hotelería o moda una pieza o un contenido pa’ la semana de Fitur (20–24 de enero) que conecte con el tema de Oscar de la Renta.",
      fuentes: [
        { nombre: "El Dinero", url: "https://eldinero.com.do/392245/republica-dominicana-dedicara-participacion-en-fitur-2027-al-legado-de-oscar-de-la-renta/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/17/rd-dedicara-participacion-en-fitur-2027-a-oscar-de-la-renta/3752537" }
      ]
    },
    {
      id: "codigo-fotomontajes", dep: "rd", peso: "secundaria", para: ["data", "content", "creatividad"],
      etiquetas: ["Código Penal", "IA", "Identidad"], fecha: "18 dic 2026",
      titular: "El nuevo Código Penal sube a hasta 10 años la pena por fotomontajes y suplantación de identidad",
      corto: "Fotomontajes y suplantación: hasta 10 años",
      cuerpo: "Santo Domingo.— Hacerse pasar por otra persona en redes y manipular una foto pa’ desacreditar a alguien tienen penas mucho más altas en el nuevo Código Penal, según Diario Libre. El robo de identidad, que la Ley de Crímenes y Delitos de Alta Tecnología de 2007 castigaba con tres meses a siete años, ahora va de cinco a diez años. En los fotomontajes, la pena máxima pasó de dos a diez años cuando hay agravantes. El tema salió a raíz del arresto de dos hombres investigados por crear y difundir una foto manipulada con IA desde una cuenta de Instagram que se hacía pasar por otra persona.",
      cifras: [
        { v: "5–10 años", t: "de prisión por robo de identidad con el nuevo Código Penal" },
        { v: "2 → 10 años", t: "pena máxima por fotomontaje con agravantes" }
      ],
      toca: "Con la IA, hacer un montaje es cosa de minutos, y la ley ya lo castiga duro. Las agencias que trabajan con caras e imágenes reales necesitan reglas claras de uso.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/justicia/2026/12/18/penas-mas-severas-por-manipular-imagenes-y-suplantar-identidades/3752615" }]
    },
    {
      id: "brugal-50", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Brugal", "Aniversario", "Campaña"], fecha: "17 dic 2026",
      titular: "Brugal Extra Viejo cumple 50 años con edición especial y la campaña «50 años, siempre auténtico»",
      corto: "Brugal Extra Viejo cumple 50",
      cuerpo: "Santo Domingo.— Brugal Extra Viejo celebra cinco décadas con una edición especial conmemorativa en negro y dorado, que mantiene la malla tradicional de la botella, y una campaña con el lema «50 años, siempre auténtico», bajo el concepto «Lo auténtico permanece». La celebración fue en El Mosquito Social Club. «Este aniversario es una oportunidad para agradecer a todas las generaciones», dijo Sasha Aquino, gerente de Mercadeo de Ron Brugal. La casa Brugal se fundó en 1888.",
      cifras: [
        { v: "50", t: "años de Brugal Extra Viejo" },
        { v: "1888", t: "año en que se fundó la casa Brugal" }
      ],
      toca: "Un aniversario en diciembre, con edición especial y un código visual que se respeta (la malla), es la fórmula clásica pa’ ganarse la mesa de las fiestas.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/17/brugal-extra-viejo-celebra-50-anos/3752700" }]
    },
    {
      id: "marbete-80", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["DGII", "Marbete", "Vehículos"], fecha: "17 dic 2026",
      titular: "A 46 días del cierre, 8 de cada 10 dueños de vehículos todavía no han pagado el marbete",
      corto: "Marbete: 80 % todavía no paga",
      cuerpo: "Santo Domingo.— De más de 2.1 millones de vehículos que pueden renovar el marbete, solo 440,000 han pagado, según la DGII. El plazo empezó el 29 de octubre y cierra el 31 de enero, y la DGII dice que no habrá prórroga. Este año el marbete subió: de RD$1,500 a RD$2,000 pa’ vehículos fabricados hasta 2021, y de RD$3,000 a RD$4,000 pa’ los de 2022 en adelante. El recargo por pagar tarde es de RD$2,000. Van unos RD$950 millones recaudados.",
      cifras: [
        { v: "440,000", t: "vehículos con el marbete pagado, de más de 2.1 millones" },
        { v: "31 ene", t: "cierre del plazo, sin prórroga" },
        { v: "RD$2,000", t: "de recargo por pago tardío" }
      ],
      toca: "En enero va a haber filas y prisa de más de 1.6 millones de dueños de vehículos. Bancos, apps de pago, estaciones y aseguradoras tienen un momento claro pa’ ayudar y hacerse notar.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/17/a-46-dias-de-vencer-plazo-solo-440000-han-renovado-el-marbete/3752378" }]
    },
    {
      id: "cepal-44", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Economía", "Cepal", "2027"], fecha: "16 dic 2026",
      titular: "La Cepal pone a RD como la cuarta economía que más crecerá en la región en 2027, con 4.4 %",
      corto: "Cepal: RD crecerá 4.4 % en 2027",
      cuerpo: "Santo Domingo.— La Cepal proyecta que el PIB dominicano crecerá 4.4 % en 2027, casi el doble del 2.4 % que espera pa’ América Latina y el Caribe. Solo lo superarían Guyana (17 %), Venezuela (6.5 %) y Panamá (4.5 %). El organismo estima que la economía dominicana cerrará 2026 también con 4.4 %. La inflación regional bajaría a cerca de 3.5 % al cierre de 2027, aunque advierte riesgos de energía, tasas de interés y clima.",
      cifras: [
        { v: "4.4 %", t: "de crecimiento proyectado pa’ RD en 2027" },
        { v: "2.4 %", t: "de crecimiento esperado pa’ la región" }
      ],
      toca: "Un crecimiento sostenido ayuda a defender presupuestos de marca en 2027, sobre todo frente a regionales que miran a RD como mercado fuerte.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/macroeconomia/2026/12/16/economia-dominicana-sera-la-cuarta-en-crecimiento-en-2027/3751193" }]
    },
    {
      id: "indotel-inversion", dep: "rd", peso: "secundaria", para: ["medios", "data"],
      etiquetas: ["Indotel", "TV digital", "Internet"], fecha: "17 dic 2026",
      titular: "Indotel invirtió RD$6,798 millones en seis años, y repartió más de un millón de cajas de TV digital",
      corto: "Indotel: 1,065,136 cajas de TV digital",
      cuerpo: "Santo Domingo.— El Indotel publicó su balance de inversiones desde agosto de 2020: RD$6,798 millones. Lo más grande fue la expansión de internet con fibra óptica, RD$3,091 millones, financiada por el BID: la primera fase conectó 71 comunidades del Sur y, a octubre de 2026, tenía 20,802 hogares conectados, 18,380 con 30 megas por RD$299 al mes. Lo segundo fue la transición a la televisión digital: entre 2023 y junio de 2026 repartió 1,065,136 cajas convertidoras gratis. Internet, TV digital y capacitación suman el 80.5 % de lo invertido.",
      cifras: [
        { v: "RD$6,798 millones", t: "invertidos por el Indotel desde agosto de 2020" },
        { v: "1,065,136", t: "cajas convertidoras de TV digital repartidas" },
        { v: "20,802", t: "hogares conectados con fibra en 71 comunidades del Sur" }
      ],
      toca: "Más de un millón de hogares recibió la caja pa’ ver la TV digital abierta, y hay comunidades nuevas con internet fijo. Eso mueve cobertura y audiencias fuera de Santo Domingo y Santiago.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/telecomunicaciones/2026/12/17/indotel-en-que-invirtio-rd6798-millones-en-seis-anos/3752081" }]
    }
  ],

  pizarra: ["meta-cyber5", "chipotle-fielder", "omnicom-agentes", "tiktok-ue", "tiktok-navidad", "fitur-oscar"],

  frases: [
    { dep: "medios", texto: "Meta dice que la compra salió 13 % más barata con un CPM 36 % más caro. Antes de celebrar, pregunta si cambió la forma de medir.", uso: "pa’ reportes de cierre de año" },
    { dep: "creatividad", texto: "Chipotle no inventó una idea: cumplió un pedido de hace 13 años. El archivo también es material creativo.", uso: "pa’ sesiones de ideas de enero" },
    { dep: "planning", texto: "El 56 % de la gente le daría más poder a un asistente de IA solo cuando confíe en él. La marca sigue siendo la llave.", uso: "pa’ defender inversión de marca en el plan 2027" },
    { dep: "data", texto: "Europa le cobró €1,910 millones a TikTok por un diseño que engancha. Ya no se multa solo el dato, también la mecánica.", uso: "pa’ conversaciones de cumplimiento y menores" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Los costos del Cyber 5 en Meta" },
      { id: "creatividad", texto: "El tuit de 2013 de Chipotle" },
      { id: "planning", texto: "La confianza en los agentes de IA" },
      { id: "data", texto: "La multa de Europa a TikTok" },
      { id: "content", texto: "El Recap 2026 de TikTok" },
      { id: "rd", texto: "Zoom a RD: Fitur con Oscar de la Renta" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "meta-cyber5", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "omnicom-agentes", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Antes de cerrar el plan 2027, pregúntale a los asistentes de IA por la categoría de tu cliente: el 56 % de la gente le daría más poder a un asistente solo cuando confíe en él."
    },
    data: {
      tipo: "secreto", nota: "tiktok-ue", titulo: "Destapa el expediente",
      texto: "La Comisión Europea multó a TikTok con [[€1,910 millones]] por su diseño adictivo, y le dio hasta [[finales de mayo de 2027]] pa’ presentar un plan que incluya desactivar el scroll infinito."
    },
    rd: {
      tipo: "pregunta", nota: "fitur-oscar", titulo: "La pregunta del patio",
      p: "¿A quién dedicará República Dominicana su participación en Fitur 2027?",
      opciones: ["A Juan Luis Guerra", "A Oscar de la Renta", "A Johnny Ventura"], correcta: 1,
      explicacion: "El ministro de Turismo, David Collado, anunció que la participación del país en Fitur 2027 (20 al 24 de enero, en Madrid) estará dedicada a la vida y el legado del diseñador Oscar de la Renta."
    }
  }
};
