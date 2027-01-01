/*
  El Pulso Publicitario · edición N.º 1 · 1 de enero de 2027
  Estructura y campos: ver contenido/ediciones/2026-09-11.js
*/
window.EDICION = {
  numero: 1,
  fechaISO: "2027-01-01",
  fecha: "Viernes 1 de enero 2027",
  fechaCorta: "1 ene 2027",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "El año nuevo cambió unas cuantas reglas: revisa hoy a dónde manda tu anuncio, cómo te lo cuentan y en qué emisora suena.",
    largo: "¡Feliz 2027! El año arrancó moviendo cosas de sitio. ChatGPT no acepta anuncios que lleven a Instagram, Amazon empieza hoy a contar sus display cuando de verdad salen en pantalla y Carolina del Sur estrena una ley que le quita a las plataformas la publicidad personalizada pa’ menores de 16. En el patio, El Mañanero se muda a Fidelity el 11 de enero y La Bakana le pone competencia desde el lunes. Nada de eso pide una estrategia nueva: pide revisar la que ya tienes. Coge un cliente, abre su plan de enero y confirma tres cosas: el destino del anuncio, la forma de medirlo y el horario donde suena.",
    corto: "Abre el plan de enero de un cliente y confirma tres cosas: a dónde lleva el anuncio, cómo se mide y dónde suena.",
    porDep: {
      medios: "Si un número baja en enero, mira primero si cambió la regla pa’ contarlo. Después hablamos de la campaña.",
      creatividad: "Busca el objeto que la gente ya tiene en la mano. Un vaso puede durar más que una valla.",
      planning: "Antes de montarte en los propósitos de Año Nuevo, acuérdate de que mucha gente no se hizo ninguno.",
      data: "Guarda el resultado de la verificación, no la foto del documento. Lo que no tienes no se te puede escapar.",
      content: "Con las tendencias de enero, llega temprano o llega con algo tuyo. Las del cambio de año se ponen viejas rápido.",
      rd: "La gente sigue voces, colmados y loterías. Mira lo que hace to’ los días antes de inventarle un hábito nuevo."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "ChatGPT Ads no acepta enlaces a Instagram ni a chats · Amazon cuenta desde hoy el display de su tienda cuando sale en pantalla" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Planet Fitness arranca el año burlándose de los anuncios de gimnasio · Una emisora australiana puso su frecuencia en los vasos del bar" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "La mitad de EE. UU. no se hizo propósitos pa’l 2027 · Las agencias chiquitas le entregan la operación a los agentes de IA" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Carolina del Sur estrena hoy su ley de redes pa’ menores de 16 · Filipinas: el carné del descuento no es pa’ hacer mercadeo" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Predicciones y el gimnasio lleno: lo que suena en TikTok en enero · Mark Rober les enseñó a los editores de Netflix a cortar como en YouTube" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El Mañanero se muda a Fidelity y La Bakana responde · Lo que más buscamos en Google en 2026 · Los refrescos en el colmado · La retención por pautar en línea · 23 rodajes internacionales · Seis de cada diez empleos nuevos son informales · Los libros más vendidos" }
  },

  notas: [
    {
      id: "chatgptinstagram", dep: "medios", peso: "principal",
      etiquetas: ["ChatGPT Ads", "OpenAI", "Políticas"],
      titular: "¿Tu cliente solo tiene Instagram? Entonces no puede anunciarse en ChatGPT: OpenAI prohibió esos enlaces",
      corto: "ChatGPT Ads no acepta enlaces a Instagram",
      cuerpo: "OpenAI actualizó en diciembre las políticas de ChatGPT Ads. Ahora el anuncio no puede llevar a Instagram ni directo a un chat o grupo de mensajería, y tampoco vale esconderlo con un enlace que redirija pa’llá. Lo que sí se permite es una página propia, que se pueda revisar y que diga con claridad qué negocio es y qué vende. Ahí adentro puede ir el botón de mensajes como forma de contacto.",
      cifras: [
        { v: "0 enlaces", t: "a Instagram o directos a un chat acepta OpenAI como destino del anuncio" },
        { v: "v1.8", t: "es la versión de la política que trae el cambio, de diciembre de 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Aquí hay muchísimo negocio cuya página web es un perfil de Instagram y un WhatsApp. Pa’ ese cliente, el canal nuevo está cerrado hasta que tenga aunque sea una página sencilla. Y eso hay que saberlo antes de ponerlo en la propuesta, no después.",
      hacer: "Haz la lista de clientes que solo tienen Instagram o WhatsApp, y cotízales una página de una sola pantalla con botón de mensajes.",
      fuentes: [
        { nombre: "OpenAI (políticas de anuncios)", url: "https://openai.com/policies/ad-policies/" },
        { nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/openai-prohibits-instagram-urls-chatgpt-ads-42876.html" }
      ]
    },
    {
      id: "amazonpantalla", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Impresiones", "Medición"],
      titular: "Llegó el día: Amazon cuenta desde hoy el display de su tienda cuando sale en pantalla, y el clic que llega antes de tiempo no se cobra",
      corto: "Amazon ya cuenta el display en pantalla",
      cuerpo: "El cambio se había avisado en noviembre, y ayer Amazon publicó la letra chiquita. En su tienda, la impresión de display vale cuando la mitad del anuncio está a la vista por «una fracción de segundo»; en los formatos grandes de escritorio basta con 30 %. Fuera de la tienda, como en IMDb, se sigue contando igual que antes. En Sponsored Products, si alguien da clic antes de que la impresión sea válida, en ciertos espacios ese clic sale del reporte y de la factura. Amazon no dice en cuáles ni cuántos son.",
      cifras: [
        { v: "50 %", t: "del anuncio tiene que estar a la vista; 30 % en los grandes de escritorio" },
        { v: "−63 %", t: "en promedio bajarían las impresiones de display en la tienda, según el aviso de noviembre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El reporte de enero va a salir más flaco sin que la campaña haya empeorado. Con menos impresiones en la cuenta, el CTR y el CPM también se mueven, y compararlos con diciembre es comparar peras con aguacates.",
      hacer: "Ponle una raya al 1 de enero en cada tablero de Amazon y mándale hoy al cliente dos líneas explicando por qué baja el número.",
      fuentes: [
        { nombre: "PPC Land (impresiones)", url: "https://ppc.land/amazon-wont-count-a-display-ad-on-its-store-until-half-is-on-screen/" },
        { nombre: "PPC Land (clics)", url: "https://ppc.land/some-clicks-on-amazon-ads-come-too-early-to-count-nobody-pays-for-them/" }
      ]
    },

    {
      id: "planetfitness", dep: "creatividad", peso: "principal",
      etiquetas: ["Campañas", "Humor", "Año Nuevo"],
      titular: "Planet Fitness arranca el año relajando a los gimnasios, a su protagonista y hasta a la agencia que hace el anuncio",
      corto: "Planet Fitness se ríe de sus propios anuncios",
      cuerpo: "«You’re Already Ready» la protagoniza Ben Marshall, de «Saturday Night Live», que también coescribió los anuncios. En la pieza larga, de tres minutos y medio, se reúne con una agencia que le propone ideas cada vez más humillantes. En los cortos, él mismo se para a preguntar qué quisieron decir con eso de «hasta yo». La hizo Giant Spoon pa’ la gente que quiere moverse y no se siente «de gimnasio». Le hacía falta: su campaña de Año Nuevo de 2026 salió mal y golpeó la acción.",
      cifras: [
        { v: "3.5 minutos", t: "dura la pieza larga, hecha como un sketch de comedia" },
        { v: "12.ª vez", t: "que la marca patrocina el especial de fin de año de ABC" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "En enero casi to’s los gimnasios enseñan el mismo abdomen. Esta marca le habla al que le da vergüenza entrar, y usa el chiste pa’ bajarle la presión. El relajo cae sobre la publicidad, nunca sobre el cliente.",
      hacer: "Escribe la reunión más ridícula que podría tener tu cliente con su agencia. De ahí saca un guion de 30 segundos pa’ enero.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/planet-fitness-enlists-snl-talent-for-new-years-ads-highlighting-humor/886677/" }]
    },
    {
      id: "vasosradio", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Radio", "Objetos", "Bien público"],
      titular: "Nadie se sabía la frecuencia de la emisora, así que la pusieron en los vasos del bar",
      corto: "La frecuencia de la radio, en el vaso",
      cuerpo: "La radio pública australiana ABC da los avisos cuando hay incendios, inundaciones y ciclones, pero 86 % de la gente no conoce su frecuencia local. La agencia Howatson+Company la imprimió en vasos y portavasos de bares de pueblo, cada uno con el número de su zona. Salió a principios de diciembre, y ayer Campaign Brief la destacó: cuatro de seis creativos invitados la escogieron como el mejor trabajo ajeno del mes.",
      cifras: [
        { v: "86 %", t: "de los australianos no sabe la frecuencia de su emisora local de la ABC" },
        { v: "4 de 6", t: "creativos la escogieron en la selección de enero de Campaign Brief" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Cuando se va la luz y se cae la señal, el radio de pilas vuelve a mandar. Eso aquí lo entendemos en cada temporada ciclónica. Y el vaso se queda dando vueltas mucho después de que la pauta se acaba.",
      hacer: "Escoge un dato que la gente necesita y nunca se aprende de tu cliente. Busca el objeto de to’ los días donde debería estar escrito.",
      fuentes: [
        { nombre: "Campaign Brief (selección de enero)", url: "https://campaignbrief.com/campaign-brief-creative-circle-whats-hot-in-january-2027/" },
        { nombre: "Campaign Brief (la campaña)", url: "https://campaignbrief.com/abc-local-radio-takes-a-potentially-life-saving-message-to-the-local-pub-via-howatsoncompany/" }
      ]
    },

    {
      id: "propositos", dep: "planning", peso: "principal",
      etiquetas: ["Consumidor", "Enero", "Encuesta"],
      titular: "«Año nuevo, vida nueva», pero no pa’ to’ el mundo: la mitad de los estadounidenses no piensa hacerse propósitos",
      corto: "La mitad de EE. UU. no se hizo propósitos",
      cuerpo: "YouGov les preguntó a 1,071 adultos entre el 16 y el 18 de diciembre: 51 % no va a hacer propósitos pa’l 2027, 30 % sí y 18 % no está seguro. Ojo con el dato que más circula: ese 43 % que quiere hacer más ejercicio sale solo de los que se animan o dudan, no del país entero. La edad también pesa: los menores de 45 quieren ganar más dinero (37 % contra 22 % de los mayores), y los de 45 en adelante, rebajar (42 % contra 24 %).",
      cifras: [
        { v: "51 %", t: "de los estadounidenses no planea hacerse propósitos" },
        { v: "43 %", t: "de los que sí o no saben quiere hacer más ejercicio" },
        { v: "37 % vs. 22 %", t: "menores de 45 y mayores que se proponen ganar más dinero" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "La encuesta es de allá, pero la trampa es de aquí también: citar el porcentaje sin decir de quiénes. Y deja una oportunidad: casi to’ el mundo le habla en enero al que se propuso algo, y muy pocos al que no.",
      hacer: "Divide la campaña de enero en dos mensajes, uno pa’l que tiene una meta y otro pa’l que no cree en eso. Mide cuál responde mejor.",
      fuentes: [{ nombre: "YouGov", url: "https://yougov.com/en-us/articles/56233-what-are-americans-new-years-resolutions-for-2027" }]
    },
    {
      id: "agenciaagentes", dep: "planning", peso: "secundaria",
      etiquetas: ["Agencias", "Agentes de IA", "Negocio"],
      titular: "Una «agencia en una caja» por US$99 al mes: las independientes chiquitas le entregan la operación a los agentes de IA",
      corto: "Agencias chiquitas operadas por agentes de IA",
      cuerpo: "Digiday cuenta varios casos. David Shih, exdirector creativo, vende por suscripción una herramienta con dos agentes, uno entrenado con su experiencia, y dice que tiene tres clientes. Butler/Till espera mover con agentes 20 % del dinero de medios de sus clientes este año. Pero la confianza tiene límite: en una encuesta de Nexxen a 250 mercadólogos, 99 % de los que usan agentes pide que una persona apruebe la compra antes de salir. Y hay un riesgo claro: si se cae el proveedor de IA, se cae la agencia.",
      cifras: [
        { v: "99 %", t: "exige aprobación humana antes de que salga una compra hecha por un agente" },
        { v: "4 de 10", t: "esperan que los agentes decidan la inversión solos en dos años" },
        { v: "US$99", t: "al mes cuesta Pocket, la «agencia en una caja»" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El cliente pequeño que no podía pagar una agencia ahora tiene opciones baratas. Con ese no se compite por horas, se compite por criterio: saber qué no hacer, conocer el patio y responder cuando algo sale mal.",
      hacer: "Escribe en una página qué parte de tu servicio haría un agente y qué parte no. Úsala pa’ revisar tus tarifas de enero.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/why-indie-agencies-are-handing-over-their-operation-to-ai-agents/" }]
    },

    {
      id: "carolinadelsur", dep: "data", peso: "principal",
      etiquetas: ["Menores", "Regulación", "EE. UU."],
      titular: "Desde hoy, en Carolina del Sur las redes tienen que calcularte la edad, y al menor de 16 no le pueden personalizar los anuncios",
      corto: "Carolina del Sur: sin anuncios a la medida pa’ menores",
      cuerpo: "La ley cubre a las plataformas que venden US$1,000 millones o más al año en publicidad. Cuando una cuenta pasa de 25 horas de uso en seis meses, la empresa tiene 14 días pa’ estimar la edad con los datos que ya tiene. Si no está 80 % segura de que la persona tiene 16 o más, la trata como menor: necesita permiso de los padres, y se acabaron el feed a la medida, el scroll infinito y la publicidad basada en su perfil. Las cuentas con siete años o más no pasan por ese cálculo. NetChoice, que agrupa a las plataformas, demandó; hasta el 30 de diciembre no había decisión del juez.",
      cifras: [
        { v: "25 horas", t: "de uso en seis meses activan el cálculo de edad" },
        { v: "80 %", t: "de certeza necesita la plataforma pa’ no tratar la cuenta como de un menor" },
        { v: "US$1,000 M", t: "al año en publicidad, el mínimo pa’ que la ley aplique" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Un adulto mal calculado también cae en el grupo de menores hasta que aclare su edad. Si pautas a la diáspora o a turistas de ese estado, la audiencia puede achicarse sin que nadie haya tocado la campaña.",
      hacer: "Si tienes pauta en EE. UU., guarda hoy el tamaño de audiencia de Carolina del Sur y vuelve a mirarlo a fin de mes.",
      fuentes: [
        { nombre: "WTOC / WCSC", url: "https://www.wtoc.com/2026/12/31/less-scrolling-more-say-scs-social-media-law-kids-under-16-begins-friday/" },
        { nombre: "Legislatura de Carolina del Sur (ley H. 4591)", url: "https://www.scstatehouse.gov/sess126_2025-2026/bills/4591.htm" },
        { nombre: "Fox Carolina", url: "https://www.foxcarolina.com/2026/12/30/scs-new-social-media-law-challenged-federal-lawsuit/" }
      ]
    },
    {
      id: "carnedescuento", dep: "data", peso: "secundaria",
      etiquetas: ["Privacidad", "Retail", "Filipinas"],
      titular: "«Enséñame el carné» sí; «déjame sacarle copia pa’ la base de datos» no: Filipinas le pone reglas al descuento",
      corto: "El carné del descuento no es pa’ mercadeo",
      cuerpo: "La autoridad de privacidad de Filipinas puso en vigor el 22 de diciembre una norma pa’ tiendas, restaurantes, farmacias y plataformas que piden un carné por los descuentos de ley. El empleado puede verlo y devolverlo. Lo que no puede es usar esos datos pa’ mercadeo ni perfiles, ni sacarle copia o foto en una verificación normal. Si el cliente no quiere dar más datos, el descuento se le hace igual. Los comercios tienen hasta el 20 de junio pa’ ponerse en regla.",
      cifras: [
        { v: "20 de junio", t: "de 2027, fecha límite pa’ cumplir" },
        { v: "180 días", t: "da la norma pa’ ajustarse" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "No aplica en RD, pero la costumbre de pedir la cédula y guardarla «por si acaso» la conocemos. La norma deja una buena idea: anota que se verificó, no guardes el documento.",
      hacer: "Revisa la mecánica de tu próxima promoción: si pide foto de la cédula, pregunta quién la guarda, pa’ qué y cuándo se borra.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/philippine-stores-can-look-at-a-discount-id-marketing-cant-have-it/" }]
    },

    {
      id: "tiktokenero", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Tendencias", "Enero"],
      titular: "TikTok amaneció adivinando el futuro: las predicciones pa’l 2027 y el gimnasio lleno son lo que toca grabar",
      corto: "TikTok: predicciones y gimnasio lleno",
      cuerpo: "SocialPilot actualizó el 30 de diciembre su lista de lo que se mueve. Las listas de predicciones pa’l 2027 ya sumaban 34.7 millones de vistas en 3,773 videos, la mayoría de los últimos tres días. También pegan los sketches del gimnasio en enero: máquinas ocupadas, novatos nerviosos y el que se rinde en febrero. Con la música, cuidado: de las canciones que lista, solo «Impostor Syndrome», de Sidney Gish, y «Beautifully Unfinished», de Zhenl, están aprobadas pa’ cuentas de empresa.",
      cifras: [
        { v: "34.7 M", t: "de vistas llevaba #2027predictions al 30 de diciembre" },
        { v: "2", t: "canciones de la lista aprobadas pa’ uso comercial" },
        { v: "6 de enero", t: "Día de Reyes, la próxima fecha pa’ montarse" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "La predicción funciona porque la gente entra a llevarte la contraria en los comentarios. Un salón puede predecir los cortes del año, y un colmado, qué se va a acabar primero. Eso sí, estos formatos se apagan en un par de semanas.",
      hacer: "Graba hoy o mañana «5 predicciones pa’l 2027» de la categoría de tu cliente, con voz propia en vez de canción, y pregunta cuál no se va a dar.",
      fuentes: [{ nombre: "SocialPilot", url: "https://www.socialpilot.co/blog/tiktok-trends" }]
    },
    {
      id: "roberedicion", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Netflix", "Edición"],
      titular: "«Corta la música y ya»: Mark Rober pasó un mes enseñándoles a los editores de Netflix el ritmo de YouTube",
      corto: "Cómo se edita pa’ que suene a YouTube",
      cuerpo: "El youtuber, exingeniero de la NASA, está por estrenar «Schooled!» en Netflix y quería que se sintiera como un video de su canal. Sus reglas, según Tubefilter: los primeros 15 a 40 segundos son un tráiler de lo que viene; la música se corta cuando sueltas el chiste, sin bajarla bonito; y a los tres segundos ya estás en otra idea. Con el set pasó al revés: de grabar casi solo con un trípode pasó a tener unas 340 personas.",
      cifras: [
        { v: "15–40 s", t: "del arranque funcionan como tráiler del propio video" },
        { v: "340", t: "personas, más o menos, en el set de la serie" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Mucho video de marca todavía abre con el logo y una musiquita. Netflix se sentó a aprender lo contrario: primero enseña por qué vale la pena quedarse.",
      hacer: "Coge el último video largo de un cliente y vuelve a editar los primeros 20 segundos como tráiler. Compara la retención de las dos versiones.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/30/mark-rober-netflix-schooled-behind-the-scenes-editing-for-netflix/" }]
    },

    {
      id: "mudanzaradio", dep: "rd", peso: "principal", para: ["medios", "content"],
      etiquetas: ["Radio", "Talentos", "Mañanas"], fecha: "31 dic 2026",
      titular: "Se sabe el final de la mudanza: El Mañanero se va pa’ Fidelity 94.1 el 11 de enero, y La Bakana le pone competencia desde el lunes",
      corto: "El Mañanero se muda a Fidelity 94.1",
      cuerpo: "El Boli lo anunció con un video de mudanza: «Nueva dirección, nueva casa, los mismos inquilinos». El programa conserva su equipo y su horario, de lunes a viernes de 7:00 a 9:00 de la mañana. La Bakana no se quedó quieta: el lunes 4 estrena «La Mañana Bakana», con Brea Frank, Manolo Ozuna, que viene de El Mañanero, José Laluz, Zoila Luna y cuatro voces más. También arranca a las 7:00; sobre la hora de cierre, El Nacional dice 9:00 y Listín Diario, 10:00.",
      cifras: [
        { v: "11 de enero", t: "empieza El Mañanero en Fidelity 94.1 FM" },
        { v: "4 de enero", t: "estrena «La Mañana Bakana» en 105.7 FM" },
        { v: "8", t: "comunicadores forman el equipo nuevo de La Bakana" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "A las 7:00 de la mañana, en pleno tapón, ahora hay dos equipos conocidos peleándose el mismo oído. Nadie sabe todavía cuánta gente se muda con El Boli y cuánta se queda con la emisora.",
      hacer: "No amarres el año completo: pide tarifa de lanzamiento en las dos emisoras y compra cuatro semanas, con revisión en febrero.",
      fuentes: [
        { nombre: "El Nacional (El Mañanero)", url: "https://elnacional.com.do/fama-y-vida/farandula/mananero-alista-mudanza-revela-nueva-casa-fidelity-94-1-fm_590162.html" },
        { nombre: "El Nacional (La Mañana Bakana)", url: "https://elnacional.com.do/fama-y-vida/farandula/arma-coro-brea-frank-anuncia-nuevo-programa-jose-laluz-zoila-luna_590165.html" },
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/radio/20261231/manana-bakana-llega-radio-brea-frank-manolo-ozuna_935657.html" }
      ]
    },
    {
      id: "googlerd", dep: "rd", peso: "secundaria", para: ["data", "planning", "content"],
      etiquetas: ["Google", "Búsquedas", "Tendencias"], fecha: "Año 2026",
      titular: "¿Qué buscó el dominicano en Google en 2026? Primero, a ver si se sacó el número",
      corto: "La lotería manda en las búsquedas de RD",
      cuerpo: "Listín Diario repasó las búsquedas del año: al menos siete de las diez primeras tienen que ver con resultados de lotería. En el grupo de arriba también salen YouTube y el traductor de Google, y entre las comunes están WhatsApp, MLB, ChatGPT y el dólar. Lo que más subió incluye el Mundial, las alertas de inundación y de terremoto, Gemini y «chagpt», escrito así mismo, con la letra que falta.",
      cifras: [
        { v: "7 de 10", t: "de las búsquedas principales son de resultados de lotería" },
        { v: "30,887", t: "bancas de lotería hay en el país, según el mismo reporte" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La gente busca como habla y como escribe, con to’ y error. Si tu campaña de búsqueda solo trae la palabra bien escrita, estás mirando una parte del mercado.",
      hacer: "Abre el informe de términos de búsqueda de un cliente y saca los diez errores más comunes de su marca. Confirma que el anuncio salga con ellos.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20270101/que-mas-buscado-google-2026-dominicanos_935690.html" }]
    },
    {
      id: "refrescocolmado", dep: "rd", peso: "secundaria", para: ["planning", "medios", "creatividad"],
      etiquetas: ["Colmados", "Bebidas", "Punto de venta"], fecha: "31 dic 2026",
      titular: "El refresco, el jugo y el agua le ponen al colmado hasta 35 de cada 100 pesos que entran",
      corto: "Las bebidas dejan hasta 35 % en el colmado",
      cuerpo: "elDinero reporta que las bebidas sin alcohol representan entre 30 % y 35 % de los ingresos de unos 80,000 colmados. Industrias San Miguel, que dice tener más de 45 % de la categoría, visita a 70 % de sus clientes dos veces por semana y entrega en 24 horas, pa’ que el colmadero no tenga el dinero parado en inventario. La empresa también coloca neveras y da un programa, Mejorando Mi Colmado, con una meta: que por lo menos la mitad de los participantes tenga presencia digital activa.",
      cifras: [
        { v: "30–35 %", t: "de los ingresos del colmado vienen de bebidas sin alcohol" },
        { v: "80,000", t: "colmados, aproximadamente, en el país" },
        { v: "50 %", t: "de los participantes, la meta de presencia digital del programa" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La nevera del colmado es un medio: está en la esquina, la ven a diario y queda a un paso de la compra. Y si el colmado se mete a redes, va a necesitar qué publicar.",
      hacer: "Si llevas consumo masivo, arma un paquete de cinco artes listos pa’ WhatsApp que el colmadero pueda compartir con su nombre y su teléfono.",
      fuentes: [{ nombre: "elDinero", url: "https://eldinero.com.do/393280/industrias-de-bebidas-no-alcoholicas-en-rd-impactan-economia-y-sostenibilidad-de-pequenos-negocios/" }]
    },
    {
      id: "retencionpauta", dep: "rd", peso: "secundaria", para: ["medios", "planning"],
      etiquetas: ["Impuestos", "Publicidad digital", "DGII"], fecha: "1 ene 2027",
      titular: "Pa’l presupuesto de enero: la retención por pagar publicidad en línea al exterior sigue en 15 %, no en 27 %",
      corto: "Pauta en línea: la retención sigue en 15 %",
      cuerpo: "N Digital resume lo que trae el 2027 con la Ley 30-26. Continúa la retención de 15 % sobre pagos al exterior por publicidad digital, licencias de software y uso o almacenamiento de datos. La DGII había explicado que la ley la bajó desde 27 %, y que otros pagos al exterior se quedan en esa tasa. Desde este ejercicio, además, las microempresas no pagan anticipos, las pequeñas los pagan en tres cuotas al año y se elimina el impuesto de 1 % por constituir una compañía.",
      cifras: [
        { v: "15 %", t: "de retención a pagos al exterior por publicidad en línea" },
        { v: "27 %", t: "era la tasa antes, y sigue pa’ los demás pagos al exterior" },
        { v: "3 cuotas", t: "al año de anticipos pa’ las empresas pequeñas" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Si tu plantilla de presupuesto todavía carga 27 %, le estás inflando el costo de la pauta al cliente. Cada caso tiene sus detalles, sobre todo con países que tienen acuerdo con RD, así que esto se confirma con contabilidad.",
      hacer: "Pídele a contabilidad que revise la tasa en tu plantilla de medios digitales y en la de software antes de mandar los presupuestos de enero.",
      fuentes: [
        { nombre: "N Digital", url: "https://n.com.do/2027/01/01/impuestos-nomina-y-gasto-publico-lo-que-cambia-en-2027-en-republica-dominicana/" },
        { nombre: "DGII (Comunidad de Ayuda)", url: "https://ayuda.dgii.gov.do/conversations/discusiones/retencin-isr-pagos-al-exterior-ley-3026/6a4d54ae24898d62399a00c8" }
      ]
    },
    {
      id: "rodajes23", dep: "rd", peso: "secundaria", para: ["creatividad", "planning"],
      etiquetas: ["Cine", "Producción", "Dgcine"], fecha: "31 dic 2026",
      titular: "Luces, cámara y 26,988 noches de hotel: 23 rodajes internacionales movieron RD$10,374 millones en 2026",
      corto: "23 rodajes internacionales, RD$10,374 millones",
      cuerpo: "Es el balance de fin de año de la Dirección General de Cine, y se refiere a los presupuestos aprobados de las producciones extranjeras. Pasaron por 11 provincias y dieron trabajo a 3,301 técnicos y artistas dominicanos. Y hay motivo pa’ celebrar: «Bajo el mismo sol», de Ulises Porra, está nominada a Mejor Película Iberoamericana en los Premios Goya 2027.",
      cifras: [
        { v: "RD$10,374 M", t: "en presupuestos aprobados de producciones internacionales" },
        { v: "3,301", t: "técnicos y artistas dominicanos contratados" },
        { v: "11", t: "provincias con rodajes" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El mismo equipo que trabaja en esas películas graba tus comerciales. Hay más gente con experiencia de set grande, y también más competencia por las fechas buenas.",
      hacer: "Si tienes comercial en el primer trimestre, llama esta semana a la productora y separa equipo y fechas antes de cerrar el guion.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/12/31/rd10374-los-millones-que-movilizaron-los-rodajes-internacionales/3763036" }]
    },
    {
      id: "empleoinformal", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Empleo", "Consumo", "Economía"], fecha: "31 dic 2026",
      titular: "Hay más gente trabajando, pero seis de cada diez empleos nuevos son informales",
      corto: "Seis de cada diez empleos nuevos, informales",
      cuerpo: "Revista Mercado reunió los números del Banco Central pa’ mirar el 2027. Entre julio y septiembre había 185,613 ocupados más que un año antes, y el desempleo bajó de 5.3 % a 4.9 %. La informalidad, en cambio, subió a 54.9 %. Pa’ este año, el Banco Central calculaba en septiembre que la economía crecería entre 4.5 % y 5 %; el Fondo Monetario, el Banco Mundial y la Cepal la dejan en 4.4 %.",
      cifras: [
        { v: "54.9 %", t: "de los ocupados trabaja en la informalidad" },
        { v: "+185,613", t: "ocupados en un año" },
        { v: "4.9 %", t: "de desempleo en el tercer trimestre de 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Más de la mitad de la gente que trabaja no necesariamente cobra el 15 y el 30. Las promociones de quincena le hablan a una parte; al que hace lo suyo día a día hay que venderle en otra fecha y en otro tamaño.",
      hacer: "Compara las ventas de un cliente en quincena y fuera de quincena, y prueba una oferta pequeña pa’ los días del medio.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/economia-dominicana-en-2027-proyecciones-precios-prestamos-remesas/" }]
    },
    {
      id: "librosrd", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Libros", "Cultura", "Cuesta Libros"], fecha: "1 ene 2027",
      titular: "Del Principito a la Primada de América: lo que más se vendió en 2026, según Cuesta Libros",
      corto: "Los libros más vendidos en Cuesta en 2026",
      cuerpo: "En la lista general aparecen primero «El corazón del rey», tercer libro de la saga «Perfume», «Alchemised» y «La palabra mágica: una vida escrita». Entre los textos dominicanos más comprados en su página sale un cómic: «Las súper Maravillas de la Primada #3», de Iván Gatón, que cuenta la historia del país. Pa’ los niños, «Diario de Greg 20» y «El Principito» siguen firmes.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Leer más es de los propósitos que se repiten to’ los eneros. Y que un cómic de historia dominicana esté entre los más comprados dice que lo de aquí, bien ilustrado, se vende.",
      hacer: "Propón un club de lectura de enero en las redes de un cliente: un libro, cuatro semanas y una pregunta cada viernes.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-vida/20270101/libros-dominicanos-extranjeros-mas-leidos-2026_935651.html" }]
    }
  ],

  pizarra: ["chatgptinstagram", "planetfitness", "propositos", "carolinadelsur", "tiktokenero", "mudanzaradio"],

  frases: [
    { dep: "medios", texto: "En ChatGPT no se puede anunciar el que solo tiene Instagram: OpenAI pide una página propia que se pueda revisar.", uso: "pa’ venderle por fin la página web al cliente" },
    { dep: "creatividad", texto: "El 86 % no se sabía la frecuencia de la emisora, así que la pusieron en el vaso.", uso: "pa’ defender una idea que no cabe en un banner" },
    { dep: "planning", texto: "La mitad de los estadounidenses no piensa hacerse propósitos, y casi to’ la publicidad de enero le habla a la otra mitad.", uso: "pa’ cuestionar el brief de «año nuevo, vida nueva»" },
    { dep: "rd", texto: "Al menos siete de las diez búsquedas principales del dominicano en Google en 2026 fueron de lotería.", uso: "pa’ abrir una conversación sobre cómo busca la gente de verdad" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la primera reunión del año. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "ChatGPT Ads le cierra la puerta a Instagram" },
      { id: "creatividad", texto: "Planet Fitness y su chiste de agencia" },
      { id: "planning", texto: "La mitad que no se hizo propósitos" },
      { id: "data", texto: "Carolina del Sur y los menores de 16" },
      { id: "content", texto: "Las predicciones en TikTok" },
      { id: "rd", texto: "Zoom a RD: la mudanza de El Mañanero" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "chatgptinstagram", titulo: "Despega cuántos se permiten" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la primera idea del año" },
    planning: {
      tipo: "hoja", nota: "propositos", titulo: "Arranca la primera hoja", mes: "Enero",
      revela: "No le hables solo al que se propuso algo: en EE. UU., 51 % no piensa hacerse propósitos. Prueba en enero un mensaje pa’l que tiene una meta y otro pa’l que no cree en eso."
    },
    data: {
      tipo: "secreto", nota: "carolinadelsur", titulo: "Destapa el expediente",
      texto: "En Carolina del Sur, la plataforma tiene que calcular la edad cuando una cuenta pasa de [[25 horas]] de uso en seis meses. Si no está [[80 % segura]] de que la persona tiene 16 o más, la trata como menor y no le puede personalizar los anuncios."
    },
    rd: {
      tipo: "pregunta", nota: "mudanzaradio", titulo: "La pregunta del patio",
      p: "¿A qué emisora se muda El Mañanero el 11 de enero?",
      opciones: ["Fidelity 94.1 FM", "La Bakana 105.7 FM", "Se queda solo en YouTube"], correcta: 0,
      explicacion: "Se va pa’ Fidelity 94.1 con su mismo equipo y horario. En La Bakana, donde estuvo casi ocho años, entra «La Mañana Bakana» desde el lunes 4."
    }
  }
};
