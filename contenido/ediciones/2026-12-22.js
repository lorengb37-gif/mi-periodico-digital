/*
  El Pulso Publicitario · edición N.º 356 · 22 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 356,
  fechaISO: "2026-12-22",
  fecha: "Martes 22 de diciembre 2026",
  fechaCorta: "22 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Lo más caro no siempre es lo que más rinde: compara lo que cuesta cada idea con la gente que de verdad te trae.",
    largo: "Hoy varias notas apuntan pa’l mismo lado. Netflix pagó una fortuna por el Mundial, pero solo 7 % de los encuestados por Forrester se suscribiría pa’ verlo. Fetch hizo una serie corta que le dio más del doble de impresiones que su anuncio del Super Bowl, a una octava parte del costo. Nike le está quitando dinero a lo global pa’ dárselo a los equipos de cada país. Y aquí en el patio, Vladimir Guerrero Jr. llenó el Quisqueya en un juego que normalmente no lo llena. El consejo de hoy: coge la inversión más grande que tu cliente hizo en 2026, ponle al lado la que mejor rindió por peso gastado y lleva esa comparación a la primera reunión de enero.",
    corto: "Pon lado a lado la inversión más grande de 2026 y la que mejor rindió. Esa es tu primera lámina de enero.",
    porDep: {
      medios: "Antes de comprar un evento grande, pregunta cuánta gente lo va a ver gratis y cuánta detrás de un pago. No es la misma audiencia.",
      creatividad: "El chiste que la gente ya hace de tu cliente puede ser la próxima campaña. Escúchalo antes de defenderte.",
      planning: "Si las marcas globales mandan más dinero a cada país, el que llegue con el insight local listo se queda con el proyecto.",
      data: "El «no vendas mis datos» ya viene dentro del navegador. Revisa que tus etiquetas le hagan caso, no solo el banner.",
      content: "En LinkedIn, cuenta la idea completa en el post y deja el enlace pa’l primer comentario. Pruébalo y mide.",
      rd: "Pelota, podcasts y Ciudad Colonial: ahí está la gente en estos días. Busca un espacio que vaya con la marca, no solo el que esté disponible."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "Forrester: solo 7 % se suscribiría a Netflix por el Mundial · Sam’s Club vende anuncios donde se prueba el producto · Magnite mueve su comisión anuncio por anuncio" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "El microdrama de Fetch le gana en impresiones a su anuncio del Super Bowl · CVS convierte su recibo larguísimo en la lista de Santa" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Nike pasa dinero de lo global a los países · Roku espera que se duplique la respuesta a los anuncios interactivos de CTV en 2027" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Safari estrena el botón de «no vendas mis datos» · La FTC demanda a Roblox y a su CEO por la seguridad de los niños" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Buffer: los posts de LinkedIn con enlace tienen 28 % menos impresiones · Google Analytics suma datos de Trends a su asistente · YouTube pone las colaboraciones en el canal de cada creador" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Ciudad Colonial estrena calles y plazas · Mastercard y Arajet preparan tarjetas · Los podcasts que sonaron en 2026 · Vladdy llena el Quisqueya · Primer ganador en «La Casa de Alofoke 3» · «Luces de Navidad» el 25 · El AILA espera 43,498 pasajeros" }
  },

  notas: [
    {
      id: "netflixmundial", dep: "medios", peso: "principal",
      etiquetas: ["Streaming", "Deportes", "Netflix"],
      hilo: "¿Vale lo que cuesta?",
      titular: "Forrester le echa agua al Mundial de Netflix: solo 7 % se suscribiría pa’ verlo",
      corto: "Solo 7 % pagaría Netflix por el Mundial",
      cuerpo: "Netflix confirmó el 17 de diciembre que tiene los derechos exclusivos en EE. UU. de los Mundiales de 2030 y 2034, y Forrester salió a sacar cuentas. En su encuesta, solo 7 % se suscribiría o volvería a suscribirse pa’ ver el torneo, 18 % dejaría de ver una parte o todo si hay que pagar, y 58 % prefiere que Netflix ponga todos los partidos gratis con anuncios. El Mundial de 2026 generó unos US$1,190 millones en publicidad en EE. UU.; aunque Netflix igualara esa cifra en los dos torneos, cubriría apenas 60 % de una inversión de US$4,000 millones. Forrester cree que el acuerdo puede acelerar un plan gratis con anuncios. Ojo con la muestra: son 238 adultos de EE. UU. que ven el Mundial al menos de vez en cuando.",
      cifras: [
        { v: "7 %", t: "se suscribiría o volvería a Netflix pa’ ver el Mundial, según Forrester" },
        { v: "58 %", t: "prefiere todos los partidos gratis con anuncios" },
        { v: "60 %", t: "de la inversión cubriría la publicidad, aun igualando la de 2026 en los dos torneos" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "El deporte en vivo se está mudando pa’l streaming, y un paquete con el mismo evento puede traer mucha menos gente. El alcance de la TV abierta no se transfiere solo porque cambien los derechos.",
      hacer: "En los paquetes deportivos de 2027, pedir al medio el alcance separado: señal abierta, cable y streaming de pago. Comparar el costo por persona alcanzada antes de firmar.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/netflixs-world-cup-deal-could-shrink-viewership-ad-revenue-forrester/886402/" }]
    },
    {
      id: "samsclub", dep: "medios", peso: "secundaria",
      etiquetas: ["Retail media", "Punto de venta", "Walmart"],
      titular: "Sam’s Club vende anuncios donde la gente prueba el producto, y después la busca en Facebook e Instagram",
      corto: "Sam’s Club junta la degustación con los anuncios",
      cuerpo: "Sam’s Club Connect, la red de medios del club de compras de Walmart, estrenó dos opciones. In-Club Showcase Media pone exhibidores con video y producto en las zonas de más tráfico, en cinco formatos que incluyen una nevera y un carrito de pruebas con pantalla. En el piloto, una marca de detergente que no identificaron vendió 15 % más. La otra opción es retargeting en Facebook e Instagram según lo que el socio hizo en la tienda en línea: en una prueba dio el doble de pedidos atribuidos en la quinta semana frente a la primera. Las pruebas de los cinco formatos se amplían a principios de 2027.",
      cifras: [
        { v: "+15 %", t: "en ventas de una marca de detergente durante el piloto" },
        { v: "5", t: "formatos nuevos dentro del club" },
        { v: "2x", t: "pedidos atribuidos en la semana cinco de la prueba de retargeting" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "La degustación de toda la vida se convierte en un medio que se mide. Es una idea fácil de conversar con los supermercados de aquí.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/sams-club-rolls-out-new-ad-options-as-e-commerce-surges/886462/" }]
    },
    {
      id: "magnitevtr", dep: "medios", peso: "secundaria",
      etiquetas: ["Programática", "Magnite", "Comisiones"],
      titular: "Magnite ajusta su comisión anuncio por anuncio, algo parecido a lo que le reclama a Google en los tribunales",
      corto: "Magnite mueve su comisión en cada anuncio",
      cuerpo: "Magnite informó el 21 de diciembre que variar su comisión en cada impresión les subió a los publishers el ingreso neto 21 % y la tasa de llenado 25 %, en una prueba con grupo de control. La función se llama Variable Take Rate y aplica en display, video en línea y apps. La empresa dice que los compradores ganaron 6 % más subastas y que el CPM del anunciante no cambia. PPC Land recuerda que Magnite demandó a Google en 2025 y que esa demanda critica una práctica parecida; la diferencia es que Magnite sí la anuncia y dice que no usa las pujas de la competencia. No publicó cuántos sitios participaron ni en qué fechas.",
      cifras: [
        { v: "+21 %", t: "en ingreso neto de los publishers, según Magnite" },
        { v: "+6 %", t: "en subastas ganadas por los compradores" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/magnite-flexes-its-fee-ad-by-ad-a-practice-it-faulted-google-for/" }]
    },

    {
      id: "fetchserie", dep: "creatividad", peso: "principal",
      etiquetas: ["Microdrama", "Navidad", "Entretenimiento de marca"],
      hilo: "¿Vale lo que cuesta?",
      titular: "La novelita navideña de Fetch duplicó las impresiones de su Super Bowl, a una octava parte del costo",
      corto: "La novelita de Fetch le ganó a su Super Bowl",
      cuerpo: "¿Te acuerdas de «The Receipt», la comedia romántica en seis episodios de la app de recompensas Fetch? Ya hay números. Según Adweek, la serie con Lana Condor generó 2,150 millones de impresiones orgánicas, más del doble que su anuncio más reciente del Super Bowl y a una octava parte del costo. En los primeros cuatro episodios, casi 99 % de la audiencia no seguía a Fetch en redes. A las marcas que salían en la historia también les fue bien: Betty Crocker tuvo 67 % más usuarios canjeando sus ofertas en la app, y las marcas aliadas promediaron 20 % más compras después del estreno. Ahora Fetch quiere que el entretenimiento sea parte fija de su mercadeo.",
      cifras: [
        { v: "2,150M", t: "de impresiones orgánicas de «The Receipt»" },
        { v: "1/8", t: "del costo de su campaña más reciente del Super Bowl" },
        { v: "+67 %", t: "de usuarios canjeando ofertas de Betty Crocker en Fetch" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Son cifras de la misma marca y miden impresiones, no ventas totales. Aun así, dejan claro que una historia corta con el producto metido en la trama puede llevar la marca a gente que no la sigue.",
      hacer: "Escoger un cliente y escribir en una página una serie de tres episodios de un minuto, con el producto moviendo la historia. Cotizarla contra un spot tradicional.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/creativity/fetchs-microdrama-success-has-it-rethinking-big-ticket-ads/" }]
    },
    {
      id: "cvsrecibo", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Humor", "CVS"],
      titular: "CVS se ríe de sí misma: la lista de Santa es uno de sus recibos larguísimos",
      corto: "CVS convierte su recibo en la lista de Santa",
      cuerpo: "Los recibos kilométricos de la cadena de farmacias CVS son un meme viejo en EE. UU.: tienen página en Know Your Meme y hasta una bufanda. Esta Navidad la marca les sacó partido con un spot de 30 segundos en el que la lista de Santa es un recibo de CVS. Su CMO, Erin Condon, le contó a Marketing Brew que antes la empresa evitaba cualquier cosa que oliera a meme, y que ahora cree que a las marcas que no se resisten a su papel en la cultura les va mejor. También ayuda que el cliente puede pedir que no le den el recibo largo.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Reírse de uno mismo funciona cuando el problema ya tiene solución. Si la queja sigue viva, primero se arregla y después se hace el chiste.",
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/cvs-embracing-receipt-memes" }]
    },

    {
      id: "nikelocal", dep: "planning", peso: "principal",
      etiquetas: ["Inversión", "Nike", "Local"],
      titular: "Nike recorta en marca y le pasa el dinero global a los equipos de cada país",
      corto: "Nike pasa dinero de lo global a lo local",
      cuerpo: "Detrás del trimestre flojo de Nike hay un cambio de estrategia. El gasto en generación de demanda bajó 10 %, a US$1,200 millones, sobre todo por menos mercadeo de marca. Su CEO, Elliott Hill, dijo que están reasignando dinero de lo global al nivel de país pa’ que los equipos, deporte por deporte, crezcan la relación con el consumidor. A nivel global harán dos o tres apuestas grandes al año, como la campaña del Mundial, que sumó 5,700 millones de vistas de contenido. El plan se llama «Full Stride Ahead» y contempla mercadeo por ciudad, experiencias propias de cada cultura y surtido ajustado por vecindario.",
      cifras: [
        { v: "−10 %", t: "en generación de demanda, a US$1,200 millones" },
        { v: "2 o 3", t: "apuestas globales de mercadeo al año" },
        { v: "5,700M", t: "de vistas de contenido de su campaña del Mundial" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Nike no dijo a cuáles países les toca más. Pero si otras marcas globales siguen ese camino, el insight local deja de ser una adaptación y pasa a ser el centro del plan.",
      hacer: "Con un cliente de marca internacional, preparar una lámina con tres datos dominicanos que su plan global no contempla y una idea local pa’l primer trimestre.",
      fuentes: [{ nombre: "Marketing Dive", url: "https://www.marketingdive.com/news/nike-slashes-brand-marketing-investment-shifts-spend-to-local-level/886411/" }]
    },
    {
      id: "roku2027", dep: "planning", peso: "secundaria",
      etiquetas: ["CTV", "Proyecciones", "2027"],
      titular: "Roku saca su bola de cristal: espera que en 2027 se duplique la respuesta a los anuncios interactivos en la tele",
      corto: "Roku ve el doble de respuesta interactiva en 2027",
      cuerpo: "Roku publicó sus predicciones pa’ 2027. Dice que la interacción con los anuncios interactivos de CTV llegó a 8.1 % en 2026 y espera que se duplique el próximo año. También prevé que los derechos deportivos sigan encareciéndose y que vuelva dinero a la publicidad local: el gasto en CTV local llegó a US$3,600 millones en 2026. Adweek aclara que hay mercadólogos y analistas que dudan de ese salto en lo interactivo.",
      cifras: [
        { v: "8.1 %", t: "de interacción con anuncios interactivos de CTV en 2026, según Roku" },
        { v: "US$3,600M", t: "en CTV local en 2026" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Roku vende esos anuncios, así que coge la predicción con cuidado. Sirve pa’ planificar una prueba, no pa’ mover el presupuesto completo.",
      fuentes: [{ nombre: "Adweek", url: "https://www.adweek.com/convergent-tv/roku-predicts-a-surge-in-sports-costsinteractive-ads-and-local-spending-in-2027/" }]
    },

    {
      id: "safarigpc", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Apple", "Safari"],
      titular: "Safari ya trae el botón de «no vendas mis datos», justo antes de que California lo exija",
      corto: "Safari trae botón de «no vendas mis datos»",
      cuerpo: "Con la versión 27.3 de sus sistemas, Apple metió en Safari el Global Privacy Control (GPC), una señal que le dice a cada sitio que no venda ni comparta los datos de quien lo visita. Viene apagado y hay que buscarlo en los ajustes avanzados. Edge empezó a sumarlo en octubre en EE. UU. y Chrome lo está activando solo en California, donde desde el 1 de enero la ley AB 566 obliga a los navegadores a ofrecer una opción así. Según Digiday, una docena de estados ya exige respetar señales como esa, y Hertz recibió en noviembre una orden de pagar US$1.55 millones por no hacerlo. Una auditoría de webXray en abril encontró que 55 % de 7,634 sitios puso cookies de publicidad aunque recibió la señal; Google, Meta y Microsoft disputan ese hallazgo.",
      cifras: [
        { v: "1 ene", t: "entra en vigor la AB 566 de California" },
        { v: "55 %", t: "de 7,634 sitios puso cookies de publicidad pese a la señal, según webXray" },
        { v: "US$1.55M", t: "la orden de pago contra Hertz en noviembre" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "La señal sale del navegador, no del banner: si el visitante dice que no ahí, las etiquetas del sitio tienen que enterarse.",
        "Como viene apagada, el golpe inicial en audiencias sería menor que el de App Tracking Transparency, según Digiday.",
        "Turismo, aerolíneas y bienes raíces reciben tráfico de California: a esos clientes les conviene consultarlo con su abogado."
      ],
      hacer: "Activar GPC en un navegador, entrar al sitio de un cliente con visitas de EE. UU. y anotar qué etiquetas de publicidad siguen disparando.",
      fuentes: [{ nombre: "Digiday", url: "https://digiday.com/marketing/wtf-is-global-privacy-control-and-why-did-apple-just-build-it-into-safari/" }]
    },
    {
      id: "robloxftc", dep: "data", peso: "secundaria",
      etiquetas: ["Regulación", "Menores", "Roblox"],
      titular: "La FTC demanda a Roblox y a su CEO por prometer una seguridad infantil que, según ella, no cumplió",
      corto: "La FTC demanda a Roblox y a su CEO",
      cuerpo: "La FTC, Pensilvania y Utah demandaron el 21 de diciembre a Roblox y a su CEO, David Baszucki, con 14 cargos. Alegan que hasta noviembre de 2024 usuarios de cualquier edad podían chatear con cualquiera, adultos incluidos, y que la plataforma recogió datos de niños sin el permiso de los padres. Roblox dice que no está de acuerdo con las acusaciones y que fue de las primeras de su industria en pedir verificación de edad pa’ chatear. Ningún anunciante está demandado, pero la denuncia cita juegos patrocinados de marcas como Nickelodeon y Mattel como señal de que la plataforma se dirige a niños.",
      cifras: [
        { v: "14", t: "cargos en la demanda" },
        { v: "US$53,088", t: "tope por violación de la ley de privacidad infantil COPPA que cita la denuncia" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si un cliente tiene o planea una activación en Roblox, conviene revisar a qué edades llega y qué datos recoge antes de seguir.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/ftc-sues-roblox-and-its-ceo-over-empty-promises-on-child-safety/" }]
    },

    {
      id: "linkedinenlaces", dep: "content", peso: "principal",
      etiquetas: ["LinkedIn", "Alcance", "Buffer"],
      titular: "El enlace en el post de LinkedIn sale caro: 28 % menos impresiones, según Buffer",
      corto: "En LinkedIn, el enlace te baja el alcance",
      cuerpo: "Buffer comparó 3.1 millones de posts de LinkedIn con enlace contra otros 3.1 millones sin enlace, de las mismas cuentas. Los que mostraban la tarjeta de vista previa tuvieron 28 % menos impresiones y 22 % menos tasa de interacción. Poner la URL en el texto sin la vista previa salió mejor, y lo que mejor funcionó fue dejar el enlace en el primer comentario. LinkedIn ha dicho varias veces que no castiga los enlaces: su explicación es que esos posts buscan sacar a la gente de la app y por eso generan menos conversación. Su recomendación es que el post aporte valor por sí solo.",
      cifras: [
        { v: "−28 %", t: "de impresiones en posts con vista previa del enlace" },
        { v: "−22 %", t: "en la tasa de interacción" },
        { v: "3.1M", t: "de posts con enlace analizados por Buffer" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Mucho cliente B2B usa LinkedIn como tablón de enlaces a su blog. El que ponga la idea completa en el post tiene más chance de que lo lean.",
      hacer: "Publicar el mismo tipo de contenido dos veces: una con vista previa y otra con el enlace en el primer comentario. Comparar impresiones y clics a la semana.",
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/including-links-in-linkedin-posts-limits-reach/886532/" }]
    },
    {
      id: "gatrends", dep: "content", peso: "secundaria",
      etiquetas: ["Google Analytics", "IA", "Tendencias"],
      titular: "¿Cayó tu tráfico o cayó el mercado? Google Analytics ya te lo contesta con datos de Trends",
      corto: "Google Analytics suma datos de Trends",
      cuerpo: "Google metió el interés de búsqueda de Google Trends dentro de Ask Advisor, el asistente conversacional de Google Analytics. Así, cuando el tráfico sube o baja, puedes preguntarle si es cosa tuya o de toda la categoría, y también cuáles búsquedas de tu industria han subido en los últimos 30 días pa’ decidir el próximo contenido. Está en beta y solo pa’ propiedades en inglés.",
      cifras: [
        { v: "30 días", t: "de búsquedas en alza que puedes consultar por industria" },
        { v: "Beta", t: "y por ahora solo en propiedades en inglés" }
      ],
      fuentes: [{ nombre: "Social Media Today", url: "https://www.socialmediatoday.com/news/google-analytics-gets-expanded-search-trend-data/886531/" }]
    },
    {
      id: "ytcolabs", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Creadores", "Colaboraciones"],
      titular: "Desde enero, las colaboraciones de YouTube saldrán en el canal de to’ el que participa",
      corto: "YouTube pone las colaboraciones en cada canal",
      cuerpo: "A partir de enero de 2027, los videos hechos en colaboración aparecerán por defecto en las pestañas de Videos, Shorts y En vivo de los canales de todos los creadores que participan, aunque no los hayan subido ellos. Hasta ahora solo se podían mostrar en un estante aparte. El que sube el video sigue controlando los ingresos por anuncios, y quien no quiera las colaboraciones en su canal lo puede cambiar en YouTube Studio.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Una colaboración entre dos creadores va a tener doble vitrina. Vale la pena dejar por escrito en el contrato que el video se quede visible en ambos canales.",
      fuentes: [{ nombre: "Tubefilter", url: "https://www.tubefilter.com/2026/12/21/youtube-collaboration-visibility-default-setting/" }]
    },

    {
      id: "ciudadcolonial", dep: "rd", peso: "principal", para: ["planning", "creatividad", "medios"],
      etiquetas: ["Turismo", "Ciudad Colonial", "Activaciones"], fecha: "21 dic 2026",
      titular: "La Ciudad Colonial estrena calles y plazas después de cuatro años de obras y RD$3,765 millones",
      corto: "La Ciudad Colonial estrena calles y plazas",
      cuerpo: "Santo Domingo.— El Gobierno entregó este lunes las obras del Programa Integral de Desarrollo Turístico y Urbano de la Ciudad Colonial, con una inversión de más de RD$3,765 millones, financiamiento del BID y una donación de la Unión Europea. Incluye 4.7 kilómetros de calles, cinco espacios públicos, entre ellos el parque San Miguel, el parque San Lázaro y Las Escalinatas, y 295 fachadas históricas restauradas. Según el ministro de Turismo, David Collado, todas las calles intervenidas ya están abiertas al tránsito. La zona recibe más de 1.6 millones de visitantes, y el presidente Abinader estima que podrían duplicarse en los próximos años.",
      cifras: [
        { v: "RD$3,765M", t: "de inversión en las obras" },
        { v: "1.6M+", t: "de visitantes recibe la Ciudad Colonial" },
        { v: "15 %", t: "de los turistas que llegan al país la visita, según Collado" },
        { v: "4.7 km", t: "de calles intervenidas" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Vuelve a estar disponible uno de los mejores escenarios del país pa’ filmar, activar y hacer eventos, y con las calles abiertas en plena Navidad. Lo que se haga ahí tiene que respetar a los vecinos y el patrimonio.",
      hacer: "Hacer un recorrido esta semana, fotografiar los cinco espacios recuperados y averiguar qué permisos piden pa’ filmar o activar en el primer trimestre.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/politica/gobierno/2026/12/21/abinader-inaugura-obras-de-revitalizacion-ciudad-colonial/3755729" },
        { nombre: "Hoy", url: "https://hoy.com.do/el-pais/gobierno-entrega-obras-renovadas-ciudad-colonial_1112548.html" }
      ]
    },
    {
      id: "vladdy", dep: "rd", peso: "secundaria", para: ["medios", "content", "creatividad"],
      etiquetas: ["Lidom", "Béisbol", "Tendencia"], fecha: "21 dic 2026",
      titular: "Vladdy debuta con el Licey, llena el Quisqueya y deja listo un round robin con los cuatro equipos definidos",
      corto: "Vladdy llena el Quisqueya en su debut",
      cuerpo: "Santo Domingo.— Vladimir Guerrero Jr. debutó el lunes con los Tigres del Licey en la victoria 8-2 sobre las Estrellas, con dos boletos y una anotada. Diario Libre cuenta que las gradas estaban repletas en un juego que usualmente no llena el parque, con los celulares encendidos esperando cada turno. Entre él y Fernando Tatis Jr., que juega con las Estrellas, suman US$840 millones en contratos de Grandes Ligas. La serie regular termina este martes y el round robin ya tiene sus cuatro equipos: Estrellas, Licey, Escogido y Águilas.",
      cifras: [
        { v: "US$840M", t: "en contratos suman Guerrero Jr. y Tatis Jr." },
        { v: "4", t: "equipos al round robin: Estrellas, Licey, Escogido y Águilas" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Con estrellas de Grandes Ligas en el terreno, la pelota de enero puede traer más gente que de costumbre. Pa’ medios, es momento de preguntar qué espacio queda en las transmisiones.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/deportes/beisbol/2026/12/21/vladimir-guerrero-jr-pone-a-vibrar-el-quisqueya-en-su-debut/3755860" },
        { nombre: "Hoy", url: "https://hoy.com.do/deportes/beisbol/aguilas-clasifican-round-robin-pese-reves_1112577.html" }
      ]
    },
    {
      id: "podcastsrd", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Podcasts", "Audio", "Creadores"], fecha: "22 dic 2026",
      titular: "Humor, negocios y pelota: los 15 podcasts dominicanos que se abrieron paso en 2026",
      corto: "15 podcasts dominicanos que sonaron en 2026",
      cuerpo: "Santo Domingo.— N Digital armó una lista de 15 podcasts dominicanos que ganaron espacio este año. Hay de to’: humor con Cuéntale al Podcast y Los Black Kings; conversación con Cuéntame Más, de Hony Estrella, Larimar Fiallo, María Angélica Ureña y Lizbeth Santos; negocios con The Business Round y Pesos Pesados; gastronomía con El Podcast de Bocao, e inclusión con Azul Podcast, sobre el espectro autista. El medio destaca que los episodios en YouTube y los fragmentos en redes han ayudado a extender su alcance. La lista no trae cifras de audiencia.",
      cifras: [
        { v: "15", t: "podcasts en la lista de N Digital" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es una guía lista pa’ armar un plan de audio por tema. Eso sí: antes de poner un peso, pídele a cada uno sus descargas, sus vistas y su público.",
      fuentes: [{ nombre: "N Digital", url: "https://n.com.do/2026/12/22/entre-entrevistas-humor-y-negocios-los-podcasts-dominicanos-que-se-abrieron-paso-en-2026/" }]
    },
    {
      id: "mastercardarajet", dep: "rd", peso: "secundaria", para: ["planning", "creatividad"],
      etiquetas: ["Banca", "Aerolíneas", "Lealtad"], fecha: "21 dic 2026",
      titular: "Mastercard y Arajet preparan tarjetas de marca compartida pa’l mercado dominicano",
      corto: "Mastercard y Arajet preparan tarjetas juntas",
      cuerpo: "Santo Domingo.— Mastercard y Arajet anunciaron una alianza pa’ desarrollar tarjetas de marca compartida en el país, que conecten los pagos del día a día con beneficios de viaje. Todavía están en desarrollo: no han dicho cuándo salen ni si darán millas o descuentos. Tomás Alonso Martínez, gerente de Mastercard pa’ República Dominicana y Haití, dijo que la idea combina la experiencia de la empresa en pagos y lealtad con una aerolínea dominicana en expansión.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Viene competencia nueva en tarjetas con beneficios de viaje. Si llevas un banco o una marca de turismo, revisa ya qué tan clara está su propuesta de lealtad.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/technology/mastercard-y-arajet-preparan-tarjetas-que-conectaran-pagos-y-viajes-en-republica-dominicana/" }]
    },
    {
      id: "alofoke3", dep: "rd", peso: "secundaria", para: ["content", "medios"],
      etiquetas: ["Streaming", "Creadores", "Reality"], fecha: "20 dic 2026",
      titular: "«La Casa de Alofoke 3» saca un ganador antes de la final: Supremo se va con RD$10 millones",
      corto: "Alofoke 3 da un ganador antes de la final",
      cuerpo: "Santo Domingo.— Santiago Matías declaró ganador este domingo al creador hondureño Supremo, que recibió RD$10 millones y salió de «La Casa de Alofoke 3» mientras lideraba la tabla de posiciones. La decisión cogió de sorpresa a la audiencia y a los participantes, y sus seguidores no quedaron conformes. Las transmisiones siguen: la gran final está pautada pa’ enero de 2027, con otros premios de RD$10 millones, US$100,000 y US$50,000 pa’ los tres primeros lugares.",
      cifras: [
        { v: "RD$10M", t: "recibió Supremo antes de la gran final" },
        { v: "Enero", t: "de 2027, fecha pautada pa’ la gran final" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Un giro inesperado le da conversación nueva a un programa que ya lleva semanas al aire. Es una lección de ritmo pa’ cualquier contenido largo.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/farandula/20261221/supremo-declarado-ganador-casa-alofoke-3-recibe-10-millones-pesos_934502.html" }]
    },
    {
      id: "lucesnavidad", dep: "rd", peso: "secundaria", para: ["medios", "creatividad"],
      etiquetas: ["TV", "Navidad", "Patrocinio"], fecha: "25 dic 2026 · Telesistema 11",
      titular: "Luz García pone la mesa el 25 con «Luces de Navidad», y un montón de marcas se sienta con ella",
      corto: "«Luces de Navidad» vuelve el 25 por Telesistema",
      cuerpo: "Santo Domingo.— La sexta temporada de «Luces de Navidad», el especial de Luz García producido por Giancarlo Beras-Goico Mejía, sale el viernes 25 de diciembre de 8:00 a 10:00 de la noche por Telesistema, canal 11. Este año es una cena navideña grabada en el Embassy Suites, con Nashla Bogaert, Sergio Carlo, Nahiony Reyes, Ismael Cala y otros invitados. Entre las marcas que lo respaldan están Induveca, Banreservas, Viamar, Baldom, Goya, Jumbo, Chivas Regal y Arajet.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Es un buen ejemplo de patrocinio donde el formato ayuda: en una cena, las marcas de comida y bebida caben sin forzar. Míralo con ojo de trabajo y anota cómo entra cada una.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/tv/20261221/luz-garcia-estrenara-sexta-temporada-luces-navidad-25-diciembre-telesistema_934549.html" }]
    },
    {
      id: "aila", dep: "rd", peso: "secundaria", para: ["medios", "planning"],
      etiquetas: ["Aeropuerto", "Diáspora", "Navidad"], fecha: "22 dic 2026",
      titular: "Llegan los ausentes: el AILA espera 43,498 pasajeros en los dos días antes de Nochebuena",
      corto: "El AILA espera 43,498 pasajeros en dos días",
      cuerpo: "Santo Domingo.— El Aeropuerto Internacional de Las Américas se prepara pa’ recibir 43,498 pasajeros en los dos días previos a Nochebuena, con unas 158 operaciones aéreas diarias. Varias aerolíneas pusieron vuelos extra desde Estados Unidos, sobre todo desde Nueva York, por la demanda de la diáspora. Aerodom vigila los pronósticos de tormenta en la costa este de EE. UU., pero los vuelos seguían programados sin problemas.",
      cifras: [
        { v: "43,498", t: "pasajeros esperados en los dos días antes de Nochebuena" },
        { v: "158", t: "operaciones aéreas al día" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Exterior en el aeropuerto y en la ruta hacia la ciudad, más geolocalización en móvil, tienen en estos días un público que viene a gastar en familia.",
      fuentes: [{ nombre: "Remolacha", url: "https://remolacha.net/2026/12/aila-espera-mas-de-43-mil-pasajeros-antes-de-nochebuena/" }]
    }
  ],

  pizarra: ["netflixmundial", "fetchserie", "nikelocal", "safarigpc", "linkedinenlaces", "ciudadcolonial"],

  frases: [
    { dep: "medios", texto: "Netflix compró el Mundial, pero solo 7 % de los encuestados por Forrester se suscribiría pa’ verlo. Tener el evento no es tener la audiencia.", uso: "pa’ negociar paquetes deportivos" },
    { dep: "creatividad", texto: "Fetch hizo una novelita de seis episodios que duplicó las impresiones de su Super Bowl, a una octava parte del costo.", uso: "pa’ vender contenido de marca en formato corto" },
    { dep: "planning", texto: "Nike está pasando dinero de lo global a los países: el insight local ya no es una adaptación.", uso: "pa’ defender el presupuesto local de una marca internacional" },
    { dep: "content", texto: "Buffer revisó 3.1 millones de posts de LinkedIn con enlace: la vista previa cuesta 28 % de las impresiones.", uso: "pa’ cambiar cómo publica un cliente B2B" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "El Mundial de Netflix según Forrester" },
      { id: "creatividad", texto: "La novelita de Fetch" },
      { id: "planning", texto: "Nike se va pa’ lo local" },
      { id: "data", texto: "El botón de privacidad de Safari" },
      { id: "content", texto: "Los enlaces en LinkedIn" },
      { id: "rd", texto: "Zoom a RD: la Ciudad Colonial renovada" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "netflixmundial", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "nikelocal", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Nike va a hacer dos o tres apuestas globales al año y a pasar más dinero a cada país. Enero es buen momento pa’ llevarle a tu marca internacional una idea con datos dominicanos."
    },
    data: {
      tipo: "secreto", nota: "safarigpc", titulo: "Destapa el expediente",
      texto: "Una auditoría de webXray encontró que [[55 %]] de 7,634 sitios puso cookies de publicidad aunque recibió la señal GPC. En California, los navegadores tienen que ofrecer esa opción desde el [[1 de enero]]."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "gatrends", titulo: "Arma tu pregunta pa’ Ask Advisor",
      intro: "Con los datos de mi Google Analytics y el interés de búsqueda de Google Trends, ayúdame con lo siguiente:",
      opciones: [
        "Dime si el cambio en mi tráfico es solo mío o de toda la categoría",
        "Enséñame las búsquedas de mi industria que más han subido en los últimos 30 días",
        "Propón tres temas de contenido basados en esas búsquedas"
      ],
      cierre: "Separa lo que muestran los datos de lo que estás suponiendo, y dime qué debo revisar a mano antes de decidir."
    },
    rd: {
      tipo: "pregunta", nota: "ciudadcolonial", titulo: "La pregunta del patio",
      p: "¿Cuántos kilómetros de calles se intervinieron en la Ciudad Colonial?",
      opciones: ["1.6 kilómetros", "4.7 kilómetros", "12 kilómetros"], correcta: 1,
      explicacion: "Fueron 4.7 kilómetros de calles, cinco espacios públicos y 295 fachadas históricas, con una inversión de más de RD$3,765 millones."
    }
  }
};
