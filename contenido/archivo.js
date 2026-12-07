/*
  El Pulso Publicitario · archivo de ediciones
  --------------------------------------------
  Lista de todas las ediciones publicadas, de la más nueva a la más vieja.
  El calendario de la página se construye con esta lista.

  Cada mañana la rutina:
    1. crea contenido/ediciones/AAAA-MM-DD.js con window.EDICION = { ... }
    2. agrega UNA línea nueva ARRIBA de esta lista (la primera es la que abre la página)
    3. no borra ni cambia las líneas de días anteriores

  Campos:
    fecha    "AAAA-MM-DD", el día de la edición (zona Santo Domingo)
    numero   número de la edición = día del año (1 de enero = 1, 31 de diciembre = 365, o 366 en año bisiesto)
    archivo  ruta del archivo de esa edición, relativa a contenido/
    portada  el titular corto de la nota principal (se ve en el calendario)
*/
window.ARCHIVO = [
  { fecha: "2026-12-07", numero: 341, archivo: "ediciones/2026-12-07.js", portada: "Microsoft usa tus titulares sobrantes como sitelinks" },
  { fecha: "2026-12-06", numero: 340, archivo: "ediciones/2026-12-06.js", portada: "La palabra exacta ya entra en las respuestas de IA de Google" },
  { fecha: "2026-12-05", numero: 339, archivo: "ediciones/2026-12-05.js", portada: "ChatGPT Ads llega a US$3,000 millones al año" },
  { fecha: "2026-12-04", numero: 338, archivo: "ediciones/2026-12-04.js", portada: "Google apaga Shopping en Italia el 16 de diciembre" },
  { fecha: "2026-12-03", numero: 337, archivo: "ediciones/2026-12-03.js", portada: "Disney vende el Super Bowl 61 como un upfront" },
  { fecha: "2026-12-02", numero: 336, archivo: "ediciones/2026-12-02.js", portada: "The Trade Desk reparte el crédito de la venta" },
  { fecha: "2026-12-01", numero: 335, archivo: "ediciones/2026-12-01.js", portada: "El CTV de calidad sube casi 20 %" },
  { fecha: "2026-11-30", numero: 334, archivo: "ediciones/2026-11-30.js", portada: "Cómo escoge ChatGPT qué anuncio enseñar" },
  { fecha: "2026-11-29", numero: 333, archivo: "ediciones/2026-11-29.js", portada: "Google Ads cierra la meta de citas a la salud" },
  { fecha: "2026-11-28", numero: 332, archivo: "ediciones/2026-11-28.js", portada: "Amazon cuenta las ventas de los anuncios en Netflix" },
  { fecha: "2026-11-27", numero: 331, archivo: "ediciones/2026-11-27.js", portada: "La publicidad de tecnología crece y la TV gana" },
  { fecha: "2026-11-26", numero: 330, archivo: "ediciones/2026-11-26.js", portada: "ChatGPT Ads ya reporta alcance y frecuencia" },
  { fecha: "2026-11-25", numero: 329, archivo: "ediciones/2026-11-25.js", portada: "Walmart le abre la tienda a Muse, con sus reglas" },
  { fecha: "2026-11-24", numero: 328, archivo: "ediciones/2026-11-24.js", portada: "Amazon se anuncia en ChatGPT pa’l Black Friday" },
  { fecha: "2026-11-23", numero: 327, archivo: "ediciones/2026-11-23.js", portada: "ChatGPT inventa la búsqueda que activa tu anuncio" },
  { fecha: "2026-11-22", numero: 326, archivo: "ediciones/2026-11-22.js", portada: "AI Mode: anuncios hasta en la 4.ª pregunta" },
  { fecha: "2026-11-21", numero: 325, archivo: "ediciones/2026-11-21.js", portada: "Google arma el carrito del súper con IA" },
  { fecha: "2026-11-20", numero: 324, archivo: "ediciones/2026-11-20.js", portada: "Amazon: un solo tope pa’ Netflix y Prime Video" },
  { fecha: "2026-11-19", numero: 323, archivo: "ediciones/2026-11-19.js", portada: "Microsoft rehace sus pujas: +10 % de valor" },
  { fecha: "2026-11-18", numero: 322, archivo: "ediciones/2026-11-18.js", portada: "The Trade Desk va a medir con compras reales" },
  { fecha: "2026-11-17", numero: 321, archivo: "ediciones/2026-11-17.js", portada: "Amazon: la cuenta nueva va a nombre del cliente" },
  { fecha: "2026-11-16", numero: 320, archivo: "ediciones/2026-11-16.js", portada: "Amazon contará 63 % menos impresiones" },
  { fecha: "2026-11-15", numero: 319, archivo: "ediciones/2026-11-15.js", portada: "DV360 enlazará videos de creadores con un código" },
  { fecha: "2026-11-14", numero: 318, archivo: "ediciones/2026-11-14.js", portada: "Twitch estrena anuncios comprables y saltables" },
  { fecha: "2026-11-13", numero: 317, archivo: "ediciones/2026-11-13.js", portada: "Google Ads te enseña cuánto te devuelve por bots" },
  { fecha: "2026-11-12", numero: 316, archivo: "ediciones/2026-11-12.js", portada: "LinkedIn lleva su segmentación B2B a la CTV" },
  { fecha: "2026-11-11", numero: 315, archivo: "ediciones/2026-11-11.js", portada: "OpenAI abre perfiles y agentes gratis pa’ marcas en ChatGPT" },
  { fecha: "2026-11-10", numero: 314, archivo: "ediciones/2026-11-10.js", portada: "La FTC acusa a Amazon de cobrar de más en sus subastas" },
  { fecha: "2026-11-09", numero: 313, archivo: "ediciones/2026-11-09.js", portada: "El agente de Amazon vende por texto, con anuncios" },
  { fecha: "2026-11-08", numero: 312, archivo: "ediciones/2026-11-08.js", portada: "DoorDash va por Instacart en un trato de US$17,000 millones" },
  { fecha: "2026-11-07", numero: 311, archivo: "ediciones/2026-11-07.js", portada: "Amazon ya vende anuncios dentro de las compras por texto de Alexa" },
  { fecha: "2026-11-06", numero: 310, archivo: "ediciones/2026-11-06.js", portada: "ChatGPT Ads se abre a más anunciantes" },
  { fecha: "2026-11-05", numero: 309, archivo: "ediciones/2026-11-05.js", portada: "Google tiene más búsquedas, pero AI Mode monetiza menos" },
  { fecha: "2026-11-04", numero: 308, archivo: "ediciones/2026-11-04.js", portada: "Reddit prueba anuncios en su búsqueda" },
  { fecha: "2026-11-03", numero: 307, archivo: "ediciones/2026-11-03.js", portada: "400 millones de clientes ya compraron con Alexa" },
  { fecha: "2026-11-02", numero: 306, archivo: "ediciones/2026-11-02.js", portada: "Los compradores le piden cuentas a Google Search" },
  { fecha: "2026-11-01", numero: 305, archivo: "ediciones/2026-11-01.js", portada: "Disney estrena Super Brand Day en TikTok Shop" },
  { fecha: "2026-10-31", numero: 304, archivo: "ediciones/2026-10-31.js", portada: "DoorDash compra Instacart y el retail media se junta" },
  { fecha: "2026-10-30", numero: 303, archivo: "ediciones/2026-10-30.js", portada: "Amazon Ads casi llega a US$20,000 millones" },
  { fecha: "2026-10-29", numero: 302, archivo: "ediciones/2026-10-29.js", portada: "Stagwell compra a Freestar, la venta de publishers" },
  { fecha: "2026-10-28", numero: 301, archivo: "ediciones/2026-10-28.js", portada: "Omnicom gana la media de Coca-Cola en Norteamérica" },
  { fecha: "2026-10-27", numero: 300, archivo: "ediciones/2026-10-27.js", portada: "Stagwell compra Freestar" },
  { fecha: "2026-10-26", numero: 299, archivo: "ediciones/2026-10-26.js", portada: "Pinterest abre su inventario a la programática" },
  { fecha: "2026-10-25", numero: 298, archivo: "ediciones/2026-10-25.js", portada: "Agencias chicas reclaman comisiones dobles en DSP" },
  { fecha: "2026-10-24", numero: 297, archivo: "ediciones/2026-10-24.js", portada: "Omnicom se lleva los medios de Coca-Cola en Norteamérica" },
  { fecha: "2026-10-23", numero: 296, archivo: "ediciones/2026-10-23.js", portada: "Meta pone el riesgo de su IA del lado del anunciante" },
  { fecha: "2026-10-22", numero: 295, archivo: "ediciones/2026-10-22.js", portada: "OpenAI reescribirá por defecto los anuncios de ChatGPT" },
  { fecha: "2026-10-21", numero: 294, archivo: "ediciones/2026-10-21.js", portada: "Netflix baja su meta de publicidad a US$2,700M" },
  { fecha: "2026-10-20", numero: 293, archivo: "ediciones/2026-10-20.js", portada: "Meta vende ventanas de exposición de 3 a 24 horas" },
  { fecha: "2026-10-19", numero: 292, archivo: "ediciones/2026-10-19.js", portada: "Google deja priorizar canales y topar el gasto" },
  { fecha: "2026-10-18", numero: 291, archivo: "ediciones/2026-10-18.js", portada: "Meta vende ventanas de alcance de 3 a 24 horas" },
  { fecha: "2026-10-17", numero: 290, archivo: "ediciones/2026-10-17.js", portada: "Google Ads deja poner tope a Display y socios" },
  { fecha: "2026-10-16", numero: 289, archivo: "ediciones/2026-10-16.js", portada: "Meta prende la navegación de productos el 28 de octubre" },
  { fecha: "2026-10-15", numero: 288, archivo: "ediciones/2026-10-15.js", portada: "Google Ads: tope al gasto en Display" },
  { fecha: "2026-10-14", numero: 287, archivo: "ediciones/2026-10-14.js", portada: "Las agencias ya planifican con consumidores sintéticos" },
  { fecha: "2026-10-13", numero: 286, archivo: "ediciones/2026-10-13.js", portada: "Publicis le vende directo a los CEO y deja el concurso de Coca-Cola" },
  { fecha: "2026-10-12", numero: 285, archivo: "ediciones/2026-10-12.js", portada: "PepsiCo pasa su cuenta de medios de Omnicom a Publicis" },
  { fecha: "2026-10-11", numero: 284, archivo: "ediciones/2026-10-11.js", portada: "Amazon Ads sube 15 %–40 % con Prime Big Deal Days" },
  { fecha: "2026-10-10", numero: 283, archivo: "ediciones/2026-10-10.js", portada: "Omnicom compra escenas dentro de las series" },
  { fecha: "2026-10-09", numero: 282, archivo: "ediciones/2026-10-09.js", portada: "TikTok abre su Ad Network a anunciantes de EE.UU." },
  { fecha: "2026-10-08", numero: 281, archivo: "ediciones/2026-10-08.js", portada: "Meta lanza IA con memoria y checkout en Messenger" },
  { fecha: "2026-10-07", numero: 280, archivo: "ediciones/2026-10-07.js", portada: "OpenAI lanza anuncios visuales en ChatGPT (EE.UU.)" },
  { fecha: "2026-10-06", numero: 279, archivo: "ediciones/2026-10-06.js", portada: "TikTok lanza Buy Direct y agentes de IA" },
  { fecha: "2026-10-05", numero: 278, archivo: "ediciones/2026-10-05.js", portada: "Amazon deja que las marcas moldeen a Alexa" },
  { fecha: "2026-10-04", numero: 277, archivo: "ediciones/2026-10-04.js", portada: "iOS 27 bloquea a The Trade Desk en Safari" },
  { fecha: "2026-10-03", numero: 276, archivo: "ediciones/2026-10-03.js", portada: "Amazon funde DSP y consola en el Ads Agent" },
  { fecha: "2026-10-02", numero: 275, archivo: "ediciones/2026-10-02.js", portada: "IAB eleva a +12.3% el gasto publicitario de EE.UU. en 2026" },
  { fecha: "2026-10-01", numero: 274, archivo: "ediciones/2026-10-01.js", portada: "Meta y YouTube aceptan al fin los anuncios del doc \"Musk\"" },
  { fecha: "2026-09-30", numero: 273, archivo: "ediciones/2026-09-30.js", portada: "Amazon Ads abre ChatGPT a sus anunciantes (piloto)" },
  { fecha: "2026-09-29", numero: 272, archivo: "ediciones/2026-09-29.js", portada: "ChatGPT Ads pasa US$1B anualizado en menos de 200 días" },
  { fecha: "2026-09-28", numero: 271, archivo: "ediciones/2026-09-28.js", portada: "Coca-Cola abre revisión en Norteamérica tras la fuga de Publicis a PepsiCo" },
  { fecha: "2026-09-27", numero: 270, archivo: "ediciones/2026-09-27.js", portada: "Meta y YouTube revierten el veto a los ads del documental \"Musk\"" },
  { fecha: "2026-09-26", numero: 269, archivo: "ediciones/2026-09-26.js", portada: "Higgsfield ya factura US$1,000M anualizados, 70% viene de agencias" },
  { fecha: "2026-09-24", numero: 267, archivo: "ediciones/2026-09-24.js", portada: "Equativ, Quartile y Amazon Ads se suman a la publicidad de ChatGPT" },
  { fecha: "2026-09-23", numero: 266, archivo: "ediciones/2026-09-23.js", portada: "Google evita el breakup de su ad tech, pero queda 6 años bajo monitor" },
  { fecha: "2026-09-22", numero: 265, archivo: "ediciones/2026-09-22.js", portada: "OpenAI y Amazon Ads: compra espacio en ChatGPT vía DSP" },
  { fecha: "2026-09-21", numero: 264, archivo: "ediciones/2026-09-21.js", portada: "Meta le arrebataría a Google el trono publicitario global en 2026" },
  { fecha: "2026-09-20", numero: 263, archivo: "ediciones/2026-09-20.js", portada: "Infillion compra Foursquare y cierra el loop de la data real" },
  { fecha: "2026-09-19", numero: 262, archivo: "ediciones/2026-09-19.js", portada: "Meta podría superar a Google en ad revenue de Search en 2026" },
  { fecha: "2026-09-18", numero: 261, archivo: "ediciones/2026-09-18.js", portada: "Publicis gana PepsiCo y abandona el pitch de Coca-Cola" },
  { fecha: "2026-09-17", numero: 260, archivo: "ediciones/2026-09-17.js", portada: "Google debe abrir AdX y DFP a Prebid, ordena jueza Brinkema" },
  { fecha: "2026-09-15", numero: 258, archivo: "ediciones/2026-09-15.js", portada: "Google lanza licencia de IA \"pago por valor\" a editores" },
  { fecha: "2026-09-14", numero: 257, archivo: "ediciones/2026-09-14.js", portada: "Meta pagará hasta US$18,000M por seguridad infantil" },
  { fecha: "2026-09-12", numero: 255, archivo: "ediciones/2026-09-12.js", portada: "ChatGPT Ads llega a US$1,000M de run rate en 200 días" },
  { fecha: "2026-09-11", numero: 254, archivo: "ediciones/2026-09-11.js", portada: "Amazon le abre ChatGPT Ads a su DSP" }
];
