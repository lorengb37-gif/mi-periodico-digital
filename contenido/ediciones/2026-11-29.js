/*
  El Pulso Publicitario · edición N.º 333 · 29 de noviembre de 2026
  ------------------------------------------------
  Estructura según la plantilla del 11 de septiembre de 2026.
*/
window.EDICION = {
  numero: 333,
  fechaISO: "2026-11-29",
  fecha: "Domingo 29 de noviembre 2026",
  fechaCorta: "29 nov 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes del Cyber Monday, lee la letra chiquita: lo que la plataforma prohíbe, lo que el navegador manda y lo que el cliente de verdad compró.",
    largo: "El Viernes Negro pasó de US$13,000 millones en línea en EE. UU. y lo social ya mueve 7 % de los pedidos. Pero la semana también trae letra chiquita: Google no deja usar su meta de citas en campañas de salud, a Perplexity la demandan porque su navegador mandaba datos con el asistente apagado y en Bing ya cuesta distinguir el anuncio de la respuesta. Aquí, el dengue sube 146 % y La Altagracia carga con casi la mitad de los casos. El consejo de hoy: antes del lunes, revisa las reglas de cada plataforma que toca tu cliente, y no solo los precios.",
    corto: "Antes del lunes, revisa con cada cliente una regla de plataforma, un permiso de datos y un número de ventas. Tres cosas, una hora.",
    porDep: {
      medios: "Si tienes clientes de salud en Google Ads, revisa hoy qué meta de conversión usan. Una regla que nadie leyó te puede tumbar la campaña.",
      creatividad: "Too Good To Go convirtió el pan viejo en un osito. Busca en la categoría de tu cliente lo que se bota y pregúntate qué juego sale de ahí.",
      planning: "Lo social ya mueve 7 % de los pedidos en línea del Viernes Negro en EE. UU. Si el plan de diciembre no tiene creadores ni compras desde redes, le falta un pedazo.",
      data: "Haz la lista de los navegadores y extensiones con IA que usa el equipo, y apaga lo que no hace falta en las cuentas de clientes.",
      content: "Si un cliente le paga a clippers, pide vistas verificadas y reglas claras. A US$1 por mil vistas, el ahorro se va si los clips salen fuera de contexto.",
      rd: "El dengue sube y se concentra en La Altagracia. Si tu cliente vive del turismo o de la salud, un mensaje útil vale más que un descuento."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Google Ads no deja usar su meta de citas en campañas de salud · En Bing, los anuncios de AI Mode pierden el borde y se confunden con la respuesta" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Too Good To Go y BBDO Italia convierten el pan viejo en un osito · Verizon pone a Jonathan Bailey de Scrooge pa’ vender su Viernes Negro con humor" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "El Viernes Negro en línea pasa de US$13,000 millones y lo social mueve 7 % de los pedidos · Shopify: las ventas que llegan por agentes de IA se multiplican por 3.3" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Demandan a Perplexity porque Comet mandaba datos con el asistente apagado · Seis cadenas de gasolina, en los tribunales por un software de precios con IA" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "La economía del clipping cambia: las plataformas aprietan y los creadores se lo llevan pa’ la casa · Emplifi: 90 % de los equipos dice que la IA le subió la producción" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "El dengue sube 146 % y La Altagracia concentra casi la mitad · Comerciantes de la Duarte hablan de hasta 80 % más ventas · «Dominicanos A Simple Vista» llega a Univision y ViX · WhatsApp prueba stickers con audio" }
  },

  notas: [
    {
      id: "googlecitas", dep: "medios", peso: "principal",
      etiquetas: ["Search", "Google Ads", "Salud", "Conversiones"],
      titular: "Google Ads no deja usar su meta de citas en campañas de salud, aunque la opción aparezca en la cuenta",
      corto: "Google Ads cierra la meta de citas a la salud",
      cuerpo: "Google Ads tiene una meta de conversión «Book Appointment» que junta tres fuentes de reservas pa’ que la puja automática las persiga: las que llegan por plataformas de reservas de terceros, las del sitio web con el tag de Google y las llamadas desde el anuncio que pasan de un tiempo mínimo. También permite botones como «Book», «Schedule» o «Reserve». Pero la página de ayuda de Google dice que no se permiten enlaces ni metas de citas en campañas de salud, y que esos anunciantes, aunque vean la opción en su cuenta, no deben escogerla ni usarla. La página no define qué es una campaña de salud, y la lista de socios de reservas incluye nombres de salud como Zocdoc.",
      cifras: [
        { v: "531", t: "socios de reservas en la lista de Google, según el conteo de PPC Land, con nombres de salud incluidos" },
        { v: "3", t: "fuentes que junta la meta: socios de reservas, sitio web y llamadas desde el anuncio" },
        { v: "15", t: "conversiones en 30 días que Google sugiere como mínimo a nivel de cuenta" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Clínicas, laboratorios, odontólogos y centros de estética son de los que más pautan en búsqueda en el patio. Si alguno tiene activada esa meta, la campaña puede chocar con la política y la puja se queda optimizando hacia algo que Google no permite.",
      hacer: "Revisar esta semana las cuentas de clientes de salud en Google Ads, confirmar si alguna campaña usa la meta de citas y moverla a una conversión propia, como un formulario o una llamada medida.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-ads-bans-healthcare-campaigns-from-its-appointment-booking-goal/" }]
    },
    {
      id: "bingai", dep: "medios", peso: "secundaria",
      etiquetas: ["Search", "Microsoft Advertising", "Bing", "IA"],
      titular: "En Bing, los anuncios de AI Mode pierden el borde y se confunden con la respuesta",
      corto: "Los anuncios de Bing AI Mode se mezclan con la respuesta",
      cuerpo: "Search Engine Roundtable reportó que los anuncios dentro de las respuestas de AI Mode en Bing ya no traen el borde que los separaba y se mezclan con la respuesta orgánica, según ejemplos que compartió Khushal Bherwani. Antes los anuncios iban enmarcados, y a principios de 2026 Bing ya usaba etiquetas de «patrocinado» casi transparentes. El mismo medio recordó que Microsoft ha servido anuncios en Copilot desde 2024, según confirmó Navah Hopkins, de Microsoft.",
      cifras: [
        { v: "2024", t: "año desde el que Microsoft sirve anuncios en Copilot" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un anuncio que se parece a la respuesta puede sacar más clics, pero también clics de gente que no sabía que era pauta. Eso cambia cómo se lee el CTR y la tasa de conversión de esas campañas.",
      fuentes: [
        { nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/bing-ai-mode-ads-differentiate-42625.html" },
        { nombre: "Search Engine Roundtable", url: "https://www.seroundtable.com/microsoft-advertising-ads-in-copilot-42629.html" }
      ]
    },

    {
      id: "teddybread", dep: "creatividad", peso: "principal",
      etiquetas: ["Campaña", "Too Good To Go", "BBDO", "Sostenibilidad"],
      titular: "Too Good To Go y BBDO Italia convierten el pan viejo en un osito pa’ jugar con los niños",
      corto: "El pan viejo se vuelve osito con BBDO Italia",
      cuerpo: "Too Good To Go y la cadena de supermercados italiana Bennet lanzaron «Teddy Bread», de BBDO Italia: un kit de cocina que convierte el pan viejo en un osito de peluche hecho en casa, pa’ que rescatar comida sea un juego en familia con los niños. La campaña va en 48 tiendas Bennet y sigue en la app de Too Good To Go, con Surprise Bags especiales y un recetario en línea. Parte de un dato: en Italia se botan 60 millones de kilos de pan al año.",
      cifras: [
        { v: "60M kg", t: "de pan que se botan al año en Italia, según la campaña" },
        { v: "48", t: "tiendas Bennet donde se mueve el kit" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "La idea no regaña a nadie por botar comida: le da a la familia algo que hacer con lo que sobra, y amarra tienda, producto y app en un solo gesto. Es un formato que se puede copiar en cualquier categoría con desperdicio, desde la panadería del colmado hasta el supermercado.",
      hacer: "Sesión de 45 minutos esta semana: escoger un cliente con producto que se bota o se pierde, y sacar tres ideas que conviertan ese sobrante en un juego o un kit pa’ la familia en Navidad.",
      fuentes: [{ nombre: "Ads of the World", url: "https://www.adsoftheworld.com/campaigns/teddy-bread" }]
    },
    {
      id: "verizon", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Verizon", "Navidad", "Humor"],
      titular: "Verizon pone a Jonathan Bailey de Scrooge pa’ vender su Viernes Negro con humor, no con lágrimas",
      corto: "Verizon hace Scrooge con Jonathan Bailey",
      cuerpo: "El equipo creativo interno de Verizon, con la directora Amber Schaefer de Partizan, hizo una parodia de «Cuento de Navidad» en la que Jonathan Bailey es un Scrooge encantador y Ego Nwodim es el Fantasma de la Navidad Presente. La pieza empuja las ofertas de Viernes Negro de Verizon y salió con un detrás de cámaras y tomas falsas. Ricardo Aspiazu, de Verizon, la llamó una parodia «pícara y exagerada» que cambia el sentimentalismo por el humor.",
      cifras: [
        { v: "In-house", t: "la hizo el equipo creativo interno de Verizon, con dirección de Partizan" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "En una temporada llena de piezas hechas a mano y de lágrimas, el humor se nota. Y el detrás de cámaras y las tomas falsas le estiran la vida a la idea en redes.",
      fuentes: [{ nombre: "Muse by Clios", url: "https://musebyclios.com/advertising/for-verizon-jonathan-baileys-hottie-scrooge-temps-ego-nwodim/" }]
    },

    {
      id: "viernesnegro", dep: "planning", peso: "principal",
      etiquetas: ["Temporada", "Viernes Negro", "E-commerce", "Social"],
      titular: "El Viernes Negro en línea pasa de US$13,000 millones en EE. UU., y lo social ya mueve 7 % de los pedidos",
      corto: "Viernes Negro: US$13,000M en línea y 7 % desde redes",
      cuerpo: "Según Adobe Analytics, citada por Retail Dive, el gasto en línea del Viernes Negro en EE. UU. pasó de US$13,000 millones, más de 11 % arriba del año pasado. Salesforce encontró que las redes sociales generaron 7 % de los pedidos en línea en EE. UU., más de 80 % arriba, y que el tráfico que llega desde recomendaciones de chatbots de IA subió 110 %. Michael Brown, de Kearney, dijo que los compradores casi no le hicieron caso a las ofertas de menos de 30 % a 50 %. Los resultados del cuarto trimestre completo todavía no están.",
      cifras: [
        { v: "US$13,000M+", t: "gasto en línea del Viernes Negro en EE. UU., más de 11 % arriba (Adobe)" },
        { v: "7 %", t: "de los pedidos en línea en EE. UU. vino de redes sociales, más de 80 % arriba (Salesforce)" },
        { v: "+110 %", t: "tráfico desde recomendaciones de chatbots de IA (Salesforce)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Hay dos señales pa’ diciembre: el descuento chiquito ya no mueve a nadie, y las redes y la IA pasaron de inspirar a vender. Un plan de temporada que deja eso fuera se queda corto.",
      hacer: "Antes del Cyber Monday, revisar con cada cliente de e-commerce qué parte de las ventas del Viernes Negro llegó desde redes y desde chatbots, y mover presupuesto de diciembre hacia lo que trajo pedidos.",
      fuentes: [{ nombre: "Retail Dive", url: "https://www.retaildive.com/news/winners-and-losers-black-friday-2026/875821/" }]
    },
    {
      id: "shopify", dep: "planning", peso: "secundaria",
      etiquetas: ["Comercio agéntico", "Shopify", "IA"],
      titular: "Shopify: las ventas que llegan por agentes de IA se multiplican por 3.3 en su primer Viernes Negro de verdad",
      corto: "Shopify: ventas por agentes de IA, 3.3 veces más",
      cuerpo: "En CNBC, el presidente de Shopify, Harley Finkelstein, dijo el Viernes Negro que las ventas que llegan por agentes de IA iban unas 3.3 veces arriba frente al año pasado, sin dar la base ni el período. En plena mañana, sus comercios vendían unos US$2.3 millones por minuto y 26,000 de ellos ya tenían su mejor día de ventas. PPC Land advierte que eran lecturas en vivo, antes del pico del mediodía, y que el número firme será el conteo del fin de semana.",
      cifras: [
        { v: "3.3x", t: "ventas por agentes de IA frente al año pasado, según Shopify" },
        { v: "US$2.3M", t: "por minuto en ventas, lectura en vivo de la mañana" },
        { v: "26,000", t: "comercios que ya tenían su mejor día" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/shopifys-president-puts-ai-agent-sales-up-3-3x-as-black-friday-opens/" }]
    },

    {
      id: "comet", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Perplexity", "Navegadores con IA", "Demanda"],
      titular: "Demandan a Perplexity porque su navegador Comet mandaba cada página visitada aunque el asistente estuviera apagado",
      corto: "Demandan a Perplexity por los datos de Comet",
      cuerpo: "Dos usuarios de California, representados por Edelson PC, demandaron a Perplexity el 27 de noviembre en el tribunal federal del distrito norte de California. Dicen que Comet, el navegador con IA de Perplexity, manda a sus servidores la dirección completa de cada página visitada, que puede incluir lo que la persona buscó, aun después de apagar el interruptor del «Comet Assistant». Según la demanda, cada envío lleva identificadores del equipo y del visitante y pasa por tres extensiones que se instalan solas. Piden daños bajo la ley federal de comunicaciones y la ley de privacidad de California, que fija US$5,000 por violación. Son acusaciones todavía sin probar.",
      cifras: [
        { v: "US$5,000", t: "por violación bajo la ley de privacidad de California" },
        { v: "3", t: "extensiones instaladas solas por las que pasarían los datos, según la demanda" },
        { v: "27 nov", t: "fecha en que se presentó la demanda" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a los de data?",
      toca: "Los navegadores y extensiones con IA entraron a las agencias rapidito, y muchos se usan dentro de cuentas de clientes, plataformas de anuncios y dashboards. Si un interruptor de privacidad no hace lo que dice, lo que se escapa son datos del cliente.",
      hacer: "Hacer esta semana la lista de navegadores y extensiones con IA que usa el equipo, revisar qué permisos tienen y prohibirlos en las sesiones donde se manejan cuentas y datos de clientes hasta que haya una política.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/perplexity-faces-lawsuit-claiming-its-browser-tracked-users-who-opted-out/" }]
    },
    {
      id: "kalibrate", dep: "data", peso: "secundaria",
      etiquetas: ["Precios con IA", "Competencia", "Demanda"],
      titular: "Seis cadenas de gasolina de EE. UU., en los tribunales por usar el mismo software de precios con IA",
      corto: "Gasolineras demandadas por un software de precios con IA",
      cuerpo: "Una demanda colectiva presentada el 25 de noviembre en Pensilvania acusa a Kalibrate Pricing y a seis cadenas, entre ellas Wawa, Speedway y Murphy USA, de compartir precios y datos de ventas con el mismo software, Kalibrate Fuel Pricing, que habría fijado precios pa’ que las estaciones no compitieran entre ellas. Los demandantes estiman sobreprecios de unos 4 centavos por galón, con base en un estudio alemán, no en estaciones de EE. UU. Kalibrate ha negado compartir datos entre sus clientes.",
      cifras: [
        { v: "6", t: "cadenas de combustible demandadas junto a Kalibrate" },
        { v: "4 ¢", t: "por galón de sobreprecio estimado por los demandantes" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/wawa-speedway-and-4-other-gas-chains-face-suit-over-shared-ai-pricing-tool/" }]
    },

    {
      id: "clipping", dep: "content", peso: "principal",
      etiquetas: ["Creadores", "Clipping", "TikTok", "YouTube", "Instagram"],
      titular: "La economía del clipping cambia: las plataformas aprietan y los creadores se llevan los clips pa’ la casa",
      corto: "El clipping cambia: las plataformas aprietan",
      cuerpo: "Digiday cuenta que el clipping, recortar pedazos de videos largos pa’ crecer la audiencia del creador o promover una marca, se volvió un negocio de distribución de mil millones de dólares. Ahora TikTok y YouTube aprietan las reglas contra el contenido no original y el reposteo masivo, e Instagram estrenó una función que deja a los creadores encontrar videos iguales a los suyos y ocultarlos o ponerles crédito. Twitch va al revés y le mete más al clipping. Según Clip Tech, las marcas pagan de US$1 a US$4 por mil vistas verificadas de clips, frente a US$10 a US$80 o más del paid social tradicional. Varios expertos recomiendan que el creador tenga su propio equipo de clippers pa’ controlar y medir mejor.",
      cifras: [
        { v: "US$1–4", t: "por mil vistas verificadas que pagan las marcas por clipping, según Clip Tech" },
        { v: "US$10–80+", t: "por mil en el paid social tradicional, como comparación" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "El clipping sale barato, pero viene con riesgo de vistas falsas, clips fuera de contexto y problemas de seguridad de marca. Y con las plataformas apretando, una campaña montada en reposteos puede perder alcance de un día pa’ otro.",
      hacer: "Si algún cliente usa clippers, pedir esta semana el reporte de vistas verificadas y revisar 10 clips al azar pa’ confirmar que cumplen las reglas de originalidad de TikTok y YouTube.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/the-clipping-economy-is-changing-as-platforms-crack-down-and-creators-seek-control/" }]
    },
    {
      id: "emplifi", dep: "content", peso: "secundaria",
      etiquetas: ["IA", "Equipos sociales", "Video corto", "Estudio"],
      titular: "Emplifi: 90 % de los equipos de redes dice que la IA le subió la producción, y la mayoría no se achicó",
      corto: "Emplifi: la IA sube la producción de los equipos",
      cuerpo: "En su reporte State of Social Media Marketing 2027, Emplifi encuestó a 405 gerentes, directores y ejecutivos de mercadeo. El 90 % dijo que la IA aumentó la producción de su equipo, 54 % dijo que su equipo de redes creció en vez de achicarse, 55 % espera que el video corto gane relevancia y 69 % dice que las herramientas de IA le ahorran por lo menos tres horas a la semana en reportes.",
      cifras: [
        { v: "90 %", t: "dice que la IA aumentó la producción del equipo" },
        { v: "69 %", t: "se ahorra por lo menos 3 horas a la semana en reportes con IA" },
        { v: "405", t: "líderes de mercadeo encuestados" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/emplifi-shares-notes-on-social-media-marketing-trends/875699/" }]
    },

    {
      id: "dengue", dep: "rd", peso: "principal", para: ["planning", "creatividad", "data"],
      etiquetas: ["Salud", "Bien público", "Turismo"], fecha: "28 nov 2026",
      titular: "El dengue sube 146 % en RD y La Altagracia carga con casi la mitad de los casos",
      corto: "El dengue sube 146 % y La Altagracia encabeza",
      cuerpo: "Santo Domingo.— Con datos del boletín epidemiológico de Salud Pública hasta la semana 45, Diario Libre reporta 699 casos confirmados de dengue hasta el 14 de noviembre, frente a 284 en el mismo período de 2025: 415 más, un alza de 146 %. En las últimas cuatro semanas se confirmaron 218 casos, más de 11 veces los 19 de 2025. La Altagracia encabeza con 321, seguida de Santo Domingo (67) y La Romana (48). El grupo más afectado es el de 10 a 19 años, con 283 casos. Salud Pública pide eliminar recipientes con agua, tapar depósitos e ir al médico ante la fiebre, sin automedicarse.",
      cifras: [
        { v: "+146 %", t: "casos confirmados de dengue frente a 2025" },
        { v: "321", t: "casos en La Altagracia, la provincia que más tiene" },
        { v: "62.4 %", t: "del total entre La Altagracia, Santo Domingo y La Romana" },
        { v: "10–19", t: "años: el grupo con más casos (283)" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La Altagracia es el corazón del turismo, y el pico llega justo antes de la temporada alta. Hoteles, farmacias, repelentes, seguros y marcas de limpieza tienen una razón pa’ hablar, y los mensajes de prevención pa’ jóvenes van por redes, no por la TV del mediodía.",
      hacer: "Esta semana, proponer a un cliente de salud, farmacia o limpieza una pieza de prevención con las recomendaciones de Salud Pública, segmentada a La Altagracia, Santo Domingo y La Romana y pensada pa’ jóvenes de 10 a 19 años y sus padres.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/salud/2026/11/28/casos-de-dengue-aumentan-un-146--en-comparacion-con-2025/3734525" }]
    },
    {
      id: "duarte80", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Consumo", "Viernes Negro", "Comercio"], fecha: "27–28 nov 2026",
      titular: "En la Duarte hablan de hasta 80 % más ventas: «aquí es el mes completo de Black Friday»",
      corto: "Comerciantes de la Duarte: hasta 80 % más ventas",
      cuerpo: "Santo Domingo.— En el balance del fin de semana, comerciantes de la avenida Duarte con París le dijeron a El Día que sus ventas subieron hasta 80 % (un dato de los vendedores, no medido por el periódico). En Plaza Lama lo que más salió fueron neveras, lavadoras y bocinas, y varias tarjetas de crédito y débito daban descuentos. Diario Libre vio mucho movimiento en Villa Consuelo y la Duarte, con gente saliendo con varias bolsas, mientras en las plazas la mañana estuvo floja y algunos compradores dijeron que las ofertas no llenaron sus expectativas.",
      cifras: [
        { v: "hasta 80 %", t: "más ventas, según comerciantes de la Duarte" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "El dato nuevo es el balance: la calle comercial vendió más que la plaza en la mañana, y la tarjeta con descuento siguió siendo el gancho. Pa’ diciembre, la Duarte y Villa Consuelo merecen su espacio en el plan.",
      fuentes: [
        { nombre: "El Día", url: "https://eldia.com.do/comerciantes-reportan-satisfaccion-por-altas-ventas-en-el-black-friday/" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/economia/consumo/2026/11/27/efervescencia-en-las-calles-por-el-viernes-negro/3733669" }
      ]
    },
    {
      id: "simplevista", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["TV", "Diáspora", "Streaming"], fecha: "26 nov 2026",
      titular: "«Dominicanos A Simple Vista» llega a Univision y ViX el 20 de diciembre",
      corto: "«Dominicanos A Simple Vista» va por Univision",
      cuerpo: "La periodista y productora Marianne Cruz anunció en «Despierta América» que la serie documental «Dominicanos A Simple Vista», en su edición de Florida, se transmitirá por Univision y en vivo por ViX el domingo 20 de diciembre a las 3:00 p. m. (hora del Este). Llega a Nueva York, Nueva Jersey, Connecticut, Miami, Orlando, Tampa y Puerto Rico. Las entregas anteriores recorrieron Nueva York, Madrid, Boston y Florida.",
      cifras: [
        { v: "20 dic", t: "fecha de transmisión, 3:00 p. m. hora del Este" },
        { v: "7", t: "mercados: NY, NJ, Connecticut, Miami, Orlando, Tampa y Puerto Rico" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es una vitrina pa’ la diáspora en plena Navidad, cuando más se mandan remesas y se compran pasajes. Bancos, remesadoras, aerolíneas y marcas de nostalgia tienen ahí un público hecho a la medida.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/390165/marianne-cruz-anuncia-que-dominicanos-a-simple-vista-se-transmitira-por-univision/" }]
    },
    {
      id: "stickersaudio", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["WhatsApp", "Redes", "Formatos"], fecha: "28 nov 2026",
      titular: "WhatsApp empieza a soltar los stickers con audio de hasta 10 segundos, poco a poco",
      corto: "WhatsApp prueba stickers con audio",
      cuerpo: "Revista Mercado explica que WhatsApp empezó el 24 de noviembre a activar, poco a poco y cuenta por cuenta, en Android y iPhone, los stickers con audio. Los estáticos llevan hasta 10 segundos de voz o de un audio guardado; los animados hechos con video conservan 5 segundos del sonido original. El sonido solo suena si quien lo recibe toca el sticker y respeta el modo silencio. El que todavía no tiene el editor puede recibir, guardar y reenviar los que le lleguen. Meta no ha dado fecha pa’ todo el mundo.",
      cifras: [
        { v: "10 s", t: "de audio en un sticker estático" },
        { v: "24 nov", t: "fecha en que empezó la activación gradual" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "En RD el grupo de WhatsApp manda. Un sticker con la voz o el jingle de la marca es un formato que la gente reenvía sola, si es gracioso y no huele a anuncio.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/technology/whatsapp-stickers-con-audio-como-funcionan" }]
    },
    {
      id: "desafine", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Talento", "ITLA", "Diseño", "Videojuegos"], fecha: "25–27 nov 2026",
      titular: "El ITLA premia a sus creativos en Desafine Creativo 2026: videojuegos, música, diseño y tecnología",
      corto: "El ITLA premia su Desafine Creativo 2026",
      cuerpo: "Del 25 al 27 de noviembre, el Centro de Excelencia de Multimedia del ITLA, coordinado por Werner Olmos, celebró Desafine Creativo 2026, con competencias de videojuegos, producción musical, diseño y tecnología. Hubo una jam de Ableton, el reto por equipos Glitch & Glory 5, el Desafío de Vectores y el Proyecto 24, donde se reconoció a equipos como Otro Frame, Daisy Dolls y Lo’ 4 Moquetero.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Ahí está la próxima camada de motion, sonido y diseño del patio. Pa’ una agencia que busca pasantes o talento freelance, es una lista hecha.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/itla-premia-el-talento-y-la-creatividad-de-sus-estudiantes-en-desafine-creativo-2026/" }]
    },
    {
      id: "merengue", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Cine", "Merengue", "Cultura"], fecha: "26–27 nov 2026",
      titular: "Ramón Orlando conduce un documental sobre el aporte patriótico del merengue, y el tráiler salió en el Día del Merengue",
      corto: "Un documental cuenta el aporte patriótico del merengue",
      cuerpo: "«Aporte patriótico del merengue en la historia dominicana», producido por Euri Cabral y Zinayda Rodríguez y conducido por el maestro Ramón Orlando, repasa las etapas del género con testimonios de Fernando Villalona, Sergio Vargas y el investigador Rafael Chaljub Mejía, entre otros. El tráiler salió el 26 de noviembre, Día Nacional del Merengue, y el estreno será el sábado 30 de enero de 2027 en Galería 360, dentro del Festival de Cine Global Santo Domingo de Funglode. Se hizo al amparo de la Ley de Cine 108-10.",
      cifras: [
        { v: "30 ene 2027", t: "estreno en el Festival de Cine Global Santo Domingo" }
      ],
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/cine/2026/11/27/documental-sobre-el-aporte-patriotico-del-merengue/3733619" }]
    }
  ],

  pizarra: ["googlecitas", "teddybread", "viernesnegro", "comet", "clipping", "dengue"],

  frases: [
    { dep: "medios", texto: "Google enseña la meta de citas en la cuenta, pero en salud no se puede usar: hay que leer la política, no solo el menú.", uso: "para conversaciones con clientes de salud" },
    { dep: "planning", texto: "Lo social ya trajo 7 % de los pedidos en línea del Viernes Negro en EE. UU.: las redes dejaron de ser vitrina y ya son caja registradora.", uso: "para conversaciones de plan de diciembre" },
    { dep: "data", texto: "Si el interruptor de privacidad del navegador no hace lo que dice, lo que se escapa son los datos del cliente.", uso: "para conversaciones de herramientas de IA en la agencia" },
    { dep: "creatividad", texto: "Too Good To Go no regañó a nadie por botar pan: lo convirtió en un osito pa’ hacer con los niños.", uso: "para conversaciones de sostenibilidad sin sermón" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "La meta de citas cerrada a la salud" },
      { id: "creatividad", texto: "El osito de pan de BBDO Italia" },
      { id: "planning", texto: "El Viernes Negro y el 7 % de las redes" },
      { id: "data", texto: "La demanda contra Comet" },
      { id: "content", texto: "La economía del clipping" },
      { id: "rd", texto: "Zoom a RD: el dengue sube 146 %" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "googlecitas", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "viernesnegro", titulo: "Arranca la hoja", mes: "Noviembre",
      revela: "Mañana es Cyber Monday. En el Viernes Negro, las redes trajeron 7 % de los pedidos en línea en EE. UU. y los descuentos de menos de 30 % casi no movieron: ten listos creadores y ofertas que se sientan."
    },
    data: {
      tipo: "secreto", nota: "comet", titulo: "Destapa el expediente",
      texto: "La demanda dice que Comet mandaba cada página visitada aun con el asistente [[apagado]], y la ley de privacidad de California fija [[US$5,000 por violación]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    rd: {
      tipo: "pregunta", nota: "dengue", titulo: "La pregunta del patio",
      p: "¿Qué provincia encabeza los casos de dengue en RD en 2026?",
      opciones: ["La Altagracia", "Santo Domingo", "La Romana"], correcta: 0,
      explicacion: "La Altagracia tiene 321 casos, seguida de Santo Domingo (67) y La Romana (48). Entre las tres suman 62.4 % del total nacional."
    }
  }
};
