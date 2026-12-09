/*
  El Pulso Publicitario · edición N.º 343 · 9 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 343,
  fechaISO: "2026-12-09",
  fecha: "Miércoles 9 de diciembre 2026",
  fechaCorta: "9 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Diciembre no se acaba el 1 de diciembre. Al comprador le falta más de la mitad, y la pantalla grande todavía está llena.",
    largo: "AdRoll dice que, después del Black Friday, a los compradores todavía les faltaba 59 % de sus compras navideñas, y que el display pa’ gente nueva salió 44.6 % más barato que en 2025. Magnite compra Yospace pa’ meter más programática en los deportes en vivo, OpenAI le regala créditos a quien gaste en ChatGPT Ads antes del 31, y aquí en el patio «Avengers: Doomsday» ya pasó las 55 mil boletas en preventa. El consejo de hoy: no cierres la temporada antes de tiempo. Revisa qué cliente apagó la prospección después del Cyber Monday y busca dónde está la gente estas dos semanas.",
    corto: "No apagues la prospección después del Cyber Monday: al comprador todavía le falta más de la mitad de la Navidad.",
    porDep: {
      medios: "Antes de aceptar un crédito de una plataforma nueva, pregúntate si el cliente la hubiera comprado sin el regalo. Si la respuesta es no, es una prueba, no un plan.",
      creatividad: "Expedia no puso un anuncio cerca de «Emily in Paris»: metió el producto dentro de la historia. Busca qué serie o qué personaje ya hace lo que vende tu cliente.",
      planning: "Los CPM de prospección bajaron y al comprador le falta la mitad. Deja corriendo la captación de clientes nuevos hasta el 24 y mide en enero y febrero.",
      data: "Reddit, Meta y el Reino Unido se están moviendo con los menores. Revisa qué campañas de tus clientes dependen de audiencias de 13 a 17 años.",
      content: "Nano Banana 3 llega a Flow con fondos transparentes y hasta 14 imágenes de referencia. Prueba con el kit de marca de un cliente antes de producir otra vez desde cero.",
      rd: "55 mil boletas vendidas antes del estreno dicen dónde va a estar la gente el 16 de diciembre. Si tu cliente le habla a jóvenes, el cine merece una llamada hoy."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Magnite compra Yospace pa’ meter más programática en los deportes en vivo · OpenAI le ofrece créditos de hasta US$300,000 a quien gaste más en ChatGPT Ads antes del 31" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Expedia y Netflix mandan a Emily Cooper a recorrer Europa en «Going Places with Emily» · Marriott escoge a Leo New York pa’ sus 100 años" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "AdRoll: el display pa’ compradores nuevos salió 44.6 % más barato y al comprador le quedaba 59 % de la Navidad · IAB publica su calendario 2027 con CreatorFronts de dos días" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Reddit pone en modo protegido a los usuarios de 13 a 17 años · Google cambió seis veces en menos de un año sus reglas de segmentación personalizada" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Google mete Nano Banana 3 en Flow, con editor de imágenes y ocho herramientas nuevas · TikTok prueba poner los comentarios destacados dentro de la búsqueda" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "«Avengers: Doomsday» pasa de 55 mil boletas en preventa · Grupo Rizek lanza Transi con un asistente de IA que entiende el habla dominicana · Fondomicro: 98.9 % de las microempresas cobra en efectivo · El Popular monta su «Milagro de la Navidad» número 36 · Tapitas x Quimio · Soberano 2027 · Diario Libre va al TC. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "magnite", dep: "medios", peso: "principal",
      etiquetas: ["CTV", "Deportes en vivo", "Programática"],
      titular: "Magnite compra Yospace pa’ meterle más programática a los deportes en vivo",
      corto: "Magnite compra Yospace pa’l deporte en vivo",
      cuerpo: "Magnite, la plataforma del lado de la venta, anunció el martes que compra Yospace, una empresa británica de inserción dinámica de anuncios desde el servidor (SSAI) pa’ streaming y eventos en vivo. Se la compra a RTL Deutschland, del grupo RTL, que la había comprado por US$33 millones en 2019; Magnite no dijo cuánto pagó y espera cerrar en enero. Yospace dice que durante el Mundial 2026 metió 11,600 millones de anuncios direccionables en transmisiones en vivo, y que ese volumen ya es su tráfico normal de un mes en deportes. Según eMarketer, la publicidad en deportes en vivo sería un negocio de US$20,000 millones el año que viene.",
      cifras: [
        { v: "11,600 millones", t: "de anuncios direccionables que Yospace insertó en transmisiones en vivo durante el Mundial 2026" },
        { v: "US$20,000M", t: "lo que movería la publicidad en deportes en vivo el año que viene, según eMarketer" },
        { v: "US$33M", t: "lo que pagó RTL por Yospace en 2019" },
        { v: "Enero", t: "cuando Magnite espera cerrar la compra" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El deporte en vivo es lo más difícil de comprar por programática: la audiencia entra y sale en un mismo juego y las pujas se disparan en los minutos finales. Que un SSP grande compre la tecnología que inserta esos anuncios quiere decir que va a haber más inventario de deportes en vivo disponible por compra programática, y no solo por venta directa.",
      hacer: "Esta semana, pregúntale a tu DSP qué inventario de deportes en vivo en CTV te puede ofrecer por programática pa’l primer trimestre de 2027, y arma una prueba chiquita con el cliente que más pauta en deporte.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/tv/magnite-buys-yospace-to-bring-better-programmatic-ads-to-live-sports/" }]
    },
    {
      id: "chatgptcreditos", dep: "medios", peso: "secundaria",
      etiquetas: ["ChatGPT Ads", "OpenAI", "Incentivos"],
      titular: "OpenAI regala créditos de hasta US$300,000 a quien le gaste más en ChatGPT Ads antes del 31",
      corto: "OpenAI regala créditos pa’ ChatGPT Ads",
      cuerpo: "Digiday vio y verificó el programa de fin de año de OpenAI pa’ ChatGPT Ads, que corre del 15 de octubre al 31 de diciembre y trae tres incentivos, cada uno con un mínimo de US$100,000 en gasto. Los anunciantes que ya están reciben un crédito de 20 % de lo que gasten por encima de su base, con tope de US$300,000. Los nuevos, y los que regresen después de 60 días, reciben 10 % de sus primeros US$100,000, con tope de US$10,000. Y quien pruebe Conversion Optimization puede recibir otros US$10,000 si tiene la Conversions API validada y un Event Quality Score mayor de siete. A los que gastan menos les ofrecen US$500 en créditos.",
      cifras: [
        { v: "US$300,000", t: "tope del crédito pa’ anunciantes que ya compran ChatGPT Ads" },
        { v: "20 %", t: "de crédito sobre el gasto por encima de la base acordada" },
        { v: "31 dic", t: "último día del programa" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un crédito ayuda a probar, pero no sustituye una razón pa’ estar en el canal. Y pa’l de conversiones, primero hay que tener la Conversions API bien montada.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/openai-is-paying-advertisers-to-help-chatgpt-ads-hit-its-first-year-numbers/" }]
    },

    {
      id: "expedia", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Expedia", "Netflix"],
      titular: "Expedia manda a Emily Cooper a recorrer Europa, y el producto va dentro de la historia",
      corto: "Expedia pone a viajar a «Emily in Paris»",
      cuerpo: "Expedia se juntó con Netflix pa’ «Going Places with Emily», una campaña con Emily Cooper, el personaje de Lily Collins en «Emily in Paris», que llega a su sexta y última temporada. En los anuncios, Emily usa la app de Expedia pa’ reservar viajes, hoteles y carros mientras recorre Londres, París y Roma, y un narrador con acento francés comenta todo hasta cerrar con el lema «The One Place You Go to Go Places». Hay un spot de 60 segundos, versiones de 30 y 15 y contenido pa’ redes. La temporada final estrena el 24 de diciembre y la campaña corre en EE. UU. y Canadá hasta marzo. Según Expedia, después del estreno de la tercera temporada en 2022 las búsquedas de París en su plataforma subieron 200 %.",
      cifras: [
        { v: "+200 %", t: "búsquedas de París en Expedia después del estreno de la tercera temporada, en 2022" },
        { v: "+120 %", t: "búsquedas de Mónaco cuando se confirmó que la sexta temporada se filmaría allí" },
        { v: "24 dic", t: "estreno de la temporada final" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Expedia no compró un espacio al lado de la serie: puso al personaje a usar el producto. A eso le llama «set-jetting», un término que inventó hace cinco años pa’ la gente que viaja a los lugares que ve en series y películas. La idea funciona porque el producto resuelve algo que el personaje ya hace.",
      hacer: "En la próxima sesión creativa, escoge un cliente y busca tres series, novelas o personajes que ya hagan lo que vende ese cliente. Escribe un guion de 30 segundos donde el producto le resuelva algo al personaje.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/expedia-helps-emily-in-paris-tour-europe-in-whimsical-new-ads/876656/" }]
    },
    {
      id: "marriott", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Cuentas", "Marriott", "Leo"],
      titular: "Marriott escoge a Leo New York pa’ celebrar sus 100 años con historias de sus huéspedes",
      corto: "Marriott le da su centenario a Leo New York",
      cuerpo: "Marriott International escogió a Leo New York, de Publicis Groupe, pa’ la creatividad global de su plataforma del centenario, después de una revisión de varios meses en la que también participaron Wieden+Kennedy, Anomaly y BBDO, según una fuente de Adweek. La campaña de 2027 se va a basar en recuerdos de los huéspedes. Marriott nació en 1927 como un puesto de root beer de nueve asientos en Washington y hoy tiene más de 10,000 propiedades.",
      cifras: [
        { v: "1927", t: "año en que nació Marriott, como un puesto de nueve asientos" },
        { v: "10,000+", t: "propiedades de Marriott en el mundo" }
      ],
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/agencies/marriott-international-chooses-leo-new-york-for-centennial-campaign/" }]
    },

    {
      id: "adroll", dep: "planning", peso: "principal",
      etiquetas: ["Navidad", "CPM", "AdRoll"],
      titular: "AdRoll: el display pa’ compradores nuevos salió 44.6 % más barato, y al comprador le faltaba más de la mitad",
      corto: "Display pa’ gente nueva, 44.6 % más barato",
      cuerpo: "El informe del cuarto trimestre de AdRoll, con datos de su propia plataforma, dice que entre el 1 de octubre y el 29 de noviembre el CPM promedio del display de prospección (audiencias nuevas) bajó 44.6 % frente al mismo período de 2025. El retargeting bajó 18 % y el ABM pa’ cuentas B2B subió 17 %. El informe cita a la NRF: después del fin de semana de Acción de Gracias, los compradores decían que les quedaba 59 % de sus compras navideñas, contra 53 % un año antes. AdRoll recomienda seguir con la prospección después del Cyber Week y medir en enero y febrero, separando a los compradores nuevos. El informe da solo porcentajes, sin CPM en dólares ni desglose por país.",
      cifras: [
        { v: "−44.6 %", t: "CPM del display de prospección, 1 oct a 29 nov, frente a 2025" },
        { v: "−18 %", t: "CPM del retargeting en el mismo período" },
        { v: "+17 %", t: "CPM del ABM pa’ cuentas B2B" },
        { v: "59 %", t: "de las compras navideñas que les faltaba a los compradores después de Acción de Gracias (53 % en 2025)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Son datos de Estados Unidos, pero la lógica sirve aquí: si conseguir gente nueva salió más barato y al comprador le falta la mitad, apagar la captación después del Black Friday deja dinero en la mesa. Y medir solo en diciembre esconde lo que pasa en enero.",
      hacer: "Esta semana, revisa qué clientes bajaron la prospección después del Cyber Monday y propón mantenerla hasta el 24 de diciembre, con una medición en enero y febrero que separe a los compradores nuevos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/adroll-holiday-display-ads-for-new-shoppers-cost-44-6-less-than-in-2025/" }]
    },
    {
      id: "iab2027", dep: "planning", peso: "secundaria",
      etiquetas: ["Agenda", "IAB", "2027"],
      titular: "IAB saca su calendario 2027: NewFronts en marzo, cumbre de IA nueva y CreatorFronts de dos días",
      corto: "IAB publica su calendario 2027",
      cuerpo: "La IAB anunció sus eventos de 2027. El Annual Leadership Meeting será del 1 al 3 de febrero en San Antonio, los NewFronts del 22 al 25 de marzo en Nueva York, la Public Policy & Legal Summit el 23 de marzo en Washington y la Connected Commerce Summit el 20 de abril. Llega un evento nuevo: una cumbre de IA pa’ mercadólogos el 13 de julio en Nueva York. Y los CreatorFronts, el 14 y 15 de septiembre, pasan de un día a dos y suman contenido de podcasts y gaming.",
      cifras: [
        { v: "22–25 mar", t: "NewFronts 2027 en Nueva York" },
        { v: "13 jul", t: "nueva cumbre de IA de la IAB" },
        { v: "2 días", t: "duran ahora los CreatorFronts, el 14 y 15 de septiembre" }
      ],
      fuentes: [{ nombre: "IAB", url: "https://www.iab.com/news/iab-announces-2027-events/" }]
    },

    {
      id: "redditmenores", dep: "data", peso: "principal",
      etiquetas: ["Menores", "Reddit", "Verificación de edad"],
      titular: "Reddit pone en modo protegido a los de 13 a 17 años, y les pide verificar la edad",
      corto: "Reddit protege y verifica a los menores",
      cuerpo: "Reddit empezó a restringir partes de la plataforma pa’ los usuarios de 13 a 17 años. Cuando su sistema detecta que alguien está en ese rango, pone la cuenta en un modo protegido: limita el chat y los perfiles públicos y activa Safe Search por defecto. Pa’ ciertas funciones, les pide confirmar la edad con un proveedor externo que cambia según la región. En EE. UU. y la Unión Europea, además, apaga las notificaciones en «horas tranquilas» y deja que el inicio muestre solo posts de las comunidades que el usuario sigue. Reddit también apoya que las tiendas de apps verifiquen la edad una sola vez pa’ todas las aplicaciones. El mismo día, el Reino Unido confirmó que piensa restringir las redes sociales pa’ menores de 16 años para mayo de 2027.",
      cifras: [
        { v: "13 a 17", t: "años: el rango que pasa al modo protegido" },
        { v: "Mayo 2027", t: "fecha en que el Reino Unido planea restringir las redes a menores de 16" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "Reddit se suma a Meta, que aceptó límites parecidos pa’ adolescentes en su acuerdo de US$18,000 millones.",
        "La pelea que viene es quién verifica la edad: la app, un tercero o la tienda de aplicaciones."
      ],
      hacer: "Esta semana, saca la lista de campañas de tus clientes que segmentan a menores de 18 en Reddit, Meta o TikTok, y prepara un plan B por si esas audiencias se achican en 2027.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/reddit-enacts-teen-usage-restrictions/876770/" }]
    },
    {
      id: "googlesegmentacion", dep: "data", peso: "secundaria",
      etiquetas: ["Google Ads", "Políticas", "Segmentación"],
      titular: "Google cambió seis veces en menos de un año sus reglas de segmentación personalizada",
      corto: "Google cambió seis veces sus reglas de segmentación",
      cuerpo: "PPC Land contó seis cambios a la política de publicidad personalizada de Google entre noviembre de 2025 y noviembre de 2026. Entre ellos: los segmentos personalizados llegaron a Display, incluso en campañas restringidas; los anuncios personalizados de alcohol se permitieron en YouTube donde la ley local lo permite, desde el 30 de octubre y fuera de Egipto, India, Indonesia y Polonia; en India se acabó la personalización pa’ apps de fantasy sports y rummy; y Demand Gen y Discovery pueden quedar restringidas en categorías sensibles. El último aviso, del 11 de noviembre, prohíbe segmentar por interés en las categorías que Google no permite anunciar.",
      cifras: [
        { v: "6", t: "cambios a la política en menos de un año" },
        { v: "30 oct", t: "desde cuando se permite el alcohol personalizado en YouTube" }
      ],
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/google-edited-its-ad-targeting-rulebook-six-times-in-under-a-year/" },
        { nombre: "Google Ads", url: "https://support.google.com/adspolicy/answer/143465" }
      ]
    },

    {
      id: "nanobanana3", dep: "content", peso: "principal",
      etiquetas: ["IA", "Google Flow", "Imagen"],
      titular: "Google mete Nano Banana 3 en Flow: hasta 14 imágenes de referencia, fondos transparentes y 8K",
      corto: "Nano Banana 3 llega a Google Flow",
      cuerpo: "Google trajo su modelo de imágenes Nano Banana 3 a Flow, con un editor de imágenes nuevo y ocho herramientas. El modelo acepta hasta 14 imágenes de referencia pa’ mantener iguales personajes, productos y estilos, controla colores y tipografía desde el prompt o con Style Packs, exporta PNG con fondo transparente, genera en 1K o 2K y sube hasta 8K, y separa sujeto, fondo y texto en capas. El editor deja seleccionar y mover objetos y editar hasta 5 imágenes a la vez. El modelo llega a web y móvil donde esté Flow; el editor y las herramientas, solo en web. Google dice que las funciones más avanzadas son pa’ los suscriptores de Google AI Pro y Ultra.",
      cifras: [
        { v: "14", t: "imágenes de referencia por proyecto pa’ mantener personajes y productos iguales" },
        { v: "8K", t: "resolución máxima al subir la imagen" },
        { v: "5", t: "imágenes que el editor puede cambiar de una sola vez" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Mantener el mismo producto y el mismo estilo en muchas piezas es lo que más tiempo le come a un equipo de redes. Con 14 referencias, fondos transparentes y capas separadas, se puede armar un banco de piezas a partir del kit de marca, sin abrir cada archivo en el editor.",
      hacer: "Esta semana, carga en Flow el kit de marca de un cliente (logo, producto y dos fotos de estilo) y produce cinco piezas de Navidad. Compara el tiempo y la calidad con lo que hizo el equipo el mes pasado antes de proponérselo al cliente.",
      fuentes: [{ nombre: "Google", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/" }]
    },
    {
      id: "tiktokcomentarios", dep: "content", peso: "secundaria",
      etiquetas: ["TikTok", "Búsqueda", "Comentarios"],
      titular: "TikTok prueba poner los comentarios destacados dentro de la búsqueda",
      corto: "TikTok mete comentarios en la búsqueda",
      cuerpo: "TikTok está probando un recuadro de comentarios destacados en algunos resultados de búsqueda. Al tocar «ver más», el usuario llega a una lista más larga de los comentarios principales sobre ese tema, con los «me gusta» de cada uno. Lo detectó el investigador de apps Radu Oncescu. Social Media Today dice que podría ayudar a medir lo que piensa la gente sobre un tema, darles audiencia a los que comentan y hacer que las herramientas de IA citen esos comentarios, incluso en búsquedas de marcas y productos.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Si los comentarios empiezan a salir en la búsqueda, lo que la gente dice de la marca debajo de un video puede ser lo primero que vea alguien que busca el producto. El community management pesa más.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-tests-comment-search-feature/876631/" }]
    },

    {
      id: "avengers", dep: "rd", peso: "principal", para: ["medios", "planning", "content"],
      etiquetas: ["Cine", "Caribbean Cinemas", "Navidad"], fecha: "8 dic 2026",
      titular: "«Avengers: Doomsday» rompe récord: más de 55 mil boletas vendidas antes del estreno",
      corto: "«Avengers» pasa de 55 mil boletas en preventa",
      cuerpo: "Santo Domingo.— «Avengers: Doomsday» pasó de 55 mil entradas vendidas en preventa hasta el martes, una cifra récord pa’ un estreno en el país, según Caribbean Cinemas. La película estrena el miércoles 16 de diciembre, con funciones de medianoche en Downtown Center, Galería 360, Ágora Mall, Megacentro y Cinema Centro Cibao, y la exhibidora abrió salas y tandas adicionales desde la 1:00 de la tarde. Habrá vasos, mantas y cubetas de colección. Caribbean Cinemas espera una Navidad con mucha asistencia, que también empuja el preestreno de «Dune: Parte 3», pautado pa’l martes 15.",
      cifras: [
        { v: "55,000+", t: "boletas vendidas en preventa, récord pa’ un estreno en RD" },
        { v: "16 dic", t: "estreno, con funciones de medianoche" },
        { v: "15 dic", t: "preestreno local de «Dune: Parte 3»" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Dos estrenos grandes en la misma semana, con salas extra y productos de colección, ponen al cine como uno de los lugares con más gente joven en la segunda mitad de diciembre. Es pauta, es activación y es conversación en redes.",
      hacer: "Hoy mismo, pídele a Caribbean Cinemas disponibilidad de pantalla y de lobby pa’ las semanas del 14 y el 21 de diciembre, y llévale la propuesta al cliente que le habla a jóvenes antes del viernes.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/12/08/avengers-doomsday-supera-las-55-mil-boletas-en-preventa-en-rd/3743574" }]
    },
    {
      id: "transi", dep: "rd", peso: "secundaria", para: ["planning", "data", "content"],
      etiquetas: ["Remesas", "Fintech", "IA"], fecha: "8 dic 2026 · Nueva York",
      titular: "Grupo Rizek lanza Transi, una remesadora con un asistente de IA que entiende cómo hablamos",
      corto: "Rizek lanza la remesadora Transi",
      cuerpo: "El Grupo Rizek entró al negocio de las remesas con Transi, una empresa de tecnología financiera de capital dominicano que lanzó en Nueva York pa’ enviar dinero de EE. UU. a RD. Opera con Spectrum Global Payment Solutions, con licencia en 50 jurisdicciones de EE. UU. La compañía anunció Transi WhatsApp, un asistente de inteligencia artificial pensado pa’ interpretar expresiones del habla dominicana por texto y notas de voz, y una red inicial de más de 100 puntos de atención con Farma Extra y Centro Cuesta Nacional (Supermercados Nacional, Jumbo y Merca Jumbo).",
      cifras: [
        { v: "100+", t: "puntos de atención iniciales con Farma Extra y CCN" },
        { v: "50", t: "jurisdicciones de EE. UU. con licencia de su aliado" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un asistente que entiende el dominicano por nota de voz es una señal pa’ cualquier marca que atienda por WhatsApp: el cliente quiere que le hablen como habla.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/negocios/2026/12/08/grupo-rizek-presenta-empresa-remesadora/3743797" }]
    },
    {
      id: "efectivo", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Microempresas", "Pagos", "Fondomicro"], fecha: "8 dic 2026",
      titular: "Fondomicro: 98.9 % de las microempresas cobra en efectivo, y solo 8.3 % acepta tarjeta",
      corto: "El efectivo manda en las microempresas",
      cuerpo: "El estudio «Un millón de negocios, múltiples realidades», de Fondomicro, dice que 98.9 % de las microempresas acepta efectivo, 40.5 % recibe transferencias, 10.6 % usa aplicaciones y solo 8.3 % acepta tarjetas. Una misma empresa puede usar varios medios. El estudio también encontró que 47.2 % de los micronegocios es de mujeres, 40.5 % de hombres y 12.4 % de propiedad compartida, y que 30.6 % de los dueños tiene 55 años o más, frente a 22.1 % en 2013.",
      cifras: [
        { v: "98.9 %", t: "de las microempresas acepta efectivo" },
        { v: "8.3 %", t: "acepta pagos con tarjeta" },
        { v: "47.2 %", t: "de los micronegocios es de mujeres" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391197/el-dinero-efectivo-es-la-principal-fuente-de-pagos-en-las-microempresas/" }]
    },
    {
      id: "milagropopular", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Navidad", "Banco Popular", "Tradición"], fecha: "13, 20 y 25 dic 2026",
      titular: "El Popular monta por 36.ª vez «El milagro de la Navidad», con empleados y sus hijos en escena",
      corto: "El Popular vuelve con su «Milagro de la Navidad»",
      cuerpo: "El Banco Popular Dominicano presenta la edición 36 de «El milagro de la Navidad» los domingos 13 y 20 de diciembre y el viernes 25, en el complejo de la Torre Popular. Los personajes los hacen empleados del banco y sus hijos, junto al Coro Popular. Cada año van más de 6,000 personas en promedio a las tres funciones, y hay niños que fueron a las primeras y ahora llegan con sus propias familias.",
      cifras: [
        { v: "36", t: "ediciones del montaje" },
        { v: "6,000+", t: "personas en promedio cada año en las tres funciones" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una tradición de tres décadas hecha por la propia gente del banco es un activo de marca que ninguna campaña de un mes puede comprar.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cultura/2026/12/08/banco-popular-celebra-nueva-edicion-de-el-milagro-de-la-navidad/3743602" }]
    },
    {
      id: "tapitas", dep: "rd", peso: "secundaria", para: ["creatividad", "planning"],
      etiquetas: ["Sostenibilidad", "César Iglesias", "Causa"], fecha: "8 dic 2026",
      titular: "César Iglesias cierra su «Tapitas x Quimio» 2026 con 1,783 kilos de CO2 evitados",
      corto: "César Iglesias cierra Tapitas x Quimio",
      cuerpo: "César Iglesias presentó los resultados de su participación en «Tapitas x Quimio» 2026, una iniciativa dominicana nacida en 2019 que recicla tapas plásticas y canaliza los fondos a fundaciones que apoyan a niños con cáncer. La empresa dice que ayudó a evitar 1,783 kilogramos de CO2. En esta edición participaron escuelas de San Pedro de Macorís, la Coalición Multisectorial pa’ la Conservación de la Cuenca del Río Higuamo, DRL Manufacturing y la Pastoral Ecológica de la Diócesis de San Pedro.",
      cifras: [
        { v: "1,783 kg", t: "de CO2 que la empresa dice que se evitaron" },
        { v: "2019", t: "año en que nació Tapitas x Quimio" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/sociales/2026/12/08/cesar-iglesias-destaca-resultados-de-tapitas-x-quimio/3743652" }]
    },
    {
      id: "soberano", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Premios Soberano", "Acroarte", "TV"], fecha: "17 mar 2027",
      titular: "Soberano 2027 suma a Jessica Pereira y a Francisco Sanchís en la alfombra roja",
      corto: "Soberano 2027 arma su alfombra roja",
      cuerpo: "Acroarte anunció a Jessica Pereira, que debuta en la alfombra roja, y a Francisco Sanchís, que vuelve después de diez años, como presentadores de la antesala de Premios Soberano 2027. Se unen a Sophia Sanabria y Nelfa Núñez, y falta revelar una quinta presentadora. La edición 42 será el miércoles 17 de marzo de 2027, con Nahiony Reyes y Juan Carlos Pichardo en la conducción de la gala.",
      cifras: [
        { v: "42.ª", t: "edición de Premios Soberano" },
        { v: "17 mar 2027", t: "fecha de la gala" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cultura/2026/12/08/premios-soberano-nuevos-presentadores-de-la-alfombra-roja/3743651" }]
    },
    {
      id: "diariolibretc", dep: "rd", peso: "secundaria", para: ["data", "medios"],
      etiquetas: ["Libertad de prensa", "Buscadores", "TC"], fecha: "8 dic 2026",
      titular: "Diario Libre lleva al Tribunal Constitucional la sentencia que manda a sacar noticias de los buscadores",
      corto: "Diario Libre recurre ante el TC",
      cuerpo: "Grupo Diario Libre depositó el martes ante el Tribunal Constitucional un recurso de revisión contra la sentencia de la Octava Sala de la Cámara Penal del Distrito Nacional que ordena a siete medios desindexar de los buscadores noticias sobre un proceso penal. El recurso pide revocarla completa porque, según la empresa, restringe de forma injustificada la libertad de prensa y el derecho de la gente a buscar y recibir información. La propia sentencia reconoce que las noticias eran ciertas.",
      cifras: [{ v: "7", t: "medios a los que la sentencia manda a desindexar noticias" }],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/nacional/2026/12/08/diario-libre-recurre-ante-el-tc-por-sentencia-de-noticias/3743745" }]
    }
  ],

  /* La pizarra de portada: qué notas entran en la lectura de 60 s, en orden. */
  pizarra: ["magnite", "expedia", "adroll", "redditmenores", "nanobanana3", "avengers"],

  frases: [
    { dep: "medios", texto: "Yospace metió 11,600 millones de anuncios en el Mundial, y dice que eso ya es un mes normal de deportes en vivo.", uso: "pa’ conversaciones de CTV y deporte" },
    { dep: "creatividad", texto: "Expedia no puso un anuncio cerca de «Emily in Paris»: puso a Emily a reservar con Expedia.", uso: "pa’ conversaciones de integración de marca" },
    { dep: "planning", texto: "Después del Black Friday, al comprador le quedaba 59 % de la Navidad. Apagar la prospección ahora es irse antes de que acabe el juego.", uso: "pa’ conversaciones de presupuesto de diciembre" },
    { dep: "data", texto: "Reddit, Meta y el Reino Unido van pa’l mismo lado con los menores: las audiencias de 13 a 17 se van a achicar.", uso: "pa’ conversaciones de segmentación y privacidad" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Magnite compra Yospace" },
      { id: "creatividad", texto: "Expedia y «Emily in Paris»" },
      { id: "planning", texto: "El display pa’ gente nueva, 44.6 % más barato" },
      { id: "data", texto: "Reddit protege a los menores" },
      { id: "content", texto: "Nano Banana 3 en Google Flow" },
      { id: "rd", texto: "Zoom a RD: «Avengers» y sus 55 mil boletas" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "magnite", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "adroll", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Al comprador le quedaba 59 % de la Navidad después de Acción de Gracias. Deja corriendo la prospección hasta el 24 y mide en enero y febrero."
    },
    data: {
      tipo: "secreto", nota: "redditmenores", titulo: "Destapa el expediente",
      texto: "Reddit pone en modo protegido a los usuarios de [[13 a 17 años]], y el Reino Unido planea restringir las redes a los menores de 16 para [[mayo de 2027]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "nanobanana3", titulo: "Arma tu pedido pa’ Nano Banana 3",
      intro: "Con Nano Banana 3 en Google Flow y el kit de marca de mi cliente como referencia, ayúdame con lo siguiente:",
      opciones: [
        "Mantén el mismo producto y el mismo estilo en cinco piezas de Navidad",
        "Entrégame el producto en PNG con el fondo transparente",
        "Separa el sujeto, el fondo y el texto en capas que pueda editar",
        "Aplica los colores y la tipografía de la marca desde el prompt"
      ],
      cierre: "Dime qué partes conviene revisar a mano antes de mandárselas al cliente."
    },
    rd: {
      tipo: "pregunta", nota: "avengers", titulo: "La pregunta del patio",
      p: "¿Cuántas boletas vendió «Avengers: Doomsday» en preventa en RD, según Caribbean Cinemas?",
      opciones: ["Más de 15 mil", "Más de 55 mil", "Más de 100 mil"], correcta: 1,
      explicacion: "Pasó de 55 mil hasta el martes 8, récord pa’ un estreno en el país. Estrena el 16 de diciembre con funciones de medianoche."
    }
  }
};
