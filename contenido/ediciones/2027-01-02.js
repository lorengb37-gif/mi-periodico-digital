/*
  El Pulso Publicitario · edición N.º 2 · 2 de enero de 2027
  Estructura y campos: ver contenido/ediciones/2026-09-11.js
*/
window.EDICION = {
  numero: 2,
  fechaISO: "2027-01-02",
  fecha: "Sábado 2 de enero 2027",
  fechaCorta: "2 ene 2027",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Antes de repetir el plan del año pasado, mira dónde está la gente hoy: en RD creció TikTok y bajaron Facebook e Instagram.",
    largo: "Segundo día del año y ya hay números pa’ discutir. La audiencia publicitaria de TikTok en RD creció 11.3 %, mientras Facebook e Instagram bajaron un chin. La NFL va camino a su temporada regular más vista. Oura duplicó lo que gasta en anuncios y vendió casi el doble. Y Absolut, que vive del vodka, abrió enero vendiendo agua. Lo que tienen en común es que nadie ahí está copiando el plan del año pasado. Coge el plan de un cliente, busca la línea que se repite «porque siempre ha estado ahí» y pídele un dato de este año que la defienda. Si no aparece, ya sabes de dónde sale el dinero pa’ la próxima prueba.",
    corto: "Busca en el plan de un cliente la línea que se repite por costumbre y pídele un dato de este año que la defienda.",
    porDep: {
      medios: "Lo que se ve en vivo se paga caro por algo. Y también se puede mover de día: ten escrito qué pasa con tu pauta.",
      creatividad: "Mira qué parte del producto nadie celebra. Absolut encontró una botella nueva en el agua que siempre usó.",
      planning: "No mires solo cuánto gasta la competencia. Divídelo entre lo que vende y ahí empieza la conversación.",
      data: "Una alerta que nadie contesta no protege a nadie. Ponle nombre y teléfono al que la recibe.",
      content: "Las fechas son contenido. Un «esto se entiende en 2027» aguantó más de tres años en la memoria de la gente.",
      rd: "Las cabañuelas, el nombre del bebé y el concierto del Malecón: enero en el patio trae sus propios temas. Úsalos."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "La NFL va camino a su temporada regular más vista · Amazon saca la comida chatarra de sus anuncios en Emiratos · El Rose Bowl se mueve de día por primera vez" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "Absolut embotella agua pa’ Dry January · Un juez confirma que 624 prompts no hacen autor" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Oura duplicó su gasto en anuncios y casi duplicó sus ventas · El cine en EE. UU. cerró su mejor año desde 2019" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "Oklahoma y Luisiana estrenan ley de privacidad, y Delaware baja la vara · Corea multa a una web de maestros que no atendió la alerta" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "El pájaro que se iba a entender en 2027 · Ryan Trahan anuncia su último año en YouTube" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "TikTok crece y Facebook e Instagram bajan · Más de 20.5 millones de pasajeros aéreos · Telemicro amanece en el Malecón · Empezaron las cabañuelas · Dalvin desmiente posts falsos · Alquileres y comidas suben más de 6 % · El TC opina de la IA en escritos · Los nombres de los primeros bebés" }
  },

  notas: [
    {
      id: "nflrecord", dep: "medios", peso: "principal",
      etiquetas: ["TV en vivo", "NFL", "Streaming"],
      titular: "La NFL promedia 19.5 millones por juego y va camino a su temporada regular más vista",
      corto: "NFL: 19.5 millones por juego, rumbo al récord",
      cuerpo: "La liga dio el número el jueves, con la semana 16 completa: nunca había tenido tanta audiencia a esa altura de la temporada. El empujón vino de cinco días de juegos alrededor de la Navidad. El de Nochebuena en Amazon promedió 16.44 millones, el mejor dato de esa noche en la TV de EE. UU. desde 1992. Y el Chiefs contra 49ers del 27 de diciembre, en CBS, llegó a 34.2 millones, el juego dominical de temporada regular más visto de la historia de la liga.",
      cifras: [
        { v: "19.5 M", t: "de televidentes por juego hasta la semana 16" },
        { v: "34.2 M", t: "vieron Chiefs contra 49ers el 27 de diciembre en CBS" },
        { v: "16.44 M", t: "promedió el juego de Nochebuena en Amazon" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "La liga va a renegociar sus derechos con ese número en la mano, y el que paga más por los derechos después lo cobra en la pauta. Fíjate también en la mezcla: un juego por Amazon, otro por Netflix y otro por TV abierta. Comprar «deporte en vivo» ya es comprar varias puertas.",
      hacer: "Haz una tabla de los deportes que le interesan a tu cliente este trimestre: dónde se transmite cada uno en RD y quién vende esa pauta.",
      fuentes: [{ nombre: "Front Office Sports", url: "https://frontofficesports.com/article/nfl-on-track-most-watched-regular-season-record/" }]
    },
    {
      id: "amazonemiratos", dep: "medios", peso: "secundaria",
      etiquetas: ["Amazon Ads", "Alimentos", "Reglas"],
      titular: "Sin buena nota no hay anuncio: Amazon le cierra la pauta de su tienda en Emiratos a la comida con mala calificación",
      corto: "Amazon frena la comida chatarra en Emiratos",
      cuerpo: "Desde el 1 de enero, los alimentos y bebidas con nota C, D o E en Nutri-Mark, la etiqueta nutricional de Abu Dabi, no pueden salir en anuncios patrocinados ni de display del supermercado de Amazon en ese país. El que no tiene nota tampoco entra, aunque sea un producto sano. Y no vale poner solo el logo de la marca. Siguen abiertos Prime Video, Twitch, los deportes en vivo y los sitios de terceros. Amazon no aclaró qué pasa con las campañas que ya estaban corriendo.",
      cifras: [
        { v: "A y B", t: "son las únicas notas que pueden anunciarse en la tienda" },
        { v: "1 de enero", t: "entró en vigor la regla" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "No aplica aquí, pero enseña por dónde viene la cosa: la regla no mira la campaña, mira la ficha del producto. En RD el etiquetado frontal también está en discusión. El que tenga sus datos nutricionales en orden llega sin coger lucha.",
      hacer: "Si llevas alimentos o bebidas, pídele al cliente la tabla nutricional de sus diez productos más pautados y guárdala con el plan.",
      fuentes: [
        { nombre: "PPC Land", url: "https://ppc.land/no-grade-no-sponsored-ad-amazons-new-junk-food-rule-for-the-uae/" },
        { nombre: "Hoy (etiquetado frontal en RD)", url: "https://hoy.com.do/opinion/desafios-consumidores-locales-globales-2027_1113275.html" }
      ]
    },
    {
      id: "rosebowl", dep: "medios", peso: "secundaria",
      etiquetas: ["Eventos en vivo", "Clima", "ABC"],
      titular: "Llovió tanto en California que el Rose Bowl se movió de día por primera vez en su historia",
      corto: "El Rose Bowl se mueve por lluvia",
      cuerpo: "El cuarto de final entre Texas y Wake Forest iba ayer viernes a las 8:00 de la noche y quedó pa’ hoy a las 4:00 de la tarde, hora del Este de EE. UU., por ABC. El desfile de las Rosas también se corrió a hoy. En la reventa, la boleta más barata saltó de US$76 a US$203 en menos de una hora, según TicketData, y hubo compradores que denunciaron que les cancelaron la orden.",
      cifras: [
        { v: "1.ª vez", t: "que se pospone el juego" },
        { v: "US$76 → US$203", t: "la entrada más barata en reventa, en menos de una hora" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Un juego estelar de viernes en la noche y uno de sábado en la tarde no son el mismo espacio. Aquí nos pasa con la pelota y con los conciertos al aire libre: el aguacero no avisa, y el contrato casi nunca dice qué pasa.",
      hacer: "Revisa tu próximo patrocinio de evento en vivo y pide por escrito qué recibe el cliente si cambian el día o la hora.",
      fuentes: [
        { nombre: "Front Office Sports (el cambio)", url: "https://frontofficesports.com/article/rose-bowl-postponed-due-to-storm/" },
        { nombre: "Front Office Sports (las boletas)", url: "https://frontofficesports.com/article/rose-bowl-ticket-prices-surge-after-postponement/" }
      ]
    },

    {
      id: "absolutagua", dep: "creatividad", peso: "principal",
      etiquetas: ["Producto", "Dry January", "Humor"],
      titular: "Absolut sacó una botella nueva y no tiene ni una gota de vodka: es agua, pa’l que no bebe en enero",
      corto: "Absolut embotella agua pa’ Dry January",
      cuerpo: "Absolut January cuesta £3 y trae agua sueca del mismo acuífero que alimenta la destilería de la marca, en Åhus. La botella mezcla la silueta de siempre con el vidrio acanalado de una botella de agua, y donde decía «Swedish Vodka» ahora dice «Swedish Water». Hicieron 1,000, rellenables, que se venden desde Año Nuevo por Gopuff y en cinco tiendas de barrio del este de Londres. La campaña es de Wieden+Kennedy, y el corto da unas instrucciones bien complicadas: échale hielo, sirve y repite.",
      cifras: [
        { v: "1,000", t: "botellas rellenables se hicieron" },
        { v: "£3", t: "cuesta cada una" },
        { v: "5", t: "tiendas de barrio del este de Londres la venden" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Enero es el mes en que mucha gente para de beber, y una marca de vodka tenía dos opciones: callarse o montarse en la conversación. Lo hizo con algo que ya tenía en la casa, su agua, y con un cambio de una sola palabra en la etiqueta.",
      hacer: "Lista los ingredientes o pasos del producto de tu cliente. Escoge el que nadie menciona y haz con él una pieza de edición limitada.",
      fuentes: [{ nombre: "Famous Campaigns", url: "https://www.famouscampaigns.com/2027/01/absolut-swaps-vodka-for-water-for-dry-january/" }]
    },
    {
      id: "prompts624", dep: "creatividad", peso: "secundaria",
      etiquetas: ["IA", "Derecho de autor", "Midjourney"],
      titular: "Le dio 624 instrucciones a Midjourney, ganó un concurso de arte y aun así un juez dice que no puede registrar la obra",
      corto: "624 prompts no te hacen autor",
      cuerpo: "Un juez federal de Colorado le dio la razón el 31 de diciembre a la Oficina de Derecho de Autor de EE. UU. Jason Allen ganó en 2022 el concurso de bellas artes de una feria estatal con «Théâtre D’opéra Spatial» y quería registrarla completa. El fallo dice que sus instrucciones no le dieron suficiente control sobre lo que salió. Sus retoques en Photoshop eran otra cosa: la Oficina había dicho que eso podía registrarse si él dejaba fuera lo generado, y no quiso. El juez aclaró que no está decidiendo si to’ lo hecho con IA queda sin protección.",
      cifras: [
        { v: "624", t: "instrucciones, por lo menos, le dio Allen a la herramienta" },
        { v: "44 páginas", t: "tiene la decisión" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Es la ley de allá, pero la pregunta te la puede hacer cualquier cliente: «¿este logo es mío?». Si la pieza salió entera de un prompt, en EE. UU. quizás no haya nada que registrar. Lo que hizo la mano de tu equipo sí cuenta, si lo puedes enseñar.",
      hacer: "En la próxima pieza con IA, guarda los bocetos y el archivo por capas. Antes de prometer exclusividad, consulta con un abogado.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/624-prompts-first-prize-at-the-fair-and-still-no-us-copyright-registration/" }]
    },

    {
      id: "oura207", dep: "planning", peso: "principal",
      etiquetas: ["Inversión", "Crecimiento", "Wearables"],
      titular: "Oura duplicó su factura de anuncios a US$206.7 millones, y la proporción sobre ventas casi ni se movió",
      corto: "Oura duplica sus anuncios y casi sus ventas",
      cuerpo: "El fabricante del anillo que mide el sueño actualizó el 30 de diciembre los papeles pa’ salir a la bolsa. En su año fiscal, cerrado en septiembre, gastó en publicidad el doble que el anterior, y los ingresos subieron 92 %, a US$1,747 millones. Por eso los anuncios pasaron de 11.3 % a 11.8 % de las ventas; dos años atrás eran 13 %. PPC Land calcula que son unos US$47 de publicidad por anillo vendido. El precio de la acción sigue en blanco: la salida a bolsa se pospuso en septiembre.",
      cifras: [
        { v: "US$206.7 M", t: "en publicidad en el año fiscal 2026, contra US$102.9 M el anterior" },
        { v: "11.8 %", t: "de los ingresos se fue en anuncios" },
        { v: "US$47", t: "de publicidad por anillo, según el cálculo de PPC Land" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "«Duplicamos la pauta» suena a locura hasta que lo pones al lado de la venta. Estos números no prueban que el anuncio causó el crecimiento, porque también hubo producto nuevo y más tiendas. Pero sí te dan una forma sencilla de discutir presupuesto.",
      hacer: "Saca dos números de un cliente, en 2025 y 2026: la publicidad como porcentaje de ventas y por unidad vendida. Llévalos a la reunión de presupuesto.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/oura-doubled-its-ad-bill-to-207m-its-ipo-price-is-still-a-blank/" }]
    },
    {
      id: "cine2026", dep: "planning", peso: "secundaria",
      etiquetas: ["Cine", "Audiencias", "Entretenimiento"],
      titular: "El cine que daban por muerto cerró 2026 con US$10,600 millones en EE. UU. y Canadá, su mejor año desde 2019",
      corto: "El cine cierra su mejor año desde 2019",
      cuerpo: "Son datos de Rentrak que publicó Deadline ayer: 17 % más que en 2025. Disney quedó de primera con US$2,420 millones, aunque bajó 3 %. Los que más saltaron fueron Sony, Lionsgate y Amazon MGM. «Avengers: Doomsday» sola llevaba US$713.8 millones en dos semanas. Eso sí: el mismo medio adelanta que 2027 vendrá más flojo que este año.",
      cifras: [
        { v: "US$10,600 M", t: "en taquilla de EE. UU. y Canadá en 2026" },
        { v: "+17 %", t: "contra 2025" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "La gente volvió a salir de la casa por una película grande, y se concentra en unos cuantos estrenos. El cine no se planifica por mes, se planifica por título.",
      hacer: "Pide el calendario de estrenos del primer semestre a las salas de aquí y marca los tres que comparten público con tu cliente.",
      fuentes: [{ nombre: "Deadline", url: "https://deadline.com/2027/01/2026-box-office-u-s-final-1237261234/" }]
    },

    {
      id: "leyesenero", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "EE. UU.", "Segmentación"],
      titular: "Dos estados más le dan a la gente el botón de «no me sigas con anuncios», y Delaware empieza a mirar a los negocios medianos",
      corto: "Oklahoma y Luisiana estrenan ley de privacidad",
      cuerpo: "Desde ayer, el que vive en Oklahoma puede pedir, corregir y borrar sus datos, y negarse a que los vendan o los usen pa’ publicidad. La ley cubre a las empresas con datos de 100,000 consumidores o más, o de 25,000 si más de la mitad de sus ingresos viene de venderlos. Luisiana también estrenó la suya. En Delaware, que ya tenía ley, el mínimo bajó de 35,000 a 10,000 consumidores, y ahora hace falta un contrato escrito con cada tercero que reciba datos pa’ publicidad segmentada.",
      cifras: [
        { v: "10,000", t: "consumidores de Delaware bastan ahora pa’ caer en la ley; antes eran 35,000" },
        { v: "100,000", t: "es el mínimo general en Oklahoma" },
        { v: "24", t: "estados han aprobado leyes completas de privacidad, según Transcend" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de data?",
      toca: "Si tu cliente le vende a la diáspora o maneja un hotel, una aerolínea o una tienda en línea, tiene gente de esos estados en la base. Con 10,000 nombres ya se puede caer en la regla de Delaware, y un programa de puntos los puede juntar sin darse cuenta.",
      hacer: "Cuenta por estado los contactos de EE. UU. en la base de un cliente. Si alguno se acerca al mínimo, llévale el número a su abogado.",
      fuentes: [
        { nombre: "FOX23 (Oklahoma)", url: "https://fox23.com/news/local/state-law-concerning-data-privacy-in-effect-for-2027" },
        { nombre: "PPC Land (Delaware)", url: "https://ppc.land/firms-holding-data-on-10-000-delawareans-face-the-states-privacy-law-jan-1/" },
        { nombre: "Transcend (panorama por estado)", url: "https://transcend.io/blog/state-privacy-laws-2027" }
      ]
    },
    {
      id: "alertamaestros", dep: "data", peso: "secundaria",
      etiquetas: ["Filtraciones", "Seguridad", "Corea del Sur"],
      titular: "La alerta llegó por correo y nadie hizo na’ por nueve meses: multa de US$1.3 millones a una web de maestros en Corea",
      corto: "Ignoró la alerta y le salió en US$1.3 millones",
      cuerpo: "En junio de 2025, alguien entró al panel interno de i-Scream S, una página muy usada por maestros de primaria surcoreanos, y fue cambiando el número de usuario en la dirección web. En unas ocho horas se llevó cerca de 450,000 registros: nombres, correos, teléfonos y escuelas. Justo después llegó una alerta de tráfico raro, pero la empresa no respondió hasta marzo de 2026. El regulador la multó en diciembre con 1,722 millones de wones. También le reclamó que el panel se podía abrir desde fuera sin una verificación segura.",
      cifras: [
        { v: "8 horas", t: "duró el robo, más o menos" },
        { v: "450,000", t: "registros salieron; la primera cuenta decía 200,000" },
        { v: "US$1.3 M", t: "es la multa, aproximadamente" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "No hizo falta un genio: fue cambiar un número en la barra de direcciones. Muchas páginas de concursos y registros se montan con esa misma numeración corrida, y después se quedan ahí abiertas.",
      hacer: "Haz la lista de páginas de registro de promociones viejas que siguen en línea. Pide que cierren las que ya no se usan y pon quién recibe las alertas.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/teachers-data-left-in-eight-hours-i-scream-media-acted-nine-months-later/" }]
    },

    {
      id: "pajaro2027", dep: "content", peso: "principal",
      etiquetas: ["TikTok", "Memes", "Tendencias"],
      titular: "Llegó el 2027 y por fin se entiende el pájaro raro de TikTok: no significa na’",
      corto: "El pájaro de 2027 volvió a TikTok",
      cuerpo: "En octubre de 2023 empezó a circular un pájaro enorme y peludo, hecho con IA, con un mensaje: «Solo lo entenderás en 2027». Lo había creado el artista de efectos visuales @drevfx. Más de tres años después, TikTok se acordó. En los días antes de Año Nuevo la gente hizo la cuenta regresiva, y ahora unos fingen que ya lo entendieron y otros confiesan que siguen igual de perdidos. Mashable lo resume así: no quiere decir nada, y ahí está el chiste.",
      cifras: [
        { v: "2023", t: "año en que salió el meme que prometía entenderse en 2027" },
        { v: "3 años", t: "y pico lo guardó la gente en la memoria" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Una fecha puesta con misterio vale más que un «próximamente». La gente se acordó porque le dieron una cita, no un anuncio. Del pájaro como tal queda poco tiempo: el que se monte la semana que viene llega tarde.",
      hacer: "Publica hoy un post de «esto lo vas a entender el…» con una fecha real de tu cliente, y deja programada la respuesta pa’ ese día.",
      fuentes: [{ nombre: "Mashable", url: "https://mashable.com/life/2027-erosion-opium-bird-meme-explained" }]
    },
    {
      id: "trahan", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Creadores", "Causas"],
      titular: "Ryan Trahan se despide de YouTube con un año de anticipación: cada suscriptor nuevo sube un dólar la meta",
      corto: "Trahan anuncia su último año en YouTube",
      cuerpo: "El creador, con más de 24 millones de suscriptores, anunció el 1 de enero que 2027 es su último año en la plataforma. Va a publicar un video cada dos semanas, una serie diaria de 30 días en junio y un cierre corriendo un maratón el 31 de diciembre. Quiere recaudar por lo menos US$10 millones pa’ Make-A-Wish. ¿Y después? Quiere una vida más privada y dedicarse a Joyride, su marca de dulces, que según él entra a Walmart el 6 de febrero.",
      cifras: [
        { v: "US$10 M", t: "es la meta inicial pa’ Make-A-Wish" },
        { v: "+US$1", t: "sube la meta por cada suscriptor nuevo" },
        { v: "24 M", t: "de suscriptores, y más, tiene el canal" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Convirtió una despedida en un calendario completo, con fechas que la gente puede seguir. Y deja un aviso pa’ las marcas: el creador que hoy te vende puede tener mañana su propio producto en la misma góndola.",
      hacer: "En tus contratos de creadores de este año, pregunta si tienen marca propia o planean una, y deja claro el tema de competencia.",
      fuentes: [{ nombre: "Dexerto", url: "https://www.dexerto.com/youtube/ryan-trahan-is-quitting-youtube-after-10-years-with-one-last-10m-challenge-3441388/" }]
    },

    {
      id: "digital2027rd", dep: "rd", peso: "principal", para: ["medios", "planning", "data", "content"],
      etiquetas: ["Redes", "Audiencias", "DataReportal"], fecha: "31 dic 2026",
      titular: "TikTok sigue creciendo en RD mientras Facebook e Instagram bajan: los números con que arranca el 2027",
      corto: "En RD sube TikTok y bajan Facebook e Instagram",
      cuerpo: "Una columna del periódico Hoy repasa el informe Digital 2027 de DataReportal. La audiencia publicitaria de TikTok en el país llegó a 8.78 millones, 11.3 % más en un año. YouTube tiene 7.88 millones; Facebook, 5.85 millones, con una baja de 4.1 %; e Instagram, cinco millones, 2 % menos. LinkedIn suma 2.9 millones de miembros registrados, 20.8 % más. El autor avisa que esas cifras no siempre son personas únicas ni activas, y que el informe usa una población de 11.6 millones, cuando la ONE calcula unos 10.8.",
      cifras: [
        { v: "8.78 M", t: "de audiencia publicitaria tiene TikTok en RD, +11.3 %" },
        { v: "−4.1 %", t: "bajó Facebook en un año; Instagram, −2 %" },
        { v: "2.9 M", t: "de miembros tiene LinkedIn, +20.8 %" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Hay planes que todavía reparten el dinero como si fuera 2022. Esto no dice que saques a nadie de Facebook, que sigue siendo grande. Dice que la proporción hay que volver a justificarla. Y ojo con los porcentajes de población: cambian según a quién le creas cuántos somos.",
      hacer: "Compara el reparto de tu plan de redes con estas cifras. Si TikTok va por debajo, propón una prueba de cuatro semanas con métrica de venta.",
      fuentes: [{ nombre: "Hoy", url: "https://hoy.com.do/opinion/asi-llega-republica-dominicana-digital-2027_1113201.html" }]
    },
    {
      id: "pasajeros205", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Aeropuertos", "Turismo", "Diáspora"], fecha: "2 ene 2027",
      titular: "Más de 20.5 millones de pasajeros pasaron por los aeropuertos dominicanos en 2026, y es récord",
      corto: "20.5 millones de pasajeros aéreos en 2026",
      cuerpo: "El Instituto Dominicano de Aviación Civil contó 224,436 operaciones aéreas en el año. Solo en los primeros 26 días de diciembre se movieron más de 1.4 millones de pasajeros, entre turistas y dominicanos que vinieron a pasar las fiestas. Punta Cana puso 6,906 de las 18,280 operaciones de esos días.",
      cifras: [
        { v: "20.5 M", t: "de pasajeros, y más, en 2026" },
        { v: "224,436", t: "operaciones aéreas en el año" },
        { v: "1.4 M", t: "de pasajeros en los primeros 26 días de diciembre" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Los que vinieron en Navidad se están yendo en estos días, y pasan horas en la fila, en la sala de espera y mirando el celular. Ojo: un pasajero no es una persona única, porque el que entra y después sale puede contarse dos veces.",
      hacer: "Pide precio de pantallas de aeropuerto hasta mediados de enero y arma un mensaje de despedida pa’ la diáspora, no uno de bienvenida.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20270102/pais-supera-20-5-millones-pasajeros-alcanza-224-436-operaciones-aereas-2026_935815.html" }]
    },
    {
      id: "telemicromalecon", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["TV", "Música", "Eventos"], fecha: "1 ene 2027",
      titular: "De 9:00 de la noche a 9:45 de la mañana: Telemicro amaneció en el Malecón con más de 12 horas de música",
      corto: "Telemicro: 12 horas de música en el Malecón",
      cuerpo: "La fiesta de Año Nuevo del grupo juntó a miles de personas en la George Washington con Máximo Gómez. Toño Rosario recibió el año con fuegos artificiales, y por la tarima pasaron Omega, Mozart La Para, Chimbala, Kiko El Crazy, Krisspy y Teodoro Reyes, entre muchos más. Salió en vivo por Telemicro, Digital 15, Telecentro, Telemicro Internacional, las emisoras del grupo y YouTube.",
      cifras: [
        { v: "12 h 45 min", t: "duró la fiesta, de noche a mañana" },
        { v: "4", t: "canales la transmitieron, además de radio y YouTube" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El mismo contenido salió por TV, radio y YouTube, y llegó a los de aquí y a los de fuera. La nota no trae ratings, así que no te guíes por el bulto: pregunta cuánta gente había en cada ventana y a qué hora.",
      hacer: "Si tu cliente patrocina conciertos, pide el dato de audiencia por hora y por canal antes de hablar del paquete del próximo diciembre.",
      fuentes: [
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/conciertos/20270101/mas-12-horas-musica-marcaron-fiesta-telemicro-recibir-2027_935768.html" },
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/revista/musica/2027/01/01/artistas-dominicanos-protagonizan-fiesta-de-ano-nuevo-de-telemicro/3763778" }
      ]
    },
    {
      id: "cabanuelas", dep: "rd", peso: "secundaria", para: ["content", "creatividad"],
      etiquetas: ["Tradición", "Enero", "Clima"], fecha: "1 ene 2027",
      titular: "Si llovió el día 1, enero viene mojado: ya empezaron las cabañuelas, y duran hasta el 12",
      corto: "Empezaron las cabañuelas",
      cuerpo: "El Nacional recuerda la costumbre del campo dominicano: cada uno de los primeros 12 días del año anuncia cómo vendrá un mes. El 1 es enero, el 2 es febrero, y así. Algunas comunidades hacen también la «cabañuela de vuelta», del 13 al 24, en orden inverso, pa’ confirmar. No tiene respaldo científico, pero este año arrancó con aguaceros y eso le dio tema a to’ el mundo.",
      cifras: [
        { v: "12 días", t: "pa’ adivinar 12 meses" },
        { v: "13 al 24", t: "de enero va la «cabañuela de vuelta»" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Es una serie de 12 episodios que ya viene escrita, con un final que se conoce y una abuela que la explica mejor que nadie. Le queda a pinturas, paraguas, seguros, agro, supermercados y turismo interno.",
      hacer: "Arranca hoy con «las cabañuelas de la marca»: una historia diaria hasta el 12 que le prediga algo a cada mes. Deja claro que es jugando.",
      fuentes: [{ nombre: "El Nacional", url: "https://elnacional.com.do/fama-y-vida/llovera-enero-cabanuelas-vuelven-cobrar-protagonismo_590221.html" }]
    },
    {
      id: "dalvinfalsas", dep: "rd", peso: "secundaria", para: ["content", "data"],
      etiquetas: ["Desinformación", "Bachata", "Redes"], fecha: "1 ene 2027",
      titular: "«No crean absolutamente nada»: Dalvin La Melodía sale a desmentir frases que le inventan en las redes",
      corto: "Dalvin desmiente frases inventadas",
      cuerpo: "El bachatero avisó en un comunicado que hay páginas usando su imagen pa’ ponerle en la boca cosas que él dice que no ha dicho. Una lo pone a proclamarse el número uno del país; otra, a rechazar una grabación con el salsero David Kada. Lo que más le preocupa es que sus seguidores se lo crean y se decepcionen. Pidió confiar solo en sus perfiles oficiales y confirmó que estará en el cierre de La Casa de Alofoke 3, previsto pa’ hoy.",
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El artista que contratas trae su fama y también lo que le inventan. Una captura falsa puede salir el mismo día que tu anuncio, y el community va a tener que contestar sin saber si es verdad.",
      hacer: "Pide a cada artista o creador de tus campañas su lista de perfiles oficiales y un contacto que confirme o desmienta en menos de una hora.",
      fuentes: [
        { nombre: "Listín Diario", url: "https://listindiario.com/entretenimiento/farandula/20270101/dalvin-melodia-alerta-sobre-noticias-falsas-circulan-imagen_935785.html" },
        { nombre: "El Nacional", url: "https://elnacional.com.do/fama-y-vida/farandula/dalvin-melodia-pide-frenar-noticias-falsas-sobre-persona_590229.html" }
      ]
    },
    {
      id: "preciosservicios", dep: "rd", peso: "secundaria", para: ["planning"],
      etiquetas: ["Precios", "ONE", "Servicios"], fecha: "1 ene 2027",
      titular: "Alquilar y servir comida cuesta más de 6 % más que hace un año; en entretenimiento, los precios bajaron",
      corto: "Alquileres y comidas suben; el ocio baja",
      cuerpo: "N Digital revisó el índice de precios del productor de servicios de la Oficina Nacional de Estadística. Entre noviembre de 2025 y noviembre de 2026, los alquileres y arrendamientos subieron 6.44 %, y los servicios de comidas y bebidas, 6.04 %. El total del sector subió 3.38 %, menos que en octubre. Las actividades creativas, artísticas y de entretenimiento fueron al revés: bajaron 3.10 %. Este índice mide lo que cobran las empresas, no siempre lo que paga el consumidor.",
      cifras: [
        { v: "+6.44 %", t: "alquiler y arrendamiento en un año" },
        { v: "+6.04 %", t: "servicios de comidas y bebidas" },
        { v: "−3.10 %", t: "actividades creativas, artísticas y de entretenimiento" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El restaurante que es tu cliente está cobrando más y necesita explicar por qué vale la pena. Y el dato de las actividades creativas nos toca de cerca: si ese precio baja, tu cotización va a tener competencia.",
      hacer: "Si llevas restaurantes, cambia un anuncio de descuento por uno que enseñe qué trae el plato, y compara cuál llena más mesas.",
      fuentes: [
        { nombre: "N Digital (las alzas)", url: "https://n.com.do/2027/01/01/alquileres-comidas-y-bebidas-impulsan-el-alza-anual-de-los-servicios-en-rd/" },
        { nombre: "N Digital (el ocio)", url: "https://n.com.do/2027/01/01/el-ocio-y-el-entretenimiento-amortiguaron-el-balance-anual-de-servicios-en-rd-en-2026/" }
      ]
    },
    {
      id: "tciaescritos", dep: "rd", peso: "secundaria", para: ["data", "content"],
      etiquetas: ["IA", "Transparencia", "Tribunal Constitucional"], fecha: "2 ene 2027",
      titular: "Dejaron una nota de corrección en el escrito, y el Tribunal Constitucional terminó hablando de inteligencia artificial",
      corto: "El TC pide decir cuándo se usó IA",
      cuerpo: "Ensegundos.do, citando a Al Momento, reseña la sentencia TC/1257/26, del 9 de diciembre. El caso era sobre el Código Penal, pero el escrito traía argumentos repetidos, referencias cuestionables y una nota técnica que nadie borró. El tribunal planteó que quien use IA en un documento judicial lo informe y, en ciertos casos, dé los enlaces de sus consultas. También dijo que la herramienta no reemplaza el criterio ni la responsabilidad de quien firma. Varios jueces expresaron reservas.",
      cifras: [
        { v: "9 dic 2026", t: "fecha de la sentencia TC/1257/26" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Eso es pa’ los tribunales, no pa’ las agencias. Pero el papelazo es el mismo: la propuesta que llega al cliente con un «aquí tienes una versión mejorada» pegado arriba. El que firma responde, lo haya escrito quien lo haya escrito.",
      hacer: "Ponle un paso fijo a to’ documento que salga pa’ un cliente: una persona lo lee completo, verifica cada fuente y anota si se usó IA.",
      fuentes: [{ nombre: "Ensegundos.do", url: "https://ensegundos.do/2027/01/02/tc-plantea-informar-el-uso-de-inteligencia-artificial-en-escritos-judiciales-bb0b32ea7ca6623d/" }]
    },
    {
      id: "nombresbebes", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Cultura", "Familia", "Nombres"], fecha: "2 ene 2027",
      titular: "Adara, Dilan, Samara y Yaidelyn: los nombres de los primeros bebés del año cuentan cómo estamos hablando",
      corto: "Los nombres de los primeros bebés del año",
      cuerpo: "Listín Diario juntó los nombres de bebés nacidos los 1 de enero desde 2020. La de este año es Adara Michelle, que llegó a las 12:32 en la Maternidad La Altagracia. Dilan se repite en 2022 y 2023. Entre los nombres más usados en 2025, según la Junta Central Electoral, están Adhara, Noah, Thiago, Liam, Gael, Isabella, Zoe, Emma y Sofía.",
      cifras: [
        { v: "26 años", t: "promedian las madres de esos primeros bebés" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "El niño del anuncio todavía se llama Juanito y la mamá, doña María. En la sala de espera llaman a Thiago y a Zoe. Un nombre bien puesto hace que el guion suene a 2027.",
      hacer: "Revisa los nombres de los personajes en tus guiones abiertos y cámbialos según la edad que tienen. Si vas a usar bebés reales, pide permiso por escrito a sus padres.",
      fuentes: [{ nombre: "Listín Diario", url: "https://listindiario.com/la-republica/20270102/adara-dilan-nombres-bebes-nacidos-primero-enero-2020-2027_935794.html" }]
    }
  ],

  pizarra: ["nflrecord", "absolutagua", "oura207", "leyesenero", "pajaro2027", "digital2027rd"],

  frases: [
    { dep: "creatividad", texto: "Una marca de vodka abrió enero vendiendo agua, y solo tuvo que cambiar una palabra en la etiqueta.", uso: "pa’ defender una idea sencilla que no necesita gran producción" },
    { dep: "planning", texto: "Oura gastó el doble en anuncios, pero como porcentaje de sus ventas casi no cambió: de 11.3 % a 11.8 %.", uso: "pa’ abrir la conversación de presupuesto" },
    { dep: "data", texto: "La alerta llegó justo después del robo; la respuesta, nueve meses más tarde.", uso: "pa’ pedir un responsable de seguridad en cada página" },
    { dep: "rd", texto: "En RD, la audiencia publicitaria de TikTok creció 11.3 % en un año; la de Facebook bajó 4.1 % y la de Instagram, 2 %.", uso: "pa’ revisar cómo se reparte el plan de redes" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que vas a comentar el lunes en la oficina. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "La NFL rumbo a su récord" },
      { id: "creatividad", texto: "Absolut vendiendo agua" },
      { id: "planning", texto: "Oura y su factura de anuncios" },
      { id: "data", texto: "Las leyes de privacidad que arrancan" },
      { id: "content", texto: "El pájaro que no significaba na’" },
      { id: "rd", texto: "Zoom a RD: TikTok sube y Facebook baja" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "nflrecord", titulo: "Despega cuántos ven cada juego" },
    creatividad: { tipo: "raspadito", titulo: "Raspa la etiqueta de la botella" },
    planning: {
      tipo: "hoja", nota: "cine2026", titulo: "Arranca la hoja de enero", mes: "Enero",
      revela: "El cine cerró 2026 con su mejor año desde 2019 en EE. UU. y Canadá, empujado por unos cuantos títulos grandes. Pide ya el calendario de estrenos de aquí y separa los tres que comparten público con tu cliente."
    },
    data: {
      tipo: "secreto", nota: "alertamaestros", titulo: "Destapa el expediente",
      texto: "Un intruso se llevó cerca de [[450,000 registros]] de una web de maestros en unas ocho horas. La alerta saltó justo después, pero la empresa no respondió hasta [[nueve meses después]]."
    },
    rd: {
      tipo: "pregunta", nota: "digital2027rd", titulo: "La pregunta del patio",
      p: "¿Cuánto creció en un año la audiencia publicitaria de TikTok en RD?",
      opciones: ["2 %", "11.3 %", "20.8 %"], correcta: 1,
      explicacion: "Creció 11.3 % y llegó a 8.78 millones, según DataReportal. El 20.8 % es lo que subió LinkedIn, y 2 % fue lo que bajó Instagram."
    }
  }
};
