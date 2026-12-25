/*
  El Pulso Publicitario · edición N.º 359 · 25 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 359,
  fechaISO: "2026-12-25",
  fecha: "Viernes 25 de diciembre 2026",
  fechaCorta: "25 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes de celebrar un número, pregunta qué cuenta y a quién le preguntaron. Ahí empieza una buena conversación con el cliente.",
    largo: "Hoy varias notas dicen lo mismo con distinta ropa. Google quiere darle crédito a un anuncio que nadie tocó, y su columna de búsquedas «nuevas» vuelve a contar a la misma persona a los 53 días. En el patio, la Federación Dominicana de Comerciantes reporta ventas de 12 % a 17 % por encima de 2025, mientras parte de la avenida Duarte dice que vendió menos. Nadie tiene que estar mintiendo: cada uno mira desde su mostrador. El consejo pa’ enero: al lado de cada número del reporte, escribe en una línea qué cuenta y qué deja fuera. Y hoy, cierra la computadora un rato. ¡Feliz Navidad!",
    corto: "Al lado de cada número del reporte de enero, escribe en una línea qué cuenta y qué deja fuera. ¡Y feliz Navidad!",
    porDep: {
      medios: "Si una plataforma se da crédito por una venta sin clic, pide la prueba de que esa venta no iba a pasar de to’ modos.",
      creatividad: "Mira lo que tu cliente ya tiene en la calle: un camión, una funda, un uniforme. Ahí puede haber una idea esperando.",
      planning: "Escribe pa’ qué la gente compra el producto antes de escribir qué producto es. El motivo te abre más puertas.",
      data: "Lee el aviso de privacidad que está detrás del botón de aceptar. Si no lo entiendes tú, el cliente final tampoco.",
      content: "Escoge una idea que aguante cinco capítulos antes de pagar cinco posts sueltos.",
      rd: "La Navidad no se vive igual en la Duarte, en Barahona y en un centro comercial. Pregunta en más de un sitio."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google probará darle crédito a los anuncios en IA aunque nadie haga clic · Walmart acorta distancia, pero Amazon sigue lejos · Una búsqueda de marca vuelve a ser «nueva» a los 53 días" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Sainsbury’s pone a volar su camión de entregas sobre Londres · De Samsung a Just Eat, las imágenes con pinta de IA que salieron caras en 2026" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Google agrupa las búsquedas de compra por motivo y no por producto · TikTok Shop defiende que la gente todavía le compra a la gente" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "En Alemania, la letra chiquita detrás de «Aceptar todo» pasa por el juez · Meta va a tener que defender lo que dice sobre los anuncios de estafa" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Los creadores apuestan a series y contenido largo en 2027 · Publicar un enlace en X desde una herramienta cuesta 13 veces más" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El comercio reporta alzas de 12 % a 17 %, pero no to’ el mundo lo siente · Los dominicanos buscan quedarse en el país · Pantallas y redes pa’ menores, en el Congreso · Ley de telecomunicaciones · Las canciones del año · La TV de 2026 · Arajet · Lo que cuesta ponerse bello" }
  },

  notas: [
    {
      id: "googleglance", dep: "medios", peso: "principal",
      etiquetas: ["Google", "Búsqueda con IA", "Medición"],
      titular: "Google quiere que el anuncio en la respuesta de IA cuente, aunque nadie le dé clic",
      corto: "Google quiere crédito sin clic en la IA",
      cuerpo: "Según un reporte del Wall Street Journal del 21 de diciembre, recogido por Search Engine Roundtable y PPC Land, Google prueba formatos nuevos dentro de sus respuestas de IA porque la gente les da menos clic a los anuncios ahí. Una presentación interna describe «Intentional Discovery», una prueba confidencial con una sección patrocinada donde Gemini explica por qué el producto le sirve a esa persona. También planea probar métricas que le den crédito al anuncio si alguien lo vio, no hizo clic y compró después. Otra prueba dejaría comparar el rendimiento en IA contra la búsqueda normal, algo que hoy no se puede ver. No hay fecha, país ni precio.",
      cifras: [
        { v: "Sin clic", t: "Google probará darle crédito al anuncio visto en IA si la persona compra después" },
        { v: "+8 %", t: "subieron los clics pagados de Google en el tercer trimestre de 2026" },
        { v: "+4 %", t: "subió el costo promedio por clic en el mismo período" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Si ese crédito llega a los reportes, el retorno de búsqueda puede subir sin que se haya vendido un peso más. Y hoy los anuncios ya entran en esas respuestas desde campañas de Search, Shopping y Performance Max, con los resultados mezclados.",
      hacer: "Guarda esta semana el reporte de búsqueda de diciembre con clics, conversiones y costo. Será tu punto de comparación si cambia la forma de medir.",
      fuentes: [
        { nombre: "Search Engine Roundtable", url: "https://seroundtable.com/google-new-ad-formats-in-ai-search-42818.html" },
        { nombre: "PPC Land", url: "https://ppc.land/googles-ai-answers-earn-fewer-ad-clicks-now-it-wants-credit-for-a-glance/" }
      ]
    },
    {
      id: "walmart2027", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "Walmart", "Amazon"],
      titular: "Walmart llega a 2027 con más herramientas pa’ perseguir a Amazon, pero la distancia sigue siendo grande",
      corto: "Walmart acorta distancia con Amazon",
      cuerpo: "WARC ubica a Walmart como la segunda red de retail media de EE. UU., con US$6,400 millones de inversión global este año fiscal, 46 % más. Amazon anda por los US$68,000 millones. En 2026, Walmart compró la plataforma de CTV Vibe.co, se conectó con Yahoo DSP y con DV360 de Google, y abrió anuncios de autoservicio en Meta. Los ejecutivos que hablaron con Digiday ven el avance, pero también quejas: herramientas que no conversan entre sí y estudios de ventas que piden un gasto mínimo.",
      cifras: [
        { v: "US$6,400 M", t: "inversión publicitaria global en Walmart este año fiscal, según WARC" },
        { v: "US$68,000 M", t: "ingresos publicitarios anuales de Amazon" },
        { v: "+37 %", t: "creció la publicidad de Walmart en EE. UU. en el trimestre que cerró el 31 de octubre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tienes un cliente que exporta y vende en EE. UU., Walmart ya merece su propia línea en el plan. Eso sí: pregunta el mínimo pa’ medir antes de firmar.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/as-amazon-towers-over-retail-media-walmart-is-closing-in-with-a-bigger-ad-tech-arsenal-for-2027/" }]
    },
    {
      id: "busqueda53", dep: "medios", peso: "secundaria",
      etiquetas: ["Google Ads", "YouTube", "Demand Gen"],
      titular: "En Google Ads, el que busca tu marca vuelve a ser «nuevo» a los 53 días",
      corto: "Google: «nuevo» otra vez a los 53 días",
      cuerpo: "Google documentó una columna llamada «New branded searches» pa’ campañas de YouTube y Demand Gen. Cuenta las búsquedas de marca de gente que no había buscado ese negocio en los 53 días anteriores y que lo hizo después de ver el anuncio. Por ahora solo la tienen cuentas autorizadas, hay que montarla con un representante de Google y no sirve pa’ optimizar pujas. PPC Land calcula que una misma persona podría contar como nueva seis o siete veces al año.",
      cifras: [
        { v: "53 días", t: "sin buscar la marca bastan pa’ volver a contar como búsqueda nueva" },
        { v: "7 días", t: "es la ventana normal después de ver el anuncio; se ajusta de 1 a 30" }
      ],
      toca: "Suena a cliente nuevo, pero no lo es. Si esa columna entra en un reporte, ponle la definición al lado.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-ads-will-call-a-brand-search-new-again-after-53-days/" }]
    },

    {
      id: "sainsburys", dep: "creatividad", peso: "principal",
      etiquetas: ["Exterior", "Navidad", "Sainsbury’s"],
      titular: "Sainsbury’s puso a volar su camión de entregas sobre Londres, con los renos de Santa detrás",
      corto: "Sainsbury’s pone a volar su camión en Londres",
      cuerpo: "El supermercado británico colgó una camioneta de reparto de verdad en el cielo de Londres, perseguida por el trineo de Santa. La idea salió de una conexión sencilla: sus camionetas llevan una zanahoria pintada, y en Navidad los niños le dejan una zanahoria a Rodolfo. El concepto es del equipo interno de la marca y lo ejecutó Sketch Events en un parqueo elevado del South Bank, visible desde el puente de Waterloo. Hicieron falta dos grúas, nueve renos de fibra de vidrio y luces. Hasta el saco de Santa es una funda reusable de la tienda.",
      cifras: [
        { v: "9", t: "renos de fibra de vidrio con marco de metal" },
        { v: "2", t: "grúas pa’ sostener la camioneta y el trineo" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "No inventaron un personaje ni compraron una canción. Cogieron algo que la gente ve to’ los días en la calle y lo pusieron donde nadie lo espera.",
      hacer: "Haz una lista de cinco cosas que tu cliente ya tiene en la calle (camiones, fundas, uniformes) y busca una conexión con Carnaval.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/how-sainsburys-sleighed-christmas-advertising-with-its-stunning-flying-van-stunt" }]
    },
    {
      id: "iafea2026", dep: "creatividad", peso: "secundaria",
      etiquetas: ["IA", "Producción", "Marcas"],
      titular: "La papa asada vestida con abrigo: las imágenes con pinta de IA que les salieron mal a las marcas en 2026",
      corto: "Las imágenes de IA que salieron mal en 2026",
      cuerpo: "Creative Bloq recogió 11 casos de marcas criticadas por imágenes con señales de IA. En el Reino Unido, la app de Just Eat ilustró una «jacket potato» (papa asada con cáscara) como un abrigo estampado con papas; la empresa pidió disculpas y dijo que era una prueba automática. Samsung anunció la cámara del Galaxy S26 con un video hecho con IA, así que la pieza no mostraba lo que hace el teléfono. El medio aclara que en varios casos es una sospecha, porque las marcas no lo han confirmado y los detectores fallan.",
      cifras: [{ v: "11", t: "casos de marcas en el recuento de Creative Bloq" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "El problema de esas piezas no es solo la herramienta: nadie las miró con calma antes de publicarlas. Una revisión humana de cinco minutos cuesta menos que una disculpa.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/the-worst-ai-slop-of-2026-from-colgate-to-samsung" }]
    },

    {
      id: "motivogoogle", dep: "planning", peso: "principal",
      etiquetas: ["Insights", "Google", "Merchant Center"],
      titular: "Google ya no agrupa las compras por «tenis», sino por «vestirse pa’ una boda»",
      corto: "Google agrupa las compras por motivo",
      cuerpo: "Google Research explicó el 22 de diciembre cómo arma los temas de compra que les muestra a las tiendas en Merchant Center. Un modelo de IA escribe la lista y tiene la instrucción de nombrar el motivo de la persona, no el producto: acepta «vestirse para una boda» o «empezar una rutina de ejercicio» y rechaza «tenis» o «botas». La razón es que la gente escribe búsquedas cada vez más largas, que casi nunca se repiten igual. El reporte sale en la tarjeta «Top search intents», solo pa’ búsquedas en inglés en cinco países (EE. UU., Canadá, Australia, India y Nueva Zelanda) y solo con listados gratuitos.",
      cifras: [
        { v: "x3", t: "se triplicaron las búsquedas de más de 15 palabras, según Google" },
        { v: "x2", t: "las búsquedas largas de compra se duplicaron con creces en 2026" },
        { v: "5", t: "países con el reporte, solo pa’ búsquedas en inglés" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Aquí el reporte no ha llegado en español, pero la lógica se puede usar ya: el momento de vida dice más que la categoría.",
      hacer: "Coge un cliente y reescribe su categoría en cinco motivos de compra. Llévalos al brief de enero en lugar de la lista de productos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/its-not-the-sneakers-google-sorts-shopping-searches-by-motive/" }]
    },
    {
      id: "tiktokshop2026", dep: "planning", peso: "secundaria",
      etiquetas: ["TikTok Shop", "Consumidor", "Social commerce"],
      titular: "TikTok Shop apuesta a que la gente todavía le compra a la gente, y 96 % mira las reseñas antes de pagar",
      corto: "TikTok Shop: gente que le compra a gente",
      cuerpo: "Mientras otras plataformas se preparan pa’ que un agente de IA haga la compra, TikTok Shop dice que su ventaja es el trato humano en videos y en vivos. Dice además que en EE. UU. se hicieron más de 100,000 millones de búsquedas con intención de compra el año pasado. Una encuesta de Bazaarvoice a más de 1,600 usuarios de TikTok en EE. UU. y Reino Unido encontró que 75 % de los compradores de TikTok Shop se llevó algo que no habría considerado comprar en otro sitio.",
      cifras: [
        { v: "96 %", t: "de los usuarios de TikTok Shop revisa reseñas antes de comprar" },
        { v: "89 %", t: "compró un producto por recomendación de un influencer" },
        { v: "75 %", t: "compró algo que no habría considerado en otro sitio" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El impulso existe, pero la reseña manda. Antes de pagarle a un creador, revisa qué se dice del producto en los comentarios.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/tiktok-shop-looks-back-on-2026-and-sees-creators-everywhere/" }]
    },

    {
      id: "aceptartodo", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Cookies", "Alemania"],
      titular: "En Alemania, lo que está detrás de «Aceptar todo» también cuenta: el tribunal supremo deja revisar esa letra chiquita",
      corto: "La letra chiquita de «Aceptar todo» va al juez",
      cuerpo: "El Tribunal Federal de Justicia de Alemania decidió el 15 de diciembre que los avisos de privacidad enlazados desde el banner de cookies forman parte del consentimiento cuando la persona toca «Aceptar todo». Por eso se pueden revisar como cualquier contrato estándar, a ver si son claros y justos. El caso es contra Telekom Deutschland, que justificaba el envío de datos de analítica y mercadeo fuera de la Unión Europea diciendo que era necesario pa’ cumplir un contrato. La parte sobre los datos que iban a Google vuelve al tribunal de Colonia: ni aprobada ni prohibida. Las razones por escrito no se habían publicado.",
      cifras: [
        { v: "15 dic", t: "fecha de la decisión del tribunal alemán" },
        { v: "€250,000", t: "multa máxima por violación de la orden que dictó Colonia" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Si un cliente de turismo o de exportación recibe visitas de Alemania, el banner bonito no basta: lo que dice el texto enlazado también se puede llevar a un tribunal.",
      hacer: "Abre el aviso de privacidad de un cliente con público europeo y confirma que explique a quién le manda los datos y por qué.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/the-fine-print-behind-accept-all-must-be-fair-germanys-top-court-rules/" }]
    },
    {
      id: "metaestafas", dep: "data", peso: "secundaria",
      etiquetas: ["Meta", "Seguridad de marca", "Tribunales"],
      titular: "Meta dijo que combate las estafas, y ahora la pueden llevar a juicio por haberlo dicho",
      corto: "Meta, demandada por lo que dice de las estafas",
      cuerpo: "Un tribunal de Washington D. C. rechazó el 21 de diciembre el intento de Meta de tumbar la demanda de la Consumer Federation of America. La organización alega que Meta engañó a la gente sobre cuánto hace pa’ frenar los anuncios de estafa en Facebook. El tribunal entendió que el caso trata de lo que dijo la propia Meta y no de lo que publicaron terceros, por lo que la ley que protege a las plataformas no la salva en esta etapa. Todavía no hay hechos probados. La demanda habla de unos 15,000 millones de anuncios de alto riesgo al día; Meta dice que quitó más de 134 millones de anuncios de estafa en 2025.",
      cifras: [
        { v: "134 M", t: "anuncios de estafa que Meta dice haber quitado en 2025" },
        { v: "4 ene", t: "fecha pa’ que las partes propongan el calendario del caso" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Vale pa’ cualquier marca: lo que prometes en tu página de seguridad o de responsabilidad también te lo pueden reclamar.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/meta-said-it-fights-scams-a-judge-says-it-can-be-sued-for-saying-so/" }]
    },

    {
      id: "creadores2027", dep: "content", peso: "principal",
      etiquetas: ["Creadores", "Tendencias 2027", "Contenido largo"],
      titular: "Menos posts sueltos y más series: lo que viene pa’ los creadores en 2027",
      corto: "Creadores 2027: del post suelto a la serie",
      cuerpo: "Digiday les pidió a ocho expertos sus apuestas pa’l año que entra. Brandon Baum, de Studio B, cree que el anuncio de 30 segundos empieza a convertirse en serie, y que las marcas seguirán a los creadores hasta la tele y el cine. Nilou Ajdari, de Currents Management, dice que ya le escriben buscando la capacidad creativa y no el número de seguidores. En la agencia Buttermilk, el contenido largo, casi to’ en YouTube, promedia 17.4 veces más vistas que el de TikTok, aunque aclaran que es solo con sus propios datos. Y Alexandra Matheiu, de Open Influence, pide separar presupuesto pa’ ideas que pueden fallar.",
      cifras: [
        { v: "17.4x", t: "más vistas promedio del contenido largo frente a TikTok, según datos internos de Buttermilk" },
        { v: "8", t: "expertos consultados por Digiday" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Son opiniones de gente que vende creadores, así que cógelas con un chin de sal. Pero la pregunta sirve: ¿lo que haces aguanta un segundo capítulo?",
      hacer: "Escoge un creador con el que ya trabajas y pídele una idea de tres capítulos, no tres posts. Compárala con lo que ibas a pagar.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/the-creator-economys-2027-hot-takes-less-engagement-more-creativity-and-longer-form-storytelling/" }]
    },
    {
      id: "enlacex", dep: "content", peso: "secundaria",
      etiquetas: ["X", "Herramientas", "Programar posts"],
      titular: "Publicar un enlace en X desde una herramienta cuesta US$0.20; sin enlace, centavo y medio",
      corto: "Un enlace en X sale 13 veces más caro",
      cuerpo: "PPC Land comparó un reporte sobre las reglas pa’ programar contenido con la documentación de cada red. En X, desde el 20 de abril, cada post que publica un programa por la API cuesta US$0.015, y si lleva enlace, US$0.20. Mil posts con enlace salen en US$200. En YouTube pasó lo contrario: las herramientas pueden subir hasta 100 videos al día, cuando antes eran unos seis. Threads permite cinco enlaces por post. El que publica a mano no paga nada de eso.",
      cifras: [
        { v: "US$0.20", t: "por cada post con enlace que un programa publica en X" },
        { v: "US$0.015", t: "por cada post sin enlace" },
        { v: "100", t: "videos al día puede subir una herramienta a YouTube" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu plataforma de programación sube de precio o limita los enlaces en X, ya sabes por dónde viene la cosa. Pregunta quién paga ese cargo.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/a-link-on-x-now-costs-20-cents-if-software-posts-it/" }]
    },

    {
      id: "comerciodic", dep: "rd", peso: "principal", para: ["planning", "medios"],
      etiquetas: ["Consumo", "Navidad", "Comercio"], fecha: "24 dic 2026",
      titular: "El comercio dice que vendió entre 12 % y 17 % más en diciembre, pero en la Duarte y en Barahona no to’ el mundo lo sintió",
      corto: "Comercio: 12 % a 17 % más, y no parejo",
      cuerpo: "Santo Domingo.— La Federación Dominicana de Comerciantes reportó, en un balance preliminar, que las ventas de diciembre crecieron entre 12 % y 17 % frente a 2025. Su presidente, Iván García, lo atribuye al salario de Navidad pagado a tiempo y a precios estables. En la calle hay de to’: en la avenida Duarte, un comerciante con más de 30 años ahí dijo que vendió mucho menos porque ahora hay tiendas en cada sector, mientras otro que vende poloches aseguró que le fue mejor que el año pasado. En Barahona, un vendedor de cerdo asado que vendía de 12 a 15 puercos en Nochebuena iba por unos tres.",
      cifras: [
        { v: "12 %–17 %", t: "crecimiento de las ventas de diciembre, según el balance preliminar de la FDC" },
        { v: "RD$600–650", t: "la libra de cerdo asado en Barahona" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El consumo no solo sube o baja: también se muda. Si la gente ya no tiene que ir a la Duarte, el plan de exterior y de activaciones tampoco puede quedarse ahí.",
      hacer: "Pídele a tu cliente de retail las ventas de diciembre por sucursal y compáralas con dónde puso la pauta.",
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/borrador-automatico-9comercio-dominicano-registra-crecimiento-de-entre-12-y-17-en-ventas-durante-diciembre-de-2026/" },
        { nombre: "N Digital", url: "https://n.com.do/2026/12/24/comerciantes-dicen-que-las-ventas-bajan-en-la-duarte-compradores-difieren-sobre-los-precios/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/12/24/vendedores-de-cerdo-asado-reportan-bajas-ventas-en-nochebuena/3758200" }
      ]
    },
    {
      id: "airbnbrd", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Turismo interno", "Airbnb", "Gen Z"], fecha: "23 dic 2026",
      titular: "Los dominicanos se quieren quedar en el patio: 62 % de sus búsquedas en Airbnb son pa’ destinos de aquí",
      corto: "62 % busca Airbnb dentro del país",
      cuerpo: "Más de 62 % de las búsquedas que hacen en Airbnb los residentes en el país pa’ viajar entre diciembre y febrero es de alojamientos dominicanos, contra 57 % en la temporada anterior. El Distrito Nacional encabeza el crecimiento, y entre la Generación Z las búsquedas hacia la capital subieron más de 90 %. También crecen María Trinidad Sánchez, con Cabrera y Río San Juan, Puerto Plata, La Vega y San Cristóbal. Una de cada cuatro búsquedas es pa’ una sola noche. Son datos de la propia plataforma, del tercer trimestre.",
      cifras: [
        { v: "62 %", t: "de las búsquedas de residentes es pa’ alojamientos en el país" },
        { v: "+90 %", t: "crecieron las búsquedas de la Gen Z hacia el Distrito Nacional" },
        { v: "25 %", t: "de las búsquedas es pa’ una sola noche" }
      ],
      hacer: "Si llevas un restaurante, una bebida o un evento en la capital, monta esta semana una pieza pa’l que viene a pasar una sola noche.",
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/dominicanos-buscan-quedarse-en-el-pais-en-navidad/" },
        { nombre: "Arecoa", url: "https://www.arecoa.com/destinos/2026/12/24/dominicanos-optan-por-el-turismo-interno-esta-navidad-y-disparan-busquedas/" }
      ]
    },
    {
      id: "pantallasmenores", dep: "rd", peso: "secundaria", para: ["data", "content", "medios"],
      etiquetas: ["Congreso", "Menores", "Redes sociales"], fecha: "24 dic 2026",
      titular: "Un proyecto de ley les pone horario a las pantallas de los menores y pide permiso de los padres pa’ usar redes antes de los 15",
      corto: "Proyecto limita pantallas y redes a menores",
      cuerpo: "La Cámara de Diputados estudia un proyecto del diputado Jheyson García Castillo que prohíbe las pantallas a menores de dos años, con excepciones, y pone límites diarios: 30 minutos educativos de dos a cinco años, una hora recreativa de seis a 14 y dos horas de 15 a 17. Los menores de 15 solo podrían usar redes con consentimiento y supervisión de sus padres. Las plataformas tendrían que verificar la edad y traer el control parental activado. Es un proyecto, no una ley.",
      cifras: [
        { v: "15 años", t: "edad mínima pa’ usar redes sin permiso y supervisión de los padres" },
        { v: "10 PM–6 AM", t: "horario sin dispositivos pa’ to’s los menores" }
      ],
      toca: "Si avanza, cambia el alcance de cualquier marca de juguetes, comida o ropa que les habla a los muchachos por redes. Mejor saberlo desde ahora.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/politica/congreso-nacional/2026/12/24/proyecto-ley-sobre-uso-de-pantallas-menores-en-republica-dominicana/3758042" }]
    },
    {
      id: "leytelecom", dep: "rd", peso: "secundaria", para: ["data", "medios"],
      etiquetas: ["Indotel", "Telecomunicaciones", "Consulta pública"], fecha: "22 dic 2026",
      titular: "El Indotel da hasta el 13 de enero pa’ opinar sobre la nueva ley de telecomunicaciones, y dice que es la última prórroga",
      corto: "Ley de telecom: se opina hasta el 13 de enero",
      cuerpo: "El Indotel extendió hasta el 13 de enero de 2027, a las 5:00 de la tarde, el plazo pa’ mandar observaciones al anteproyecto de Ley General de Telecomunicaciones, Infraestructura Digital y Conectividad. Se envían por correo con el formulario que está en su página. La consulta se abrió el 22 de septiembre, y la institución advirtió que después de esa fecha no recibe más comentarios ni da otra prórroga.",
      cifras: [{ v: "13 ene", t: "5:00 p. m., último día pa’ enviar observaciones" }],
      hacer: "Si tienes clientes de medios, telefonía o streaming, pregúntales esta semana si van a opinar. Después del 13 ya es tarde.",
      fuentes: [{ nombre: "El Nuevo Diario", url: "https://elnuevodiario.com.do/indotel-extiende-hasta-el-13-de-enero-plazo-para-presentar-observaciones-a-proyecto-de-ley-de-telecomunicaciones/" }]
    },
    {
      id: "canciones2026", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Música", "Tendencia", "Dembow"], fecha: "24 dic 2026",
      titular: "Dembow, típico y Juan Luis Guerra con Manny Cruz: las canciones dominicanas que más se están oyendo al cierre de 2026",
      corto: "Las canciones dominicanas que cierran 2026",
      cuerpo: "N Digital armó un listado de 10 temas con presencia fuerte en Spotify y YouTube. Abre «Ay Mami», de Jey One con Los Simpáticos Típicos, que encabezó YouTube en el país con más de 2.2 millones de vistas en una semana. Le sigue «De Amanecía», de Yoan Retro y Kreizy K. También están «Nieve en Verano», la primera colaboración de Manny Cruz con Juan Luis Guerra, y «Él Sabe», de Techy Fatule con Fefita La Grande. El medio aclara que mira las listas de diciembre y no es una clasificación oficial del año.",
      cifras: [{ v: "2.2 M", t: "de vistas en una semana en YouTube RD logró «Ay Mami»" }],
      toca: "Lo que suena mezcla: dembow con típico, y artistas nuevos con leyendas. Esa fórmula de dos generaciones juntas también sirve pa’ una campaña.",
      hacer: "Antes de usar un tema en redes, confirma que la cuenta de la marca tenga la licencia comercial. Que esté pegao no quiere decir que sea libre.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/24/ranking-los-10-temas-dominicanos-mas-sonados-de-2026-1-2/" }]
    },
    {
      id: "tv2026", dep: "rd", peso: "secundaria", para: ["medios"],
      etiquetas: ["Televisión", "Programación"], fecha: "24 dic 2026",
      titular: "La tele dominicana no se quedó quieta en 2026: seis programas nuevos y varios que volvieron con temporada",
      corto: "Seis programas nuevos en la TV de 2026",
      cuerpo: "N Digital repasó los estrenos del año: «Noche Duerma», con Raulito Grisanty en RTVD; «El Domingo es Mío», en Digital 15; «Ellas en la Noche», con Caroline Aquino y Nahiony Reyes en Telemicro; «Una conversación», «Juego Político» y «Bemberé». Volvieron, entre otros, «Pequeños Grandes Talentos» con su novena temporada y «Divertido con Jochy», que sumó a Georgina Duluc, los dos en Color Visión.",
      cifras: [
        { v: "6", t: "programas nuevos en el recuento de N Digital" },
        { v: "9.ª", t: "temporada de «Pequeños Grandes Talentos»" }
      ],
      hacer: "Actualiza tu lista de programas pa’l plan de TV de 2027 y pide tarifas y ratings de los estrenos antes de repetir la pauta del año pasado.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/24/los-nuevos-programas-y-temporadas-que-marcaron-la-television-dominicana-en-2026/" }]
    },
    {
      id: "arajet22", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Aviación", "Turismo", "Arajet"], fecha: "24 dic 2026",
      titular: "Arajet ya mueve casi uno de cada diez pasajeros del país y proyecta cerrar el año con 2.2 millones",
      corto: "Arajet ya mueve casi 1 de cada 10 pasajeros",
      cuerpo: "De enero a noviembre, Arajet llevó a 1,846,945 personas desde y hacia RD, 63 % más que en el mismo período de 2025, según la Junta de Aviación Civil. Eso es 9.7 % del mercado, contra 6.4 % un año antes, y la pone de tercera detrás de JetBlue y American. Su ruta más llena es Buenos Aires–Punta Cana. El 22 de diciembre recibió su avión número 17, y el 3 de marzo empieza a volar a Montevideo.",
      cifras: [
        { v: "9.7 %", t: "del mercado aéreo de RD entre enero y noviembre" },
        { v: "+63 %", t: "creció en pasajeros frente a 2025" },
        { v: "2.2 M", t: "de pasajeros proyecta la empresa al cierre de 2026" }
      ],
      toca: "Con Argentina, Colombia y EE. UU. creciendo, el turista que llega no es uno solo. Un hotel o una marca de experiencias necesita mensajes distintos pa’ cada uno.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/arajet-2-2-millones-pasajeros-2026-avion-17-rutas-2027/" }]
    },
    {
      id: "ponersebello", dep: "rd", peso: "secundaria", para: ["planning", "content", "creatividad"],
      etiquetas: ["Belleza", "Consumo", "Navidad"], fecha: "24 dic 2026",
      titular: "Del tubi a la barbería: ponerse bello pa’ Nochebuena costó desde RD$350 hasta RD$15,000",
      corto: "Ponerse bello: de RD$350 a RD$15,000",
      cuerpo: "N Digital hizo un sondeo informal: hubo cortes de pelo que pasaron de RD$500 a RD$1,000 en estas semanas, y lavados que subieron de RD$400 a RD$500. En la calle, El Nuevo Diario les preguntó a las mujeres que andaban con el tubi puesto: gastaron entre RD$1,000 y RD$15,000. ¿Y pa’ qué el tubi? Pa’ que el peinado llegue intacto a la cena. Ninguno de los dos trabajos es una encuesta; son testimonios y catálogos.",
      cifras: [
        { v: "RD$500 → RD$1,000", t: "subió un corte de pelo, según un cliente consultado" },
        { v: "RD$15,000", t: "el gasto más alto que reportó una entrevistada" }
      ],
      toca: "El tubi el 24 es un código que to’ el mundo aquí entiende. Pa’ una marca de belleza, ahí hay una historia contada con cariño y sin tener que explicar na’.",
      fuentes: [
        { nombre: "N Digital", url: "https://n.com.do/2026/12/24/cuanto-cuesta-ponerse-bello-en-navidad" },
        { nombre: "El Nuevo Diario", url: "https://elnuevodiario.com.do/dia-del-tubi-entre-rd1000-y-rd15000-gastan-mujeres-para-arreglarse-en-navidad/" }
      ]
    }
  ],

  pizarra: ["googleglance", "sainsburys", "motivogoogle", "aceptartodo", "creadores2027", "comerciodic"],

  frases: [
    { dep: "medios", texto: "En Google Ads, una búsqueda de marca vuelve a contar como nueva a los 53 días. Eso no es un cliente nuevo.", uso: "pa’ explicar un reporte que se ve demasiado bueno" },
    { dep: "creatividad", texto: "Sainsbury’s no inventó un personaje: puso a volar la camioneta que la gente ve to’ los días.", uso: "pa’ defender una idea con lo que la marca ya tiene" },
    { dep: "planning", texto: "Google ya no dice «tenis», dice «vestirse para una boda». El motivo explica más que la categoría.", uso: "pa’ abrir una sesión de brief" },
    { dep: "rd", texto: "El 62 % de las búsquedas de los residentes en Airbnb es pa’ quedarse en el país, y una de cada cuatro es pa’ una sola noche.", uso: "pa’ vender una campaña de turismo interno" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Google quiere crédito sin clic" },
      { id: "creatividad", texto: "El camión volador de Sainsbury’s" },
      { id: "planning", texto: "Comprar por motivo, no por producto" },
      { id: "data", texto: "La letra chiquita de «Aceptar todo»" },
      { id: "content", texto: "Del post suelto a la serie" },
      { id: "rd", texto: "Zoom a RD: el comercio y la Duarte" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "googleglance", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "motivogoogle", titulo: "Arranca la hoja", mes: "Enero",
      revela: "«Empezar una rutina de ejercicio» es uno de los motivos que Google pone de ejemplo. Escribe tu brief de enero desde el motivo de la persona, no desde el producto."
    },
    data: {
      tipo: "secreto", nota: "aceptartodo", titulo: "Destapa el expediente",
      texto: "El 15 de diciembre, un tribunal de [[Alemania]] decidió que el aviso de privacidad enlazado en el banner es parte del consentimiento cuando tocas [[«Aceptar todo»]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "airbnbrd", titulo: "La pregunta del patio",
      p: "De las búsquedas en Airbnb de los residentes en RD pa’ esta temporada, ¿cuántas son pa’ quedarse en el país?",
      opciones: ["Más de 42 %", "Más de 62 %", "Más de 82 %"], correcta: 1,
      explicacion: "Más de 62 %, contra 57 % en la temporada anterior, según datos de Airbnb. La mediana de América Latina es 58 %."
    }
  }
};
