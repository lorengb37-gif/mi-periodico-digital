/* El Pulso Publicitario · edición N.º 363 · 29 de diciembre de 2026 */
window.EDICION = {
  numero: 363,
  fechaISO: "2026-12-29",
  fecha: "Martes 29 de diciembre 2026",
  fechaCorta: "29 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Habla claro antes de vender: la letra chiquita, el anuncio sin etiqueta y el video sin origen salen más caros que decir la verdad.",
    largo: "Hoy hay un hilo que cruza casi to’ las notas. Shutterstock paga US$600,000 porque anunció imágenes gratis y escondió el plan anual. En Corea del Sur, más de la mitad de los encuestados no sabe distinguir una recomendación de la IA de un anuncio. En Japón, una marca responde por lo que escribieron sus afiliados. Y en el patio circulan videos de Cuba que salieron de otros países. En enero mucha gente en nómina va a pagar menos impuesto, y más de uno va a querer venderle algo. El que explique bien, con números y sin asteriscos, arranca el año con ventaja.",
    corto: "Coge una oferta de enero y léela como cliente: precio, plazo y salida tienen que verse sin buscar.",
    porDep: {
      medios: "Antes de culpar al algoritmo, revisa la configuración. Un solo ajuste distinto le quita al sistema la libertad de mover el dinero.",
      creatividad: "Cambia una sola pieza de algo que to’ el mundo conoce. Si hay que explicar el chiste, son dos ideas.",
      planning: "Si recomiendas salir en las respuestas de la IA, acuérdate de que mucha gente no sabe cuándo eso es un anuncio.",
      data: "Pide por escrito quién aprobó cada promesa: la de la marca, la del creador y la del afiliado.",
      content: "Escoge la red por el trabajo que hace: TikTok pa’ que te vean, Instagram pa’ que te compartan.",
      rd: "En enero le entra un chin más a parte de la gente en nómina. Ayúdala a usarlo bien antes de pedírselo."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google deja poner un logo por campaña de Shopping · En Amazon, mezclar ritmos de gasto apaga el reparto automático · Harry Potter marca récord en HBO" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Las bromas de Inocentes de BIC, Tambo, Braedt y Roky’s · El logo del año estaba pintado en un vagón de tren" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "56.8 % de los surcoreanos encuestados no distingue consejo de anuncio en la IA · Cómo compiten las agencias independientes en 2027" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Shutterstock paga US$600,000 en Nueva York por su prueba gratis · Japón le cobra a una marca por lo que escribieron sus afiliados" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok, Instagram y Shorts, comparados en 6.1 millones de videos · X cambia sus reglas el 1 de enero" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El salario exento del ISR sube a RD$40,000 · Santiago tiene su concierto del 31 · Casi 95,000 pasajeros por los puertos · Comunicación y Publicidad pierden estudiantes · Steffany Constanza, número uno en Guatemala · Reclamos bancarios · Videos falsos · Los jóvenes y el ahorro" }
  },

  notas: [
    {
      id: "logoshopping", dep: "medios", peso: "principal",
      etiquetas: ["Google Ads", "Shopping", "Marca"],
      titular: "Google ya deja ponerle un logo distinto a cada campaña de Shopping, y lo soltó calladito",
      corto: "Google Shopping: un logo por campaña",
      cuerpo: "La página de ayuda de Google Ads ahora dice que puedes tener un logo pa’ la cuenta completa y otro pa’ cada campaña de Shopping. El de la campaña manda; si no hay, sale el de la cuenta. PPC Land lo reportó el 28 de diciembre y cuenta que Google no lo anunció: el 15 de diciembre la misma ayuda decía que eso no se podía. El medio encontró el cambio en las páginas en inglés de EE. UU. y Canadá, pero no en las otras que revisó. El anunciante tiene que estar verificado.",
      cifras: [
        { v: "1 por campaña", t: "además del logo general de la cuenta" },
        { v: "1200 × 1200", t: "píxeles es el tamaño recomendado, en formato cuadrado" },
        { v: "2 días", t: "laborables puede tardar la revisión del logo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Le sirve al cliente que vende varias líneas de negocio desde una sola cuenta. No es pa’ ponerle gorrito de Navidad al logo: Google recomienda un solo nombre y un solo logo por dominio, y el nombre sigue saliendo de Merchant Center.",
      hacer: "Entra a Configuración de una campaña de Shopping, abre «Otros ajustes» y mira si aparece el logo. Si está, confirma cuál logo está saliendo hoy.",
      fuentes: [
        { nombre: "Google Ads (ayuda)", url: "https://support.google.com/google-ads/answer/12497613?hl=en" },
        { nombre: "PPC Land", url: "https://ppc.land/amazon-sent-out-845m-in-prime-refunds-only-237m-had-been-accepted/" }
      ]
    },
    {
      id: "ritmoamazon", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "DVA+", "Presupuesto"],
      titular: "En Amazon, un solo grupo de anuncios con otro ritmo de gasto te congela el reparto automático del presupuesto",
      corto: "Amazon: no mezcles ritmos de gasto",
      cuerpo: "Amazon actualizó el 28 de diciembre su guía de presupuesto automático pa’ DVA+, lo que antes se llamaba Amazon DSP. El sistema mueve el dinero hacia los grupos que mejor rinden, pero to’s tienen que gastar al mismo ritmo. Si uno va parejo («Even») y otro va lo más rápido posible («ASAP»), la campaña divide el presupuesto en partes iguales y ya no lo mueve más. La guía no dice si la consola te avisa cuando pasa.",
      cifras: [
        { v: "50/50", t: "se reparte el dinero entre dos grupos con ritmos distintos, rindan lo que rindan" },
        { v: "US$5", t: "por grupo y por día restante es el mínimo que Amazon sugiere pa’ revivir un grupo que el sistema apagó" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Puedes creer que la máquina está optimizando cuando lo que hace es repartir por igual. Es el tipo de error que no sale en rojo en ningún reporte.",
      hacer: "Lista el ritmo de cada grupo en tus campañas con presupuesto automático y ponlos to’s iguales.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/one-mismatched-setting-freezes-amazons-automatic-ad-budgets/" }]
    },
    {
      id: "potterrecord", dep: "medios", peso: "secundaria",
      etiquetas: ["Streaming", "HBO Max", "Audiencia"],
      titular: "Harry Potter le da a HBO el estreno de serie más grande de su historia: 46.8 millones de espectadores en tres días",
      corto: "Harry Potter: 46.8 millones en tres días",
      cuerpo: "HBO dijo el lunes que el primer capítulo de la serie sumó 46.8 millones de espectadores en el mundo entre to’ sus plataformas, en sus primeros tres días. El segundo llegó a 43.1 millones. La compañía también habla de un récord de suscripciones en 24 horas, aunque no dio esa cifra. Desde el 3 de enero sale los domingos a las 8:00 p. m. del Este, 9:00 de la noche aquí, hasta el 7 de febrero.",
      cifras: [
        { v: "46.8 M", t: "de espectadores en el mundo vieron el primer capítulo en tres días, según HBO" },
        { v: "43.1 M", t: "vieron el segundo, también en tres días" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El número lo publica la misma casa, así que cógelo como lo que es. Lo útil es el calendario: seis domingos de conversación fija en enero y febrero, con su lunes de memes incluido.",
      fuentes: [{ nombre: "Variety", url: "https://variety.com/2026/tv/news/david-ellison-harry-potter-record-breaking-hbo-premiere-1236985405/" }]
    },

    {
      id: "bromasmarcas", dep: "creatividad", peso: "principal",
      etiquetas: ["Humor", "Instagram", "LATAM"],
      titular: "Un encendedor con GPS, una tienda flotante y un helado de pollo: las bromas de Inocentes que funcionaron cambiaron una sola cosa",
      corto: "Bromas de marca: cambia una sola cosa",
      cuerpo: "Merca2.0 repasó cuatro bromas de marcas latinoamericanas en Instagram. BIC Argentina presentó el Maxi Tag, un encendedor con GPS pa’ que nadie se quede con el tuyo. La cadena peruana Tambo anunció una tienda flotando en el mar y preguntó en qué playa abrirla. Braedt mostró un panetón con jamón, queso y chorizo, y Roky’s, un helado de pollo a la brasa. Las cuatro cogieron algo conocido y le cambiaron una pieza: una función, un lugar o un sabor.",
      cifras: [
        { v: "4", t: "bromas de marca analizadas, una de Argentina y tres de Perú" },
        { v: "1", t: "sola pieza cambió cada una, y por eso se entienden en segundos" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La fórmula sirve to’ el año. Tambo y Roky’s, además, le dieron al público algo que decidir: la playa, o si el helado va en cono o en paleta. Eso da más conversación que un «¿qué te parece?».",
      hacer: "Ejercicio de 20 minutos: escribe diez versiones imposibles del producto de un cliente, cambiando una sola cosa. Guarda las dos mejores.",
      fuentes: [{ nombre: "Merca2.0", url: "https://www.merca20.com/bromas-de-marcas-dia-inocentes-bic-tambo/" }]
    },
    {
      id: "logotren", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Logos", "Identidad", "Diseño"],
      titular: "El mejor logo de 2026, según Creative Bloq, llevaba años pintado en el lado de un vagón de tren",
      corto: "El logo del año estaba en un vagón",
      cuerpo: "Creative Bloq escogió el de The Train Factory, un espacio de comida, bebida y cultura en una antigua fábrica de locomotoras de Helsinki. Lo hizo hasan & partners. El símbolo ya existía: marcaba en los vagones por dónde se podían levantar sin peligro pa’ darles mantenimiento, y resulta que parece una T. La letra también sale de un rótulo pintado en los trenes. El medio admite que su escogencia es «totalmente subjetiva».",
      tocaTitulo: "¿Y eso qué?",
      toca: "El diseñador no salió a inventar, salió a buscar. Un ingenio, una imprenta o un colmado de tres generaciones en RD seguro tiene marcas así en una pared, en una máquina o en un saco.",
      hacer: "Pídele a un cliente con historia fotos viejas, sellos, rótulos y empaques antes de abrir Illustrator.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/the-best-logo-of-2026-shows-the-enduring-power-of-minimalist-design" }]
    },

    {
      id: "coreaia", dep: "planning", peso: "principal",
      etiquetas: ["Consumidor", "IA", "Estudio"],
      titular: "¿Consejo o anuncio? En Corea del Sur, 56.8 % de los encuestados no sabe distinguirlo cuando la IA recomienda un producto",
      corto: "IA: 56.8 % no distingue consejo de anuncio",
      cuerpo: "La Comisión de Comercio Justo de Corea del Sur publicó hoy un informe de 149 páginas sobre los servicios de IA. Encuestó a unas 500 personas adultas entre septiembre y noviembre. Solo 17.6 % dice que puede separar una recomendación objetiva de una con publicidad, y 38.8 % ni sabía que la IA puede recomendar productos en los que tiene un interés económico. Es lo que la gente dice de sí misma: no le enseñaron anuncios pa’ probarlo. El informe no trae reglas nuevas.",
      cifras: [
        { v: "56.8 %", t: "no distingue una recomendación objetiva de la IA de una con publicidad" },
        { v: "47.6 %", t: "usa la IA pa’ buscar productos o comparar precios" },
        { v: "17.2 %", t: "ya la usó pa’ pagar, reservar o comprar" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Casi la mitad ya compara productos ahí, pero la confianza está floja. No hay datos dominicanos en el informe, así que úsalo como pista y no como retrato de tu consumidor.",
      hacer: "Pregúntales a diez clientes de una marca si usan IA pa’ comparar precios y si notarían un anuncio en la respuesta. Llévalo al plan de enero.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/advice-or-an-ad-when-ai-recommends-57-of-koreans-surveyed-cant-tell/" }]
    },
    {
      id: "independientes", dep: "planning", peso: "secundaria",
      etiquetas: ["Agencias", "Pitches", "2027"],
      titular: "Con la tecnología ya pareja, las agencias independientes se venden por la gente que de verdad va a la reunión",
      corto: "Indies: la carta es la gente de la mesa",
      cuerpo: "Digiday preguntó cómo compiten las independientes con los grandes grupos en 2027, si ya to’ el mundo ofrece planificación con agentes, medición y retail media. Las respuestas: rapidez, planes bien locales y equipos senior que siguen ahí después del pitch. Libby Morgan, de Novus Media, dice que su terreno es lo rural, lo local y lo regional. Y hay un aviso: con el crecimiento de la inversión más lento en 2027, algunas podrían terminar quitándose clientes entre ellas.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Aquí la mayoría compite justo con eso: conocer el mercado y coger el teléfono. El problema es que casi nadie lo pone en la propuesta con ejemplos.",
      hacer: "Agrégale a tu próxima propuesta una lámina con nombre, cargo y horas al mes de cada persona que va a trabajar la cuenta.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/with-tech-as-an-equalizer-how-do-independent-agencies-compete-with-holdcos-today/" }]
    },

    {
      id: "shutterstock", dep: "data", peso: "principal",
      etiquetas: ["Regulación", "Suscripciones", "Nueva York"],
      titular: "«Imágenes gratis», decía el anuncio; el plan de un año estaba en la letra gris: Shutterstock paga US$600,000 en Nueva York",
      corto: "La prueba gratis le cuesta US$600,000",
      cuerpo: "La fiscal general de Nueva York, Letitia James, anunció el acuerdo el 23 de diciembre. Según la investigación, anuncios que prometían imágenes gratis llevaban a una prueba que después se volvía un plan anual de US$29 al mes, con penalidad por salirse antes. Shutterstock ni admite ni niega los hallazgos. Ahora debe mostrar precio, plazo y cargo de salida al lado de la oferta, avisar entre 7 y 10 días antes de cobrar la prueba y dejar cancelar tan fácil como se entra. Las casillas ya marcadas no valen como permiso.",
      cifras: [
        { v: "US$600,000", t: "le paga Shutterstock al estado de Nueva York" },
        { v: "7–10 días", t: "antes de cobrar tiene que avisar que se acaba la prueba" },
        { v: "US$35 M", t: "o más tiene el fondo federal aparte, que es el que devuelve dinero a los clientes" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de data?",
      toca: "La conversión que sale de una casilla ya marcada infla el reporte y después se cobra en quejas. El acuerdo es de Nueva York, pero la lista de requisitos sirve pa’ revisar cualquier prueba gratis en RD.",
      hacer: "Haz tú mismo el registro y la cancelación de una suscripción de un cliente. Anota los clics de entrada y los de salida, y llévale la diferencia.",
      fuentes: [
        { nombre: "Fiscalía de Nueva York", url: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-600000-shutterstock-deceiving-new-yorkers" },
        { nombre: "PPC Land", url: "https://ppc.land/free-images-29-a-month-new-york-makes-shutterstock-pay-600-000/" }
      ]
    },
    {
      id: "afiliadosjapon", dep: "data", peso: "secundaria",
      etiquetas: ["Afiliados", "Japón", "Cumplimiento"],
      titular: "«Eso lo escribió el afiliado» no le sirvió de excusa: Japón le cobra 36.79 millones de yenes a una marca de suplementos",
      corto: "La marca paga por lo que dice el afiliado",
      cuerpo: "La Agencia de Asuntos del Consumidor de Japón sancionó el 25 de diciembre a Twin Garden, que vende el suplemento B.B.B. Tres sitios de afiliados decían en 2022 que se podía rebajar sin hacer ejercicio. La empresa alegó que no conocía bien esos textos. La agencia respondió que, si dejas el contenido en manos de la red o del afiliado, igual estás decidiendo lo que se dice. La multa es 3 % de las ventas de 287 días, aunque los anuncios corrieron en un tramo de 106.",
      cifras: [
        { v: "¥36.79 M", t: "tiene que pagar la empresa, a más tardar el 26 de julio de 2027" },
        { v: "3", t: "sitios de afiliados publicaron las promesas; ninguna estaba en las páginas de la marca" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es ley japonesa, pero el razonamiento le queda a cualquiera que trabaje con afiliados o creadores a comisión: quien paga por la venta debería saber qué se prometió.",
      hacer: "Pide capturas de lo que publican tus tres afiliados o creadores que más venden y marca toda promesa de salud, dinero o resultados.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/twin-garden-let-affiliates-write-its-diet-ads-japan-billed-it-y-36-79m/" }]
    },

    {
      id: "videoscortos", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Instagram", "YouTube Shorts"],
      titular: "TikTok saca seis veces las vistas de Shorts, pero a la hora de compartir, Instagram le pasa por el lado",
      corto: "TikTok da vistas; Instagram, compartidos",
      cuerpo: "Metricool comparó 6,177,375 videos de 375,462 cuentas, según cuenta Merca2.0. En promedio, un video logra 32,895 vistas en TikTok, 23,074 en Instagram y 5,321 en YouTube Shorts. Pero Instagram tiene la mejor tasa de interacción: 4.30 %, contra 3.67 % de TikTok y 1.85 % de Shorts. Y en cuentas de 10,000 a 100,000 seguidores, cada post de Instagram se comparte unas 235 veces, frente a 80 en TikTok.",
      cifras: [
        { v: "32,895", t: "vistas promedio por video en TikTok, contra 5,321 en Shorts" },
        { v: "4.30 %", t: "de interacción en Instagram, la más alta de las tres" },
        { v: "2,429", t: "vistas por video logra en TikTok una cuenta de hasta 2,000 seguidores" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Subir el mismo video a las tres y compararlas solo por vistas es medir mal. Son promedios mundiales y las cuentas gigantes los jalan pa’ arriba, así que mira el tramo que se parece al de tu cliente.",
      hacer: "Ponle a cada red una sola meta en el calendario de enero: vistas en TikTok, compartidos en Instagram. Y saca tu propio promedio de diciembre.",
      fuentes: [{ nombre: "Merca2.0", url: "https://www.merca20.com/tiktok-garners-up-to-518-more-views-than-youtube-shorts-a-metricool-study-reveals/" }]
    },
    {
      id: "reglasx", dep: "content", peso: "secundaria",
      etiquetas: ["X", "Términos", "IA"],
      titular: "Desde el viernes, en X tú respondes por lo que publicas, aunque lo haya hecho la IA o lo suba una herramienta",
      corto: "X: el que publica, responde",
      cuerpo: "X cambia sus condiciones en dos tandas: el 1 de enero lo de contenido y el 17 lo de pleitos legales. El texto dice que cada usuario responde por lo que publica, crea o usa, por el contenido que enlaza y por lo que hagan las funciones automáticas o la IA en su nombre. En algunos casos habrá que avisar por escrito y esperar 60 días de negociación antes de reclamarle a la compañía. Seguir usando la red cuenta como aceptar.",
      cifras: [
        { v: "1 ene", t: "arrancan las reglas sobre lo que se publica" },
        { v: "17 ene", t: "arrancan las de disputas legales" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Si la agencia maneja la cuenta, conviene que el contrato diga quién aprueba y quién responde. Más todavía si hay un bot contestando o piezas hechas con IA.",
      hacer: "Haz la lista de herramientas y personas que pueden publicar en X por tus clientes y quítale el acceso a lo que ya no se usa.",
      fuentes: [
        { nombre: "Euronews", url: "https://euronews.com/2026/12/22/x-tightens-terms-of-use-from-january-2027-boosting-user-liability-and-reshaping-legal-reco" },
        { nombre: "N Digital", url: "https://n.com.do/2026/12/28/x-responsabilizara-legalmente-a-sus-usuarios-por-los-contenidos-que-publiquen-desde-2027/" }
      ]
    },

    {
      id: "isr2027", dep: "rd", peso: "principal", para: ["planning", "content", "creatividad"],
      etiquetas: ["Consumo", "Impuestos", "Enero"], fecha: "29 dic 2026",
      titular: "Un chin más en el bolsillo: desde enero, el salario exento del impuesto sobre la renta sube a RD$40,000",
      corto: "El salario exento del ISR sube a RD$40,000",
      cuerpo: "La Ley 30-26 lleva el mínimo exento de RD$34,685 a RD$40,000 al mes, el primer cambio desde 2017. Con una renta gravable de RD$50,000 mensuales, el impuesto baja de unos RD$2,297 a RD$1,500, según Diario Libre. No compensa to’ lo que subieron los precios: ajustado por la inflación acumulada, el mínimo andaría por RD$54,700. La ley también crea una tasa de 27 % pa’ lo que pase de RD$4.8 millones al año.",
      cifras: [
        { v: "RD$40,000", t: "al mes quedan exentos desde enero; antes eran RD$34,685" },
        { v: "RD$9,567", t: "al año se ahorra, más o menos, quien tiene RD$50,000 mensuales de renta gravable" },
        { v: "RD$50,504", t: "costaba la canasta familiar en noviembre, según el Banco Central" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Son como RD$800 al mes en ese ejemplo: ayudan, pero no cambian la vida. Quien lo venda como «más dinero pa’ gastar» va a sonar desconectado. Quien ayude a ordenar la cuesta de enero, no.",
      hacer: "Propónle a un banco, cooperativa o supermercado una pieza corta que explique el cambio con un ejemplo en pesos, revisada por su contador.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/29/salario-exento-del-isr-subira-a-rd40000-en-enero-de-2027/3760995" },
        { nombre: "Listín Diario", url: "https://listindiario.com/economia/20261229/ingresos-rd-40-000-quedaran-exentos-pago-isr_935307.html" }
      ]
    },
    {
      id: "santiago31", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Año Nuevo", "Santiago", "Eventos"], fecha: "31 dic 2026",
      titular: "Ahora sí: Santiago tiene concierto del 31 en el Monumento, con más de 16 artistas y transmisión por TV",
      corto: "Santiago recibe el 2027 en el Monumento",
      cuerpo: "Ayer dijimos que Santiago no tenía fiesta pública anunciada al 26 de diciembre. Ya la tiene: el jueves 31, desde las 8:00 p. m., en la Explanada Monumental. Están anunciados Omega, Miriam Cruz, Fefita La Grande, Chimbala, Kinito Méndez, Ala Jaza y otros, con fuegos artificiales a medianoche. Lo produce Luis Medrano y lo transmitirán Teleuniverso, Canal 25, Megavisión, Teleunión y Luna TV, entre otros, además de plataformas digitales.",
      cifras: [
        { v: "16+", t: "artistas de merengue, típico y urbano" },
        { v: "5", t: "canales mencionados pa’ la transmisión, entre otros medios" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es la noche en que el Cibao mira la misma tarima, en persona y por la tele. Si tu cliente vende en Santiago, el mensaje del 31 no tiene que hablar solo del Malecón.",
      hacer: "Agrega a Santiago en el post de servicio del 31: hora, lugar y cómo volver a casa sin guiar bebido.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/28/artistas-de-musica-dominicana-en-concierto-santiago-2027/3760100" }]
    },
    {
      id: "cruceros95", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Cruceros", "Puerto Plata"], fecha: "19–25 dic 2026",
      titular: "En la semana de Navidad pasaron casi 95,000 personas por los puertos, y Puerto Plata se llevó seis de cada diez",
      corto: "Casi 95,000 pasajeros por los puertos",
      cuerpo: "La Autoridad Portuaria contó 94,899 pasajeros en 29 arribos entre el 19 y el 25 de diciembre: 26 cruceros y tres viajes de cabotaje. Taíno Bay y Amber Cove, las dos de Puerto Plata, sumaron 60,461. La Romana recibió 16,550; Cabo Rojo, en Pedernales, 6,608; y Sans Souci, en la capital, 3,463. El país va camino a pasar por primera vez de tres millones de cruceristas en un año.",
      cifras: [
        { v: "94,899", t: "pasajeros en siete días" },
        { v: "63.7 %", t: "entró por las dos terminales de Puerto Plata" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El crucerista tiene horas, no días. Le sirve un anuncio cerca del muelle, en su idioma y con la distancia clara. Si tu cliente vende experiencias en el norte, ahí está el volumen.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/29/cruceristas-en-navidad/3760832" },
        { nombre: "elDinero", url: "https://eldinero.com.do/393033/rd-recibe-mas-de-94-mil-cruceristas-durante-navidad/" }
      ]
    },
    {
      id: "carreras", dep: "rd", peso: "secundaria", para: ["planning", "creatividad", "content"],
      etiquetas: ["Talento", "Universidad", "Industria"], fecha: "28 dic 2026",
      titular: "Hay menos relevo en las aulas: Comunicación Social perdió 61 % de sus estudiantes desde 2010, y Publicidad, 48 %",
      corto: "Comunicación y Publicidad pierden alumnos",
      cuerpo: "Revista Mercado cruzó los informes del Mescyt. Comunicación Social pasó de 8,625 estudiantes en 2010 a 3,363 en 2024, y Publicidad, de 7,149 a 3,705. En ese tiempo la matrícula total del país subió 18 %. Otras áreas vecinas crecieron: Cine fue de 420 a 1,121 alumnos, y Fotografía y medios audiovisuales, contadas en dos líneas, llegaron a 2,281.",
      cifras: [
        { v: "−61 %", t: "estudiantes de Comunicación Social entre 2010 y 2024" },
        { v: "−48 %", t: "estudiantes de Publicidad en el mismo período" },
        { v: "+18 %", t: "creció la matrícula total" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Ese es el banco de pasantes de to’ las agencias. Los datos no dicen por qué se fueron, pero sí por dónde anda el interés: cámara, cine y tecnología.",
      hacer: "Escríbele esta semana a una escuela de cine o de audiovisuales y ofrécele dos pasantías con fecha pa’ el primer trimestre.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/actualidad/carreras-que-mas-alumnos-han-perdido-en-rd-2010-2024/" }]
    },
    {
      id: "steffany", dep: "rd", peso: "secundaria", para: ["content", "creatividad", "medios"],
      etiquetas: ["Merengue", "Radio", "Talento"], fecha: "28 dic 2026",
      titular: "¡Wepa! Steffany Constanza puso dos merengues en el uno y el dos de la radio de Guatemala, por encima de Karol G",
      corto: "Dos merengues dominicanos mandan en Guatemala",
      cuerpo: "«Qué Barbarazo» fue el tema más sonado del año en Guatemala, con 50.61 millones de impresiones radiales, y «El Cigarrillo» quedó segundo, con 43.54 millones, según el Top 100 de Monitor Latino de enero a noviembre que cita Listín Diario. Detrás quedó «Coleccionando Heridas», de Karol G y Marco Antonio Solís. En YouTube, su canal sumó 2.1 millones de vistas en el año y tiene 81,400 suscriptores.",
      cifras: [
        { v: "94.15 M", t: "de impresiones radiales suman las dos canciones en Guatemala" },
        { v: "2.1 M", t: "de vistas en YouTube en el año, 32 % más" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Mira el contraste: gigante en la radio de otro país y todavía mediana en YouTube. El que escoge talento solo por seguidores se la pierde.",
      hacer: "Si un cliente tiene mercado en Centroamérica, incluye merengue en la propuesta y lleva este dato.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/musica/20261228/steffany-constanza-cierra-mejor-ano-carrera-musical_935340.html" }]
    },
    {
      id: "prousuario", dep: "rd", peso: "secundaria", para: ["data", "content"],
      etiquetas: ["Banca", "Fraude", "Consumidor"], fecha: "28 dic 2026",
      titular: "La Superintendencia de Bancos ordenó devolver RD$144 millones, y el reclamo más común es «yo no hice esa compra»",
      corto: "Bancos: RD$144 millones devueltos",
      cuerpo: "Entre enero y noviembre, ProUsuario evaluó 6,627 reclamaciones de clientes que ya habían agotado el proceso con su entidad. Los consumos no reconocidos fueron 27 % de los casos; las transferencias no reconocidas a terceros, 15 %; y las transferencias hechas por error, 9 %. Desde agosto de 2020, la devolución ordenada pasa de RD$852.4 millones.",
      cifras: [
        { v: "27 %", t: "de los casos son consumos no reconocidos" },
        { v: "RD$144 M", t: "ordenados a devolver entre enero y noviembre" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Con las compras de fin de año llegan los estados de cuenta raros en enero. Pa’ un banco o una fintech, enseñar a revisar y a reclamar es contenido útil y con demanda.",
      hacer: "Prepara un guion de 30 segundos: qué hacer en los primeros diez minutos si ves un consumo que no es tuyo.",
      fuentes: [{ nombre: "elDinero", url: "https://eldinero.com.do/393008/sb-dispone-la-devolucion-de-rd144-millones-a-usuarios-financieros-entre-enero-y-noviembre-de-2026/" }]
    },
    {
      id: "videosfalsos", dep: "rd", peso: "secundaria", para: ["content", "data"],
      etiquetas: ["Desinformación", "Redes", "Verificación"], fecha: "28 dic 2026",
      titular: "Antes de reenviarlo, míralo dos veces: Revista Mercado rastreó 10 videos falsos sobre Cuba, y siete eran reales, pero de otro lugar",
      corto: "10 videos falsos sobre Cuba, rastreados",
      cuerpo: "El ataque de Estados Unidos en La Habana sí ocurrió, pero muchas de las imágenes que circulan no son de ahí. La revista juntó verificaciones de varios medios: siete videos son grabaciones reales de otros sitios, como Israel, Serbia y México; dos están hechos con IA y uno sale de un simulador. Uno de misiles, que en realidad es de 2024 en Israel, tenía más de 905,000 visualizaciones en X.",
      cifras: [
        { v: "7 de 10", t: "eran videos reales sacados de otro lugar" },
        { v: "2 de 10", t: "estaban hechos con inteligencia artificial" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La IA no es el único peligro: lo más común fue un video viejo con un texto nuevo. Una cuenta de marca o un medio que lo comparta se quema igual.",
      hacer: "Pon una regla en el equipo: ningún video de noticias se publica ni se comenta sin saber quién lo grabó, dónde y cuándo.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/videos-falsos-ataque-a-cuba-de-donde-salieron/" }]
    },
    {
      id: "ahorrojoven", dep: "rd", peso: "secundaria", para: ["planning", "content"],
      etiquetas: ["Gen Z", "Finanzas", "Año Nuevo"], fecha: "29 dic 2026",
      titular: "Los universitarios sí ahorran, pero sin saber pa’ qué: lo que encontró un economista al estudiar a 300 jóvenes",
      corto: "Los jóvenes ahorran, pero sin meta",
      cuerpo: "El economista Natanael Cordones analizó a 300 estudiantes universitarios de 18 a 24 años. El 87.3 % tiene ahorros, aunque 69.3 % nunca recibió educación financiera formal y 39.3 % no tiene ingresos propios. A ese ahorro lo llama débil, porque no lleva un objetivo claro. Entre los culpables señala el gustico de hoy por encima del plan de mañana, y los gastos chiquitos en delivery y aplicaciones.",
      cifras: [
        { v: "87.3 %", t: "de los 300 estudiantes tiene ahorros" },
        { v: "69.3 %", t: "no ha recibido educación financiera formal" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "«Ahorra» ya lo saben. Lo que falta es el pa’ qué: un viaje, un curso, el inicial de un carro. Son 300 estudiantes, no el país entero, pero el insight da pa’ una campaña de enero.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/finanzas/2026/12/29/natanael-cordones-explica-por-que-a-los-jovenes-les-cuesta-ahorrar/3760632" }]
    }
  ],

  pizarra: ["logoshopping", "bromasmarcas", "coreaia", "shutterstock", "videoscortos", "isr2027"],

  frases: [
    { dep: "data", texto: "El anuncio decía «imágenes gratis» y el plan de un año estaba en letra gris. Salió en US$600,000.", uso: "pa’ pedir que la oferta diga el precio completo" },
    { dep: "planning", texto: "En Corea del Sur, 56.8 % de los encuestados no distingue un consejo de la IA de un anuncio.", uso: "pa’ conversaciones de publicidad en asistentes de IA" },
    { dep: "content", texto: "TikTok promedia 32,895 vistas por video, pero la mejor interacción la tiene Instagram: 4.30 %.", uso: "pa’ ponerle una meta distinta a cada red" },
    { dep: "rd", texto: "Publicidad tenía 7,149 estudiantes en 2010 y 3,705 en 2024.", uso: "pa’ defender un programa de pasantías" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El logo por campaña en Shopping" },
      { id: "creatividad", texto: "Las bromas que cambian una sola cosa" },
      { id: "planning", texto: "¿Consejo o anuncio en la IA?" },
      { id: "data", texto: "La prueba gratis de US$600,000" },
      { id: "content", texto: "TikTok, Instagram y Shorts, comparados" },
      { id: "rd", texto: "Zoom a RD: el ISR y los RD$40,000" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "potterrecord", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "ahorrojoven", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Mes de propósitos: 87.3 % de los 300 universitarios estudiados ya ahorra, pero sin un objetivo claro. En tu campaña de enero, ponle nombre a la meta."
    },
    data: {
      tipo: "secreto", nota: "shutterstock", titulo: "Destapa el expediente",
      texto: "Shutterstock le paga [[US$600,000]] a Nueva York y ahora tiene que avisar entre [[7 y 10 días]] antes de que una prueba gratis empiece a cobrarse."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "isr2027", titulo: "La pregunta del patio",
      p: "Desde enero de 2027, ¿hasta cuánto puedes ganar al mes sin pagar impuesto sobre la renta?",
      opciones: ["RD$34,685", "RD$40,000", "RD$54,700"], correcta: 1,
      explicacion: "Sube de RD$34,685 a RD$40,000. Los RD$54,700 son lo que daría si se hubiera ajustado por la inflación acumulada desde 2017."
    }
  }
};
