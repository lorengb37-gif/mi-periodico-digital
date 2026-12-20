/*
  El Pulso Publicitario · edición N.º 354 · 20 de diciembre de 2026
  ------------------------------------------------
  Cada edición vive en su propio archivo: ediciones/AAAA-MM-DD.js.
  La rutina diaria crea el archivo del día y lo anota arriba en archivo.js.
  Las ediciones anteriores no se tocan nunca: son el archivo del calendario.
*/
window.EDICION = {
  numero: 354,
  fechaISO: "2026-12-20",
  fecha: "Domingo 20 de diciembre 2026",
  fechaCorta: "20 dic 2026",
  hora: "8:00 AM",
  lugar: "Santo Domingo · GMT-4",
  intro: "Publicidad, mercadeo y ad tech pa’ la gente de agencia. Cinco departamentos, un zoom a RD y una sola lectura, to’ los días a las 8:00 AM.",
  videoPortada: null,

  consejo: {
    firma: "La Redacción · El Pulso",
    tesis: "Cuando la máquina decide más, la agencia vale por lo que revisa, lo que documenta y lo que hace a mano con intención.",
    largo: "Esta semana la tecnología se puso mandona: The Trade Desk apaga Solimar y deja a Kokai como única puerta, Google le hereda tolerancias de ROAS a Shopping sin pedir permiso y Gemini ya fabrica creatividad por miles de millones. Del otro lado, la gente premia lo hecho a mano y los reguladores le piden cuentas a quien guarda datos, desde AT&T hasta Altice aquí en el patio. El consejo de hoy: antes de que cierre el año, haz una lista de qué decisiones de cada cuenta están en manos de un algoritmo, quién las revisa y dónde queda escrito. Eso es lo que el cliente va a pedir en enero.",
    corto: "Haz la lista: qué decide la máquina en cada cuenta, quién lo revisa y dónde queda escrito. Antes de enero.",
    porDep: {
      medios: "Si una plataforma te cambia la interfaz o la puja, revisa la configuración el mismo día. Lo que viene «por defecto» no siempre te conviene.",
      creatividad: "Lo hecho a mano se nota y se comparte. Guarda el detrás de cámara: muchas veces da más que la pieza.",
      planning: "Si el dinero se mueve de la TV a lo digital, que tu forecast lo diga con cifras, no con corazonadas.",
      data: "Los acuerdos de AT&T y Character.AI son una lista de tareas gratis: úsalos pa’ revisar cómo tu agencia guarda y comparte datos.",
      content: "Usa la IA pa’ sacar versiones y formatos, pero el criterio de qué se publica sigue siendo del equipo.",
      rd: "En el patio también se piden cuentas: datos expuestos, compliance a proveedores y una ley de IA en el Estado. La agencia ordenada gana confianza."
    }
  },

  departamentos: {
    medios:      { nombre: "Medios",      oficio: "Señal · Alcance · Frecuencia · Inventario", resumen: "The Trade Desk apaga Solimar el 2 de febrero · Google lleva la tolerancia de ROAS a Shopping desde el 18 de enero · NBCUniversal vende «Viral Moments» en Peacock, Meta, TikTok y YouTube" },
    creatividad: { nombre: "Creatividad", oficio: "Idea · Craft · Copy · Arte · Producción", resumen: "2026, el año del anuncio hecho a mano: Geico, Levi’s, Prada y CVS · Abercrombie pone a la pareja real de «Off Campus» en su anuncio navideño" },
    planning:    { nombre: "Planning",    oficio: "Plataformas · Audiencias · Forecast · Temporadas", resumen: "Arcom: lo digital factura cuatro veces más que la TV en Francia · Meridian, el modelo de mezcla de Google, ya distingue cambios de rendimiento en el tiempo" },
    data:        { nombre: "Data",        oficio: "Regulación · Privacidad · Medición · IA", resumen: "AT&T paga US$59 millones a 43 estados por dos filtraciones · 48 fiscales le ponen candado a los chats de Character.AI pa’ publicidad" },
    content:     { nombre: "Content",     oficio: "Plataformas sociales · Herramientas · IA", resumen: "Gemini ayudó a crear más de 1,500 millones de piezas en Google Ads en Q3 · YouTube estrena portadas de canal en video" },
    rd:          { nombre: "Zoom a RD",   oficio: "Campañas · Premios · Medios · Agenda", resumen: "Altice refuerza seguridad tras exponer datos parciales · El MAP quiere ser Ministerio de Transformación Digital · ONDA sube 56 % sus registros · Un millón de negocios en el país · Escogido al Round Robin" }
  },

  notas: [
    {
      id: "solimar", dep: "medios", peso: "principal",
      etiquetas: ["Programática", "The Trade Desk", "IA"],
      hilo: "La máquina decide",
      titular: "The Trade Desk le apaga la luz a Solimar: desde el 2 de febrero, to’ el mundo a Kokai",
      corto: "The Trade Desk apaga Solimar el 2 de febrero",
      cuerpo: "The Trade Desk le informó a sus clientes por memo que Solimar, la interfaz que lanzó en 2021, se retira: desde el 2 de febrero, Kokai será «la única manera de usar The Trade Desk». Según la empresa, el 100 % de las campañas ya usa el motor de decisiones de Kokai, más del 90 % de los compradores ya trabaja en su interfaz y solo un porcentaje de un dígito sigue en Solimar. Las campañas que quedan deben mudarse antes de que termine el primer trimestre de 2027, y quien tenga integraciones por API con Solimar debe cuadrar un calendario con su equipo de cuenta. Ojo: en Kokai algunos modos de optimización vienen apagados por defecto y la optimización de la ruta de suministro (SPO) es opcional.",
      cifras: [
        { v: "2 feb", t: "desde esa fecha Kokai es la única interfaz de The Trade Desk" },
        { v: "100 %", t: "de las campañas ya usa el motor de decisiones de Kokai, según la empresa" },
        { v: "1 dígito", t: "porcentaje de compradores que todavía trabaja en Solimar" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de medios?",
      toca: "Los que compran por The Trade Desk pierden los controles a mitad de campaña y los reportes de Solimar, y algunos críticos le dicen «caja negra» a Kokai. Si tu operación o tu trading desk dependen de esa vista, el cambio llega con el arranque del año.",
      hacer: "Esta semana, revisar qué campañas y reportes del equipo todavía salen de Solimar, mover una campaña de prueba a Kokai y documentar qué controles se pierden y cuáles hay que activar a mano.",
      fuentes: [{ nombre: "AdExchanger", url: "https://www.adexchanger.com/programmatic/its-official-the-trade-desk-sunsets-solimar/" }]
    },
    {
      id: "shoppingroas", dep: "medios", peso: "secundaria",
      etiquetas: ["Search", "Google Ads", "Smart Bidding"],
      hilo: "La máquina decide",
      titular: "Google le pasa la tolerancia de ROAS a las campañas de Shopping desde el 18 de enero",
      corto: "Shopping hereda la tolerancia de ROAS el 18 de enero",
      cuerpo: "Desde el 18 de enero de 2027, las campañas de Shopping que estén dentro de una cartera de puja (portfolio) con Smart Bidding Exploration heredarán esa configuración, incluida la tolerancia de ROAS objetivo, que va de 5 % a 30 % y es una reducción relativa: con un objetivo de 200 % y 10 % de tolerancia, el objetivo efectivo baja a 180 %. Hasta ahora, Exploration en carteras solo aplicaba a Search. Según el correo de Google reportado por Search Engine Land, el anunciante puede mover esas campañas a otra estrategia, apagar Exploration en la cartera o no hacer nada y aceptar la tolerancia.",
      cifras: [
        { v: "18 ene", t: "fecha en que Shopping hereda la configuración de la cartera" },
        { v: "5–30 %", t: "rango de tolerancia del ROAS objetivo" },
        { v: "50 conv.", t: "y seis semanas, lo que Google recomienda antes de juzgar resultados" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Si un cliente de e-commerce tiene Shopping metido en una cartera con Exploration, en enero puede ver un ROAS más bajo sin que nadie haya tocado nada.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/google-shopping-portfolios-inherit-lower-roas-targets-from-january-18/" }]
    },
    {
      id: "viralmoments", dep: "medios", peso: "secundaria",
      etiquetas: ["TV", "NBCUniversal", "Social"],
      titular: "NBCUniversal te deja montarte en el momento viral: «Viral Moments» llega a Peacock, Meta, TikTok y YouTube",
      corto: "NBCU vende «Viral Moments» fuera de Peacock",
      cuerpo: "Antes de CES, NBCUniversal presentó «Viral Moments», que usa señales de búsqueda y redes pa’ detectar en tiempo real dónde se está formando un fandom en su contenido y optimizar anuncios hacia esa audiencia en Peacock, Meta, TikTok y YouTube. También amplió Live Total Impact, su herramienta de retargeting entre plataformas, a TikTok y Meta, y estrenó «Fandom First», pa’ comprar el primer espacio de la tanda. Sus Arrival Ads, que salen al abrir Peacock, ya están vendidos con 25 socios de 10 categorías.",
      cifras: [
        { v: "4", t: "plataformas de Viral Moments: Peacock, Meta, TikTok y YouTube" },
        { v: "25", t: "socios de 10 categorías que agotaron los Arrival Ads de Peacock" }
      ],
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/nbcuniversal-viral-moments-youtube-tiktok-contextual-targeting" }]
    },

    {
      id: "hechoamano", dep: "creatividad", peso: "principal",
      etiquetas: ["Tendencia", "Stop-motion", "Craft"],
      titular: "Contra la ola de IA, 2026 fue el año del anuncio hecho a mano",
      corto: "2026, el año del anuncio hecho a mano",
      cuerpo: "Marketing Brew repasa cómo el stop-motion, la plastilina y la animación a mano se adueñaron de la temporada: Apple usó claymation pa’ la Mac Mini M6, Levi’s y e.l.f. hicieron sus spots navideños en plastilina y stop-motion, Prada sacó «Drawing Prada: Animated by Hand» y CVS armó su anuncio alrededor de un calendario de Adviento construido a mano. Geico, con The Martin Agency y Passion Pictures, montó un «especial navideño» en stop-motion de dos minutos pa’ su primera carroza en el desfile de Macy’s, hecho en unos tres meses. En cambio, Dior recibió críticas por usar IA en una animación que no era del todo artesanal. Los expertos lo ligan al cansancio con el contenido generado por IA y a las ganas de nostalgia, y señalan que el detrás de cámara a veces se comparte más que el anuncio.",
      cifras: [
        { v: "2 min", t: "duró el especial en stop-motion de Geico, con versiones de 30 segundos" },
        { v: "3 meses", t: "de producción, muy rápido pa’ un stop-motion, según Passion Pictures" },
        { v: "7", t: "marcas citadas: Apple, Levi’s, e.l.f., Prada, Dior, Geico y CVS" }
      ],
      tocaTitulo: "¿Y eso en qué le toca a tu agencia?",
      toca: "Cuando to’ el mundo puede generar imágenes en segundos, lo que se ve hecho con las manos se vuelve diferenciador. Y el proceso mismo da contenido extra pa’ redes.",
      hacer: "Escoger esta semana una pieza de enero o del Día de San Valentín y cotizar una versión con técnica artesanal (papel, plastilina, maqueta) que incluya grabar el detrás de cámara pa’ redes.",
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/why-2026-was-the-year-of-the-handmade-ad" }]
    },
    {
      id: "abercrombie", dep: "creatividad", peso: "secundaria",
      etiquetas: ["Campaña", "Abercrombie & Fitch", "Talento"],
      titular: "Abercrombie pone a la pareja de «Off Campus», que también es pareja en la vida real, en su anuncio navideño",
      corto: "Abercrombie junta a la pareja de «Off Campus»",
      cuerpo: "«A Very Abercrombie Holiday» tiene como protagonistas a Mika Abdalla y Josh Heuston, los actores principales de la serie «Off Campus» de Prime Video, y de paso confirmó su romance en la vida real. En la historia, cada uno planea una visita sorpresa al otro y el final es un reencuentro. Lo produjeron la agencia de talento UTA y MGX Creative, y salió en las redes de la marca y de los actores, con pauta pagada pa’ amplificar. Megan Brophy, VP de mercadeo de la marca, dijo que eso le dio «una autenticidad que no podíamos fabricar».",
      fuentes: [{ nombre: "Marketing Brew", url: "https://www.marketingbrew.com/stories/abercrombie-and-fitch-off-campus-couple-holiday-campaign" }]
    },

    {
      id: "arcom", dep: "planning", peso: "principal",
      etiquetas: ["TV", "Digital", "Inversión"],
      titular: "En Francia, lo digital ya factura cuatro veces más que la TV, y el regulador dice que YouTube se lleva el grueso",
      corto: "Francia: lo digital factura 4 veces lo de la TV",
      cuerpo: "El presidente de Arcom, el regulador audiovisual y digital de Francia, Martin Ajdari, presentó el 16 de diciembre ante la comisión de asuntos culturales de la Asamblea Nacional su informe de actividad, y dijo que YouTube «monopoliza el grueso» de la publicidad que la TV está perdiendo. Según datos de BUMP citados por PPC Land, la inversión en TV lineal cayó 8.1 % en 2025, a €3,237 millones, mientras lo digital subió 11 %; en los primeros nueve meses de 2026, la TV facturó €2,202 millones (−5.7 %) y lo digital €8,784 millones (+10.2 %). Arcom calcula que, si sigue la tendencia, la TV lineal habrá perdido un tercio de su valor de 2015 para 2030.",
      cifras: [
        { v: "€8,784M", t: "de inversión digital en Francia de enero a septiembre de 2026, +10.2 %" },
        { v: "€2,202M", t: "de la TV en el mismo período, −5.7 %" },
        { v: "1/3", t: "del valor de 2015 que perdería la TV lineal para 2030, según Arcom" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca a los de planning?",
      toca: "Francia es un mercado con TV fuerte y aun así el dinero se va pa’ lo digital y pa’ YouTube. Es un buen espejo pa’ las conversaciones de mezcla de medios que vienen con los presupuestos de 2027.",
      hacer: "Antes del cierre de presupuestos, armar una lámina con el peso de TV vs. digital en el plan 2026 de cada cliente grande y proponer cuánto de la TV se puede complementar con YouTube en TV conectada.",
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/frances-tv-regulator-says-youtube-takes-the-ad-money-tv-is-losing/" }]
    },
    {
      id: "meridian", dep: "planning", peso: "secundaria",
      etiquetas: ["MMM", "Google", "Forecast"],
      titular: "Meridian, el modelo de mezcla de medios de Google, ya sabe que la TV del año pasado no es la de este año",
      corto: "Meridian 2.3 mide cambios de rendimiento en el tiempo",
      cuerpo: "Google publicó la versión 2.3.0 de Meridian, su modelo de mezcla de mercadeo (MMM) gratuito y de código abierto. La novedad son los «changepoints»: el analista marca fechas y el modelo calcula un retorno distinto pa’ cada canal pagado en cada período, útil cuando hubo un cambio grande de creatividad, de segmentación o de algoritmo. También trae un optimizador que reparte un presupuesto entre varios modelos, por ejemplo uno por país. Por ahora, las dos funciones no se pueden usar juntas.",
      cifras: [
        { v: "2.3.0", t: "versión de Meridian publicada el 15 de diciembre" },
        { v: "30 %", t: "límite por defecto de cambio de presupuesto en el optimizador" }
      ],
      fuentes: [
        { nombre: "Google Ads Developer Blog", url: "https://developers.google.com/ads/blog/posts/2026/12/meridian-v23-time-varying-media-effects-and-combining-models" },
        { nombre: "PPC Land", url: "https://ppc.land/googles-ad-budget-model-can-now-tell-last-years-tv-from-this-years/" }
      ]
    },

    {
      id: "att", dep: "data", peso: "principal",
      etiquetas: ["Privacidad", "Filtraciones", "Acuerdo"],
      titular: "AT&T paga US$59 millones a 43 estados por dos filtraciones que tocaron a casi to’ sus clientes móviles",
      corto: "AT&T paga US$59 millones por dos filtraciones",
      cuerpo: "La fiscal general de Nueva York, Letitia James, anunció el 17 de diciembre un acuerdo de US$59 millones entre AT&T y 43 estados por dos filtraciones: una con más de 70 millones de registros, incluidos unos 39 millones de números de Seguro Social, y otra de 2024 en la que robaron registros de llamadas y mensajes de casi to’s los clientes móviles desde un espacio de trabajo en una plataforma de nube de terceros. AT&T no admite culpa, pero se compromete a un programa de seguridad con autenticación multifactor resistente al phishing, cifrado de datos, monitoreo de la dark web, control de proveedores (quitarles acceso en tres días hábiles al terminar el contrato) y una auditoría externa.",
      cifras: [
        { v: "US$59M", t: "monto del acuerdo con 43 estados" },
        { v: "70M+", t: "registros expuestos en la primera filtración" },
        { v: "3 días", t: "hábiles pa’ quitarle el acceso a un proveedor al terminar el contrato" }
      ],
      listaTitulo: "Lo que eso dice del mercado",
      lista: [
        "La filtración de 2024 vino de una plataforma de terceros: los reguladores ya le cobran a la empresa por lo que pasa en la nube de su proveedor.",
        "Las obligaciones del acuerdo sirven de lista de control pa’ cualquier empresa que maneje datos de clientes, agencias incluidas."
      ],
      hacer: "Esta semana, revisar quién de la agencia y de los proveedores tiene acceso a las plataformas de datos de cada cliente, quitar los accesos de gente que ya no está y activar la autenticación multifactor donde falte.",
      fuentes: [
        { nombre: "Fiscalía General de Nueva York", url: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-59-million-att-failing-protect-customers-two" },
        { nombre: "PPC Land", url: "https://ppc.land/at-t-pays-43-states-59m-over-breaches-that-hit-nearly-every-wireless-user/" }
      ]
    },
    {
      id: "characterai", dep: "data", peso: "secundaria",
      etiquetas: ["IA", "Privacidad", "Menores"],
      titular: "48 fiscales le ponen candado a los chats de Character.AI: el comprador no los podrá usar pa’ publicidad",
      corto: "Los chats de Character.AI no van pa’ anuncios",
      cuerpo: "La fiscal de Nueva York y otros 47 fiscales generales anunciaron el 17 de diciembre condiciones pa’ la venta de Character.AI en quiebra a Smirks & Pangs. El comprador no podrá vender la información personal sensible de los usuarios ni usarla pa’ perfiles o publicidad dirigida; tampoco podrá recibir los datos de menores de 18 conocidos ni las conversaciones con bots que se hacían pasar por terapeutas, médicos, abogados o asesores financieros. Los usuarios deben ser notificados y podrán descargar o borrar sus datos. La plataforma tiene más de 20 millones de usuarios al mes.",
      cifras: [
        { v: "48", t: "fiscales generales en el acuerdo" },
        { v: "20M+", t: "usuarios mensuales de Character.AI" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/48-attorneys-general-win-limits-on-how-character-ais-buyer-uses-chats/" }]
    },

    {
      id: "assetstudio", dep: "content", peso: "principal",
      etiquetas: ["IA", "Google Ads", "Gemini"],
      hilo: "La máquina decide",
      titular: "Gemini ya ayudó a fabricar más de 1,500 millones de piezas en Google Ads, y Google te enseña cómo usar Asset Studio",
      corto: "Google Ads: 1,500 millones de piezas con Gemini",
      cuerpo: "En su «Creative Drop #3» pa’ prepararse pa’ 2027, Google repite que Gemini ayudó a los anunciantes a generar más de 1,500 millones de piezas creativas en el tercer trimestre, más de siete veces que un año antes, y repasa las herramientas de Asset Studio, con modelos Gemini y Nano Banana: generar imágenes a partir de una a tres fotos del producto, editar fondos y ampliar bordes pa’ cada formato, crear videos de 5 o 10 segundos a partir de imágenes y recortar videos largos en versiones de 6, 10 o 15 segundos pa’ YouTube. Las «mejoras de video» vienen encendidas por defecto y se pueden apagar en la configuración de la campaña.",
      cifras: [
        { v: "1,500M+", t: "piezas creativas generadas con ayuda de Gemini en Q3" },
        { v: "7x", t: "más que un año antes" },
        { v: "6–15 s", t: "versiones cortas que recorta la herramienta pa’ YouTube" }
      ],
      tocaTitulo: "¿Y eso en qué le toca al equipo de content?",
      toca: "Sacar versiones vertical, horizontal y cuadrada de una misma foto ya no requiere otra sesión. El trabajo del equipo pasa a escoger, corregir y cuidar que lo generado se parezca a la marca.",
      hacer: "Probar esta semana Asset Studio con las fotos de producto de un cliente: sacar tres formatos y un video de 10 segundos, y comparar con lo que el equipo haría a mano en tiempo y calidad.",
      fuentes: [{ nombre: "Google Business", url: "https://business.google.com/us/accelerate/announcements/multi-format-ads-on-google-youtube-creative-drop-3/" }, { nombre: "PPC Land", url: "https://ppc.land/gemini-helped-make-1-5bn-google-ad-assets-in-q3-up-more-than-sevenfold/" }]
    },
    {
      id: "ytbanner", dep: "content", peso: "secundaria",
      etiquetas: ["YouTube", "Funciones", "Canales"],
      titular: "YouTube deja poner video en la portada del canal, pero en la TV sigue saliendo la foto",
      corto: "YouTube estrena portadas de canal en video",
      cuerpo: "Desde el 15 de diciembre, los creadores pueden cambiar la portada fija del canal por un clip en bucle y sin sonido sacado de uno de sus videos horizontales (16:9) de al menos 6 segundos; los Shorts no sirven. Se ve en el canal en computadora y celular, pero en la TV sigue la imagen fija. En el mismo anuncio, YouTube dijo que desde enero de 2027 las colaboraciones aceptadas aparecerán por defecto en las pestañas de los canales colaboradores.",
      cifras: [
        { v: "6 s", t: "duración mínima del video de origen" },
        { v: "16:9", t: "formato obligatorio; los Shorts no aplican" }
      ],
      fuentes: [{ nombre: "PPC Land", url: "https://ppc.land/youtube-channel-banners-can-now-loop-video-but-tvs-still-get-the-still/" }]
    },

    {
      id: "altice", dep: "rd", peso: "principal", para: ["data", "content", "medios"],
      etiquetas: ["Telecom", "Datos", "Ciberseguridad"], fecha: "19 dic 2026",
      titular: "Altice refuerza su seguridad después de que se expusieran datos parciales de clientes",
      corto: "Altice refuerza seguridad tras exponer datos",
      cuerpo: "Santo Domingo.— Altice informó este sábado que implementó medidas adicionales de seguridad pa’ evitar el uso no autorizado de los datos de sus clientes, luego de una exposición de información publicada el 14 de diciembre. La empresa dijo que, tras sus revisiones, no se identificó exposición de credenciales de acceso, datos de tráfico ni información de los servicios contratados, pero confirmó que algunos datos parciales quedaron expuestos, aunque por sí solos no permiten entrar a las cuentas, hacer transacciones ni ver el contenido de las comunicaciones. La comunicación no especifica qué datos fueron ni cuántos clientes pudieron verse afectados.",
      cifras: [
        { v: "14 dic", t: "fecha en que se publicó la información expuesta" },
        { v: "0", t: "credenciales de acceso expuestas, según la revisión de Altice" }
      ],
      tocaTitulo: "¿Y eso en qué nos toca?",
      toca: "Altice es anunciante grande y canal de medios a la vez. Y pa’ cualquier marca, un caso así recuerda que la comunicación de crisis de datos se prepara antes, no el día que pasa.",
      hacer: "Esta semana, revisar con cada cliente que maneje datos de usuarios si tiene listo un mensaje y un protocolo de redes pa’ un incidente de datos, y ofrecer un borrador si no lo tiene.",
      fuentes: [
        { nombre: "Diario Libre", url: "https://www.diariolibre.com/actualidad/nacional/2026/12/19/la-medida-de-altice-para-reforzar-seguridad-tras-exposicion-de-datos/3754178" },
        { nombre: "Remolacha", url: "https://remolacha.net/2026/12/altice-2/" }
      ]
    },
    {
      id: "map", dep: "rd", peso: "secundaria", para: ["data", "planning"],
      etiquetas: ["Gobierno", "IA", "Ley"], fecha: "17–18 dic 2026",
      titular: "El MAP quiere ser Ministerio de Transformación Digital, y el Estado podría atender con IA",
      corto: "El MAP quiere ser Ministerio de Transformación Digital",
      cuerpo: "El Poder Ejecutivo depositó en el Senado el 17 de diciembre el proyecto de Ley de Administración Digital del Estado, que convertiría al MAP en el Ministerio de Transformación Digital y Función Pública, y a la OGTIC en la Dirección General de Servicios y Administración Digital. El proyecto permitiría usar IA generativa y asistentes digitales en los servicios públicos, con transparencia, protección de datos y supervisión humana, crearía un Registro de Sistemas Algorítmicos e Inteligencia Artificial y deja claro que la responsabilidad no se le pasa al proveedor de la tecnología. También trae el principio de «solo una vez»: el Estado no podrá volver a pedirte documentos que ya tiene.",
      fuentes: [
        { nombre: "Revista Mercado", url: "https://revistamercado.do/actualidad/el-map-pasaria-a-ser-ministerio-de-transformacion-digital-y-el-estado-podria-atender-con-ia/" },
        { nombre: "El Dinero", url: "https://eldinero.com.do/392352/el-map-pretende-cambiar-de-nombre-y-encabezar-la-transformacion-digital-del-pais/" }
      ]
    },
    {
      id: "compliance", dep: "rd", peso: "secundaria", para: ["planning", "data"],
      etiquetas: ["Empresas", "Compliance", "Proveedores"], fecha: "20 dic 2026",
      titular: "El compliance penal de las grandes empresas podría llegarle a sus proveedores",
      corto: "El compliance penal llega a los proveedores",
      cuerpo: "Santo Domingo.— Tania de León, presidenta de la World Compliance Association en RD, dijo a El Dinero que los programas de cumplimiento penal de las grandes empresas dominicanas podrían arrastrar a sus proveedores locales, porque lo que haga un tercero puede, bajo ciertos supuestos, exponer penalmente a la empresa. Todavía no hay una exigencia generalizada, pero las relaciones comerciales podrían ir sumando controles. Advirtió que debe haber proporcionalidad: a una empresa pequeña no se le pueden pedir las mismas obligaciones que a una corporación.",
      tocaTitulo: "¿Y eso qué?",
      toca: "Las agencias son proveedoras de las grandes empresas. Es probable que en las próximas licitaciones lleguen más preguntas de cumplimiento.",
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/392345/el-compliance-penal-podria-extenderse-a-los-proveedores-de-las-grandes-empresas/" }]
    },
    {
      id: "onda", dep: "rd", peso: "secundaria", para: ["creatividad", "content"],
      etiquetas: ["Derecho de autor", "Industrias creativas"], fecha: "18 dic 2026",
      titular: "La ONDA sube 56.14 % los registros de obras en 2026: 48,544 certificados",
      corto: "ONDA: 48,544 obras registradas en 2026",
      cuerpo: "La Oficina Nacional de Derecho de Autor emitió 48,544 certificados de registro de obras artísticas, literarias y científicas en 2026, frente a 31,090 en 2025, según su director, José Rubén Gonell Cosme. Además, benefició a 1,923 autores con facilidades de tasas y exoneraciones, lo que permitió inscribir 28,957 creaciones. Pa’ 2027 planea modernizar el Registro Nacional de Derecho de Autor y reforzar la prevención de la piratería.",
      cifras: [
        { v: "48,544", t: "certificados de registro en 2026" },
        { v: "+56.14 %", t: "frente a 2025" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/392332/onda-aumenta-56-14-los-registros-de-obras-de-autores-en-2026/" }]
    },
    {
      id: "fondomicro", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Consumo", "Mipymes", "Datos"], fecha: "19 dic 2026",
      titular: "Ya hay más de un millón de negocios en el país, y casi seis de cada diez microempresas venden",
      corto: "RD llega a 1,049,799 negocios",
      cuerpo: "El estudio de Fondomicro «Un millón de negocios, múltiples realidades» cuenta 1,049,799 micro y pequeñas empresas en 2025, 35.8 % más que las 772,899 de 2013. El 74 % está en zonas urbanas y el 59.1 % de las microempresas se dedica al comercio, frente a 46.8 % en 2013; el estudio lo relaciona en parte con más micronegocios que venden por encargo en canales digitales.",
      cifras: [
        { v: "1,049,799", t: "micro y pequeñas empresas en 2025" },
        { v: "59.1 %", t: "de las microempresas se dedica al comercio" }
      ],
      fuentes: [{ nombre: "El Dinero", url: "https://eldinero.com.do/392340/numero-de-emprendimientos-crecio-un-35-8-en-ultimos-doce-anos/" }]
    },
    {
      id: "dolar2027", dep: "rd", peso: "secundaria", para: ["planning", "medios"],
      etiquetas: ["Economía", "Dólar", "Presupuesto"], fecha: "18 dic 2026",
      titular: "¿A cuánto el dólar en 2027? Los analistas dicen RD$63.10 y el Presupuesto, RD$62.60",
      corto: "Dólar 2027: entre RD$62.60 y RD$63.10",
      cuerpo: "La Encuesta de Expectativas Macroeconómicas del Banco Central más reciente pone el dólar en RD$63.10 en noviembre de 2027. El Presupuesto 2027 se hizo con un promedio de RD$62.60, una depreciación de 4.07 % frente al promedio esperado de 2026. El 17 de diciembre, la tasa de referencia de venta quedó en RD$61.45. En 2026 los pronósticos fallaron: en enero los analistas esperaban RD$66.40 al cierre del año.",
      cifras: [
        { v: "RD$63.10", t: "dólar esperado por los analistas pa’ noviembre de 2027" },
        { v: "RD$61.45", t: "tasa de venta del 17 de diciembre" }
      ],
      tocaTitulo: "¿Y eso qué?",
      toca: "Pa’ los planes con compras en dólares (plataformas digitales, producción afuera), el tipo de cambio que uses en la cotización cambia el presupuesto real.",
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/money-invest/daily-news/pronostico-dolar-rd-2027-mes-a-mes-banco-central-presupuesto/" }]
    },
    {
      id: "taquilleros", dep: "rd", peso: "secundaria", para: ["creatividad", "medios"],
      etiquetas: ["Cine", "Talento", "Tendencia"], fecha: "18 dic 2026",
      titular: "Los actores más taquilleros del cine dominicano, y cuánto cobra un protagonista",
      corto: "Los más taquilleros del cine dominicano",
      cuerpo: "Revista Mercado repasa quién llena las salas: las películas de Raymond Pozo y Miguel Céspedes habían vendido unos 3.3 millones de entradas hasta 2018, según Caribbean Cinemas; «Tubérculo Gourmet» llevó 538,808 espectadores y «Qué León», RD$100.4 millones en taquilla. También cita a Cheddy García, Fausto Mata, Frank Perozo y Nashla Bogaert. En el tarifario de validación de la DGCINE, un actor principal en su primera película tiene una referencia de RD$1 millón, que llega a RD$1.5 millones a partir del quinto proyecto.",
      cifras: [
        { v: "3.3M", t: "entradas vendidas por las películas de Pozo y Céspedes hasta 2018" },
        { v: "RD$1.5M", t: "referencia máxima de la DGCINE pa’ un protagonista con experiencia" }
      ],
      fuentes: [{ nombre: "Revista Mercado", url: "https://revistamercado.do/actualidad/los-actores-dominicanos-mas-taquilleros-del-cine-quien-encabeza-y-cuanto-cobra-un-protagonista/" }]
    },
    {
      id: "roundrobin", dep: "rd", peso: "secundaria", para: ["medios", "content"],
      etiquetas: ["Lidom", "Deportes", "Temporada"], fecha: "19 dic 2026",
      titular: "El Escogido le gana al Licey y entra al Round Robin; la pelota invernal entra en la recta final",
      corto: "Escogido clasifica al Round Robin",
      cuerpo: "Santo Domingo.— Los Leones del Escogido vencieron 5-2 a los Tigres del Licey este sábado y aseguraron su pase al Todos contra Todos de la temporada 2026-2027 de Lidom, con Erik González de 4-4 y cuatro anotadas. Fue el triunfo 26 de los bicampeones, con 21 derrotas, a tres fechas del final del calendario regular. Con la victoria, el Escogido domina 5-4 la lucha por el City Champ.",
      tocaTitulo: "¿Y eso qué?",
      toca: "El Round Robin concentra la atención de la pelota en plena Navidad: inventario de TV, radio y redes con audiencia caliente pa’ las marcas que patrocinan.",
      fuentes: [{ nombre: "El Día", url: "https://eldia.com.do/escogido-sale-airoso-ante-licey-y-avanza-round-robin/" }]
    }
  ],

  pizarra: ["solimar", "hechoamano", "arcom", "att", "assetstudio", "altice"],

  frases: [
    { dep: "medios", texto: "The Trade Desk le dio fecha a Solimar: desde el 2 de febrero, Kokai es la única puerta, y lo que venga apagado por defecto lo tienes que encender tú.", uso: "para conversaciones de programática y control de campañas" },
    { dep: "creatividad", texto: "En el año de la IA, las marcas que más dieron de qué hablar en Navidad fueron las que hicieron sus anuncios con plastilina y a mano.", uso: "para defender una idea artesanal frente al cliente" },
    { dep: "planning", texto: "En Francia lo digital ya factura cuatro veces lo que factura la TV en nueve meses: la mezcla de medios de 2027 se discute con esa cifra en la mesa.", uso: "para conversaciones de presupuesto y mezcla de medios" },
    { dep: "data", texto: "AT&T pagó US$59 millones por dos filtraciones, una en la nube de un tercero: el proveedor también es tu responsabilidad.", uso: "para conversaciones de seguridad de datos con proveedores" }
  ],

  encuesta: {
    pregunta: "Dímelo, ¿qué nota te llevas hoy?",
    nota: "Escoge la que te llevas a la reunión de hoy. Tu elección se queda en tu navegador, na’ más pa’ ti.",
    opciones: [
      { id: "medios", texto: "The Trade Desk apaga Solimar" },
      { id: "creatividad", texto: "El año del anuncio hecho a mano" },
      { id: "planning", texto: "Francia: lo digital le pasa a la TV" },
      { id: "data", texto: "AT&T paga US$59 millones" },
      { id: "content", texto: "Asset Studio y Gemini en Google Ads" },
      { id: "rd", texto: "Zoom a RD: Altice y los datos" }
    ]
  },

  interactivos: {
    medios: { tipo: "etiqueta", nota: "solimar", titulo: "Despega el dato del día" },
    planning: {
      tipo: "hoja", nota: "arcom", titulo: "Arranca la hoja", mes: "Enero",
      revela: "Enero es el mes de cerrar la mezcla de 2027. En Francia, lo digital facturó €8,784 millones de enero a septiembre de 2026, contra €2,202 millones de la TV: lleva esa comparación a la reunión de presupuesto."
    },
    data: {
      tipo: "secreto", nota: "att", titulo: "Destapa el expediente",
      texto: "AT&T acordó pagar [[US$59 millones]] a 43 estados por dos filtraciones, y deberá quitarle el acceso a un proveedor en [[tres días hábiles]] cuando termine su contrato."
    },
    creatividad: { tipo: "raspadito", titulo: "Raspa la idea del día" },
    content: {
      tipo: "prompt", nota: "assetstudio", titulo: "Arma tu pedido pa’ Asset Studio",
      intro: "Con Asset Studio de Google Ads y las fotos de producto de mi cliente, ayúdame con lo siguiente:",
      opciones: [
        "Genera una escena de estilo de vida a partir de una a tres fotos del producto",
        "Adapta la imagen a formato horizontal, vertical y cuadrado ampliando los bordes",
        "Crea un video de 10 segundos a partir de las imágenes, con texto, música y logo",
        "Recorta un video largo en versiones de 6 y 15 segundos pa’ YouTube"
      ],
      cierre: "Antes de publicar, dime qué partes revisar pa’ que se parezcan a la marca y si conviene apagar las mejoras de video automáticas."
    },
    rd: {
      tipo: "pregunta", nota: "onda", titulo: "La pregunta del patio",
      p: "¿Cuántos certificados de registro de obras emitió la ONDA en 2026?",
      opciones: ["31,090", "48,544", "28,957"], correcta: 1,
      explicacion: "Fueron 48,544, un 56.14 % más que los 31,090 de 2025. Las 28,957 son las obras inscritas con facilidades de tasas y exoneraciones."
    }
  }
};
