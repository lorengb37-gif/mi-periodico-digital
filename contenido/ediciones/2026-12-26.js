/*
  El Pulso Publicitario · edición N.º 360 · 26 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 360,
  fechaISO: "2026-12-26",
  fecha: "Sábado 26 de diciembre 2026",
  fechaCorta: "26 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Lo que la marca dice tiene que aguantar una revisión: la oferta, la ficha del producto y lo que contesta un asistente de IA.",
    largo: "Hoy hay una colchonera que acordó pagar US$110 por orden porque, según la demanda, su «oferta por tiempo limitado» nunca se acababa. Al mismo tiempo, Amazon conversa con OpenAI y Meta sobre dejar entrar a sus asistentes de compra, y OpenAI explica qué mira ChatGPT Search pa’ escoger una página: que hable del tema, que esté al día y que resuelva lo que la persona pidió. El que compra tiene cada vez más formas de comprobar lo que le dicen. El consejo pa’ esta semana floja: coge un cliente y revisa su web como si fueras un comprador desconfiado. Precio, fecha de la oferta, existencia y preguntas básicas. Lo que no cuadre, arréglalo antes de volver a pautar en enero.",
    corto: "Coge un cliente y revisa su web como un comprador desconfiado: precio, fecha de la oferta y existencia. Arréglalo antes de pautar en enero.",
    porDep: {
      medios: "Haz la cuenta de cuánto de tu venta en línea depende de un anuncio que un asistente de IA podría saltarse.",
      creatividad: "Antes de pedir un logo nuevo, revisa qué más tiene la marca pa’ hablar: letra, color, movimiento y tono.",
      planning: "Si la gente mira en redes y paga en la tienda, mide las dos cosas en el mismo reporte.",
      data: "Guarda la prueba de cada oferta: precio anterior, fecha de inicio y fecha de cierre. Algún día te la piden.",
      content: "Coge la tendencia que se pueda contar con fotos que el cliente ya tiene. Sale más rápido y se siente de verdad.",
      rd: "Abre el calendario de 2027 ya. Los conciertos grandes tienen fecha y las marcas que lleguen tarde se quedan mirando."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Amazon conversa con OpenAI y Meta pa’ dejar entrar a sus asistentes de compra · Google prueba tres anuncios con resumen dentro de AI Overviews · Pinterest afina cómo escoge sus anuncios" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Chase junta a dos Brunson que no son familia · 2026, el año en que el logo cedió el protagonismo · Disney vuelve muñequitos un juego de la NBA en vivo" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "El Buen Fin mexicano crece 12.8 % en línea, y la tienda física sigue decidiendo · Von Dutch pasa de US$25 a más de US$350 millones en dos años" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Una oferta que supuestamente nunca terminaba le cuesta a Puffy US$110 por orden · Un expediente muestra lo que empleados de Meta decían del tráfico de los medios" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "En TikTok, el cierre de año viene con fotos viejas y «antes y después» · OpenAI explica cómo ChatGPT Search ordena las páginas" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Whisky, vino y cerveza mandan en el alcohol importado · Los conciertos de 2027 que ya tienen fecha · Bayahíbe se dispara entre los argentinos · Aprezio abre en Bonao y Villa Hermosa · Little Caesars cierra su «Crazy x RD» · Comunicadores que se movieron en 2026 · Cuentas de Uber, DiDi e inDrive en venta" }
  },

  notas: [
    {
      id: "amazonagentes", dep: "medios", peso: "principal",
      etiquetas: ["Amazon", "Agentes de IA", "Retail media"],
      titular: "Amazon conversa con OpenAI y Meta pa’ dejar que sus asistentes compren en la tienda, y los anuncios son parte del lío",
      corto: "Amazon negocia con los asistentes de OpenAI y Meta",
      cuerpo: "El Financial Times reportó el 25 de diciembre que Amazon habla con OpenAI y con Meta sobre conectar sus asistentes de compra a la tienda. Las conversaciones están en una etapa temprana y no hay acuerdo. Es un giro: Amazon llevaba más de un año bloqueando a los bots de afuera, y este mes hizo su primera alianza de ese tipo, con la startup Instinct. El miedo es doble: tener que compartir datos y pagar comisiones, y que un asistente se salte los anuncios. En noviembre, Fortune ya había contado que búsqueda y publicidad eran los dos puntos calientes de la negociación con Meta.",
      cifras: [
        { v: "62 % → 3 %", t: "ChatGPT citaba a Amazon en casi 62 % de sus respuestas de compra en el Cyber Monday de 2025; este año, en menos de 3 %" },
        { v: "US$68,600 M", t: "es el negocio de publicidad de Amazon, según Fortune" },
        { v: "≈ 10 %", t: "de los ingresos de Amazon viene de los anuncios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El anuncio patrocinado vive de que una persona mire la página de resultados. Si el que mira es un asistente, cambia lo que estás comprando. Pa’l cliente que vende en Amazon, esto se sigue de cerca.",
      hacer: "Saca con tu cliente de e-commerce qué parte de sus ventas en Amazon llega por anuncios. Ese es tu punto de partida pa’ 2027.",
      fuentes: [
        { nombre: "CDN", url: "https://cdn.com.do/estilos-de-vida/tecnologia/amazon-negocia-integrar-a-meta-y-openai-en-las-compras-con-ia/" },
        { nombre: "Digital Today", url: "https://www.digitaltoday.co.kr/en/view/144001/amazon-weighs-opening-shopping-to-external-ai-talks-with-openai-meta-after-instinct-deal" },
        { nombre: "Fortune", url: "https://fortune.com/2026/11/25/exclusive-amazon-meta-talks-deal-muse-ai-shopping-agent-blockade/" }
      ]
    },
    {
      id: "aioverviewsads", dep: "medios", peso: "secundaria",
      etiquetas: ["Google Ads", "AI Overviews", "Búsqueda"],
      titular: "Google prueba meter tres anuncios en AI Overviews, con un resumen escrito por la IA encima",
      corto: "Tres anuncios con resumen en AI Overviews",
      cuerpo: "Sachin Patel detectó la prueba y Search Engine Roundtable la pudo repetir: dentro de AI Overviews aparece un bloque patrocinado con un título, una línea de introducción escrita por Google y un punto generado por IA pa’ cada anunciante. Debajo van los anuncios. Ese formato de tres anuncios con enlace se había visto en AI Mode, pero no ahí. Google no lo ha anunciado, y el medio se pregunta si es parte de la prueba «Intentional Discovery» que contamos ayer.",
      cifras: [{ v: "3", t: "anuncios con enlace dentro de una misma respuesta de IA" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si Google resume tu anuncio con sus palabras, tu página de destino tiene que decir clarito qué vendes. Busca hoy el servicio de un cliente y guarda la captura si te sale.",
      fuentes: [{ nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/google-ai-overviews-detailed-ad-descriptions-42843.html" }]
    },
    {
      id: "pinterestads", dep: "medios", peso: "secundaria",
      etiquetas: ["Pinterest", "Shopping", "Rendimiento"],
      titular: "Pinterest cambia cómo escoge los anuncios de compra y reporta 9 % más de retorno en EE. UU.",
      corto: "Pinterest: 9 % más de ROAS en EE. UU.",
      cuerpo: "La plataforma explicó en su blog de ingeniería que rehízo el primer filtro que decide cuáles anuncios de compra puede ver cada persona. Ahora cuenta también los clics más cortos, le hace más caso a la gente que esconde un anuncio y deja fuera más anuncios que no vienen al caso. Son resultados que reporta la propia Pinterest.",
      cifras: [
        { v: "+9 %", t: "de retorno de la inversión publicitaria en EE. UU., según Pinterest" },
        { v: "-8.7 %", t: "bajó la tasa de gente que esconde anuncios de compra" }
      ],
      toca: "Un cambio así llega solo, sin que toques la campaña. Si tu Pinterest mejoró en estos meses, pregunta cuánto fue tu trabajo y cuánto fue la plataforma.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/pinterest-improves-ad-serving-efficiency/886520/" }]
    },

    {
      id: "chasebrunson", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Chase", "NBA"],
      titular: "Chase junta a Jalen y a Quinta Brunson, que no son familia que se sepa, y de un apellido saca una campaña",
      corto: "Chase hace una campaña con un apellido",
      cuerpo: "«Cashback Like a Champ», de Chase Freedom, se estrenó el 25 de diciembre, el mismo día del juego de los Knicks contra los Spurs en el Madison Square Garden. Quinta Brunson, creadora de «Abbott Elementary», recibe su cashback por un pretzel y lo celebra robándose el gesto de triples de Jalen Brunson, estrella de los Knicks, hasta que él mismo aparece. El spot dura 30 segundos, lo hizo Droga5, suena «N.Y. State of Mind» de Nas y salen Monica McNutt y John Starks. Los dos se conocieron este año en el upfront de Disney, y ya tenían relación con el banco.",
      cifras: [
        { v: "30 s", t: "dura el spot de estreno" },
        { v: "25 dic", t: "salió el día del juego de los Knicks en su casa" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La coincidencia del apellido ya estaba ahí; alguien la vio y le puso el producto en el medio. Y el gesto lo conoce el fanático sin que se lo expliquen.",
      hacer: "Busca dos embajadores del cliente que nunca han salido juntos y escribe en una línea qué los une.",
      fuentes: [
        { nombre: "The Hollywood Reporter", url: "https://www.hollywoodreporter.com/business/business-news/jalen-brunson-quinta-brunson-chase-freedom-ad-debut-1236782416/" },
        { nombre: "Adweek", url: "https://www.adweek.com/creativity/chase-lets-quinta-brunson-steal-jalen-brunsons-3-point-celebration/" }
      ]
    },
    {
      id: "logo2026", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Branding", "Diseño", "Balance 2026"],
      titular: "2026 fue el año en que el logo se sentó atrás: Coca-Cola y Visa se refrescaron sin cambiarlo",
      corto: "El logo cede el protagonismo en 2026",
      cuerpo: "Creative Bloq iba a escoger los mejores logos del año y se encontró con pocos. Lo bueno estaba en otra parte. Coca-Cola, con JKR, trabajó su cinta y su sistema de diseño sin sacar un logo nuevo. Visa, con Base Design, dejó el suyo y sumó letra propia y un símbolo «V». Tinder sí estrenó logotipo con PORTO ROCHA, pero lo que más llamó la atención fue su tono, inspirado en una columnista de citas.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Buen argumento pa’l cliente que quiere «refrescar» la marca y arranca pidiendo un logo. A veces la letra, el movimiento y el tono hacen el trabajo.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/2026-was-the-year-the-logo-took-a-back-seat-in-brand-design" }]
    },
    {
      id: "dunkthehalls", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Disney", "NBA", "Animación"],
      titular: "Disney volvió muñequitos el Spurs contra Knicks, jugada por jugada y en vivo",
      corto: "Disney anima un juego de la NBA en vivo",
      cuerpo: "«Dunk the Halls», de Disney, ESPN y la NBA, llegó el 25 de diciembre a su tercera edición. Mientras se jugaba en el Madison Square Garden, el movimiento de los jugadores y del balón se recreaba en una cancha animada en Main Street, U.S.A., con Mickey Mouse y Stitch. No es una animación grabada: usa los datos de seguimiento de Hawk-Eye y Beyond Sports, que son de Sony.",
      cifras: [{ v: "3.ª", t: "edición consecutiva del especial navideño" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es el mismo contenido servido pa’ otro público, en este caso los muchachos. Piénsalo con tu cliente: ¿qué tiene ya que se pueda contar pa’ alguien que hoy no lo mira?",
      fuentes: [{ nombre: "CDN", url: "https://cdn.com.do/entretenimiento/disney-convierte-un-partido-de-la-nba-en-dibujos-animados/" }]
    },

    {
      id: "buenfin2026", dep: "planning", peso: "principal",
      etiquetas: ["Consumidor", "Retail", "México"],
      titular: "El Buen Fin creció 12.8 % en línea, menos de la mitad que en 2025, y la tienda física sigue cerrando la venta",
      corto: "Buen Fin: miran en redes y pagan en tienda",
      cuerpo: "Las ventas en línea del Buen Fin 2026 en México sumaron 51,800 millones de pesos mexicanos, según la AMVO. Subieron 12.8 %, cuando el año pasado habían subido 31 %. El canal digital apenas pasó de 21 % a 21.5 % del total. El analista Radamés Camargo lo explica con tres cosas: un comercio electrónico más maduro, un consumidor más cauteloso y descuentos regados por to’ el año. Un estudio de Meta e Ipsos agrega que 87 % de los que compran por redes termina pagando en la tienda después de ver el producto en su celular.",
      cifras: [
        { v: "12.8 %", t: "crecieron las ventas en línea, contra 31 % en 2025" },
        { v: "87 %", t: "de quienes compran por redes termina en la tienda física, según Meta e Ipsos" },
        { v: "67 %", t: "investigó los productos con más de una semana de anticipación" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Es México y no RD, pero la pregunta sirve igual: si tu forecast solo cuenta la venta digital, puede que le estés quitando mérito a las redes.",
      hacer: "En el plan de San Valentín, arranca el contenido de comparación una semana antes de la oferta y cruza el alcance en redes con las ventas por tienda.",
      fuentes: [{ nombre: "InformaBTL", url: "https://www.informabtl.com/buen-fin-2026-ecommerce-tienda-fisica-redes-sociales/" }]
    },
    {
      id: "vondutch", dep: "planning", peso: "secundaria",
      etiquetas: ["Estrategia de marca", "Moda", "Von Dutch"],
      titular: "Von Dutch pasó de US$25 a más de US$350 millones en dos años, y no fue vendiendo solo nostalgia",
      corto: "Von Dutch crece de US$25 M a US$350 M",
      cuerpo: "La marca de las gorras de los 2000 la compró WSG Brands en 2024. Su CEO, Jack Cheika, cuenta que siguió cuatro pilares: afinar el posicionamiento, entrar en más tiendas, abrir categorías nuevas y hacer alianzas culturales. Hoy vende en JD Sports, Snipes, Zumiez y Pacsun, firmó licencias de hogar y belleza, y montó fiestas propias alrededor de Coachella y Stagecoach. La venta directa bajó de más de 50 % a cerca de 35 % del total. Son cifras de la empresa.",
      cifras: [
        { v: "US$350 M", t: "de ingresos anuales, contra unos US$25 M en 2024" },
        { v: "+377 %", t: "subieron las búsquedas de la marca en eBay en un año" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La nostalgia abre la puerta, pero la distribución es la que deja entrar a la gente. Si llevas una marca dormida, pregunta primero dónde se va a conseguir.",
      fuentes: [{ nombre: "Digiday / Glossy", url: "https://digiday.com/marketing/how-von-dutchs-new-owners-took-the-brand-from-25-million-to-350-million-in-2-years/" }]
    },

    {
      id: "puffyoferta", dep: "data", peso: "principal",
      etiquetas: ["Tribunales", "Precios", "E-commerce"],
      titular: "La oferta que supuestamente nunca se acababa: Puffy pagará US$110 por cada colchón que vendió con descuento en California",
      corto: "Puffy paga por una oferta que «no terminaba»",
      cuerpo: "La tienda en línea de colchones acordó pagar US$110 por cada orden con descuento hecha en California entre el 29 de julio de 2021 y el 28 de agosto de 2026. La demanda alega que el reloj en cuenta regresiva nunca llegaba al final y que el precio tachado no era real. La prueba son 63 capturas archivadas de su web, de 2022 a 2025, todas con una oferta «por tiempo limitado». Puffy niega haber hecho algo malo, el acuerdo no la obliga a cambiar los precios ni los relojes, y falta la aprobación final, con audiencia el 19 de febrero de 2027.",
      cifras: [
        { v: "US$110", t: "por cada orden que califica" },
        { v: "63", t: "capturas archivadas de la web sostienen la demanda" },
        { v: "US$2.46 M", t: "es el costo total aproximado pa’ Puffy" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Lo que publicas queda guardado en archivos web que cualquiera puede consultar. Un reloj que se reinicia solo es fácil de comprobar, y no hay reporte bonito que lo tape.",
      hacer: "Revisa las tiendas en línea de tus clientes: si hay cuenta regresiva o precio tachado, pide la fecha real de cierre y la prueba del precio anterior.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/puffys-mattress-sale-allegedly-never-ended-the-bill-is-110-an-order/" }]
    },
    {
      id: "metaentrepreneur", dep: "data", peso: "secundaria",
      etiquetas: ["Meta", "IA", "Derechos de autor"],
      titular: "Un expediente contra Meta cita a sus propios empleados: su IA podía quitarles tráfico a los medios",
      corto: "Lo que empleados de Meta decían del tráfico",
      cuerpo: "En la demanda por derechos de autor de la revista Entrepreneur salió un documento sin tachaduras que cita a empleados de Meta. Uno admitió que se beneficiaban del contenido de esos sitios sin compartir las ganancias. La revista alega que Meta usó 715,000 páginas suyas pa’ entrenar Llama 4, y que en una prueba interna casi ninguna respuesta citaba una fuente externa. Son alegatos de una parte; el caso sigue abierto.",
      cifras: [
        { v: "0.24 %", t: "de las respuestas de Meta AI citaba una fuente externa en una prueba interna, según la demanda" },
        { v: "715,000", t: "páginas que Entrepreneur dice que se usaron" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si un cliente publica estudios o blogs, conviene decidir a cuáles bots de IA deja entrar. Y ojo con lo que se escribe por el chat de la oficina.",
      fuentes: [{ nombre: "The Verge", url: "https://www.theverge.com/ai-artificial-intelligence/1062683/meta-entrepreneur-lawsuit-unredacted-quotes" }]
    },

    {
      id: "tiktokcierre", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Tendencias", "Cierre de año"],
      titular: "TikTok cierra el año sacando el álbum: la foto de cuando éramos chiquitos y las cuatro estaciones en un solo video",
      corto: "TikTok cierra el año con fotos viejas",
      cuerpo: "Later actualizó el 25 de diciembre su lista de tendencias. La más nueva es «Losing our baby faces together»: parejas, amigos o hermanos enseñan una foto vieja juntos y después cómo están ahora. También anda una de cierre de año, en la que la persona sale con su look de primavera, verano, otoño e invierno, uno detrás del otro. Y sigue caminando la del sonido de una tarjeta pasando pa’ enseñar lo que se compró en la temporada.",
      cifras: [{ v: "25 dic", t: "fecha en que Later sumó la tendencia de las fotos viejas" }],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "La de las fotos no pide producción ni bailar. Una marca con años en el patio tiene material de sobra: el primer local, el primer empaque, el empleado que empezó jovencito.",
      hacer: "Pide hoy tres fotos viejas al cliente y publica el «antes y ahora» antes del 31, con permiso de la gente y licencia del audio.",
      fuentes: [{ nombre: "Later", url: "https://later.com/blog/tiktok-trends/" }]
    },
    {
      id: "chatgptorden", dep: "content", peso: "secundaria",
      etiquetas: ["ChatGPT", "Búsqueda", "OpenAI"],
      titular: "OpenAI explica qué mira ChatGPT Search pa’ escoger una página: que venga al caso, que esté al día y que resuelva",
      corto: "Cómo ordena ChatGPT Search las páginas",
      cuerpo: "OpenAI publicó un documento sobre cómo su buscador recomienda y ordena resultados. Menciona la relevancia, lo reciente y la intención: si preguntas cómo renovar el pasaporte, puede subir una guía paso a paso; si preguntas dónde se solicita, puede salir primero el formulario. También usa la ubicación y, si la memoria está encendida, lo que recuerda de ti. O sea, dos personas pueden ver respuestas distintas.",
      cifras: [{ v: "3", t: "factores que explica: relevancia, actualidad e intención" }],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una captura de «mira, salimos en ChatGPT» no prueba mucho, porque el resultado cambia según la persona. Mejor trabaja la página: que conteste una pregunta concreta y tenga fecha.",
      fuentes: [{ nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/openai-chatgpt-search-ranks-web-results-42844.html" }]
    },

    {
      id: "alcoholimport", dep: "rd", peso: "principal", para: ["planning", "data"],
      etiquetas: ["Consumo", "Bebidas", "Aduanas"], fecha: "25 dic 2026",
      titular: "Whisky, vino y cerveza se llevan dos de cada tres dólares del alcohol que importa el país",
      corto: "Whisky, vino y cerveza mandan en lo importado",
      cuerpo: "Santo Domingo.— Entre enero y noviembre entraron 85.2 millones de litros de bebidas alcohólicas, 11.6 % más que en el mismo período de 2025 y la cifra más alta desde 2022, según datos de Aduanas que recoge Diario Libre. La cerveza manda en volumen, con 38 millones de litros. El whisky manda en dinero: 7.2 millones de litros que costaron US$85.5 millones. El vino bajó 5.1 % en valor, a US$58.6 millones. El Reino Unido, Estados Unidos, México y España son los que más nos venden.",
      cifras: [
        { v: "66.8 %", t: "del valor importado es whisky, vino y cerveza" },
        { v: "+19.9 %", t: "subieron los litros de cerveza importada" },
        { v: "US$289.1 M", t: "se importó en alcohol entre enero y noviembre" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Hay más marcas de afuera peleando por la misma nevera. Ojo: esto es lo importado, no lo que se bebió ni lo que se produce aquí.",
      hacer: "Si llevas una bebida importada, compara su crecimiento de 2026 con ese 11.6 % en litros. Si creció menos, esa es la primera lámina de enero.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/12/25/whisky-vino-y-cerveza-encabezan-importaciones-de-alcohol-en-rd/3758645" }]
    },
    {
      id: "conciertos2027", dep: "rd", peso: "secundaria", para: ["planning", "medios", "content"],
      etiquetas: ["Música", "Conciertos", "Calendario 2027"], fecha: "25 dic 2026",
      titular: "Ve guardando los chelitos: 2027 ya tiene a Karol G, Montaner, Morat y Luis Miguel con fecha en el país",
      corto: "Los conciertos de 2027 que ya tienen fecha",
      cuerpo: "N Digital juntó la agenda. Romeo Santos y Prince Royce abren con tres noches en el Estadio Cibao, del 12 al 14 de febrero. Siguen Gilberto Santa Rosa el 27 de febrero en Altos de Chavón, Karol G el 9 de abril en el Olímpico, Ricardo Montaner el 17 de abril, Morat el 1 de mayo, Jay Wheeler el 5 de junio en la Arena Banreservas y Luis Miguel el 23 de octubre, también en el Olímpico. El productor César Suárez Jr. confirmó otros sin fecha, entre ellos Carín León, Camila y Luis Fonsi.",
      cifras: [
        { v: "9 abr", t: "Karol G en el Estadio Olímpico Félix Sánchez" },
        { v: "3", t: "noches de Romeo Santos y Prince Royce en Santiago" }
      ],
      hacer: "Mete estas fechas en el calendario de 2027 y pregunta esta semana qué categorías de patrocinio quedan libres pa’ abril.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/25/ve-guardando-los-chelitos-estos-artistas-internacionales-llegaran-a-rd-en-2027/" }]
    },
    {
      id: "bayahibe", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Argentina", "Bayahíbe"], fecha: "24 dic 2026",
      titular: "Bayahíbe es el destino internacional que más creció entre los argentinos: 140 % más de ventas en Almundo",
      corto: "Bayahíbe crece 140 % entre los argentinos",
      cuerpo: "El balance anual de la agencia Almundo, que recoge Arecoa, pone a Bayahíbe de primero en crecimiento de vuelos y hoteles, por encima de Aruba (96.7 %) y Recife (79 %). Punta Cana creció 49 % y quedó de tercera entre los destinos preferidos, detrás de Río de Janeiro y Madrid. El argentino compra su vuelo internacional con 80 días de anticipación y se queda unos 15 días. Son reservas de una sola agencia, no de to’ el mercado.",
      cifras: [
        { v: "+140 %", t: "crecieron las ventas de vuelos y hoteles a Bayahíbe" },
        { v: "80 días", t: "antes compra el argentino su vuelo internacional" }
      ],
      toca: "Si julio es el mes de más salidas y se compra 80 días antes, la campaña pa’l turista argentino tiene que estar en la calle por abril.",
      fuentes: [{ nombre: "Arecoa", url: "https://www.arecoa.com/destinos/2026/12/24/turistas-argentinos-punta-cana-se-consolida-y-bayahibe-se-convierte-en-el-nuevo-iman/" }]
    },
    {
      id: "aprezio", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Retail", "Grupo Ramos", "Expansión"], fecha: "25 dic 2026",
      titular: "Aprezio abre en Bonao y Villa Hermosa con una inversión de más de RD$568 millones",
      corto: "Aprezio llega a Bonao y Villa Hermosa",
      cuerpo: "Grupo Ramos inauguró dos tiendas Aprezio, una en Bonao y otra en Villa Hermosa, La Romana. Entre las dos suman 40 empleos directos y casi 3,000 metros cuadrados de venta. La apertura vino con aportes a la comunidad: pizarras digitales pa’ una escuela en Villa Hermosa y el arreglo del Parquecito Yuma en Bonao, entre otros.",
      cifras: [
        { v: "RD$568.7 M", t: "inversión conjunta en las dos tiendas" },
        { v: "2", t: "tiendas nuevas fuera de la capital" }
      ],
      toca: "El supermercado de precio bajo sigue abriendo en las provincias. Si tu marca de consumo solo pauta en la capital y Santiago, hay góndolas nuevas esperándola.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/25/aprezio-inaugura-tiendas-en-bonao-y-villa-hermosa/3758606" }]
    },
    {
      id: "crazyxrd", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Campaña", "Little Caesars", "Aniversario"], fecha: "22 dic 2026",
      titular: "Little Caesars le sacó el jugo a un solo concepto to’ el año: así cerró «Crazy x RD» sus 10 años en el país",
      corto: "«Crazy x RD»: un concepto pa’ to’ el año",
      cuerpo: "La marca entregó un Toyota Yaris Cross 2027 al ganador de «Crazy x Ta’ Montao», la promoción que corrió con Coca-Cola desde octubre, y con eso cerró su campaña de aniversario. Durante 2026 la misma idea fue cambiando de ropa: «Crazy x la Pelota» pa’l Clásico Mundial, «Crazy x las Madres» y «Crazy x El Coro Latino» pa’l fútbol.",
      cifras: [{ v: "10 años", t: "de Little Caesars en República Dominicana" }],
      toca: "Un nombre que aguanta pelota, madres y fútbol ahorra presupuesto y se recuerda más que cuatro campañas sueltas.",
      hacer: "Coge el concepto de 2027 de un cliente y pruébalo en cuatro fechas del calendario. Si se cae en la segunda, todavía estás a tiempo.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/22/little-caesars-celebra-una-decada-en-republica-dominicana/3756500" }]
    },
    {
      id: "comunicadores2026", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Talentos", "Radio y TV", "YouTube"], fecha: "25 dic 2026",
      titular: "Radio, tele y YouTube a la vez: los comunicadores que se movieron en 2026",
      corto: "Los comunicadores que se movieron en 2026",
      cuerpo: "N Digital destacó a nueve figuras. Melissa Santos entró en octubre a la radio con El Mañanero, de Bolívar Valera, y se volvió animadora de los Gigantes del Cibao, además de su trabajo en La Opción 13.0. Yulay Piña, panelista de Sin Filtro Radio Show, abrió en YouTube «Cruzando Peaje», que en su primer mes pasó de 28 mil suscriptores y medio millón de reproducciones, según los reportes que cita el medio.",
      cifras: [
        { v: "28 mil", t: "suscriptores sumó «Cruzando Peaje» en su primer mes" },
        { v: "9", t: "comunicadores en el recuento de N Digital" }
      ],
      hacer: "Cuando pidas propuesta a un talento, pide el paquete completo: radio, tele y canal propio. Negociarlo junto te da más alcance y una sola conversación.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/25/otros-comunicadores-que-destacaron-en-los-medios-dominicanos-durante-2026/" }]
    },
    {
      id: "cuentasapps", dep: "rd", peso: "secundaria", para: ["data"],
      etiquetas: ["Identidad digital", "Apps", "Seguridad"], fecha: "24 dic 2026",
      titular: "Venden cuentas de Uber, DiDi e inDrive por hasta RD$7,000, y las cinco estrellas pueden ser de otro",
      corto: "Cuentas de transporte en venta por redes",
      cuerpo: "Revista Mercado, con precios publicados por Acento, cuenta que en Facebook Marketplace ofrecen cuentas de conductor: las de Uber y DiDi entre RD$4,000 y RD$7,000, y el alquiler de una de inDrive desde RD$1,500. Las tres apps lo prohíben en sus términos. Pa’l pasajero, la recomendación es comparar placa, carro, nombre y foto antes de montarse, y cancelar si algo no cuadra.",
      cifras: [{ v: "RD$7,000", t: "piden como máximo por una cuenta de Uber o DiDi" }],
      toca: "La reputación digital también se vende. Si tu cliente trabaja con reseñas, creadores o cuentas verificadas, revisa quién está de verdad detrás del perfil.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/cuentas-de-uber-didi-indrive-en-venta-como-saber-quien-maneja/" }]
    }
  ],

  pizarra: ["amazonagentes", "chasebrunson", "buenfin2026", "puffyoferta", "tiktokcierre", "alcoholimport"],

  frases: [
    { dep: "medios", texto: "ChatGPT citaba a Amazon en casi 62 % de sus respuestas de compra en el Cyber Monday pasado. Este año, en menos de 3 %.", uso: "pa’ explicar por qué los asistentes de IA ya son tema de medios" },
    { dep: "planning", texto: "En México, 87 % de los que compran por redes termina pagando en la tienda física.", uso: "pa’ defender que redes y punto de venta van en el mismo plan" },
    { dep: "data", texto: "Con 63 capturas de una oferta «por tiempo limitado» armaron una demanda.", uso: "pa’ quitarle a un cliente la idea del reloj eterno" },
    { dep: "rd", texto: "La cerveza manda en litros, pero el whisky manda en dinero: US$85.5 millones importados hasta noviembre.", uso: "pa’ abrir una reunión con un cliente de bebidas" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Amazon y los asistentes que compran" },
      { id: "creatividad", texto: "Los dos Brunson de Chase" },
      { id: "planning", texto: "Mirar en redes, pagar en tienda" },
      { id: "data", texto: "La oferta que no se acababa" },
      { id: "content", texto: "Las fotos viejas en TikTok" },
      { id: "rd", texto: "Zoom a RD: whisky, vino y cerveza" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "amazonagentes", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "buenfin2026", titulo: "Arranca la hoja", mes: "Febrero",
      revela: "En el Buen Fin, 67 % investigó los productos con más de una semana de anticipación. Pa’ San Valentín, saca el contenido de comparación antes que la oferta."
    },
    data: {
      tipo: "secreto", nota: "puffyoferta", titulo: "Destapa el expediente",
      texto: "Puffy acordó pagar [[US$110]] por cada orden con descuento en California. La demanda se apoya en [[63 capturas]] archivadas de su web."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "chatgptorden", titulo: "Arma la revisión de tu página",
      intro: "Voy a pegarte el texto de una página web de mi cliente. Ayúdame con lo siguiente:",
      opciones: [
        "Dime qué pregunta concreta contesta esta página y si la contesta en el primer párrafo",
        "Señala los datos que parecen viejos o que no tienen fecha",
        "Dime si le sirve más a quien quiere aprender o a quien quiere comprar, y qué le falta"
      ],
      cierre: "No inventes datos que no estén en el texto, y marca lo que una persona debe confirmar antes de publicar."
    },
    rd: {
      tipo: "pregunta", nota: "alcoholimport", titulo: "La pregunta del patio",
      p: "De las bebidas alcohólicas que importó RD entre enero y noviembre, ¿en cuál se gastó más dinero?",
      opciones: ["Cerveza", "Vino", "Whisky"], correcta: 2,
      explicacion: "En whisky: US$85.5 millones por 7.2 millones de litros. La cerveza ganó en volumen, con 38 millones de litros por US$49 millones."
    }
  }
};
