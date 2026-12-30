/* El Pulso Publicitario · edición N.º 364 · 30 de diciembre de 2026 */
window.EDICION = {
  numero: 364,
  fechaISO: "2026-12-30",
  fecha: "Miércoles 30 de diciembre 2026",
  fechaCorta: "30 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes de comprar algo nuevo pa’l 2027, revisa lo que ya tienes: el dato gratis, la crítica del público y el cliente que pide por delivery.",
    largo: "Hoy casi to’ las notas hablan de aprovechar lo que ya está en la mano. Google y OpenAI enseñan gratis una parte de cómo sale tu marca en la IA. Caixa, el banco brasileño, cogió las críticas a su logo y las volvió el anuncio de fin de año. Sweetgreen vio que 67 % de sus pedidos ya venían personalizados y de ahí sacó una función. En el patio, La González hizo un personaje con lo que pasa en cualquier grupo de WhatsApp familiar. El que cierra el año mirando sus propios datos y comentarios arranca enero con medio plan hecho.",
    corto: "Abre los comentarios y reportes de diciembre de un cliente y saca de ahí una idea pa’ enero.",
    porDep: {
      medios: "Antes de renovar una herramienta de visibilidad en IA, compara su reporte con el que Google y OpenAI ya dan gratis.",
      creatividad: "Una crítica repetida es un brief que te mandaron sin cobrar. Mira si hay una idea ahí antes de borrarla.",
      planning: "El total puede verse estable mientras se cae lo que no es urgente. Mira tu categoría, no el promedio.",
      data: "Explica el uso de los datos antes de recogerlos. Avisar tres meses después no cuenta como avisar.",
      content: "Deja que la IA corte y subtitule. La opinión y la prueba del producto las pone una persona.",
      rd: "El cliente del colmado ya no es solo el del barrio. Pregunta de dónde vienen los pedidos."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google y OpenAI dan gratis parte del dato que otros venden · HBO Max y Paramount+ se venderán en paquete · Google Ads avisa «no es un sitio del Gobierno»" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Caixa mete las críticas a su logo en el anuncio · Una canción pa’ perros asustados por los cohetes · La letra que hicieron 51,000 manos" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Visa mide cómo El Niño le quita fuerza al gasto no esencial · Sweetgreen movió el dinero a marca y mejoró su retorno" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Meta deja el pleito y le toca pagar €25 millones en Italia · PlayStation avisa en diciembre de un cambio de septiembre" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "En 2027 la IA se queda detrás de la cámara · MrBeast enseña cuánto dejan mil millones de vistas" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El negocio de barrio vende más allá del barrio · La cena del 31 sale más barata · Fogaraté Radio sale del aire · Mamá Lenka se pega · Los artistas y las voces clonadas · 12.5 millones de visitantes · Récord en Villa Navidad · Plásticos por Juguetes" }
  },

  notas: [
    {
      id: "visibilidadia", dep: "medios", peso: "principal",
      etiquetas: ["IA", "Search", "GEO"],
      titular: "Google y OpenAI ya enseñan gratis parte de cómo sale tu marca en la IA, y el que cobra por ese dato tiene que explicarse",
      corto: "Visibilidad en IA: parte del dato ya es gratis",
      cuerpo: "Digiday cuenta que tres cambios de 2026 le movieron el piso a las empresas que miden marcas en las respuestas de IA. En junio, Google puso reportes de IA generativa en Search Console. En noviembre, OpenAI empezó a contar en su Business Hub las veces que ChatGPT menciona una marca. Y en diciembre Google llevó lo suyo a to’ el mundo. Ojo: el dato es limitado. OpenAI dice cuántas veces sales, pero casi nada del contexto, y Google da una vista parcial del tráfico.",
      cifras: [
        { v: "42 %", t: "de los adultos de EE. UU. usaba herramientas de IA pa’ buscar información en junio, según Pew" },
        { v: "US$1,800 M", t: "vale Profound, una de las empresas que vende esta medición" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "En enero se revisan las licencias, y la pregunta del cliente va a ser clarita: ¿por qué pago esto si Google me lo da? La respuesta puede ser buena, porque las plataformas también están corrigiendo su propio examen. Pero hay que tenerla.",
      hacer: "Saca el reporte de IA de Search Console de un cliente y ponlo al lado del de tu herramienta pagada. Anota lo que solo sale en la pagada.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/openai-and-googles-ai-visibility-tools-cloud-geo-cottage-industrys-future/" }]
    },
    {
      id: "paquetehbo", dep: "medios", peso: "secundaria",
      etiquetas: ["Streaming", "HBO Max", "Paramount+"],
      titular: "HBO Max y Paramount+ se venderán juntos a principios de 2027, pero volverlos una sola app es otro cantar",
      corto: "HBO Max y Paramount+, en paquete en 2027",
      cuerpo: "Deadline repasa por qué fusionar dos servicios de streaming cuesta más de lo que parece. Skydance, dueña de los dos, confirmó un paquete con meta de salida a principios de 2027; la unión completa sigue siendo un plan a largo plazo. Hay que resolver la tecnología, los precios, las marcas y los derechos de cada serie, que no se vencen el mismo día. Disney acaba de integrar Hulu y Disney+, y aun así se espera que Hulu siga vendiéndose aparte.",
      cifras: [
        { v: "US$80,000 M", t: "o más debe Skydance, y por eso le interesa ahorrar uniendo servicios" },
        { v: "64.1 M", t: "de suscriptores tenía Hulu en septiembre de 2025, el último dato que dio Disney" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Paquete no es lo mismo que una sola compra de anuncios. El artículo no da detalles de publicidad ni de países, así que no le prometas a nadie un inventario unido todavía.",
      hacer: "Si vas a cerrar un plan de streaming largo, pide por escrito qué pasa con tu pauta si la plataforma se une con otra.",
      fuentes: [{ nombre: "Deadline", url: "https://deadline.com/2026/12/streaming-mergers-plans-1237252679/" }]
    },
    {
      id: "nogobierno", dep: "medios", peso: "secundaria",
      etiquetas: ["Google Ads", "Políticas", "Trámites"],
      titular: "«No es un sitio web del Gobierno»: el aviso de Google Ads ya se vio en anuncios, con triangulito amarillo y to’",
      corto: "Google Ads avisa: esto no es el Gobierno",
      cuerpo: "Search Engine Roundtable publicó ayer capturas de la etiqueta en anuncios de búsqueda. La regla ya existía, pero el medio dice que no la había visto en un anuncio real hasta esta semana. Google la pone solo, en to’ los formatos de búsqueda, cuando se promocionan documentos o servicios del Gobierno y el anunciante no está certificado como proveedor oficial.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Piensa en gestores de visas, pasaportes, licencias o actas. Un aviso amarillo al lado del anuncio puede bajar los clics, y no es algo que tú escojas. Las capturas no son de RD, así que hay que revisar.",
      hacer: "Si tienes un cliente de trámites, busca sus palabras clave y mira si sale el aviso. Guarda el CTR de hoy pa’ comparar.",
      fuentes: [{ nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/google-ads-not-a-government-website-label-42865.html" }]
    },

    {
      id: "caixacriticas", dep: "creatividad", peso: "principal",
      etiquetas: ["Rebranding", "Brasil", "Fin de año"],
      titular: "Le cayeron arriba por su logo nuevo, y el banco Caixa metió las críticas en su anuncio de fin de año",
      corto: "Caixa convierte las críticas en anuncio",
      cuerpo: "El banco brasileño estrenó identidad en noviembre y las redes no la perdonaron. En vez de callarse, su agencia Propeg puso esos mismos comentarios en boca de otra gente: a una muchacha le dicen que el pelo le quedaba mejor antes, a un artista que «la IA lo haría mejor». Después se ve a cada uno siguiendo pa’lante, con mensajes de apoyo. El cierre invita a creer y realizar en 2027. Corre en Brasil hasta principios de enero en TV, cine, exterior y digital.",
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "El anuncio no defiende el logo: habla de lo que siente cualquiera que cambia algo y le dan opinión sin pedirla. Por eso le importa a gente que ni se fijó en la marca. Creative Bloq lo aplaude, aunque recuerda que muchas veces lo sabio es ignorar el ruido.",
      hacer: "Junta las diez críticas más repetidas de un cliente, busca cuál le pasa a cualquier persona y escribe un guion de 30 segundos con esa.",
      fuentes: [
        { nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/this-brand-made-an-ingenious-comeback-after-people-roasted-its-new-logo-design" },
        { nombre: "Propmark", url: "https://propmark.com.br/agencias/propeg-transforma-comentarios-sobre-nova-marca-da-caixa-em-campanha-de-fim-de-ano/" }
      ]
    },
    {
      id: "cancionperros", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Mascotas", "Audio", "Año Nuevo"],
      titular: "Pa’ la noche de los cohetes, una marca de mascotas sacó una canción que se le pone al perro",
      corto: "Una canción pa’l perro que teme a los cohetes",
      cuerpo: "La brasileña Petlove y la agencia Unboring Company la publicaron el 28 de diciembre en YouTube, gratis y sin tener que ser cliente. Va lenta, con sonidos de la naturaleza y sin percusión, pa’ que los estruendos se noten menos. La letra le habla a la gente: pide pensar en animales, bebés y mayores. La veterinaria de la marca la presenta como un complemento, porque cada animal responde distinto.",
      cifras: [
        { v: "60–70", t: "pulsaciones por minuto lleva la canción" },
        { v: "80 %", t: "de las mascotas les teme a los cohetes, según los dueños que encuestó Petlove" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La campaña antes pedía menos cohetes y daba una guía. Ahora da algo que se usa justo a medianoche. Es la diferencia entre opinar de un problema y servir pa’ algo.",
      hacer: "Si llevas una veterinaria o una marca de mascotas, publica hoy tres consejos pa’l 31, revisados por un veterinario.",
      fuentes: [{ nombre: "Merca2.0", url: "https://www.merca20.com/pirotecnia-y-mascotas-cancion-petlove-ano-nuevo/" }]
    },
    {
      id: "letracomunidad", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Tipografía", "Comunidad", "Gratis"],
      titular: "Unas 51,000 personas dibujaron el abecedario con el dedo, y de ese promedio sale una letra gratis el 1 de enero",
      corto: "La letra que dibujaron 51,000 personas",
      cuerpo: "Se llama Community Sans y la armó el mercadólogo francés Clément Rog. Pidió en X que la gente dibujara cada letra en el celular y recibió más de 1.8 millones de dibujos. Un algoritmo los promedia; Rog dice que no hay IA generativa dibujando los signos. La votación final cierra hoy, hora de París, y la letra saldrá con licencia abierta. Él mismo avisa que puede quedar buena o quedar rara.",
      cifras: [
        { v: "1.8 M", t: "de dibujos recibió el proyecto" },
        { v: "156", t: "caracteres tiene ya; empezó con 50" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La participación fue facilita: un dedo y una letra. Y cada quien puede decir «ahí hay un pedacito mío». Ese es el truco que se puede copiar, más que la letra.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/50-000-people-helped-make-a-free-font-that-takes-the-average-of-their-handwriting" }]
    },

    {
      id: "ninogasto", dep: "planning", peso: "principal",
      etiquetas: ["Consumo", "Visa", "Forecast"],
      titular: "El Niño también pasa por la caja: en los países más golpeados, el gasto no esencial cayó 3.7 veces más rápido que el básico",
      corto: "El Niño le baja el volumen al gasto no esencial",
      cuerpo: "Visa cruzó datos del clima y de gasto en 25 mercados, 12 de ellos de América Latina y el Caribe. El episodio de 2023–2024 les quitó entre 0.6 y 1.7 puntos al crecimiento del gasto a los países con calor y sequía largos. La gente cuidó la comida y los servicios, y recortó viajes, electrónicos y arreglos de la casa. El golpe del calor se fue en unos tres meses; el de la sequía puede durar seis meses más después de que termina. Visa dice que ya hay otro El Niño andando y que se pronostica muy fuerte.",
      cifras: [
        { v: "3.7 veces", t: "más rápido cayó el gasto no esencial que el básico en los mercados más afectados de América Latina y Asia Pacífico" },
        { v: "0.6–1.7 pts", t: "menos de crecimiento del gasto en países con calor y sequía prolongados" },
        { v: "6 meses", t: "más, aproximadamente, puede durar el efecto después de una sequía" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El total puede verse tranquilo mientras se afloja justo la categoría de tu cliente. El resumen no trae un número pa’ RD, así que sirve pa’ armar escenarios, no pa’ pronosticar el país. Y ojo: algunos mercados menos afectados hasta ganan turismo.",
      hacer: "Agrégale al forecast del primer semestre un escenario con sequía, sobre todo en viajes, electrónicos y hogar, y decide qué pieza cambiarías.",
      fuentes: [
        { nombre: "Visa", url: "https://usa.visa.com/partner-with-us/visa-consulting-analytics/economic-insights/el-nino-consumer-spending-and-economic-risks-ahead.html" },
        { nombre: "elDinero", url: "https://eldinero.com.do/393096/visa-revela-como-el-nino-transforma-el-gasto-de-los-consumidores/" }
      ]
    },
    {
      id: "sweetgreen", dep: "planning", peso: "secundaria",
      etiquetas: ["Restaurantes", "Marca", "Personalización"],
      titular: "Sweetgreen puso más dinero en marca, dice que el retorno mejoró como dos veces, y ahora te deja bautizar tu ensalada",
      corto: "Sweetgreen: más marca, mejor retorno",
      cuerpo: "La cadena de EE. UU. estrenó ayer «Create Your Own»: armas tu pedido, le pones nombre, lo guardas y lo compartes. Lo empuja con pedidos de Tinashe, Law Roach, Lily Muni He y Nigel Sylvester, 12 días cada uno desde el 5 de enero, y unos 60 creadores. La idea salió de un dato: 67 % de sus platos principales ya se pedían personalizados. Su jefa comercial dice que en 2026 movieron inversión hacia marca y que el retorno de la pauta mejoró cerca de dos veces.",
      cifras: [
        { v: "67 %", t: "de los pedidos de platos principales ya vienen personalizados" },
        { v: "−6.4 %", t: "cayeron las ventas en tiendas comparables en el tercer trimestre, por un brote sanitario en la industria, según la cadena" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Mira las dos cifras juntas: mejor retorno no quiso decir más ventas por tienda. Lo que sí se copia es el método: vieron lo que el cliente ya hacía y le pusieron nombre.",
      hacer: "Pídele a un cliente de comida sus cinco modificaciones más pedidas. Si una se repite mucho, ya tienes un producto con nombre.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/sweetgreen-steps-up-customization-with-celeb-backed-marketing/886291/" }]
    },

    {
      id: "metaitalia", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Meta", "Italia"],
      titular: "Meta suelta el pleito en Italia y le toca pagar €25 millones por datos que recogió cinco días antes de unas elecciones",
      corto: "Italia le cobra €25 millones a Meta",
      cuerpo: "La autoridad italiana de privacidad informó que Meta desistió de su demanda, así que la multa, decidida en 2024, queda firme. En septiembre de 2022, Facebook e Instagram lanzaron «Election Day Information» sin explicar claro pa’ qué se usarían los datos, cuánto se guardarían ni cómo se volverían a agrupar. La autoridad encontró que faltaba base legal y que Meta le dio respuestas «genéricas y engañosas». La empresa alegaba que el caso le tocaba a Irlanda.",
      cifras: [
        { v: "€25 M", t: "le cobrará el Estado italiano a Meta" },
        { v: "5 días", t: "antes de las elecciones arrancó la recogida de datos" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de data?",
      toca: "Hasta un mensaje de servicio público recoge datos, y eso se explica igual. Lo mismo vale pa’ la encuesta, el sorteo o el filtro que tu marca lanza con buena intención.",
      hacer: "Coge el último formulario o sorteo de un cliente y busca tres respuestas: pa’ qué es el dato, cuánto se guarda y con quién se cruza.",
      fuentes: [
        { nombre: "Garante Privacy (Italia)", url: "https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10343332" },
        { nombre: "Noticias SIN", url: "https://noticiassin.com/tecnologia/2026/12/30/meta-pagara-25-millones-en-italia-por-recopilar-datos-de-usuarios-2197873/" }
      ]
    },
    {
      id: "playstation", dep: "data", peso: "secundaria",
      etiquetas: ["IA", "Privacidad", "Gaming"],
      titular: "PlayStation avisó en diciembre que desde septiembre puede usar tus datos pa’ entrenar IA, y no enseña cómo decir que no",
      corto: "PlayStation avisa tres meses después",
      cuerpo: "The Verge reporta que Sony mandó correos con fecha del 26 de diciembre sobre una política vigente desde el 29 de septiembre. El texto le permite usar información personal pa’ desarrollar y entrenar inteligencia artificial. El correo dice que el usuario no tiene que hacer nada, y el medio no encontró una forma clara de excluirse. Le preguntó a Sony si habrá una y estaba esperando respuesta.",
      cifras: [
        { v: "29 sep", t: "entró en vigor la política" },
        { v: "26 dic", t: "es la fecha del aviso que recibieron usuarios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Que la política lo permita no prueba qué datos se usaron ya. Pero la confianza se gasta igual. Si tu cliente quiere entrenar un modelo con su base, el aviso va primero y con opción de salirse.",
      hacer: "Pregúntales a tus clientes con base de datos si alguna herramienta que usan entrena IA con ella. Que la respuesta quede por escrito.",
      fuentes: [{ nombre: "The Verge", url: "https://www.theverge.com/games/1063188/sony-playstation-policy-update-ai-training" }]
    },

    {
      id: "rayaia", dep: "content", peso: "principal",
      etiquetas: ["Creadores", "IA", "2027"],
      titular: "Pa’ los creadores, la raya del 2027 queda así: la IA ayuda detrás de la cámara, pero no opina ni recomienda por ti",
      corto: "Creadores 2027: la IA, detrás de la cámara",
      cuerpo: "Digiday habló con agencias y plataformas de creadores. La IA ya está metida en guiones, miniaturas y edición, pero el público, sobre todo la Gen Z, rechaza lo que se le nota. Jonathan Chanti, de Reign Maker Group, separa las dos cosas: subtítulos, traducciones, cortes y buscar clips devuelven tiempo; un testimonio o una demostración inventados gastan la confianza. También avisa que su agencia ya ha visto marcas tratando de colar en los contratos el permiso pa’ entrenar IA con el contenido.",
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Es un criterio fácil de explicar en una reunión: si ahorra trabajo, sí; si finge una experiencia, no. Y cuando to’ el mundo usa el mismo motor, el contenido suena igual.",
      hacer: "Escribe la regla de IA de tu equipo en media página y agrega al contrato de creadores una línea clara sobre entrenamiento de IA.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/in-2027-the-creator-economy-will-redraw-lines-around-ai/" }]
    },
    {
      id: "mrbeast", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Creadores", "Ingresos"],
      titular: "Mil millones de vistas le dejaron a MrBeast US$3.7 millones, y hacer el video costó casi lo mismo",
      corto: "Mil millones de vistas: US$3.7 millones",
      cuerpo: "El creador publicó la captura de lo que le ha pagado YouTube por su video de «Squid Game» de 2021, que pasó de mil millones de vistas. Tubefilter sacó la cuenta: unos US$3.70 por cada mil. Entre producción y premios se fueron cerca de US$3.5 millones, así que los anuncios de YouTube solos dejaron unos US$200,000 en cinco años. El dinero grande de su compañía viene de Feastables, su marca de chocolate.",
      cifras: [
        { v: "US$3.70", t: "por cada mil vistas ganó ese video" },
        { v: "US$2–4", t: "por mil vistas es el promedio aproximado en YouTube, según vidIQ" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Las vistas son la vitrina, no la caja. Cuando negocies con un creador, acuérdate de que lo que YouTube le paga puede no cubrir ni la producción.",
      hacer: "En la próxima propuesta con creadores, separa en dos líneas lo que cuesta producir y lo que se paga por llegar a su público.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/28/mrbeast-squid-game-video-rpm-profit/" }]
    },

    {
      id: "barriodelivery", dep: "rd", peso: "principal", para: ["planning", "medios", "data"],
      etiquetas: ["Mipymes", "Delivery", "Consumo"], fecha: "29 dic 2026",
      titular: "El negocio del barrio ya no vende solo en el barrio: una de cada tres microempresas tiene su clientela principal en otro sector",
      corto: "El negocio de barrio ya vende fuera del barrio",
      cuerpo: "Un estudio de Fondomicro encontró que 63 % de los negocios señaló en 2025 a la gente de su mismo barrio como cliente principal; en 2013 era 76.8 %. En ese tiempo, los que venden sobre to’ a gente de otros sectores pasaron de 19.9 % a 32.5 %. Y el delivery ayuda: 42.2 % de las microempresas ya lo ofrece. De esas, la mayoría lleva el pedido en motor o vehículo propio, y solo 6.8 % tiene acuerdo con empresas como Uber o PedidosYa.",
      cifras: [
        { v: "32.5 %", t: "tiene sus clientes principales en otros sectores; en 2013 era 19.9 %" },
        { v: "42.2 %", t: "de las microempresas ofrece delivery" },
        { v: "13.3 %", t: "de las que hacen delivery manda el pedido con motoconcho" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Si segmentas un negocio pequeño a dos cuadras a la redonda, puedes estar dejando fuera a un tercio del mercado. Y las apps no te cuentan la película completa: casi to’ el delivery se mueve por la libre.",
      hacer: "Pídele a un cliente con delivery los sectores de sus últimos 50 pedidos y compáralos con el radio que tiene puesto en la pauta.",
      fuentes: [{ nombre: "elDinero", url: "https://eldinero.com.do/393099/el-63-de-los-negocios-tienen-como-clientes-a-personas-de-su-propio-barrio/" }]
    },
    {
      id: "cena31", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Consumo", "Año Nuevo", "Alimentos"], fecha: "30 dic 2026",
      titular: "La cena del 31 es más sencilla que la del 24: tres platos y unos RD$2,500 menos",
      corto: "La cena del 31 sale más barata",
      cuerpo: "Diario Libre sondeó precios el lunes en dos cadenas de supermercados. La cena de Nochebuena pa’ cuatro personas pudo costar entre RD$5,800 y RD$6,500; la de fin de año anda entre RD$3,400 y RD$4,000. Cambia el menú: lasaña, pollo horneado, arroz y frutas, con ponche, ron, refrescos y jugos. Algunas familias consultadas sí repiten los mismos platos las dos noches.",
      cifras: [
        { v: "RD$3,400–4,000", t: "cuesta la cena de fin de año pa’ cuatro" },
        { v: "RD$5,800–6,500", t: "pudo costar la de Nochebuena" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Reciclar el arte del 24 pa’l 31 no pega: la mesa es otra y el bolsillo también. Es un sondeo, no una encuesta nacional, pero la pista está buena.",
      hacer: "Publica hoy una idea de cena del 31 por menos de RD$4,000 con productos de tu cliente y el precio a la vista.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/12/30/los-dominicanos-reducen-el-menu-y-gasto-en-fin-de-ano/3761516" }]
    },
    {
      id: "fogarate", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Radio", "Talentos", "Programación"], fecha: "30 dic 2026",
      titular: "«Fogaraté Radio» sale del aire: Luinny Corporán anuncia elenco y formato nuevos pa’l horario de 5:00 a 7:00",
      corto: "Fogaraté Radio sale del aire",
      cuerpo: "El comunicador lo anunció en un video en sus redes y dijo que la salida es inmediata y que los talentos se estaban enterando en ese momento. El programa salía por Fogaraté FM y, según Corporán, cierra la etapa con unos 6.7 millones de visitas. Habrá una reestructuración total de formato y elenco. No dio fecha de regreso, según lo publicado.",
      cifras: [
        { v: "6.7 M", t: "de visitas acumuló el programa, según Corporán" },
        { v: "5:00–7:00", t: "de la tarde es el horario que cambia" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Son dos horas de la vuelta a la casa que quedan en veremos. Las menciones se compran por la voz que las dice, así que si cambia el elenco, cambia lo que compraste.",
      hacer: "Si tienes pauta o menciones ahí, llama hoy: pregunta por la reposición, el elenco y la fecha del nuevo formato.",
      fuentes: [
        { nombre: "El Nuevo Diario", url: "https://elnuevodiario.com.do/luinny-corporan-anuncia-que-el-programa-fogarate-radio-sale-del-aire-y-sera-reestructurado/" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/fogarate-sale-del-aire/" }
      ]
    },
    {
      id: "mamalenka", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Viral", "Humor", "Creadores"], fecha: "29 dic 2026",
      titular: "To’ el mundo tiene una Mamá Lenka en la familia: el personaje de La González que se pegó con un grupo de WhatsApp",
      corto: "Mamá Lenka, la del grupo de la familia",
      cuerpo: "La actriz y creadora Yamilet González, La González, hace de una matriarca que quiere mantener unida a la familia y termina metida en el lío. Los videos recrean las conversaciones de un grupo familiar de WhatsApp. Mercedes, Yolanda, Papo y los demás nunca salen en cámara, pero la gente los conoce y debate lo que hacen. Ya piensa en llevarlo al teatro como comedia interactiva.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Una actriz, un teléfono y varios personajes que no se ven: eso es barato de producir y da pa’ una serie. Lo que engancha es querer saber qué va a pasar en el grupo.",
      hacer: "Dibuja una serie de cinco capítulos pa’ una marca con un solo personaje fijo y gente que solo se oye o se lee.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cultura/2026/12/29/mama-lenka-el-nuevo-personaje-de-la-gonzalez/3761152" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/mama-lenka/" }
      ]
    },
    {
      id: "vocesia", dep: "rd", peso: "secundaria", para: ["creatividad", "data", "content"],
      etiquetas: ["IA", "Música", "Derechos"], fecha: "29 dic 2026",
      titular: "La voz no se clona sin permiso: Eddy Herrera, Vakeró, Mecal y otros artistas hablan de la IA",
      corto: "Los artistas y la voz clonada",
      cuerpo: "A los músicos les preocupan sus ingresos, sus derechos y que les clonen la voz, según las entrevistas de De Último Minuto. Vakeró entiende que la voz de un artista no se debe usar comercialmente sin su permiso. Mecal prohibió en sus plataformas que la usen pa’ entrenar IA, y Ovni cree que el país no está listo legalmente pa’ esto. Eddy Herrera reconoce que la herramienta sirve, pero sigue trabajando a mano. El director Jessy Terrero la ve como una extensión de su creatividad.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El jingle «con una voz parecida a la de fulano» es una tentación barata que puede salir cara, en pleito y en imagen. Los propios artistas ya están marcando la raya.",
      hacer: "Pon en tus contratos de locución y música una cláusula de IA: si se puede clonar la voz, pa’ qué, por cuánto tiempo y por cuánto dinero.",
      fuentes: [{ nombre: "De Último Minuto", url: "https://deultimominuto.com/entretenimiento/inteligencia-artificial-en-la-musica-que-dicen-los-artistas/" }, { nombre: "Remolacha", url: "https://remolacha.net/2026/12/artistas-dominicanos-se-pronuncian-sobre-la-inteligencia-artificial-en-la-musica/" }]
    },
    {
      id: "visitante125", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Punta Cana", "Mitur"], fecha: "30 dic 2026",
      titular: "¡Wepa! Hoy se celebra en Punta Cana al visitante 12.5 millones del año, nueve días después de pasar los 12",
      corto: "Llega el visitante 12.5 millones",
      cuerpo: "El Ministerio de Turismo convocó la ceremonia pa’ las 11:30 de la mañana en el aeropuerto. La cifra le saca más de 823,000 visitantes a to’ 2025, un crecimiento superior al 7 %. El país había pasado de 12 millones por primera vez el 21 de diciembre. Punta Cana recibió 63 % de los turistas que llegaron en avión en noviembre.",
      cifras: [
        { v: "12.5 M", t: "de visitantes en 2026, contra 11,676,901 en 2025" },
        { v: "63 %", t: "de los turistas por avión entró por Punta Cana en noviembre" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es el número redondo que va a salir en to’ las presentaciones de enero. Úsalo bien: incluye cruceristas, que pasan horas y no noches. Hasta noviembre fueron 2.6 millones de los 11.1.",
      hacer: "Actualiza la lámina de turismo de tus propuestas y separa los que llegan en avión de los que llegan en crucero.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/30/aeropuerto-de-punta-cana-recibira-al-visitante-125-millones/3761760" }]
    },
    {
      id: "villanavidad", dep: "rd", peso: "secundaria", para: ["medios", "creatividad"],
      etiquetas: ["Eventos", "Patrocinios", "Navidad"], fecha: "28 dic 2026",
      titular: "Villa Navidad metió más de 400,000 personas en un solo domingo, y ahora los dueños de la casa son los Reyes Magos",
      corto: "Villa Navidad: 400,000 en un día",
      cuerpo: "La organización dice que el 27 de diciembre fue su récord diario, sumando Santo Domingo y Santiago, y que ya pasa de tres millones de visitantes en la temporada. Santa se despidió el 25 y entraron los Reyes, que reciben a los niños hasta el 6 de enero. La entrada es gratis. Entre los patrocinadores y aliados están Banreservas, La Sirena, Agua Planeta Azul y Grupo Rica.",
      cifras: [
        { v: "400,000+", t: "visitantes el domingo 27, según la organización" },
        { v: "3 M+", t: "acumulados en la temporada" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La Navidad de aquí no termina el 25. Del 1 al 6 de enero hay otra semanita de juguetes, familia y tráfico, y mucha marca ya apagó la pauta.",
      hacer: "Revisa si tu cliente tiene algo programado del 1 al 6 de enero. Si no, adapta una pieza al tema de Reyes hoy mismo.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/villa-navidad-bate-record-historico-de-asistencia/" }]
    },
    {
      id: "plasticos", dep: "rd", peso: "secundaria", para: ["creatividad", "content", "planning"],
      etiquetas: ["Bien público", "Reciclaje", "Agenda"], fecha: "9 ene 2027",
      titular: "Botellas por juguetes: el 9 de enero vuelve el trueque del Distrito, que ya suma 53.5 millones de botellas",
      corto: "Vuelve Plásticos por Juguetes",
      cuerpo: "La alcaldesa Carolina Mejía anunció la séptima edición: sábado 9 de enero, de 8:00 de la mañana a 12:00 del mediodía, en el Palacio Municipal, solo pa’ residentes del Distrito Nacional con su cédula. Las botellas van limpias, aplastadas y con tapa, y el peso decide el ticket. Los 53.5 millones suman seis ediciones de juguetes y tres de útiles escolares. Patrocinan Banco Popular y Propagas, junto a BHD, Rica, Grupo Ramos y otras marcas.",
      cifras: [
        { v: "53.5 M", t: "de botellas recogidas en nueve jornadas, según la Alcaldía" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es un buen modelo de campaña de bien público: haces una cosa y te llevas otra de una vez. No hay que explicarle a nadie por qué le conviene.",
      hacer: "Si tu cliente patrocina, prepara un video corto de cómo llevar las botellas. Lo útil se comparte más que el logo.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/planeta/medioambiente/2026/12/30/plasticos-por-juguetes-apuesta-por-el-reciclaje/3761748" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/plasticos-por-juguetes-2027/" }
      ]
    }
  ],

  pizarra: ["visibilidadia", "caixacriticas", "ninogasto", "metaitalia", "rayaia", "barriodelivery"],

  frases: [
    { dep: "content", texto: "Mil millones de vistas le dejaron a MrBeast US$3.7 millones, y el video costó cerca de US$3.5 millones.", uso: "pa’ explicar por qué las vistas solas no pagan" },
    { dep: "planning", texto: "En los mercados más golpeados por El Niño, el gasto no esencial cayó 3.7 veces más rápido que el básico.", uso: "pa’ defender un escenario B en el forecast" },
    { dep: "creatividad", texto: "A Caixa le criticaron el logo, y con esas mismas críticas hizo su anuncio de fin de año.", uso: "pa’ cuando el cliente quiera borrar los comentarios" },
    { dep: "rd", texto: "Una de cada tres microempresas dominicanas tiene sus clientes principales fuera de su barrio; en 2013 era una de cada cinco.", uso: "pa’ ampliar el radio de una pauta local" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El dato de IA que ya es gratis" },
      { id: "creatividad", texto: "Caixa y las críticas a su logo" },
      { id: "planning", texto: "El Niño y el gasto no esencial" },
      { id: "data", texto: "Los €25 millones de Meta en Italia" },
      { id: "content", texto: "La raya de la IA pa’ creadores" },
      { id: "rd", texto: "Zoom a RD: el barrio que vende fuera del barrio" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "visibilidadia", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "villanavidad", titulo: "Arranca la hoja", mes: "Enero",
      revela: "La Navidad de aquí llega hasta el 6: Villa Navidad sigue abierta con los Reyes Magos después de recibir más de 400,000 personas en un día. No apagues la pauta familiar el 1."
    },
    data: {
      tipo: "secreto", nota: "metaitalia", titulo: "Destapa el expediente",
      texto: "Meta tiene que pagar [[€25 millones]] en Italia por una campaña que empezó a recoger datos [[cinco días]] antes de las elecciones de 2022."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "barriodelivery", titulo: "La pregunta del patio",
      p: "¿Qué parte de las microempresas dominicanas ofrece delivery, según Fondomicro?",
      opciones: ["13.3 %", "42.2 %", "63 %"], correcta: 1,
      explicacion: "Es 42.2 %, cuatro de cada diez. El 13.3 % es la parte de esas que manda el pedido con motoconcho, y 63 % son los negocios que venden sobre to’ a gente de su barrio."
    }
  }
};
