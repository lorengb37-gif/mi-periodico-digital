/*
  El Pulso Publicitario · edición N.º 344 · 10 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 344,
  fechaISO: "2026-12-10",
  fecha: "Jueves 10 de diciembre 2026",
  fechaCorta: "10 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "La máquina compra cada vez más, pero alguien tiene que vigilarla: lo que no se supervisa hoy se vuelve demanda o factura mañana.",
    largo: "Butler/Till va a poner a agentes de IA a comprar la quinta parte de sus medios en 2027, pero con alguien revisando to’ lo que se sale de lo normal. La Corte Suprema de EE. UU. dijo, 9 a 0, que un simple boletín basta pa’ que una ley de privacidad de 1988 proteja al usuario cuyo historial de video llegó a Facebook por un píxel. Y en Australia, TikTok se ganó la primera multa por no entregar papeles sobre los menores. El consejo de hoy: automatiza, pero ponle ojos. Revisa esta semana qué compra, qué mide y qué datos comparte cada cuenta sin que nadie lo esté mirando.",
    corto: "Automatiza, pero ponle ojos: revisa esta semana qué compra, qué mide y qué datos comparte cada cuenta sin que nadie lo vigile.",
    porDep: {
      medios: "Antes de darle presupuesto a un agente, escribe las reglas: cuánto puede gastar, dónde no puede comprar y quién recibe la alerta cuando algo se ve raro.",
      creatividad: "La serie de marca le gana al spot suelto cuando el talento tiene algo que contar fuera de su oficio. Busca esa otra historia antes de escribir el guion.",
      planning: "RD no tiene lista propia en el Year in Search 2026. Si quieres saber qué buscó la gente aquí, tienes que sacarlo tú de Google Trends.",
      data: "Si tu cliente tiene video en su web y un píxel instalado, esa combinación ya es un riesgo legal en EE. UU. Haz el inventario antes de que llegue la carta del abogado.",
      content: "TikTok premia a las marcas que se meten en la conversación que ya existe. Antes de producir, mira qué está diciendo la comunidad de tu cliente.",
      rd: "Turismo se fue a vender el país al metro de Nueva York con Fernandito. Cuando la marca país sale a la calle, las marcas que viven del turismo tienen que salir detrás."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Butler/Till pondrá a agentes de IA a comprar el 20 % de sus medios en 2027, con supervisión · Amazon se queda con la venta de anuncios y patrocinios de Kai Cenat" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "The Farmer’s Dog ficha a A’ja Wilson y la presenta en su serie «Dog Person Bingo» · AT&T suma 160 millones de vistas con «She’s Connected»" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Google publica su Year in Search 2026, pero RD sale sin lista propia · Madison & Wall prevé que la publicidad crezca 6.9 % en 2027" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "La Corte Suprema de EE. UU. amplía, 9 a 0, quién está protegido por la ley de privacidad de video · TikTok recibe la primera multa por la ley australiana de menores de 16" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "TikTok estrena su lista High Growth 30 con E.l.f., Gucci y Deliveroo · Google Analytics prueba Ask Advisor, un asistente con Gemini" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Turismo mete a Fernandito Villalona en el metro de Nueva York y a 32 bailarines en el Rockefeller Center · RD pasa de 11 millones de visitantes · Amplían el horario de venta de alcohol hasta el 5 de enero · Arajet y Air Europa se juntan · Hogares y consumo, con la mora más alta. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "butlertill", dep: "medios", peso: "principal",
      etiquetas: ["IA", "Compra agéntica", "MCP"],
      hilo: "IA que decide",
      titular: "Butler/Till pondrá a agentes de IA a comprar la quinta parte de sus medios en 2027, pero con alguien vigilando",
      corto: "Butler/Till: agentes compran 20 % en 2027",
      cuerpo: "La agencia Butler/Till, que es propiedad de sus empleados, dice que los agentes de IA van a manejar cerca del 10 % de su compra de medios en enero y el doble, alrededor del 20 %, pa’ diciembre de 2027. Su vicepresidente de activación de canales, Ryan Lammela, contó en el Programmatic Marketing Summit de Digiday que el empujón vino del Model Context Protocol (MCP), sobre todo cuando Meta sacó sus herramientas MCP en el verano: eso abrió la puerta a comprar no solo programática, sino también social y search. El plan viene con mucha supervisión: los agentes jalan datos to’ los días y cualquier cosa que se salga de lo configurado se le manda a una persona. Aun así, Lammela espera que la mayor parte de la compra siga siendo «a la manera tradicional». Su primera compra con agentes fue pa’ Geloso Beverage Group, con PubMatic, en las Navidades de 2025.",
      cifras: [
        { v: "20 %", t: "de la compra de medios de Butler/Till que manejarían los agentes de IA pa’ diciembre de 2027" },
        { v: "10 %", t: "lo que manejarían ya en enero" },
        { v: "2028", t: "lo más temprano que WPP espera que su agente de compra maneje compras a escala" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Cada plataforma que abre un servidor MCP se vuelve un lugar donde un agente puede comprar sin integración a la medida. Ya no es una prueba aislada en programática: Meta, search y social entran en el radar, y quien compra tiene que definir las reglas antes de soltar el presupuesto.",
      hacer: "Escoge esta semana una campaña chiquita de un cliente y escribe sus reglas pa’ un agente: tope de gasto, dónde no puede comprar y quién recibe la alerta. Sin eso, no hay prueba.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/butler-till-will-put-a-fifth-of-its-buying-through-agents-next-year-under-supervision/" }]
    },
    {
      id: "kaicenat", dep: "medios", peso: "secundaria",
      etiquetas: ["Creadores", "Amazon", "Twitch"],
      titular: "Amazon se queda con la venta de anuncios y patrocinios de Kai Cenat en Twitch, YouTube y Prime Video",
      corto: "Amazon vende los anuncios de Kai Cenat",
      cuerpo: "Amazon anunció el martes un acuerdo de varios años con el creador Kai Cenat, el streamer número uno de Twitch, que suma más de 97 millones de seguidores. Amazon y su red Wondery van a representar en exclusiva la venta de anuncios y patrocinios de Cenat en Twitch, YouTube y la programación de Amazon. Algunos de sus eventos en vivo saldrán primero en Twitch y Prime Video durante una semana antes de llegar a YouTube, y Amazon MGM Studios tendrá un acuerdo de primera mirada pa’ series. Es el primer gran acuerdo de Amazon con un creador nacido en lo digital.",
      cifras: [
        { v: "97 millones", t: "de seguidores de Kai Cenat en varias plataformas" },
        { v: "1 semana", t: "de exclusiva en Twitch y Prime Video antes de que algunos eventos lleguen a YouTube" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El creador grande ya no se compra como un post: se compra como un canal, con un vendedor de anuncios detrás. Pa’ comprar a Cenat ahora hay que hablar con Amazon.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/amazon-ups-bet-on-creators-with-multiyear-kai-cenat-content-ads-deal/876798/" }]
    },

    {
      id: "farmersdog", dep: "creatividad", peso: "principal",
      etiquetas: ["Deportes", "Contenido de marca", "The Farmer’s Dog"],
      titular: "The Farmer’s Dog ficha a A’ja Wilson y la presenta con sus tres perros en su serie «Dog Person Bingo»",
      corto: "The Farmer’s Dog ficha a A’ja Wilson",
      cuerpo: "The Farmer’s Dog, la marca de comida pa’ perros, anunció una alianza de varios años con A’ja Wilson, estrella de Las Vegas Aces en la WNBA. Wilson lo anunció en el tercer episodio de «Dog Person Bingo», la serie de contenido de la marca, donde habla de sus tres Aussiedoodles: Ace, Deuce y Tre. La marca también va a trabajar con la fundación de Wilson, que ayuda a mujeres jóvenes con dislexia. Es otro paso en deportes: en septiembre se volvió la primera socia oficial de comida pa’ mascotas de la NFL.",
      cifras: [
        { v: "3", t: "Aussiedoodles de A’ja Wilson: Ace, Deuce y Tre" },
        { v: "1.ª", t: "socia oficial de comida pa’ mascotas de la NFL, desde septiembre" },
        { v: "US$247,700M", t: "lo que movería el mercado global de comida pa’ mascotas en 2035, según proyecciones" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La marca no puso a la atleta a sostener el producto: la sentó a hablar de sus perros dentro de una serie propia. El patrocinio se vuelve contenido y el contenido se vuelve el anuncio.",
      hacer: "En la próxima sesión creativa, toma un talento que ya trabaja con un cliente y busca qué tiene que ver su vida personal con el producto. Sal con tres ideas de episodio de dos minutos.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/the-farmers-dog-doubles-down-on-sports-marketing-with-wnbas-aja-wilson/876766/" }]
    },
    {
      id: "att", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Deporte femenino", "Docuserie", "AT&T"],
      titular: "AT&T lleva seis años con «She’s Connected» y ya va por 160 millones de vistas",
      corto: "AT&T: 160 millones de vistas con su docuserie",
      cuerpo: "Desde 2020, AT&T produce «She’s Connected», una serie tipo documental sobre lo que hacen fuera de la cancha atletas como Alex Morgan, Sabrina Ionescu y Renee Montgomery. Según Sabina Ahmed, vicepresidenta asistente de patrocinios de AT&T, la serie suma unos 160 millones de vistas. La marca la usa pa’ sacarle más jugo a sus patrocinios en la WNBA, la NWSL, la selección femenina de EE. UU. y la NCAA.",
      cifras: [
        { v: "160 millones", t: "de vistas de «She’s Connected» en seis años" },
        { v: "2020", t: "año en que arrancó la serie" }
      ],
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/at-and-t-womens-sports-sabrina-ionescu" }]
    },

    {
      id: "yearinsearch", dep: "planning", peso: "principal",
      etiquetas: ["Google", "Búsquedas", "Tendencias"],
      titular: "Google publica su Year in Search 2026, pero RD se queda sin lista propia",
      corto: "Year in Search 2026: RD sin lista propia",
      cuerpo: "Google publicó su Year in Search 2026, el resumen de las búsquedas que más se dispararon en más de 70 países entre el 1 de enero y el 23 de noviembre. No es la lista de lo más buscado: pa’ entrar, un tema tuvo que multiplicar por diez su volumen de búsqueda durante al menos un mes frente al año anterior. Trae listas de eventos, personas, deportes, entretenimiento y música, y un botón «Catch Me Up in AI Mode» pa’ profundizar. En el sitio de Year in Search, República Dominicana aparece como «unavailable»: este año no tiene lista propia.",
      cifras: [
        { v: "70+", t: "países con listas en el Year in Search 2026" },
        { v: "10x", t: "el alza mínima de búsquedas en al menos un mes pa’ que un tema cuente como tendencia" },
        { v: "1 ene – 23 nov", t: "el período que cubre el resumen" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El resumen de fin de año es material de oro pa’ los insights de enero, pero aquí no viene servido. Lo que buscó la gente en RD hay que sacarlo a mano en Google Trends, y eso le da ventaja a la agencia que lo haga primero.",
      hacer: "Antes del viernes, saca en Google Trends (país República Dominicana, últimos 12 meses) las búsquedas en alza de la categoría de tu cliente principal y llévale tres hallazgos pa’l plan de enero.",
      fuentes: [
        { nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/google-shares-its-2026-year-in-search-overview/876882/" },
        { nombre: "Google Year in Search 2026", url: "https://trends.withgoogle.com/year-in-search/2026/" }
      ]
    },
    {
      id: "madisonwall", dep: "planning", peso: "secundaria",
      etiquetas: ["Pronóstico", "Inversión publicitaria", "2027"],
      titular: "Madison & Wall prevé que la publicidad crezca 6.9 % en 2027, y el social pagado sigue tirando pa’lante",
      corto: "Madison & Wall: la publicidad crece 6.9 % en 2027",
      cuerpo: "La consultora Madison & Wall pronosticó que la inversión publicitaria global crecerá 6.9 % en 2027, y que en EE. UU. el alza bajará de 15 % este año a 8.2 % el próximo. Su analista Luke Stillman dijo que la demanda no está cayendo: es una «normalización» después de un año con Mundial y elecciones de medio término. Digiday puso ese número al lado de los de WPP Media (8.5 %) y Dentsu (6.3 %). Según WPP Media, el social pagado ya mueve US$453,900 millones, cerca del 34.5 % de toda la inversión, y crecería 12 % en 2027. Una encuesta de Serviceplan a 655 CMO europeos encontró que 33 % espera subir su presupuesto entre 5 % y 10 %.",
      cifras: [
        { v: "6.9 %", t: "crecimiento global de la publicidad en 2027, según Madison & Wall" },
        { v: "US$453,900M", t: "lo que mueve el social pagado, cerca del 34.5 % del total, según WPP Media" },
        { v: "+12 %", t: "crecimiento del social pagado en 2027, según WPP Media" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/media-buying-briefing-social-and-search-are-set-to-rise-in-2027-even-as-global-ad-spending-cools/" }]
    },

    {
      id: "vppa", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Píxel", "Video"],
      titular: "La Corte Suprema de EE. UU. dice, 9 a 0, que un simple boletín basta pa’ que te proteja la ley de privacidad de video",
      corto: "Corte Suprema amplía la ley de privacidad de video",
      cuerpo: "El miércoles, la Corte Suprema de EE. UU. falló de forma unánime contra Paramount (hoy Skydance) en el caso Salazar v. Paramount. Michael Salazar se suscribió al boletín de 247Sports, un sitio de CBS Sports Digital, y alega que, por el Meta Pixel, Paramount le pasó a Facebook su ID de cuenta y los videos que vio. La empresa decía que él no era «consumidor» bajo la Video Privacy Protection Act de 1988 porque no compró ni alquiló video. La Corte dijo que sí: basta con suscribirse a cualquier bien o servicio de un proveedor de video, aunque no sea video. La ley permite reclamar US$2,500 por cada violación, más daños punitivos. Salazar todavía tiene que probar el resto de su caso, y Paramount puede seguir alegando que 247Sports no es un «proveedor de video».",
      cifras: [
        { v: "9-0", t: "votación de la Corte Suprema a favor de la definición amplia de «consumidor»" },
        { v: "US$2,500", t: "lo que permite reclamar la ley por cada violación, más daños punitivos" },
        { v: "1988", t: "año de la Video Privacy Protection Act" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a Data?",
      toca: "Cualquier sitio que tenga videos, un registro o un boletín y un píxel de anuncios queda más expuesto a demandas en EE. UU. Según AdExchanger, el fallo también puede frenar a los anunciantes que le piden a los medios de streaming más datos de audiencia y por programa.",
      hacer: "Esta semana, haz la lista de los clientes con video en su web, registro o boletín y píxel de Meta o de otra plataforma. Revisa con su equipo legal si el píxel comparte qué video vio cada usuario.",
      fuentes: [
        { nombre: "Ars Technica", url: "https://arstechnica.com/tech-policy/2026/12/scotus-adopts-broad-definition-of-consumer-making-it-easier-to-sue-video-firms/" },
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/daily-news-roundup/thursday-10122026/" }
      ]
    },
    {
      id: "tiktokaustralia", dep: "data", peso: "secundaria",
      etiquetas: ["Menores", "Regulación", "Australia"],
      titular: "TikTok se lleva la primera multa por la ley australiana que prohíbe las redes a menores de 16",
      corto: "Australia multa a TikTok por los menores",
      cuerpo: "La Comisión de eSafety de Australia le puso a TikTok una multa de $239,814 por no entregar los documentos que explican cómo mantiene a los menores de 16 fuera de la app. Es la primera sanción económica desde que el Gobierno endureció la ley en septiembre, cuando subió la multa máxima de $54.6 millones a $109.2 millones. La ley cumple un año y su efecto ha sido limitado: según una encuesta de eSafety publicada en agosto, 81.5 % de los adolescentes australianos por debajo de la edad seguía entrando a las redes prohibidas.",
      cifras: [
        { v: "$239,814", t: "la multa a TikTok" },
        { v: "81.5 %", t: "de los menores australianos seguía entrando a las redes prohibidas, según eSafety" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-fined-for-breaches-of-australias-under-16-social-media-ban/876904/" }]
    },

    {
      id: "highgrowth", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Marcas", "Creadores"],
      titular: "TikTok estrena su High Growth 30: Gucci hizo más de 50 colaboraciones con creadores y Deliveroo creció en triple dígito",
      corto: "TikTok premia a sus 30 marcas que más crecieron",
      cuerpo: "TikTok publicó su primera lista High Growth 30, con las marcas de Europa e Israel que más mejoraron su desempeño en la app en 2026: de belleza, comida y comercio hasta finanzas, salud, tecnología y autos. E.l.f. Beauty se volvió la marca de moda más seguida del Reino Unido probando formatos nuevos; Gucci hizo más de 50 colaboraciones con creadores y creció a doble dígito en ingresos atribuibles a TikTok; y Deliveroo creció a triple dígito con campañas pegadas a la cultura y anuncios Smart+. Según TikTok, el patrón es meterse en las conversaciones y comunidades que ya existen en la app.",
      cifras: [
        { v: "30", t: "marcas de Europa e Israel en la primera lista High Growth 30" },
        { v: "50+", t: "colaboraciones con creadores de Gucci en TikTok" },
        { v: "Triple dígito", t: "crecimiento interanual de Deliveroo en ingresos atribuibles a TikTok" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Son 30 casos con nombre y apellido pa’ enseñarle al cliente que en TikTok no gana el que más publica, sino el que se mete en la conversación con creadores y formatos nuevos.",
      hacer: "Escoge tres marcas de la lista que se parezcan a tus clientes, revisa sus perfiles en TikTok y arma una lámina con lo que se puede copiar esta misma temporada.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/tiktok-showcases-top-performing-brands-of-2026/876912/" }]
    },
    {
      id: "askadvisor", dep: "content", peso: "secundaria",
      etiquetas: ["IA", "Google Analytics", "Gemini"],
      hilo: "IA que decide",
      titular: "Google Analytics prueba Ask Advisor: le preguntas a Gemini por qué bajaron las ventas y te lo explica",
      corto: "Google Analytics estrena Ask Advisor",
      cuerpo: "Google Analytics agregó Ask Advisor, una experiencia «agéntica» de conversación hecha con modelos Gemini. Responde preguntas sobre tu propiedad con hallazgos, gráficas y enlaces a reportes, y también busca el porqué. El ejemplo de Google: «muéstrame los ingresos de 2026 por mes y qué edades convierten mejor», y después «¿por qué bajó la conversión durante la Cyber Week y dónde se fueron los compradores?». Va en beta pa’ propiedades en inglés.",
      cifras: [
        { v: "Beta", t: "solo pa’ propiedades de Google Analytics en inglés" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/google-analytics-adds-ai-data-tool/876758/" }]
    },

    {
      id: "mitur-ny", dep: "rd", peso: "principal", para: ["creatividad", "medios"],
      etiquetas: ["Turismo", "Mitur", "Activación"], fecha: "9 dic 2026 · Nueva York",
      titular: "Turismo mete a Fernandito en el metro de Nueva York y a 32 bailarines en la pista del Rockefeller Center",
      corto: "Fernandito y RD toman el metro de Nueva York",
      cuerpo: "Nueva York.— El Ministerio de Turismo llevó «Siente la República Dominicana» a la calle: vagones del metro de Nueva York vestidos con imágenes del país, una estrategia que también llegará a Boston y Filadelfia. El miércoles, Fernando Villalona cantó «Dominicano soy» en la estación de la calle 14 con la Octava Avenida, con cientos de personas y banderas, y el ministro David Collado anunció una coreografía de 32 bailarines en la pista de hielo del Rockefeller Center que forma las iniciales RD. Sigue la línea de «Subway to Paradise», que usa el metro desde diciembre de 2025. Según Collado, Nueva York aporta más de un millón de turistas al año.",
      cifras: [
        { v: "32", t: "bailarines en la pista de hielo del Rockefeller Center" },
        { v: "1 millón+", t: "de turistas al año que aporta Nueva York, según Collado" },
        { v: "4.5 millones", t: "de visitantes al año que aporta EE. UU., el principal mercado emisor" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La marca país está haciendo activación de calle en la ciudad con más dominicanos fuera del patio, justo en Navidad. Es una vitrina pa’ las marcas que le venden a la diáspora o viven del turismo.",
      hacer: "Si tienes un cliente de remesas, aerolínea, bebida u hotel, propónle esta semana una pieza en redes que se monte sobre «Siente la República Dominicana» y hable con la diáspora de Nueva York.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2026/12/09/republica-dominicana-lanza-promocion-turistica-en-estados-unidos/3744396" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/09/fernandito-villalona-lleva-el-sabor-dominicano-al-tren-de-ny/3745050" }
      ]
    },
    {
      id: "turistas", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Turismo", "Datos"], fecha: "9 dic 2026",
      titular: "RD pasa de 11 millones de visitantes, pero en noviembre llegaron 6 % menos turistas de EE. UU.",
      corto: "RD pasa de 11 millones de visitantes",
      cuerpo: "Santo Domingo.— Entre enero y noviembre llegaron 11,093,248 visitantes, 7.9 % más que en el mismo período de 2025, según cifras preliminares de Mitur: 8,504,211 por avión y 2,589,037 en cruceros. En noviembre fueron 1,049,772, un alza de 4.9 %. Pero EE. UU., el mercado principal, bajó 6 % (14,444 turistas menos) y Puerto Rico 8 %, mientras Colombia subió 41 %, Argentina 30 % y Brasil 34 %. Punta Cana creció 6 % y Las Américas bajó 0.5 %.",
      cifras: [
        { v: "11,093,248", t: "visitantes de enero a noviembre de 2026" },
        { v: "−6 %", t: "turistas de EE. UU. en noviembre" },
        { v: "+41 %", t: "turistas de Colombia en noviembre" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/turismo/2026/12/09/republica-dominicana-supera-la-llegada-de-11-millones-de-visitantes/3744343" }]
    },
    {
      id: "horario", dep: "rd", peso: "secundaria", para: ["medios", "planning"],
      etiquetas: ["Bebidas", "Temporada", "Regulación"], fecha: "10 dic 2026 – 5 ene 2027",
      titular: "Interior y Policía extiende el horario de venta de alcohol hasta el 5 de enero",
      corto: "Más horario pa’ vender alcohol hasta el 5 de enero",
      cuerpo: "Santo Domingo.— Por la Resolución MIP-RR-0014-2026, el Ministerio de Interior y Policía extendió el horario de expendio de bebidas alcohólicas desde este 10 de diciembre hasta el 5 de enero. Colmados y colmadones pueden vender hasta la 1:00 de la madrugada de domingo a jueves y hasta las 2:00 viernes y sábados. Discotecas, bares, restaurantes, centros de eventos y casinos, hasta las 3:00 y las 4:00. Las madrugadas del 25 de diciembre y del 1 de enero no tendrán límite. Las tiendas de licores, cafeterías y car wash se quedan con su horario de siempre, hasta la medianoche.",
      cifras: [
        { v: "1:00 / 2:00", t: "cierre de colmados: domingo a jueves / viernes y sábado" },
        { v: "3:00 / 4:00", t: "cierre de discotecas, bares y restaurantes" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ los clientes de bebidas, la noche se alarga casi cuatro semanas: más horas de consumo en el punto de venta y más espacio pa’ activaciones nocturnas.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/amplian-horario-de-venta-de-romo-en-navidad/" }]
    },
    {
      id: "arajet", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Aviación", "Turismo"], fecha: "9 dic 2026",
      titular: "Arajet y Air Europa se juntan pa’ conectar Europa con América a través de RD",
      corto: "Arajet y Air Europa: un solo boleto vía RD",
      cuerpo: "La dominicana Arajet y la española Air Europa firmaron un acuerdo pa’ combinar sus vuelos usando a RD como puente: los pasajeros de Air Europa podrán llegar a los destinos de Arajet con un solo boleto, conectando por Santo Domingo y Punta Cana. La venta se espera pa’l primer trimestre de 2027. Air Europa vuela a 15 países de América y Arajet cubre 32 destinos en el continente.",
      cifras: [
        { v: "32", t: "destinos de Arajet en América" },
        { v: "T1 2027", t: "cuando se espera abrir la venta" }
      ],
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/arajet-y-air-europa-se-juntan-para-conectar-europa-con-america-via-rd/" }]
    },
    {
      id: "mora", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Banca", "Consumo", "Datos"], fecha: "10 dic 2026",
      titular: "Los hogares y el consumo cargan con la mora más alta de la banca dominicana",
      corto: "Hogares y consumo, con la mora más alta",
      cuerpo: "Santo Domingo.— Según el informe trimestral de la Superintendencia de Bancos, a septiembre de 2026 las actividades de los hogares tenían la mayor morosidad del sistema, con 9.30 %, seguidas del consumo, con 3.80 %. En hogares, la reestructuración de créditos llegó a 27.5 %. La cartera de consumo subió de RD$643,124 millones a RD$668,179 millones en un año. La cartera total alcanzó RD$2.531 billones, 8.1 % más, y la morosidad de la cartera privada bajó a 1.67 %.",
      cifras: [
        { v: "9.30 %", t: "morosidad de las actividades de los hogares" },
        { v: "3.80 %", t: "morosidad del consumo" },
        { v: "RD$668,179M", t: "cartera de consumo a septiembre de 2026" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391448/hogares-y-consumo-con-la-mora-mas-alta-en-la-banca-dominicana/" }]
    }
  ],

  /* La pizarra de portada: qué notas entran en la lectura de 60 s, en orden. */
  pizarra: ["butlertill", "farmersdog", "yearinsearch", "vppa", "highgrowth", "mitur-ny"],

  frases: [
    { dep: "medios", texto: "Butler/Till va a dejar que los agentes compren la quinta parte de sus medios, pero ninguno compra sin que alguien lo esté mirando.", uso: "pa’ conversaciones de IA y compra de medios" },
    { dep: "data", texto: "La Corte Suprema dijo, 9 a 0, que suscribirse a un boletín basta pa’ que te proteja una ley de privacidad de video de 1988.", uso: "pa’ conversaciones de píxeles y privacidad" },
    { dep: "planning", texto: "Google sacó su Year in Search en más de 70 países, y RD no tiene lista propia: lo nuestro hay que buscarlo a mano.", uso: "pa’ conversaciones de insights y planificación de enero" },
    { dep: "rd", texto: "Turismo vendió el país en el metro de Nueva York con «Dominicano soy»: la marca país salió a la calle a buscar a la diáspora.", uso: "pa’ conversaciones con clientes de turismo y remesas" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Agentes compran el 20 % en Butler/Till" },
      { id: "creatividad", texto: "A’ja Wilson y «Dog Person Bingo»" },
      { id: "planning", texto: "Year in Search 2026 sin lista de RD" },
      { id: "data", texto: "La Corte Suprema y la ley de video" },
      { id: "content", texto: "El High Growth 30 de TikTok" },
      { id: "rd", texto: "Zoom a RD: Fernandito en el metro de Nueva York" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "butlertill", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "yearinsearch", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "RD no tiene lista propia en el Year in Search 2026. Antes de enero, saca de Google Trends lo que más subió en la categoría de tu cliente y llévalo al plan."
    },
    data: {
      tipo: "secreto", nota: "vppa", titulo: "Destapa el expediente",
      texto: "La Corte Suprema de EE. UU. falló [[9 a 0]] que suscribirse a un boletín basta pa’ estar protegido por la ley de privacidad de video, que permite reclamar [[US$2,500]] por cada violación."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "askadvisor", titulo: "Arma tu pregunta pa’ Ask Advisor",
      intro: "Con Ask Advisor en Google Analytics y la propiedad de mi cliente, ayúdame con lo siguiente:",
      opciones: [
        "Muéstrame los ingresos de 2026 por mes y qué edades convierten mejor",
        "Dime por qué bajó la conversión durante la Cyber Week y dónde se fueron los compradores",
        "Sugiéreme qué preguntas hacer pa’ planificar el primer trimestre de 2027"
      ],
      cierre: "Señala qué conclusiones conviene verificar a mano en los reportes antes de llevárselas al cliente."
    },
    rd: {
      tipo: "pregunta", nota: "mitur-ny", titulo: "La pregunta del patio",
      p: "¿Qué canción cantó Fernando Villalona en el metro de Nueva York pa’ la promoción de Turismo?",
      opciones: ["«Dominicano soy»", "«Tabaco y ron»", "«Quisqueya»"], correcta: 0,
      explicacion: "Cantó «Dominicano soy» en la estación de la calle 14, dentro de «Siente la República Dominicana», que también lleva 32 bailarines al Rockefeller Center."
    }
  }
};
