/*
  El Pulso Publicitario · edición N.º 341 · 7 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 341,
  fechaISO: "2026-12-07",
  fecha: "Lunes 7 de diciembre 2026",
  fechaCorta: "7 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "En un año sin Mundial ni Olimpiadas, el presupuesto se defiende con lo que ya sabes del cliente, no con el evento grande.",
    largo: "WPP Media dice que la publicidad global crece 11 % este año, pero baja a 8.5 % en 2027 porque no hay Mundial ni Olimpiadas que la empujen. Al mismo tiempo, Microsoft y Amazon deciden solos dónde y cómo sale tu anuncio, y unos bancos de EE. UU. mandaron datos de sus clientes a plataformas de anuncios sin que nadie se diera cuenta. Aquí en el patio, la inflación volvió al rango meta y Viettel llega a mover el mercado de telefonía. El consejo de hoy: este lunes, antes de armar el plan de 2027, revisa qué datos y qué píxeles tiene cada cliente y qué está decidiendo la plataforma por ti. El que planifica con orden aguanta mejor un año flojo.",
    corto: "Antes de armar el plan de 2027, revisa qué datos manda cada cliente y qué decide la plataforma por ti.",
    porDep: {
      medios: "Si la plataforma decide sola dónde sale tu texto, mira el reporte de ubicación cada semana. Lo que no miras no lo controlas.",
      creatividad: "Un aniversario no es excusa pa’ celebrar a la marca: Dove usa sus 70 años pa’ volver a hablar de la gente. Busca el mensaje, no la vela del bizcocho.",
      planning: "Pa’ 2027 no cuentes con el empujón de un evento grande. Arma el forecast con escenarios: uno normal y uno con un apagón digital de una semana.",
      data: "Abre los formularios de tus clientes con las herramientas del navegador y mira quién recibe datos antes de que la persona le dé a «Enviar».",
      content: "La música hecha 100 % con IA ya no cobra en YouTube. Pa’ los videos de marca, usa música con licencia y guarda el papelito.",
      rd: "La inflación volvió al rango meta, pero la cerveza y los pasajes subieron en noviembre. Ajusta precios y promociones con el dato del Banco Central en la mano."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Microsoft Ads usa los titulares que no salen como sitelinks · Amazon DVA+ aplica solo Brand+ y Performance+ · Velocity Media Group sale a juntar las pantallas pequeñas de DOOH" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Dove vuelve al Super Bowl 61 por sus 70 años con mujeres reales · Disney+ rehace el video de «Last Christmas» con el mismo director de 1984" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "WPP Media: la publicidad crece 11 % en 2026 y baja a 8.5 % en 2027 · En TikTok bajan las vistas por video mientras la tienda vende más" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Bancos de EE. UU. mandaron el seguro social cifrado a Reddit y X antes de que el cliente enviara el formulario · Brave demanda a Google por los acuerdos de buscador por defecto" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "YouTube deja sin pago la música hecha 100 % con IA · Threads prueba traducir los posts solo" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "La inflación vuelve al rango meta con 4.91 % · Indotel: Viettel arranca en seis a ocho meses · Gerald Ogando y Boli llevan su especial navideño a Mañanero TV · Decreto contra el comercio ilícito · Arturo Sosa, de Monción a La Mega 97.9. Na’ de afuera, puro patio." }
  },

  notas: [
    {
      id: "msheadlines", dep: "medios", peso: "principal",
      etiquetas: ["Search", "Microsoft Ads", "Anuncios responsivos"],
      titular: "Microsoft Ads pone a trabajar como sitelinks los titulares que no salen en tu anuncio",
      corto: "Microsoft usa tus titulares sobrantes como sitelinks",
      cuerpo: "Según la página de ayuda de Microsoft Advertising sobre anuncios responsivos de búsqueda, reportada el 3 de diciembre y analizada por PPC Land, los titulares de un anuncio responsivo que no se están mostrando ahora pueden salir como sitelinks, y cada uno lleva a la URL final del anuncio. Los titulares fijados quedan fuera. El informe de rendimiento de recursos estrena un desglose llamado «Serving Placement» pa’ separar lo que salió como titular de lo que salió como sitelink. Microsoft no publicó blog, no dio fecha de lanzamiento y no se reporta forma de apagarlo. Google tiene algo parecido desde febrero de 2025.",
      cifras: [
        { v: "15", t: "titulares máximos por anuncio responsivo; los que no salen ahora pueden ir como sitelinks" },
        { v: "0", t: "opciones de apagado reportadas por Microsoft" },
        { v: "Fijados", t: "los titulares fijados no entran en el cambio" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Un titular que escribiste pa’ probar puede terminar como enlace debajo del anuncio, mandando a la gente a la misma página. Si ese titular promete una oferta que ya se venció o habla de otro producto, el cliente lo ve publicado sin que nadie lo aprobara pa’ ese espacio.",
      hacer: "Esta semana, abre el informe de recursos de las cuentas de Microsoft Ads, activa el desglose «Serving Placement» y revisa qué titulares están saliendo como sitelinks. Los que no sirvan pa’ ese espacio, cámbialos o fíjalos.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/microsofts-spare-ad-headlines-find-a-second-job-as-sitelinks/" }]
    },
    {
      id: "dvaplus", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "DSP", "Automatización"],
      titular: "Amazon DVA+ escoge solo entre Brand+ y Performance+ en su versión sencilla",
      corto: "Amazon DVA+ escoge la táctica por ti",
      cuerpo: "Las páginas de ayuda de DVA+ que Amazon actualizó pa’ EE. UU. y Reino Unido, visibles desde el 6 de diciembre, dicen que en la forma más simple de crear campañas las tácticas Brand+ (reconocimiento) y Performance+ (ventas) se aplican de forma automática. El que quiera escoger la táctica o el tipo de medio tiene que irse a DVA+ avanzado o al modo legacy. Amazon dice que Performance+ puede tardar hasta cuatro semanas en aprender, y que la campaña se puede pausar si no hay suficientes conversiones.",
      cifras: [
        { v: "4 semanas", t: "lo que puede tardar Performance+ en aprender" },
        { v: "31 ene 2027", t: "se acaban el ajuste de comisión de agencia legacy y algunos reportes viejos" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si tu equipo crea campañas por la vía rápida, la máquina decide la táctica. Pa’ controlar el objetivo, hay que entrar por el modo avanzado.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/amazons-dva-now-applies-its-brand-and-performance-tactics-on-its-own/" }]
    },
    {
      id: "velocity", dep: "medios", peso: "secundaria",
      etiquetas: ["DOOH", "Exterior", "Cine"],
      titular: "El exjefe de Screenvision arma un grupo pa’ juntar las pantallas digitales pequeñas en una sola venta",
      corto: "Velocity quiere juntar las pantallas pequeñas de DOOH",
      cuerpo: "John Partilla, quien fue CEO de Screenvision, es el CEO de Velocity Media Group, una firma que arranca formalmente en enero pa’ invertir en empresas pequeñas de exterior digital (DOOH) de hotelería, retail, cine y espacios corporativos, y venderlas juntas a los anunciantes. Su primera compra es una participación minoritaria en Velocity Digital Solutions, que pone anuncios en los lobbies de los cines. Las empresas que compre mantendrán su nombre. En la misma nota, Grain Group dice que mete cerca de 8 % del presupuesto de sus clientes en DOOH, y que casi todo lo compra programático, por los mismos DSP del CTV.",
      cifras: [
        { v: "~8 %", t: "del presupuesto de clientes que Grain Group pone en DOOH" },
        { v: "Enero", t: "mes en que Velocity Media Group arranca formalmente" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media-buying/velocity-media-group-aims-to-consolidate-small-dooh-platforms-and-taps-john-partilla-as-ceo/" }]
    },

    {
      id: "dove", dep: "creatividad", peso: "principal",
      etiquetas: ["Super Bowl", "Dove", "Ogilvy"],
      titular: "Dove cumple 70 años y vuelve al Super Bowl con decenas de mujeres reales",
      corto: "Dove llega al Super Bowl 61 con mujeres reales",
      cuerpo: "Dove regresa al Super Bowl por cuarto año seguido, y esta vez usa su aniversario 70 pa’ poner al frente su campaña «Real Beauty». El comercial, de Ogilvy, va a tener a decenas de mujeres reales. Según Adweek, en el tercer trimestre de 2026 Dove representó cerca de 40 % de los ingresos de cuidado personal de Unilever.",
      cifras: [
        { v: "70", t: "años que cumple la marca" },
        { v: "4.º", t: "año seguido de Dove en el Super Bowl" },
        { v: "~40 %", t: "de los ingresos de cuidado personal de Unilever en el 3T 2026" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los creativos?",
      toca: "Una marca con 70 años podía hacer un comercial de nostalgia sobre sí misma. Dove escogió volver a su idea de siempre y ponerle caras de gente común. Pa’ los aniversarios de los clientes, la lección es que la fecha es la excusa y el mensaje tiene que ser de la gente.",
      hacer: "Esta semana, saca la lista de clientes que cumplen años redondos en 2027 y, en una hora de brainstorm, escribe pa’ cada uno una idea que hable de su gente y no de la marca.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/brand-marketing/dove-returns-to-super-bowl-61-with-a-message-about-real-beauty/" }]
    },
    {
      id: "lastchristmas", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Nostalgia", "Disney+", "Navidad"],
      titular: "Disney+ rehace el video de «Last Christmas» de Wham!, y lo dirige el mismo de 1984",
      corto: "«Last Christmas» vuelve con el director original",
      cuerpo: "Disney+ estrenó el 4 de diciembre «Rivals: Last Christmas», una versión del video de 1984 de Wham! hecha dentro del mundo de su serie «Rivals». La dirigió Andy Morahan, el mismo del video original, y cambia las montañas nevadas por la casa de la familia O’Hara con una cena navideña. Salió en Disney+, en sus redes del Reino Unido y en YouTube, dos días después del final de la segunda temporada.",
      cifras: [
        { v: "1984", t: "año del video original de Wham!" },
        { v: "4 dic", t: "estreno del remake en Disney+ y YouTube" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/same-director-four-decades-on-rivals-restages-wham-s-last-christmas/" }]
    },

    {
      id: "wppforecast", dep: "planning", peso: "principal",
      etiquetas: ["Forecast", "WPP Media", "2027"],
      titular: "WPP Media: la publicidad crece 11 % este año, pero en 2027 baja a 8.5 % sin Mundial ni Olimpiadas",
      corto: "WPP: la publicidad baja a 8.5 % en 2027",
      cuerpo: "El informe «This Year Next Year» de WPP Media, publicado este lunes, sube a 11 % el crecimiento de la publicidad global en 2026, por encima del 8.9 % que proyectó en junio. Pa’ 2027 espera 8.5 %, porque no habrá eventos grandes como el Mundial y los Juegos de Invierno de este año. El informe trae escenarios: un apagón digital de 72 horas le quitaría entre 0.8 y 1.2 puntos al crecimiento del año, y uno de dos a cuatro semanas, más de dos puntos. El retail media fue 14.9 % de la publicidad mundial en 2026 y llegaría a US$213,500 millones en 2027; el video social fue 34.5 %. América Latina sería la región que más crece.",
      cifras: [
        { v: "8.5 %", t: "crecimiento esperado de la publicidad global en 2027" },
        { v: "11 %", t: "crecimiento de 2026, por encima del 8.9 % de junio" },
        { v: "34.5 %", t: "de la publicidad global fue video social en 2026" },
        { v: "US$213,500M", t: "retail media esperado en 2027" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "El 2026 tuvo empujón de eventos y el 2027 no. Si el cliente espera crecer igual, el plan tiene que salir de sus propios datos y de canales que siguen subiendo, como video social y retail media. Y que América Latina sea la región que más crece es un buen argumento pa’ defender presupuesto aquí.",
      hacer: "Antes del viernes, arma pa’ tu cliente más grande dos escenarios de 2027: uno normal y otro con una semana sin plataformas digitales. Muéstrale qué canales aguantan en cada uno.",
      fuentes: [
        { nombre: "AdExchanger", url: "https://www.adexchanger.com/agencies/wpp-strap-in-for-radical-uncertainty-and-a-decline-in-ad-revenue-growth/" },
        { nombre: "Adweek", url: "https://www.adweek.com/agencies/wpp-media-global-ad-growth-to-drop-25-points-in-2027-without-a-major-tentpole/" }
      ]
    },
    {
      id: "tiktokvistas", dep: "planning", peso: "secundaria",
      etiquetas: ["TikTok", "Creadores", "Audiencias"],
      titular: "En TikTok bajan las vistas por video, pero la tienda vende más que nunca",
      corto: "TikTok: menos vistas por video, más ventas",
      cuerpo: "Datos de Crawlora compartidos con Digiday, sobre 219 creadores de comida, belleza, fitness y videojuegos con entre 50,000 y un millón de seguidores, muestran que las vistas por post bajaron entre febrero de 2025 y septiembre de 2026: 7 % en EE. UU., 32 % en Reino Unido y 15 % en Canadá. Varios creadores dicen que están moviendo su esfuerzo a Instagram, YouTube y LinkedIn. Mientras tanto, TikTok reportó ventas 84 % más altas en Black Friday y Cyber Monday.",
      cifras: [
        { v: "−7 %", t: "vistas por post en EE. UU. entre feb 2025 y sep 2026" },
        { v: "−32 %", t: "en Reino Unido" },
        { v: "219", t: "creadores analizados por Crawlora" }
      ],
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/media/tiktoks-impressions-and-creator-led-sales-tell-different-stories/" }]
    },

    {
      id: "bancosdatos", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Píxeles", "Banca"],
      titular: "Bancos de EE. UU. mandaron el seguro social cifrado a Reddit y X antes de que el cliente le diera a «Enviar»",
      corto: "Bancos mandaron datos a Reddit y X sin enviar el formulario",
      cuerpo: "Investigadores de la empresa de ciberseguridad Melurna encontraron que varios bancos de EE. UU. mandaban datos de quien llenaba la solicitud de cuenta a plataformas de anuncios y analítica mientras escribía, aunque nunca la enviara. Entre los datos había correos, teléfonos, números de seguro social y de licencia, todo con hash (cifrado de una vía). Northwest Bank los mandaba a Reddit y CIT Bank, a X y a Acoustic. Melurna avisó a ocho bancos y, según TechCrunch, solo Northwest quitó el código. Reddit dice que prohíbe recibir información sensible; los investigadores responden que el hash no protege esos datos, y la FTC ya había dicho en 2024 que un hash no es anónimo.",
      cifras: [
        { v: "8", t: "bancos a los que Melurna avisó" },
        { v: "1", t: "solo Northwest Bank quitó el código, según TechCrunch" },
        { v: "3 dic", t: "día en que TechCrunch publicó el hallazgo" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "El píxel de conversión que pone la agencia puede estar leyendo campos que nunca debió ver. Con hash o sin hash, si el dato es sensible y sale sin permiso, el problema es del cliente y de quien instaló la etiqueta.",
      hacer: "Esta semana, abre los formularios de registro de tus clientes de banca, seguros y salud con las herramientas de desarrollador del navegador, llena datos de prueba sin enviar y anota qué píxeles reciben información. Lo que no deba salir, se apaga de una vez.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/us-banks-sent-hashed-ssns-to-reddit-and-x-before-applicants-hit-submit/" }]
    },
    {
      id: "bravegoogle", dep: "data", peso: "secundaria",
      etiquetas: ["Antimonopolio", "Google", "Search"],
      titular: "Brave demanda a Google por los acuerdos que lo ponen como buscador por defecto",
      corto: "Brave demanda a Google por el buscador por defecto",
      cuerpo: "Brave Software presentó el 4 de diciembre una demanda de 61 páginas contra Google en el tribunal federal del Norte de California. Alega que los acuerdos con Apple, Mozilla, Samsung, operadoras y fabricantes de Android le cierran el paso a otros buscadores, y pide daños triplicados, aunque no dice el monto. Se apoya en el fallo de 2024 del juez Amit Mehta en el caso del Gobierno de EE. UU., que Google tiene en apelación. Según la demanda, Google pagó más de US$26,000 millones en 2021 por esos lugares por defecto.",
      cifras: [
        { v: "US$26,000M+", t: "pagos de Google en 2021 por ser buscador por defecto, según la demanda" },
        { v: "7", t: "cargos en la demanda" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/brave-sues-google-over-the-default-deals-a-judge-already-condemned/" }]
    },

    {
      id: "youtubeia", dep: "content", peso: "principal",
      etiquetas: ["YouTube", "IA", "Música"],
      titular: "YouTube deja sin pago la música hecha 100 % con IA y la baja en las recomendaciones",
      corto: "YouTube deja sin pago la música 100 % IA",
      cuerpo: "YouTube anunció el viernes que está sacando de los pagos por suscripción las canciones hechas completamente con IA, pa’ que más de lo que pagan los fans les llegue a los artistas humanos. También está bajando esas canciones en las recomendaciones y amplía su detección de parecido a las voces cantadas, pa’ encontrar copias hechas con IA de interpretaciones originales. El CEO Neal Mohan dijo que quieren conectar a los fans con «música hecha por personas».",
      cifras: [
        { v: "100 % IA", t: "las canciones que salen de los pagos por suscripción" },
        { v: "Voces", t: "la detección de parecido ahora cubre voces cantadas" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Si tus videos de marca o los de tus creadores usan pistas hechas con IA, pueden salir menos en recomendaciones. Y el que haga covers con voz clonada de un artista se expone a que la plataforma lo detecte.",
      hacer: "Esta semana, revisa la música de los videos de YouTube que salen en diciembre y cambia cualquier pista generada con IA por una de la biblioteca con licencia. Deja anotado de dónde salió cada canción.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/youtube-demonetizes-ai-generated-music/876513/" }]
    },
    {
      id: "threads", dep: "content", peso: "secundaria",
      etiquetas: ["Threads", "Traducción", "Meta"],
      titular: "Threads prueba traducir los posts solo, antes de que tú los veas",
      corto: "Threads traduce los posts solo",
      cuerpo: "Threads está probando la traducción automática: los posts aparecen ya traducidos al idioma de quien los ve. La prueba arranca con posts en chino, japonés y coreano que salen en inglés pa’ usuarios de EE. UU. Hasta ahora había que tocar «Traducir» al final del texto. Algunos usuarios temen errores y que se pierda el texto original.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/threads-tests-auto-translations/876512/" }]
    },

    {
      id: "ipcnov", dep: "rd", peso: "principal", para: ["planning", "medios"],
      etiquetas: ["Banco Central", "Inflación", "Consumo"], fecha: "6 dic 2026",
      titular: "La inflación vuelve al rango meta con 4.91 %, pero la cerveza y los pasajes subieron en noviembre",
      corto: "La inflación vuelve al rango meta: 4.91 %",
      cuerpo: "Santo Domingo.— El Banco Central informó que los precios subieron 0.49 % en noviembre y que la inflación interanual quedó en 4.91 %, de vuelta en el rango meta de 4 % ± 1 %. Lo que más subió fue alimentos (0.86 %, por plátanos, guineos, pollo y bacalao), transporte (0.88 %, por los pasajes aéreos de temporada y la gasolina premium), restaurantes y hoteles (0.46 %) y bebidas alcohólicas y tabaco (1.72 %, por la cerveza). Bajaron comunicaciones (−1.13 %), porque los planes de celular trajeron más datos al mismo precio, y ropa y calzado (−0.40 %), por las ofertas de noviembre.",
      cifras: [
        { v: "4.91 %", t: "inflación interanual a noviembre, dentro del rango meta" },
        { v: "0.49 %", t: "variación de precios en noviembre" },
        { v: "1.72 %", t: "subida de bebidas alcohólicas y tabaco, por la cerveza" },
        { v: "−1.13 %", t: "bajada de comunicaciones: más datos al mismo precio" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Pa’ los clientes de cerveza, aerolíneas y comida, diciembre llega con precio más alto, y el consumidor lo nota. Pa’ las telefónicas, dar más datos al mismo precio ya se ve en las estadísticas. Las ofertas de noviembre sí movieron el precio de la ropa.",
      hacer: "Esta semana, pon el dato del Banco Central en la presentación de cierre de año de tus clientes de consumo masivo y propón un mensaje de valor pa’ diciembre: más por lo mismo, como hicieron las telefónicas.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391015/bcrd-informa-que-la-variacion-del-ipc-de-noviembre-2026-fue-de-0-49/" }]
    },
    {
      id: "viettel", dep: "rd", peso: "secundaria", para: ["medios", "planning", "data"],
      etiquetas: ["Telecom", "Indotel", "Competencia"], fecha: "7 dic 2026",
      titular: "Indotel: Viettel arranca en seis a ocho meses en un mercado con 95 % de concentración",
      corto: "Viettel llega a la telefonía en seis a ocho meses",
      cuerpo: "Santo Domingo.— El presidente de Indotel, Guido Gómez Mazara, dijo en Los Coloquios de El Día que la llegada de la telefónica Viettel busca que las empresas compitan y bajen precios. Según él, el mercado tiene una concentración de 95 % y las tarifas superan en 22 % las de los países de la región. Viettel tiene previsto empezar a operar en un plazo de seis a ocho meses.",
      cifras: [
        { v: "95 %", t: "concentración del mercado, según Indotel" },
        { v: "6–8 meses", t: "plazo pa’ que Viettel empiece a operar" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Una telefónica nueva significa una cuenta grande de publicidad que va a buscar agencia y una guerra de ofertas que va a mover la pauta de 2027.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/guido-gomez-mazara-achaca-a-intereses-politicos-y-comerciales-oposicion-a-llegada-viettel/" }]
    },
    {
      id: "ogando", dep: "rd", peso: "secundaria", para: ["content", "medios", "creatividad"],
      etiquetas: ["YouTube", "Humor", "Navidad"], fecha: "6 dic 2026",
      titular: "Gerald Ogando y Boli llevan a YouTube un especial navideño sobre las visitas que llegan sin avisar",
      corto: "Ogando y Boli estrenan especial navideño en Mañanero TV",
      cuerpo: "Santo Domingo.— El humorista Gerald Ogando se suma a Mañanero TV, la propuesta de entretenimiento digital, con «No vengas a mi casa», un especial navideño de humor que protagoniza junto a Bolívar Valera (Boli). La historia va de las visitas inesperadas que le cambian la tranquilidad a la casa en las fiestas, y sale por YouTube.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Los talentos de la TV y la radio dominicana se están mudando a especiales en YouTube. Es inventario navideño con caras conocidas pa’ marcas de comida, bebida y hogar.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/gerald-ogando-4/" }]
    },
    {
      id: "comercioilicito", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Industria", "AIRD", "Regulación"], fecha: "6 dic 2026",
      titular: "La AIRD aplaude la nueva Fuerza de Tarea contra el comercio ilícito",
      corto: "Decreto 818-26 crea fuerza contra el comercio ilícito",
      cuerpo: "Santo Domingo.— La Asociación de Industrias (AIRD) respaldó la Fuerza de Tarea Interinstitucional para la Integridad Comercial y el Combate al Comercio Ilícito, creada con el Decreto 818-26. Depende del presidente de la República y la coordina el Ministerio de la Presidencia. Según la AIRD, el decreto va más allá de impuestos y aduanas: incluye obligaciones laborales, sanitarias y regulatorias, lavado de activos y defensa de la competencia, con fiscalización basada en riesgos y trazabilidad en las cadenas de valor.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/391035/aird-valora-creacion-de-fuerza-de-tarea-contra-el-comercio-ilicito/" }]
    },
    {
      id: "arturososa", dep: "rd", peso: "secundaria", para: ["medios"],
      etiquetas: ["Radio", "Diáspora", "Talento"], fecha: "7 dic 2026",
      titular: "De Monción a Nueva York: Arturo Sosa dirige la programación de La Mega 97.9",
      corto: "Arturo Sosa dirige la programación de La Mega 97.9",
      cuerpo: "Arturo Sosa, que empezó en la radio y la TV dominicana, fue programador de una emisora en Monción y trabajó en Jumbo, en Santo Domingo, antes de irse a Nueva York. Hoy dirige la programación de La Mega 97.9, una de las emisoras latinas de mayor alcance de esa ciudad. Le contó a Diario Libre que desde Santo Domingo soñaba con llegar a La Mega «aunque fuera como barrendero».",
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ los clientes que le hablan a la diáspora en Nueva York, la radio latina tiene dominicanos decidiendo qué suena. Es una puerta pa’ alianzas y menciones.",
      fuentes: [{ nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/farandula/2026/12/07/arturo-sosa-yo-siempre-me-decia-que-tenia-que-llegar-a-la-mega/3741768" }]
    }
  ],

  pizarra: ["msheadlines", "dove", "wppforecast", "bancosdatos", "youtubeia", "ipcnov"],

  frases: [
    { dep: "planning", texto: "WPP Media dice que la publicidad crece 11 % este año y baja a 8.5 % en 2027: sin Mundial, el crecimiento hay que buscarlo en los datos propios.", uso: "para la conversación del plan 2027" },
    { dep: "data", texto: "Unos bancos mandaban el seguro social de sus clientes a plataformas de anuncios antes de que le dieran a «Enviar». Revisa tus píxeles.", uso: "para conversaciones de privacidad y etiquetas" },
    { dep: "creatividad", texto: "Dove cumple 70 años y no los celebra con su logo: los celebra con decenas de mujeres reales en el Super Bowl.", uso: "para hablar de aniversarios de marca" },
    { dep: "content", texto: "YouTube ya no le paga a la música hecha 100 % con IA y la baja en recomendaciones. La pista barata te puede salir cara.", uso: "para conversaciones de producción de video" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "Los titulares sobrantes de Microsoft" },
      { id: "creatividad", texto: "Dove y sus 70 años en el Super Bowl" },
      { id: "planning", texto: "El forecast 2027 de WPP Media" },
      { id: "data", texto: "Los bancos que mandaban datos antes de enviar" },
      { id: "content", texto: "YouTube y la música hecha con IA" },
      { id: "rd", texto: "Zoom a RD: la inflación vuelve al rango meta" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "msheadlines", titulo: "Despega el dato del día" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    planning: {
      tipo: "hoja", nota: "wppforecast", titulo: "Arranca la hoja", mes: "Diciembre",
      revela: "Diciembre es pa’ cerrar el plan de 2027 con escenarios: WPP Media espera 8.5 % de crecimiento sin eventos grandes, y un apagón digital de dos a cuatro semanas le quitaría más de dos puntos."
    },
    data: {
      tipo: "secreto", nota: "bancosdatos", titulo: "Destapa el expediente",
      texto: "Melurna le avisó a [[ocho bancos]] que mandaban datos de sus clientes a plataformas de anuncios antes de enviar el formulario, y según TechCrunch solo [[Northwest Bank]] quitó el código."
    },
    rd: {
      tipo: "pregunta", nota: "ipcnov", titulo: "La pregunta del patio",
      p: "¿Qué grupo de precios bajó en noviembre porque los planes de celular trajeron más datos al mismo precio?",
      opciones: ["Transporte", "Comunicaciones", "Restaurantes y hoteles"], correcta: 1,
      explicacion: "Comunicaciones bajó 1.13 %, según el Banco Central, mientras la inflación interanual quedó en 4.91 %."
    }
  }
};
