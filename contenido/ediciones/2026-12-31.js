/* El Pulso Publicitario · edición N.º 365 · 31 de diciembre de 2026 */
window.EDICION = {
  numero: 365,
  fechaISO: "2026-12-31",
  fecha: "Jueves 31 de diciembre 2026",
  fechaCorta: "31 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes de prometer algo pa’l 2027, mira si lo puedes probar: el permiso, el dato y la letra chiquita.",
    largo: "Hoy se cierra el año, y casi to’ las notas piden lo mismo: papeles en orden. Google Ads va a pausar cuentas completas si falta una certificación, y borrar el anuncio no las devuelve. Una encuesta de Adobe encontró que el consumidor pierde la confianza cuando el producto no es como lo pintaron, y los mercadólogos pusieron esa razón de última. Instagram le pone a tu post una explicación hecha por IA que puede salir equivocada. En el patio, seis canales dominicanos de YouTube ya pasan de diez millones de suscriptores, y eso no hay que adornarlo. Arranca enero con lo que se puede enseñar. ¡Feliz año, y gracias por leernos!",
    corto: "Escoge una promesa de un cliente y busca hoy mismo la prueba. Si no aparece, cámbiala antes de enero.",
    porDep: {
      medios: "Haz la lista de permisos y certificaciones de cada cuenta. Es más barato que explicar una pausa.",
      creatividad: "Quita del anuncio lo que to’ el mundo ya sabe de la marca y mira qué queda. Ahí puede estar la idea.",
      planning: "Pregúntale al consumidor qué lo decepciona. Lo que el equipo supone puede estar al revés.",
      data: "Conectar una IA a la cuenta puede ser gratis; usarla, no. Ponle tope de gasto desde el primer día.",
      content: "Escribe el caption como si lo fuera a leer alguien que no ve la foto. La IA también lo está leyendo.",
      rd: "Revisa dónde está la audiencia hoy, no dónde estaba en 2021. En la radio, en YouTube y en la diáspora."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google Ads pausará cuentas sin certificación · Amazon saca 13 métricas de ritmo de gasto de su API · El ad tech se vendió con descuento en 2026" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Las marcas se metieron a hacer series: 70 en medio año · Ikea escondió el precio y se llevó el aplauso" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "La promesa que no se cumple es lo que más espanta al consumidor · Facebook manda entre los millennials de México" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Snapchat pagará unos US$350 millones y le pondrá límite diario a los menores · Lo que cuesta de verdad preguntarle a la IA por tus campañas" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Instagram explica tus posts con IA, y a veces se equivoca · En ChatGPT, el nombre del negocio se cambia cada 60 días" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Seis canales dominicanos con más de 10 millones en YouTube · El Mañanero se despide de La Bakana · La tasa sube a 5.75 % · Jeepetas · La diáspora se muda de Nueva York · Cine criollo en Puerto Rico · Horarios de hoy · La IA en las empresas" }
  },

  notas: [
    {
      id: "certificacion", dep: "medios", peso: "principal",
      etiquetas: ["Google Ads", "Políticas", "Cuentas"],
      titular: "Sin certificación, Google Ads te pausa la cuenta completa, y borrar el anuncio no la devuelve",
      corto: "Google Ads pausará cuentas sin certificación",
      cuerpo: "Google anunció ayer que en enero amplía una regla que hasta ahora se limitaba a los juegos de azar en línea y al contenido que los promueve. Cubrirá to’ las políticas de contenido restringido que piden certificación o verificación, como ciertos servicios de salud, criptomonedas y apps de citas. El que tenga anuncios así tiene hasta el 30 de enero pa’ quitarlos o pedir la certificación. Después de la pausa, ninguna campaña arranca hasta que Google apruebe los papeles, y no ha dicho cuánto tarda.",
      cifras: [
        { v: "30 de enero", t: "de 2027 es la fecha límite pa’ quitar los anuncios o pedir la certificación" },
        { v: "Toda la cuenta", t: "se detiene, aunque el problema sea de un solo servicio" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Piensa en una clínica que anuncia diez servicios y solo uno necesita certificación: por ese uno se apagan los diez. Y los requisitos cambian según el producto y el país, así que el papel que sirvió pa’ un mercado puede no servir pa’ otro.",
      hacer: "Busca en Policy Manager qué clientes de salud, cripto o citas necesitan certificación, y pídeles los documentos antes del 8 de enero.",
      fuentes: [{ nombre: "Search Engine Journal", url: "https://www.searchenginejournal.com/google-ads-expands-account-pausing-certification/603175/" }]
    },
    {
      id: "amazonritmo", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "API", "Reportes"],
      titular: "Amazon le quita a su API 13 métricas que avisaban si la campaña iba lenta, y desde el 15 de enero pedirlas da error",
      corto: "Amazon quita 13 métricas de ritmo de gasto",
      cuerpo: "Son las que decían si el período activo de la campaña iba a gastar su presupuesto: gasto proyectado, presupuesto en riesgo y ritmo de entrega, entre otras. Desde el 17 de diciembre llegan vacías; desde el 15 de enero, el reporte que las pida falla completo. Amazon explica que esos números cambian cada vez que se corre el reporte y no sirven como histórico. No hay reemplazo en la API: manda a mirar la tarjeta de ritmo en la consola o a preguntarle a su agente de IA, campaña por campaña.",
      cifras: [
        { v: "13", t: "métricas salen de la API de reportes" },
        { v: "15 ene", t: "empieza a fallar el reporte que todavía las pida" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El peligro está en el tablero automático: un campo vacío se puede leer como cero, y una campaña viva parecería terminada. PPC Land recuerda que con el presupuesto, las fechas y el gasto total todavía se puede sacar la cuenta básica a mano.",
      hacer: "Pregúntale al que maneja tus tableros de Amazon si usan campos «currentFlight», y que los saque antes del 15 de enero.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazon-drops-13-ad-pacing-metrics-from-its-api-with-no-replacement/" }]
    },
    {
      id: "adtechdescuento", dep: "medios", peso: "secundaria",
      etiquetas: ["Ad Tech", "Fusiones", "Cierre de año"],
      titular: "2026 fue el año del «to’ se vende» en el ad tech, y muchos se vendieron por mucho menos de lo que valían",
      corto: "El ad tech se vendió con descuento",
      cuerpo: "AdExchanger repasó las compras del año: Fox se llevó a Roku por US$22,000 millones, Publicis a LiveRamp por US$2,200 millones y Nielsen a DoubleVerify por US$2,150 millones. Pero Roku llegó a valer más de US$60,000 millones en 2021, y LUMA Partners calcula que DoubleVerify se vendió 71 % por debajo de su punto más alto. LUMA contó 264 acuerdos de ad tech y mar tech hasta principios de diciembre, 11 % menos que en 2025.",
      cifras: [
        { v: "264", t: "acuerdos de ad tech y mar tech contó LUMA hasta principios de diciembre" },
        { v: "−11 %", t: "frente a 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El proveedor que usas hoy puede tener otro dueño mañana, con otras prioridades. Cuando el que mide pertenece al que vende, también vale la pena preguntar cómo se separan los datos.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/investment/2026-was-ad-techs-everything-must-go-year-for-deals/" }]
    },

    {
      id: "marcasseries", dep: "creatividad", peso: "principal",
      etiquetas: ["Entretenimiento de marca", "Series", "Tendencia"],
      titular: "Las marcas dejaron de interrumpir la novela y se pusieron a producirla: 70 series en la segunda mitad del año",
      corto: "Las marcas ahora producen sus propias series",
      cuerpo: "Digiday cierra 2026 llamándolo el año del entretenimiento de marca. La consultora RA Britton contó al menos 32 series de marcas en el primer semestre y 70 en el segundo. Gap contrató a su primera jefa de entretenimiento, Toyota anunció una microserie de seis partes pa’ Canela.TV, y en Goodwipes el propio equipo de redes escribió y produjo un microdrama de seis episodios. Ojo con el final: nadie ha demostrado todavía cuánto vende esto.",
      cifras: [
        { v: "70", t: "series de marcas lanzadas en el segundo semestre, según RA Britton" },
        { v: "32", t: "por lo menos, en el primer semestre" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "El caso de Goodwipes enseña que no hace falta un estudio de Hollywood: hace falta una historia que la gente quiera seguir. Y en el país de la novela de las ocho y del chisme bien contado, material no falta.",
      hacer: "Escribe una microserie de tres episodios de un minuto pa’ un cliente, con un final que obligue a ver el siguiente. Preséntala en enero.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/why-2026-was-the-year-of-branded-entertainment/" }]
    },
    {
      id: "ikeaprecio", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Impreso", "Exterior", "Ikea"],
      titular: "Ikea escondió el precio, que es lo que mejor vende, y por eso Creative Bloq le da el mejor impreso del año",
      corto: "Ikea escondió el precio y ganó",
      cuerpo: "La serie es de la agencia Mother y salió a mediados de enero, en impreso y exterior. Cada pieza trae un producto sobre un color plano, como un sartén de hierro o un sofá de terciopelo, con la etiqueta de precio tapada. El texto dice que, si vieras el precio, no lo creerías, y remata con un detalle del material: que es madera sólida o 100 % lana. Mientras los demás gritaban rebajas, Ikea habló bajito de calidad.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Funciona porque ya to’ el mundo sabe que Ikea es barata. La marca quitó lo que no hacía falta repetir y usó ese espacio pa’ lo que la gente dudaba. Con un cliente que nadie conoce, esconder el precio sería otra historia.",
      hacer: "Pregúntale al equipo qué cosa ya sabe to’ el mundo de tu cliente. Haz una versión del anuncio de enero sin decirla.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/the-best-print-advert-of-2026-saw-ikea-subvert-its-own-design-formula" }]
    },

    {
      id: "promesacumplida", dep: "planning", peso: "principal",
      etiquetas: ["Confianza", "Consumidor", "2027"],
      titular: "Lo que más le daña la confianza al consumidor es que el producto no sea como dice el anuncio, y los mercadólogos lo pusieron de último",
      corto: "La promesa incumplida espanta más de lo que creemos",
      cuerpo: "Search Engine Journal comparó ocho pronósticos pa’ 2027, y el dato que más pica viene de una encuesta de Adobe. Entre los consumidores, 45 % dice que perdería la confianza en una marca si el producto no cumple lo que promete el mercadeo: es la razón número uno. Entre los mercadólogos la escogió 18 %, y quedó de última. También pasa con el contenido: 66 % del público valora que sea exacto y creíble, contra 43 % de los del oficio. Adobe vende herramientas de mercadeo, así que léelo sabiendo eso.",
      cifras: [
        { v: "45 %", t: "de los consumidores perdería la confianza si el producto no cumple lo prometido" },
        { v: "18 %", t: "de los mercadólogos señaló esa misma razón" },
        { v: "66 % vs. 43 %", t: "consumidores y mercadólogos que ponen la exactitud y la credibilidad del contenido por delante" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El brief casi siempre pregunta qué queremos decir. Falta la otra: ¿y eso lo podemos probar? No es una encuesta dominicana, pero la pregunta se le puede hacer a cualquier cliente de aquí.",
      hacer: "Coge las tres promesas principales de un cliente y ponle al lado su prueba. La que se quede sin prueba no entra al brief de enero.",
      fuentes: [{ nombre: "Search Engine Journal", url: "https://www.searchenginejournal.com/the-top-10-digital-marketing-trends-for-2027/601647/" }]
    },
    {
      id: "facebookmillennials", dep: "planning", peso: "secundaria",
      etiquetas: ["Audiencias", "Facebook", "México"],
      titular: "¿Quién dijo que Facebook se murió? En México lo usa 93 % de los millennials, muy por encima de TikTok e Instagram",
      corto: "Facebook manda entre los millennials de México",
      cuerpo: "Merca2.0 recoge un reporte de Statista Consumer Insights sobre los millennials mexicanos. Facebook sale primero en uso regular, seguido por YouTube con 78 %, TikTok con 71 % e Instagram con 69 %. Además, 75 % recuerda haber visto anuncios digitales en redes sociales en las cuatro semanas antes de la encuesta, más que en cualquier otro canal digital medido.",
      cifras: [
        { v: "93 %", t: "de los millennials mexicanos usa Facebook con regularidad" },
        { v: "71 %", t: "usa TikTok" },
        { v: "69 %", t: "usa Instagram" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El dato es de México y mide quién usa la plataforma, no cuánto tiempo pasa ahí. Aun así, es buen recordatorio: que en la agencia nadie hable de Facebook no significa que el cliente final lo dejó.",
      hacer: "Antes de cerrar la mezcla de enero, compara el alcance estimado en RD de Facebook, Instagram y TikTok pa’ 30 a 45 años.",
      fuentes: [{ nombre: "Merca2.0", url: "https://www.merca20.com/ni-tiktok-ni-instagram-facebook-fue-la-red-social-mas-utilizada-por-los-millennials-mexicanos-en-2026/" }]
    },

    {
      id: "snapacuerdo", dep: "data", peso: "principal",
      etiquetas: ["Snapchat", "Menores", "Regulación"],
      titular: "Snapchat pagará unos US$350 millones y les pondrá 90 minutos diarios de videos a los menores, pero el chat sigue abierto",
      corto: "Snapchat le pone reloj a los menores",
      cuerpo: "Snap llegó a un acuerdo con 38 fiscales generales de EE. UU. por la protección de los adolescentes, sin admitir culpa. El monto puede subir hasta US$500 millones si se suman más estados, y se paga en ocho cuotas anuales. Según PPC Land, los usuarios de 13 a 17 años tendrán por defecto 90 minutos diarios de videos e historias, y casi to’ la app cerrará de medianoche a 6:00 a. m. El chat, donde Snap también vende anuncios, queda fuera del límite. Falta la aprobación de los tribunales.",
      cifras: [
        { v: "US$350 M", t: "aproximadamente, con los estados que ya participan, incluida Nevada" },
        { v: "90 minutos", t: "diarios de videos e historias, por defecto, pa’ los de 13 a 17 años" },
        { v: "1 de agosto", t: "de 2027, fecha límite pa’ poner el tope diario y el cierre nocturno" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "El acuerdo es de EE. UU. y no fija reglas de segmentación ni de frecuencia de anuncios pa’ los menores. Pero menos minutos de video significa menos inventario ahí, y las series históricas de 2026 no van a servir igual pa’ comparar.",
      hacer: "Si un cliente pauta a jóvenes en EE. UU., marca el 1 de agosto en sus reportes y guarda desde ya la línea base de Snapchat.",
      fuentes: [
        { nombre: "Snap (formulario 8-K, SEC)", url: "https://www.sec.gov/Archives/edgar/data/0001564408/000119312526514090/d194242d8k.htm" },
        { nombre: "PPC Land", url: "https://ppc.land/snap-agrees-to-pay-337m-and-cap-teen-feeds-at-90-minutes-chat-stays-open/" }
      ]
    },
    {
      id: "contadoria", dep: "data", peso: "secundaria",
      etiquetas: ["IA", "Costos", "MCP"],
      titular: "Conectar la IA a tus campañas puede salir gratis; el contador empieza a correr con la primera pregunta",
      corto: "La IA conectada a la cuenta también cobra",
      cuerpo: "PPC Land sacó la cuenta de lo que consume un asistente de IA enganchado a una plataforma de anuncios. Una prueba de Skai midió unos 143,000 tokens, los pedacitos de texto por los que se cobra, solo pa’ ver los cambios recientes de una cuenta. Con 20 preguntas al día, el mes va de US$63 a US$505, según el modelo. Skai vende un conector que compite con los oficiales, y las cuentas usan precios de lista.",
      cifras: [
        { v: "143,000", t: "tokens, por lo menos, gastó una sola consulta en la prueba de Skai" },
        { v: "US$63–505", t: "al mes con 20 preguntas diarias, según el modelo que uses" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En una cuenta grande eso es menudo. En una chiquita, no: US$126 al mes son 12.6 % de un presupuesto de US$1,000. Y falta decidir quién lo paga, si la agencia o el cliente.",
      hacer: "Ponle un tope mensual a cada conexión de IA y deja por escrito en la propuesta de enero quién cubre ese gasto.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/connecting-ai-to-ad-accounts-is-free-the-meter-starts-after-that/" }]
    },

    {
      id: "instagramresumen", dep: "content", peso: "principal",
      etiquetas: ["Instagram", "IA", "Captions"],
      titular: "Instagram ahora explica tu post con IA, a veces dice lo que no es, y no hay botón pa’ quitarlo",
      corto: "Instagram explica tus posts con IA, y falla",
      cuerpo: "Creative Bloq cuenta que, al tocar un ícono del menú en un post o reel, sale un resumen hecho por la IA de Meta: «Sobre este post». A veces solo describe la imagen; otras veces interpreta la obra y enlaza páginas de fuera. Un tatuador se quejó de que confundió la foto de una hormiga con un tatuaje. En otro caso, llamó ficticio al animal real de una pintura, aunque el caption traía el nombre científico. El autor no puede editarlo ni apagarlo; solo reportar las fuentes malas.",
      cifras: [
        { v: "0", t: "opciones pa’ apagar o editar el resumen, según Creative Bloq" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Algunos artistas también se quejan de que entre los enlaces aparecen negocios que compiten con ellos. Si a tu cliente le pasa con un producto o una promoción, el seguidor va a creer que lo dijo la marca.",
      hacer: "Abre el resumen de los últimos diez posts de un cliente, si ya le aparece. Captura los errores y reporta las fuentes malas.",
      fuentes: [{ nombre: "Creative Bloq", url: "https://www.creativebloq.com/news/somehow-instagrams-found-yet-another-way-to-upset-artists" }]
    },
    {
      id: "nombrechatgpt", dep: "content", peso: "secundaria",
      etiquetas: ["ChatGPT", "Perfiles", "Negocios"],
      titular: "Escribe bien el nombre de tu negocio en ChatGPT: si te equivocas, el próximo cambio es en 60 días",
      corto: "ChatGPT: el nombre se cambia cada 60 días",
      cuerpo: "OpenAI actualizó la ayuda de Business Hub, donde los negocios manejan su perfil en ChatGPT. Ahora el nombre público se puede cambiar una vez cada 60 días, siempre que el nuevo se parezca al original; antes solo se podían corregir mayúsculas. El reloj es uno solo pa’ to’ los que administran el perfil. A algunos negocios todavía les puede salir nada más la opción de las mayúsculas, y el logo por ahora no se puede actualizar.",
      cifras: [
        { v: "60 días", t: "hay que esperar entre un cambio de nombre y otro" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un dedazo en el nombre se queda dos meses a la vista. Y OpenAI aclara que reclamar el perfil no garantiza que ChatGPT te mencione más.",
      hacer: "Si un cliente ya tiene su perfil, confirma que el nombre esté igual que en Google y en Instagram antes de tocarlo.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/businesses-can-now-rename-themselves-in-chatgpt-once-every-60-days/" }]
    },

    {
      id: "diezmillones", dep: "rd", peso: "principal", para: ["content", "medios", "creatividad"],
      etiquetas: ["YouTube", "Creadores", "Audiencia"], fecha: "30 dic 2026",
      titular: "¡Wepa! Ya son seis los canales dominicanos con 10 millones de suscriptores o más en YouTube, y Alofoke es el más nuevo del grupo",
      corto: "Seis canales dominicanos pasan de 10 millones",
      cuerpo: "Alofoke Radio Show, de Santiago Matías, llegó a los 10 millones y al reconocimiento Diamante de YouTube, impulsado por sus en vivos y sus realities. Pero no es el más grande: Listín Diario pone primero a The Nino, con 12.8 millones, seguido de Cartoon Studio (12.4), El Alfa (11.5), Waderlinff (11.1) y Sigan viendo 59 (11).",
      cifras: [
        { v: "12.8 M", t: "de suscriptores tiene The Nino, el primero del recuento" },
        { v: "10 M", t: "alcanzó Alofoke Radio Show, el sexto" },
        { v: "6", t: "canales dominicanos en la lista de Listín Diario" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "To’ el mundo habla de Alofoke, y hay cinco más arriba que casi no salen en los planes. Eso sí, suscriptores no son vistas ni son to’s dominicanos: hay que ver de qué país los miran.",
      hacer: "Pídeles a dos de esos seis canales su porcentaje de audiencia en RD y sus vistas de los últimos 28 días antes de cotizar.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/redes-sociales/20261230/canales-dominicanos-superan-10-millones-suscriptores-youtube_935559.html" }]
    },
    {
      id: "mananerobakana", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Radio", "Talentos", "La Bakana"], fecha: "30 dic 2026",
      titular: "Otro movimiento en la radio: El Boli despide «El Mañanero» de La Bakana después de casi ocho años",
      corto: "El Mañanero se despide de La Bakana",
      cuerpo: "Bolívar Valera lo anunció en su Instagram. Recordó que empezó en la emisora el 11 de marzo de 2019 y les dio las gracias a la familia Espaillat y a sus compañeros de RCC. No dijo qué viene ahora. La noticia llega el mismo cierre de año en que Luinny Corporán anunció la salida de «Fogaraté Radio», que contamos ayer.",
      cifras: [
        { v: "11 mar 2019", t: "empezó El Boli en La Bakana, según contó" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En radio mucha gente sigue la voz, no la frecuencia. Si tu cliente tenía menciones en ese espacio, lo que compró en 2026 no es lo mismo que va a sonar en enero.",
      hacer: "Llama a la emisora y pide por escrito qué va en ese horario desde enero y qué pasa con las menciones contratadas.",
      fuentes: [{ nombre: "El Nacional", url: "https://elnacional.com.do/fama-y-vida/farandula/el-boli-despide-el-mananero-de-la-bakana-tras-casi-ocho-anos_590094.html" }]
    },
    {
      id: "tasa575", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Banco Central", "Tasas", "Consumo"], fecha: "30 dic 2026",
      titular: "El Banco Central cierra el año subiendo la tasa de 5.50 % a 5.75 %",
      corto: "La tasa de política monetaria sube a 5.75 %",
      cuerpo: "La razón: aunque el petróleo se ha moderado, las presiones de precios en el mundo siguen altas. Aquí la inflación bajó de 5.67 % en junio a 4.91 % en noviembre, ya dentro de la meta. El Banco Central espera que se quede en la parte alta del rango a principios de 2027 y que llegue al centro en el segundo semestre. Los préstamos al sector privado en pesos crecen cerca de 9 %.",
      cifras: [
        { v: "5.75 %", t: "la nueva tasa de política monetaria anual" },
        { v: "4.91 %", t: "inflación interanual en noviembre" },
        { v: "9 %", t: "aproximadamente, crecen los préstamos en pesos al sector privado" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Una tasa de política más alta suele terminar encareciendo el crédito, aunque no pasa de un día pa’ otro. El que vende carros, casas o electrodomésticos a cuotas lo siente primero en la conversación con el cliente.",
      hacer: "Si llevas un banco o un comercio que vende financiado, confirma las tasas antes de imprimir o programar la oferta de enero.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/macroeconomia/2026/12/30/el-bcrd-aumenta-su-tasa-de-interes-a-575--anual/3762457" }]
    },
    {
      id: "jeepetas", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Vehículos", "Aduanas", "Consumo"], fecha: "Enero–noviembre 2026",
      titular: "El país anda en jeepeta: son 51.7 % de los vehículos que se importaron hasta noviembre",
      corto: "Más de la mitad de lo importado son jeepetas",
      cuerpo: "Los datos son de Aduanas. Detrás vienen los vehículos de carga, con 18.15 %, y los carros, con 16.91 %. De lo que llegó, 60.8 % es usado: 83,158 unidades contra 53,600 nuevas. Pero los nuevos mueven más dinero: US$1,149.98 millones contra US$889.18 millones. En total entraron 16,023 unidades más que en el mismo período de 2025.",
      cifras: [
        { v: "51.7 %", t: "de las unidades importadas son jeepetas" },
        { v: "60.8 %", t: "de los vehículos importados son usados" },
        { v: "+16,023", t: "unidades más que en enero–noviembre de 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La mayoría de lo que entra es usado, y casi to’ la publicidad de carros habla de cero kilómetro. Seguros, gomas, lubricantes, talleres y financieras tienen ahí un público grande.",
      hacer: "Propón a un cliente de seguros, repuestos o financiamiento una campaña de enero pa’l que acaba de comprar su jeepeta usada.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/393166/jeepetas-concentran-el-51-7-de-las-importaciones-de-vehiculos-hasta-noviembre-de-2026/" }]
    },
    {
      id: "diasporasemuda", dep: "rd", peso: "secundaria", para: ["planning", "medios", "data"],
      etiquetas: ["Diáspora", "Audiencias", "EE. UU."], fecha: "31 dic 2026",
      titular: "La diáspora se está mudando: la ciudad de Nueva York perdió cerca de 13 % de sus dominicanos entre 2021 y 2024",
      corto: "La diáspora se muda de Nueva York",
      cuerpo: "Pasaron de 761,333 a 663,169. Remolacha.net cita a Ramona Hernández, directora del Centro de Estudios Dominicanos de CUNY, que lo atribuye a la renta cara y a sueldos que no suben igual. Se van pa’ los suburbios, Nueva Jersey, Florida y Texas, que es el que más rápido crece: de 44,807 a 57,494 dominicanos en un año. En to’ EE. UU. hay 2,749,468 personas de origen dominicano.",
      cifras: [
        { v: "663,169", t: "dominicanos en la ciudad de Nueva York en 2024" },
        { v: "+28.3 %", t: "creció la población dominicana de Texas en un año" },
        { v: "2.7 M", t: "de personas de origen dominicano en EE. UU." }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Muchos planes de diáspora siguen siendo Alto Manhattan y El Bronx. Pa’ remesas, vuelos, inmobiliarias y envíos, el mapa ya es más ancho.",
      hacer: "Revisa la segmentación geográfica de tu campaña de diáspora y prueba una parte del presupuesto en Nueva Jersey, Florida y Texas.",
      fuentes: [{ nombre: "Remolacha.net", url: "https://remolacha.net/2026/12/unos-100-mil-dominicanos-se-han-ido-de-la-ciudad-de-nueva-york/" }]
    },
    {
      id: "esquinacandela", dep: "rd", peso: "secundaria", para: ["creatividad", "medios", "content"],
      etiquetas: ["Cine", "Humor", "Puerto Rico"], fecha: "Estreno: 6 ene 2027",
      titular: "Del colmado pa’ Puerto Rico: «La esquina ’ta en candela» cruza el charco el Día de Reyes",
      corto: "«La esquina ’ta en candela» llega a Puerto Rico",
      cuerpo: "La comedia de Frank Perozo, con Raymond Pozo, Miguel Céspedes, Fausto Mata y Aquiles Correa, llega el 6 de enero a las salas de Caribbean Cinemas en Puerto Rico. Aquí lleva nueve semanas en cartelera y, según sus productores, es la comedia dominicana más destacada de la temporada navideña. La historia pasa casi completa en un colmado de barrio, con un lío que se vuelve viral.",
      cifras: [
        { v: "9", t: "semanas en cartelera en los cines dominicanos" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El colmado se entiende en las dos islas sin traducir nada. Pa’ una marca con ventas en ambos mercados, es una pista de por dónde va el humor compartido.",
      hacer: "Si tu cliente vende en RD y en Puerto Rico, pregunta en Caribbean Cinemas qué pauta de sala queda pa’ la semana de Reyes.",
      fuentes: [
        { nombre: "Acento", url: "https://acento.com.do/cine/del-mercado-dominicano-a-puerto-rico-otra-pelicula-de-frank-perozo-cruza-fronteras-9816440.html" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/12/30/la-esquina-ta-en-candela-llega-a-cines-de-puerto-rico/3762159" }
      ]
    },
    {
      id: "horarios31", dep: "rd", peso: "secundaria", para: ["content", "planning"],
      etiquetas: ["Servicio", "Supermercados", "Año Nuevo"], fecha: "31 dic 2026 – 1 ene 2027",
      titular: "¿Falta el hielo? Jumbo abre hoy hasta las 8:00 p. m. y PriceSmart hasta las 6:00, pero mañana hay muchas puertas cerradas",
      corto: "Los horarios de hoy y de mañana",
      cuerpo: "Revista Mercado confirmó los horarios. Jumbo abre hoy desde las 7:00 a. m., con servicio a domicilio hasta las 4:00 p. m.; mañana solo abren La Romana, Puerto Plata y Bávaro. PriceSmart cierra to’s sus clubes el 1 y vuelve el sábado 2. Ágora Mall abre hoy de 9:00 a. m. a 6:00 p. m. De La Sirena, Nacional, Carrefour y Plaza Lama recomienda confirmar en sus canales. El Metro cierra hoy a las 8:00 p. m.",
      cifras: [
        { v: "4:00 p. m.", t: "termina hoy el servicio a domicilio de Jumbo" },
        { v: "3", t: "tiendas Jumbo abren mañana, 1 de enero" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Hoy la pregunta en los comentarios no es por la campaña: es «¿a qué hora cierran?». El que contesta rápido se lleva la venta y la buena voluntad.",
      hacer: "Fija ahora mismo un post o historia con el horario de hoy y de mañana de cada cliente, y deja a alguien pendiente de los mensajes.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/actualidad/supermercados-el-31-de-diciembre-y-1-de-enero-en-rd-cuales-abren-a-que-hora-cierran-y-que-mas-abre/" }]
    },
    {
      id: "iaempresas", dep: "rd", peso: "secundaria", para: ["data", "planning"],
      etiquetas: ["IA", "Empresas", "Índices"], fecha: "28–30 dic 2026",
      titular: "RD saca 45.1 puntos en el índice latinoamericano de IA, y en la región apenas 6.8 % de las pequeñas empresas la usa",
      corto: "RD saca 45.1 en el índice regional de IA",
      cuerpo: "El índice ILIA 2026 pone al país por debajo de Costa Rica (56.0) y por encima de Panamá (39.3). Esa nota mide el ecosistema del país, no cuántas empresas usan IA. El uso se calcula pa’ toda la región: 27.6 % de las grandes, 12.8 % de las medianas y 6.8 % de las pequeñas. Otro informe, de Boston Consulting Group, deja a RD en el mismo grupo que Argentina, Colombia y México, con capacidades todavía en desarrollo.",
      cifras: [
        { v: "45.1", t: "puntos de RD en el ILIA 2026" },
        { v: "6.8 %", t: "de las pequeñas empresas de América Latina y el Caribe usa IA" },
        { v: "27.6 %", t: "de las grandes la usa" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "En la agencia hablamos de IA to’ el día, pero el cliente pequeño puede estar en cero. Antes de venderle un agente que compra medios, pregúntale si tiene los datos organizados.",
      hacer: "Hazle tres preguntas a un cliente pequeño: qué datos guarda, dónde y quién los usa. De ahí sale el primer proyecto.",
      fuentes: [
        { nombre: "Listín Diario (ILIA)", url: "https://listindiario.com/economia/20261228/6-8-pequenas-empresas-region-ia_935303.html" },
        { nombre: "Listín Diario (BCG)", url: "https://listindiario.com/economia/20261230/chile-ecuador-avanzan-rd-mantiene-desafio-pendiente-frente-ia_935527.html" }
      ]
    }
  ],

  pizarra: ["certificacion", "marcasseries", "promesacumplida", "snapacuerdo", "instagramresumen", "diezmillones"],

  frases: [
    { dep: "medios", texto: "En Google Ads, un solo servicio sin certificar puede apagar la cuenta completa, y borrar el anuncio no la enciende.", uso: "pa’ pedirle los papeles al cliente sin dar muchas vueltas" },
    { dep: "creatividad", texto: "Ikea escondió el precio porque to’ el mundo ya sabe que es barata, y usó el espacio pa’ hablar de calidad.", uso: "pa’ conversaciones sobre qué quitar de un anuncio" },
    { dep: "planning", texto: "El 45 % de los consumidores pierde la confianza si el producto no cumple lo prometido; solo 18 % de los mercadólogos lo vio venir.", uso: "pa’ defender un brief con pruebas" },
    { dep: "rd", texto: "Seis canales dominicanos ya tienen 10 millones de suscriptores o más en YouTube. El más grande no es el que más se menciona.", uso: "pa’ conversaciones sobre creadores y medios locales" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Google Ads y las cuentas en pausa" },
      { id: "creatividad", texto: "Las marcas que producen series" },
      { id: "planning", texto: "La promesa que no se cumple" },
      { id: "data", texto: "El reloj de Snapchat pa’ menores" },
      { id: "content", texto: "Instagram explica tus posts con IA" },
      { id: "rd", texto: "Zoom a RD: los seis de 10 millones" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "certificacion", titulo: "Despega la fecha límite" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la última idea del año" },
    planning: {
      tipo: "hoja", nota: "promesacumplida", titulo: "Arranca la última hoja", mes: "Diciembre",
      revela: "Enero arranca limpio: antes de la primera campaña del año, ponle una prueba a cada promesa. El 45 % de los consumidores pierde la confianza cuando el producto no cumple lo que dice el mercadeo."
    },
    data: {
      tipo: "secreto", nota: "snapacuerdo", titulo: "Destapa el expediente",
      texto: "Snap pagará alrededor de [[US$350 millones]] en ocho cuotas anuales, y los usuarios de 13 a 17 años tendrán por defecto un tope de [[90 minutos diarios]] de videos e historias. El chat se queda abierto."
    },
    content: {
      tipo: "prompt", nota: "instagramresumen", titulo: "Pon a prueba tu caption",
      intro: "Instagram genera con IA un resumen de cada post y a veces lo interpreta mal. Te voy a pegar el caption y la descripción de la imagen de un post de mi marca. Ayúdame con lo siguiente:",
      opciones: [
        "Resume en dos frases de qué trata, usando solo el caption, y dime qué se podría malinterpretar",
        "Señala qué datos faltan pa’ que quede claro: nombre del producto, lugar, fecha o condiciones",
        "Compara el resumen que me dio Instagram con mi caption y marca cada diferencia"
      ],
      cierre: "No inventes datos sobre la marca. Si algo no está en lo que te pegué, dime que falta y deja la decisión final a una persona del equipo."
    },
    rd: {
      tipo: "pregunta", nota: "diezmillones", titulo: "La pregunta del patio",
      p: "¿Cuál es el canal dominicano con más suscriptores en el recuento de Listín Diario?",
      opciones: ["Alofoke Radio Show", "The Nino", "El Alfa"], correcta: 1,
      explicacion: "The Nino va primero con 12.8 millones. El Alfa es tercero, con 11.5, y Alofoke Radio Show acaba de entrar al grupo con 10 millones."
    }
  }
};
