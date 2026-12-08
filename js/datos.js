/* =====================================================================
   CONTENIDO EDITABLE · hoteles, aparcamientos y turismo
   - "mapa": número del hotel en el mapa ilustrado (null si no aparece).
   - "imagen": nombre del archivo en /img. Si no existe, se ve un hueco.
   - "telefono": si la tarifa solo vale reservando por teléfono. La tarjeta lo indica y el botón llama.
   - "enTabla: false": sale en su tarjeta pero no en la tabla comparativa (la tabla es la del guion de Pilar).
   ===================================================================== */
window.BODA_DATOS = {

  hoteles: [
    // ---- Con tarifa especial (en el orden del carrusel) ----
    { nombre: "Hotel Oriente", mapa: 4, min: 7, estrellas: 3, descuento: "15%", especial: true,
      codigo: "BODA2027", url: "https://hotel-oriente.com/", imagen: "hotel-oriente.webp" },
    { nombre: "Hotel Alfonso", mapa: 5, min: 7, estrellas: 4, descuento: "10%", especial: true,
      codigo: "WEDD2027", url: "https://www.palafoxhoteles.com/es", imagen: "hotel-alfonso.webp" },
    { nombre: "Hotel Goya", mapa: 7, min: 11, estrellas: 4, descuento: "10%", especial: true,
      codigo: "WEDD2027", url: "https://www.palafoxhoteles.com/es", imagen: "hotel-goya.webp" },
    { nombre: "Hotel Palafox", mapa: null, min: 14, estrellas: 5, descuento: "10%", especial: true,
      codigo: "WEDD2027", url: "https://www.palafoxhoteles.com/es", imagen: "hotel-palafox.webp" },
    { nombre: "Hotel Reina Petronila", enTabla: false, mapa: null, min: 51, estrellas: 5, descuento: "Tarifa especial", especial: true,
      codigo: "WEDD2027", url: "https://www.palafoxhoteles.com/es", imagen: "hotel-reina-petronila.webp" },
    { nombre: "Hotel Hiberus", enTabla: false, mapa: null, min: 46, estrellas: 4, descuento: "Tarifa especial", especial: true,
      codigo: "WEDD2027", url: "https://www.palafoxhoteles.com/es", imagen: "hotel-hiberus.webp" },
    { nombre: "Hotel Catalonia El Pilar", mapa: 2, min: 4, estrellas: 4, descuento: "Tarifas fijas", especial: true,
      codigo: "BODA JAVIER Y PILAR", url: "https://www.cataloniahotels.com/es/hotel/catalonia-el-pilar", imagen: "hotel-catalonia.webp" },
    { nombre: "B&B Hotel Zaragoza Centro", mapa: 10, min: 8, estrellas: 2, descuento: "10%", especial: true,
      codigo: "BODA JAVIER 27 JULIO", telefono: "976 20 53 20", url: "https://www.hotel-bb.com/es/hotel/zaragoza-centro", imagen: "hotel-bb.webp" },

    // ---- Otras recomendaciones ----
    { nombre: "Hotel NH Ciudad de Zaragoza", mapa: 1, min: 5, estrellas: 4, descuento: null, especial: false,
      url: "https://www.nh-hotels.com/es/hotel/nh-ciudad-de-zaragoza", imagen: "hotel-nh-ciudad.webp" },
    { nombre: "NH Collection Gran Hotel de Zaragoza", mapa: 9, min: 15, estrellas: 4, descuento: null, especial: false,
      url: "https://www.nh-hotels.com/es/hotel/nh-collection-gran-hotel-de-zaragoza", imagen: "hotel-nh-gran-hotel.webp" },
    { nombre: "Hotel Avenida", mapa: 3, min: 9, estrellas: 3, descuento: null, especial: false,
      url: "https://www.hotelavenida-zaragoza.com/", imagen: "hotel-avenida.webp" },
    { nombre: "Hotel Ibis Styles Zaragoza Centro", mapa: 8, min: 12, estrellas: 3, descuento: null, especial: false,
      url: "https://all.accor.com/hotel/8521/index.es.shtml", imagen: "hotel-ibis.webp" },
    { nombre: "Hotel Hesperia Zaragoza Centro", mapa: null, min: 15, estrellas: 3, descuento: null, especial: false,
      url: "https://www.hesperia.com/hotel-hesperia-zaragoza-centro/", imagen: "hotel-hesperia.webp" }
  ],

  parkings: [
    { nombre: "Parking Indigo César Augusto", direccion: "Av. de César Augusto 52, 50003 Zaragoza", distancia: "A 10 minutos de Plaza del Pilar", url: "https://maps.app.goo.gl/P29Wf4GUjNNoDS2u7" },
    { nombre: "Parking Plaza del Pilar", direccion: "Calle de Saduba s/n, Casco Antiguo, 50003 Zaragoza", distancia: "A 1 minuto de Plaza del Pilar", url: "https://maps.app.goo.gl/TsQ6mg7XFeULBKQH9" },
    { nombre: "Parking Saba Los Sitios", direccion: "C/ de Segismundo Moret, Casco Antiguo, 50001 Zaragoza", distancia: "A 15 minutos de Plaza del Pilar", url: "https://maps.app.goo.gl/CqncyditpodQR4ny9" },
    { nombre: "Parking Indigo Ayuntamiento", direccion: "Plaza Nuestra Señora del Pilar, Casco Antiguo, 50003 Zaragoza", distancia: "A 1 minuto de Plaza del Pilar", url: "https://maps.app.goo.gl/hfc1xASAC5aD2pPf7" }
  ],

  // "favorito: true" muestra el corazón dorado con «Nuestro favorito».
  turismo: [
    { titulo: "Qué visitar", icono: "i-monumento", intro: "Algunos de los lugares más emblemáticos de Zaragoza", lugares: [
      { nombre: "Plaza del Pilar & Basílica del Pilar", texto: "El corazón de Zaragoza y uno de sus monumentos más emblemáticos", favorito: true, imagen: "turismo-pilar.webp" },
      { nombre: "Catedral de La Seo", texto: "Declarada Patrimonio Mundial por la UNESCO", favorito: true, imagen: "turismo-la-seo.webp" },
      { nombre: "Palacio de la Aljafería", texto: "Uno de los grandes ejemplos de arquitectura islámica en España", favorito: false, imagen: "turismo-aljaferia.webp" }
    ]},
    { titulo: "Dónde comer", icono: "i-cubiertos", intro: "Tapas, gastronomía y restaurantes que no os podéis perder", lugares: [
      { nombre: "El Tubo", texto: "Ambiente tradicional y tapas para todos los gustos", favorito: true, imagen: "turismo-el-tubo.webp" },
      { nombre: "Puerta Cinegia", texto: "Tapas creativas en un entorno con encanto", favorito: false, imagen: "turismo-puerta-cinegia.webp" },
      { nombre: "Calamar Bravo", texto: "Famosos bocadillos de calamares", favorito: true, imagen: "turismo-calamar-bravo.webp" },
      { nombre: "Bula Tapas", texto: "Cocina moderna en formato tapa", favorito: false, imagen: "turismo-bula.webp" },
      { nombre: "La Parthénope", texto: "Restaurante italiano con auténtico sabor napolitano", favorito: true, imagen: "turismo-parthenope.webp" },
      { nombre: "Cervecería Gambrinus", texto: "Comida casera y ambiente de toda la vida", favorito: false, imagen: "turismo-gambrinus.webp" }
    ]},
    { titulo: "Dónde tomar algo", icono: "i-coctel", intro: "Rincones únicos para disfrutar de un buen ambiente", lugares: [
      { nombre: "Moonlight Experimental Bar", texto: "Cócteles de autor en un espacio diferente", favorito: true, imagen: "turismo-moonlight.webp" },
      { nombre: "Ginger Fizz Bar", texto: "Coctelería clásica con un toque contemporáneo", favorito: false, imagen: "turismo-ginger-fizz.webp" },
      { nombre: "Doña Hipólita Cafetería & Brunch", texto: "Ideal para desayuno y brunch con encanto", favorito: true, imagen: "turismo-dona-hipolita.webp" },
      { nombre: "Mi Habitación Favorita", texto: "Ideal para desayunar en un ambiente acogedor", favorito: false, imagen: "turismo-mi-habitacion.webp" }
    ]},
    { titulo: "Dónde pasear", icono: "i-arbol", intro: "Lugares perfectos para disfrutar de Zaragoza con tranquilidad", lugares: [
      { nombre: "Puente de Piedra", texto: "Vistas increíbles del río y del skyline de la ciudad", favorito: true, imagen: "turismo-puente-piedra.webp" },
      { nombre: "Ribera del Ebro", texto: "Un paseo perfecto al atardecer junto al río", favorito: true, imagen: "turismo-ribera.webp" },
      { nombre: "Parque Grande", texto: "Naturaleza y tranquilidad en el corazón de la ciudad", favorito: false, imagen: "turismo-parque-grande.webp" }
    ]}
  ]
};
