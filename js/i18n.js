/**
 * Hotel Marina Copán - Bilingual i18n Engine (ES / EN)
 * Auto-detects browser language, persists selection in localStorage,
 * and translates metadata, static HTML, and dynamic JS components.
 */

(function () {
  const STORAGE_KEY = 'hmc_lang';

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors
    }
    const navLang = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
    return navLang.startsWith('es') ? 'es' : 'en';
  }

  let currentLang = detectInitialLanguage();

  const translations = {
    es: {
      // Metadata
      meta_home_title: 'Hotel Marina Copán | Elegancia Colonial & Herencia Maya en Copán Ruinas',
      meta_home_desc: 'Hotel Marina Copán. 54 habitaciones y suites coloniales en el corazón histórico de Copán Ruinas, Honduras. Fundado en 1948. Restaurante Glifos, Welchez Cafe y Centro de Convenciones de 1,219 m².',
      meta_reservar_title: 'Reservas Online Oficiales | Hotel Marina Copán | Motor ZugaTech',
      meta_reservar_desc: 'Reserve su estancia en Hotel Marina Copán con la mejor tarifa garantizada, desayuno buffet incluido en Restaurante Glifos y confirmación inmediata.',

      // Navbar & Floating Controls
      nav_menu: 'Menú',
      nav_menu_aria: 'Abrir Menú',
      nav_close_menu_aria: 'Cerrar Menú',
      nav_book: 'Reservar',
      nav_back_hotel_prefix: 'Volver al ',
      nav_back_hotel_suffix: 'Hotel',
      lobby_music_label: 'Música de Lobby',
      lobby_music_aria: 'Control de música instrumental de lobby',

      // Fullscreen Menu
      menu_kicker: 'Hotel Marina Copán • Desde 1948',
      menu_01: 'Herencia & Legado (Fundado en 1948)',
      menu_02: 'Colección de Habitaciones (54 Estancias)',
      menu_03: 'Restaurante Glifos (1991) & Welchez Cafe',
      menu_04: 'Centro de Convenciones (1,219 m² • 800 pax)',
      menu_05: 'Experiencias & ¿Qué hacer en Copán?',
      menu_06: 'Opiniones de Huéspedes',
      menu_contact_title: 'Contacto Corporativo & MICE',
      menu_location_title: 'Ubicación Oficial',
      menu_location_value: 'Frente al Parque Central, Copán Ruinas, Honduras',
      menu_card_badge: 'Alojamiento de 4 Estrellas',
      menu_card_title: 'Suite Ejecutiva Copán (68 m²)',
      menu_card_quote: '"Tercera planta con balcón privado y vistas al sur del valle"',

      // Hero Section
      hero_title_html: 'La Esencia del Mundo Maya y la <br class="hidden sm:inline" /><span class="italic font-normal font-serif text-white">elegancia colonial</span>',
      hero_subtitle: 'Cincuenta y cuatro estancias de reposo y serenidad en el epicentro arqueológico de Centroamérica.',
      hero_cta: 'Consultar Disponibilidad',

      // Historia Section
      hist_kicker: 'Herencia & Tradición Desde 1948',
      hist_title_html: 'El primer hotel oficial de Copán, <br /><span class="italic font-normal font-serif text-brand-primary">un capítulo vivo</span> de la historia maya.',
      hist_p1_html: 'Fundado en <strong>1948</strong> por <strong>Don Raúl Welchez y Doña Marinita Villamil</strong>, el Hotel Marina Copán nació para brindar albergue y hospitalidad a los primeros arqueólogos e investigadores internacionales —incluyendo al célebre mayista <em>Sylvanus Morley</em>— que llegaron a descifrar los enigmas de la civilización maya.',
      hist_p2_html: 'A lo largo de más de siete décadas, este complejo de cuatro estrellas ha preservado sus suelos de baldosas artesanales, techos de teja y vigas de madera, y paredes de adobe extra anchas, habiendo sido anfitrión de dignatarios de impacto mundial como la <strong>princesa Sayako de Japón</strong> y <strong>John F. Kennedy Jr.</strong> en su histórica <em>Suite 259</em>.',
      hist_stat1_label: 'Fundación',
      hist_stat2_label: 'Estancias',
      hist_stat3_label: 'Convenciones',
      hist_quote: '"El Hotel Marina Copán conserva el alma noble de nuestra tierra. Aquí el tiempo se detiene para apreciar la belleza eterna de Copán."',
      hist_quote_author: '— Raúl Welchez & Marinita Villamil, Fundadores (1948)',
      hist_mosaic_1_tag: 'Piscina & Patios',
      hist_mosaic_1_title: 'Patios & Piscina Colonial (Hotel Marina Copán)',
      hist_mosaic_2_tag: 'Galerías',
      hist_mosaic_2_title: 'Galerías Exteriores con Vigas de Madera y Arcilla',
      hist_mosaic_3_tag: 'Lobby Noble',
      hist_mosaic_3_title: 'Lobby Histórico & Arcos de Piedra',
      hist_mosaic_4_title: 'Jardines Botánicos & Patios Interiores',
      hist_badge: 'Primer Hotel Oficial de Copán Ruinas • Fundado en 1948',

      // Habitaciones Section
      rooms_kicker: 'Alojamiento Corporativo & de Lujo',
      rooms_title: 'Colección de 54 Habitaciones & Suites',
      rooms_subtitle: '54 estancias (37 Coloniales, 12 Premium Deluxe, 2 Suites Ejecutivas, 1 Suite Familiar, 1 Suite Luna de Miel y 1 Gran Suite Presidencial) con ventanas insonorizadas, Smart TVs, Wi-Fi de alta velocidad y desayuno buffet incluido.',
      rooms_filter_all: 'Todas (54)',
      rooms_filter_colonial: 'Coloniales (37)',
      rooms_filter_premium: 'Premium (12)',
      rooms_filter_suites: 'Suites (5)',
      rooms_corp_title: '¿Requiere bloques corporativos para convenciones o bodas?',
      rooms_corp_desc: 'Disponemos de tarifas preferenciales para grupos, servicios de lavandería y traslados ejecutivos desde San Pedro Sula.',
      rooms_corp_cta: 'Cotizar Bloques',

      // Gastronomía Section
      gastro_badge: 'Restaurante Glifos • Desde 1991',
      gastro_card_title: 'Cazuela de Cerdo & Desayuno Buffet Legendario',
      gastro_lightbox_1: 'Restaurante Glifos (Desde 1991) • Hotel Marina Copán',
      gastro_lightbox_2: 'Welchez Cafe & Jaguar Venado Bar',
      gastro_cafe_sub: 'Café Arábica de Sombra',
      gastro_cafe_alt: 'Finca Santa Isabel (1,000-1,300 msnm)',
      gastro_kicker: 'Gastronomía de Excelencia',
      gastro_title: 'Más de tres décadas de tradición culinaria y café de altura.',
      gastro_desc_html: 'Inaugurado en <strong>1991</strong>, el <strong>Restaurante Glifos</strong> ofrece una mezcla experta de cocina internacional y tesoros regionales, destacando cortes finos a la brasa y la <em>tradicional cazuela de cerdo copaneca</em>, además de su célebre desayuno buffet diario (6:00 a.m. a 9:30 p.m.).',
      gastro_item1_title: 'Restaurante Glifos (6:00 a.m. - 9:30 p.m.)',
      gastro_item1_desc: 'Buffet matutino completo, carnes de autor y servicio en el patio colonial o salones climatizados.',
      gastro_item2_title: 'Welchez Cafe (6:30 a.m. - 9:30 p.m.)',
      gastro_item2_desc: 'Frente al Parque Central: repostería fina, flanes de coco y opciones saludables de chocolate sin azúcar.',
      gastro_item3_title: 'Jaguar Venado Bar (2:30 p.m. - 10:30 p.m.)',
      gastro_item3_desc: 'Cócteles de autor, rones de reserva y selecta cava de vinos en un ambiente colonial íntimo.',
      gastro_btn_menu: 'Consultar Carta Gastronómica',
      gastro_btn_reserve: 'Reservar Mesa',

      // Convenciones Section
      conv_kicker: 'Infraestructura MICE Líder',
      conv_title: 'Centro de Convenciones Marina Copán',
      conv_subtitle_html: 'El complejo de eventos más grande del occidente de Honduras: más de <strong>1,219 m²</strong> de espacio modular con capacidad de hasta <strong>800 asistentes</strong>, a solo 5 minutos en automóvil del centro histórico.',
      conv_bento1_tag: 'Salones Café, Cacao & Tabaco (820 m²)',
      conv_bento1_cap: '800 Asistentes',
      conv_bento1_title: 'Paneles Insonorizados & Salón Plenario',
      conv_bento1_desc: 'Capacidad para 750 personas en auditorio, 650 en cóctel o 500 en banquete. Divisible en 3 secciones independientes (Salón Café 300 m², Cacao 300 m², Tabaco 220 m²) sin interferencia acústica.',
      conv_bento1_img_tag: 'Salón Plenario • Banquete & Convenciones • 800 Asistentes',
      conv_bento1_lightbox: 'Centro de Convenciones Marina Copán • Gran Salón Plenario',
      conv_form_kicker: 'Cotización Ejecutiva MICE',
      conv_form_title: 'Planifique su Evento',
      conv_form_sub: 'Propuesta personalizada en menos de 24 horas hábiles.',
      conv_form_type: 'Tipo de Evento',
      conv_form_opt1: 'Boda de Destino / Ceremonia',
      conv_form_opt2: 'Congreso Corporativo / Convención MICE',
      conv_form_opt3: 'Reunión Social / Conmemorativa',
      conv_form_opt4: 'Comité Diplomático / Institucional',
      conv_form_pax: 'Nº Asistentes',
      conv_form_pax_ph: 'Hasta 800 pax',
      conv_form_date: 'Fecha Estimada',
      conv_form_date_ph: 'Ej. Noviembre 2026',
      conv_form_org: 'Nombre del Organizador',
      conv_form_org_ph: 'Nombre y Apellido / Organización',
      conv_form_email: 'Correo Electrónico',
      conv_form_email_ph: 'eventos@empresa.com',
      conv_form_wa: 'WhatsApp',
      conv_form_submit: 'Solicitar Propuesta MICE',
      conv_bento2_tag: 'Espacios al Aire Libre • Conservación',
      conv_bento2_title: 'Jardín Guacamaya (800 m² • 600 pax)',
      conv_bento2_desc: 'Plaza Guacamaya techada (216 m²), Jardín Frontal (375 m²) y sendero botánico de vuelo libre.',
      conv_bento2_lightbox: 'Jardín Guacamaya (800 m²) • Entorno Natural & Conservación',
      conv_bento3_tag: 'Salón en el Hotel',
      conv_bento3_title: 'Salón Escribanos (126 m² • 100 pax)',
      conv_bento3_desc: 'Ubicado en el hotel para sesiones de directorio, comités diplomáticos y recepciones privadas.',
      conv_bento3_lightbox: 'Salón Escribanos (126 m²) • Reuniones de Directorio',

      // Experiencias Section
      exp_kicker: 'Destino Copán Ruinas • Ecosistema Experiencial',
      exp_title_html: 'Más allá del descanso, <br /><span class="italic font-normal font-serif text-brand-primary">un viaje a través</span> del tiempo',
      exp_subtitle: 'Explore templos milenarios, santuarios de biodiversidad y haciendas cafeteras con la asistencia exclusiva de nuestro concierge.',
      exp_prev_aria: 'Experiencia anterior',
      exp_next_aria: 'Experiencia siguiente',
      exp_discover: 'Descubrir más',
      exp_c1_tag: 'A Minutos • Patrimonio UNESCO 1980',
      exp_c1_title: 'Acrópolis, Escalinata Jeroglífica & Templo Rosalila',
      exp_c1_desc: 'La cumbre del arte escultórico maya (apogeo 400-800 d.C.) y réplica a escala real de Rosalila en el Museo de Escultura.',
      exp_c2_tag: 'A 10 Minutos • Santuario de Conservación',
      exp_c2_title: 'Macaw Mountain & Vuelo Libre de Guacamayas',
      exp_c2_desc: 'Santuario de 8 manzanas con más de 300 aves y +130 guacamayas rojas (Ara macao) reintroducidas al valle de Copán.',
      exp_c3_tag: 'San Jerónimo • Café Welchez Desde 1950',
      exp_c3_title: 'Finca Santa Isabel: Del Grano a la Taza',
      exp_c3_desc: 'Café de sombra a 1,000-1,300 msnm, senderismo guiado, planta de tostado, cata profesional y comida en Las Cascadas.',
      exp_c4_tag: 'Agua Caliente • 13 Estaciones Mayas',
      exp_c4_title: 'Luna Jaguar Spa: Relajación Ancestral',
      exp_c4_desc: 'Aguas termales volcánicas en la selva con 13 estaciones terapéuticas basadas en la cosmología maya y baños de barro mineral.',
      exp_c5_tag: 'Arqueología & Paisaje',
      exp_c5_title: 'Los Sapos & Senderismo en el Valle',
      exp_c5_desc: 'Esculturas zoomorfas milenarias talladas en roca con vistas panorámicas privilegiadas al valle histórico de Copán.',
      exp_cta_title: '¿Desea coordinar traslados ejecutivos o excursiones de incentivo?',
      exp_cta_desc: 'Nuestro equipo de concierge le asiste con logística desde el Aeropuerto de San Pedro Sula (SAP) y guías certificados.',
      exp_cta_btn: 'Consultar con Concierge (+504 9979-8531)',

      // Testimonios Section
      test_kicker: 'Excelencia Comprobada',
      test_title: 'Opiniones de Nuestros Huéspedes',
      test_reviews_count: 'Google & TripAdvisor (+1,400 reseñas)',
      test_prev_aria: 'Anterior',
      test_next_aria: 'Siguiente',
      test_1_badge: 'Google Verificado',
      test_1_quote: '"Una joya colonial sin igual en Centroamérica. Los jardines llenos de flores, la serenidad nocturna y el café Welchez por la mañana hacen que uno quiera prolongar la estancia."',
      test_1_meta: 'Madrid, España • Estancia en Gran Suite Presidencial',
      test_2_badge: "TripAdvisor Traveler's Choice",
      test_2_quote: '"La cena en el Restaurante Glifos con la tradicional cazuela de cerdo y los cortes finos fue la experiencia gastronómica más refinada de todo nuestro recorrido por la Ruta Maya."',
      test_2_meta: 'Buenos Aires, Argentina • Suite Luna de Miel',
      test_3_badge: 'Google Verificado',
      test_3_quote: '"Organizamos nuestro congreso médico regional en el Centro de Convenciones. Los salones con paneles insonorizados, la acústica y el catering de cinco estrellas fueron intachables."',
      test_3_meta: 'Tegucigalpa, Honduras • Congreso MICE Regional',
      test_4_badge: 'Booking.com 9.5/10',
      test_4_quote: '"Ubicación inmejorable frente al parque central. Las habitaciones coloniales tienen un encanto histórico único, el sauna es reconfortante y la piscina es sumamente relajante."',
      test_4_meta: 'Londres, Reino Unido • Viajeros Frecuentes',

      // Footer
      footer_desc: 'Fundado en 1948 por Don Raúl Welchez y Doña Marinita Villamil. 54 estancias coloniales, Restaurante Glifos, Welchez Cafe, Centro de Convenciones de 1,219 m² y Finca Santa Isabel.',
      footer_nav_title: 'Navegación',
      footer_nav_1: 'Historia (1948)',
      footer_nav_2: 'Habitaciones (54)',
      footer_nav_3: 'Restaurante Glifos',
      footer_nav_4: 'Welchez Cafe',
      footer_nav_5: 'Centro de Convenciones',
      footer_nav_6: 'Experiencias',
      footer_nav_7: 'Opiniones Verificadas',
      footer_contact_title: 'Contacto Oficial',
      footer_address: 'Frente al Parque Central, Copán Ruinas, Honduras.',
      footer_hours: 'Recepción 24 Horas • Desayuno Incluido',
      footer_club_title: 'Club Exclusivo',
      footer_club_desc: 'Reciba privilegios de reserva directa, catas de café de origen Welchez y beneficios de temporada.',
      footer_club_ph: 'ejecutivo@empresa.com',
      footer_club_note: 'Privacidad garantizada. Sin comunicaciones invasivas.',
      footer_copyright: '© 2026 Hotel Marina Copán. Todos los derechos reservados.',
      footer_legal_terms: 'Términos del Servicio',
      footer_legal_privacy: 'Privacidad',
      footer_legal_sustainability: 'Sostenibilidad MICE',

      // Reservar Page
      res_breadcrumb_home: 'Inicio',
      res_breadcrumb_current: 'Motor de Reservas Oficial',
      res_badge_rate: 'Mejor Tarifa Garantizada',
      res_badge_breakfast: '• Desayuno buffet Glifos incluido',
      res_backup_btn: '¿Problemas para visualizar el motor? Abrir en ventana completa',
      res_loader_title: 'Cargando Motor de Reservas Oficial',
      res_loader_sub: 'Conexión directa, cifrada y segura con ZugaTech',
      res_iframe_title: 'Motor de Reservas Oficial - Hotel Marina Copán',
      res_feat_1: 'Confirmación instantánea',
      res_feat_2: 'Sin cargos de gestión',
      res_feat_3: 'Desayuno diario incluido',

      // Dynamic Toasts & Modals
      toast_newsletter: '¡Suscripción confirmada al Club Marina Copán!',
      toast_event_quote: 'Abriendo WhatsApp (+504 9979-8531) con su solicitud de propuesta para evento.',
      toast_direct_booking: 'Solicitud de reserva recibida con éxito. Nuestro equipo de recepción le contactará en breve.',
      toast_concierge_prefix: '¡Solicitud de Concierge enviada para',
      toast_concierge_suffix: '! Te atenderemos por WhatsApp (+504 9979-8531).',
      toast_music_error: 'No se pudo cargar el archivo de audio de lobby.',
      toast_music_blocked: 'Toca el botón "Música de Lobby" para activar el audio ambiental.',
      room_photos_expand: 'fotos (Ampliar)',
      room_details_btn: 'Ver Detalles',
      room_book_btn: 'Reservar',
      room_modal_expand: '(Ampliar)',
      room_modal_inv_label: 'Inventario Oficial',
      room_modal_inv_suffix: 'en nuestro complejo colonial de 54 estancias',
      room_modal_desc_label: 'Descripción de la Estancia',
      room_modal_amen_label: 'Amenidades Corporativas & de Lujo',
      room_modal_close: 'Cerrar',
      room_modal_confirm: 'Confirmar Selección y Reservar',
      menu_modal_kicker: 'Restaurante Glifos (Desde 1991) & Welchez Cafe',
      menu_modal_title: 'Carta Gastronómica Selecta',
      menu_tab_desayunos: 'Desayunos Glifos',
      menu_tab_platos: 'Almuerzos & Cenas',
      menu_tab_cafe: 'Welchez Cafe & Postres',
      menu_tab_cocteleria: 'Jaguar Venado Bar',
      menu_modal_hours: '* Horario Glifos: 6:00 a.m. a 9:30 p.m. • Welchez Cafe: 6:30 a.m. a 9:30 p.m.',
      menu_modal_cta: 'Reservar Mesa',
      concierge_kicker: 'Servicio de Concierge Exclusivo',
      concierge_title: 'Planifique su Experiencia',
      concierge_sub: 'Guías bilingües certificados, entradas VIP a parques y transporte privado.',
      concierge_selected: 'Interés Seleccionado:',
      concierge_name: 'Nombre Completo',
      concierge_name_ph: 'Ej. Roberto Sánchez',
      concierge_wa: 'WhatsApp de Contacto',
      concierge_date: 'Fecha Estimada',
      concierge_date_ph: 'Ej. Noviembre 2026',
      concierge_submit: 'Coordinar con Concierge Marina (+504 9979-8531)',
      legal_footer: 'Hotel Marina Copán • Compromiso con la excelencia desde 1948',
      legal_understood: 'Entendido',
      legal_close_aria: 'Cerrar modal',
      lightbox_close_aria: 'Cerrar galería'
    },

    en: {
      // Metadata
      meta_home_title: 'Hotel Marina Copán | Colonial Elegance & Mayan Heritage in Copán Ruinas',
      meta_home_desc: 'Hotel Marina Copán. 54 colonial rooms and suites in the historic heart of Copán Ruinas, Honduras. Founded in 1948. Glifos Restaurant, Welchez Cafe, and 1,219 m² Convention Center.',
      meta_reservar_title: 'Official Online Reservations | Hotel Marina Copán | ZugaTech Engine',
      meta_reservar_desc: 'Book your stay at Hotel Marina Copán with the best guaranteed rate, complimentary buffet breakfast at Glifos Restaurant, and instant confirmation.',

      // Navbar & Floating Controls
      nav_menu: 'Menu',
      nav_menu_aria: 'Open Menu',
      nav_close_menu_aria: 'Close Menu',
      nav_book: 'Book Now',
      nav_back_hotel_prefix: 'Back to ',
      nav_back_hotel_suffix: 'Hotel',
      lobby_music_label: 'Lobby Music',
      lobby_music_aria: 'Control instrumental lobby music',

      // Fullscreen Menu
      menu_kicker: 'Hotel Marina Copán • Since 1948',
      menu_01: 'Heritage & Legacy (Founded in 1948)',
      menu_02: 'Room Collection (54 Accommodations)',
      menu_03: 'Glifos Restaurant (1991) & Welchez Cafe',
      menu_04: 'Convention Center (1,219 m² • 800 guests)',
      menu_05: 'Experiences & Things to Do in Copán',
      menu_06: 'Guest Reviews',
      menu_contact_title: 'Corporate & MICE Contact',
      menu_location_title: 'Official Location',
      menu_location_value: 'Across from Central Park, Copán Ruinas, Honduras',
      menu_card_badge: '4-Star Hospitality',
      menu_card_title: 'Copán Executive Suite (68 m²)',
      menu_card_quote: '"Third floor with private balcony and views over the southern valley"',

      // Hero Section
      hero_title_html: 'The Essence of the Mayan World & <br class="hidden sm:inline" /><span class="italic font-normal font-serif text-white">colonial elegance</span>',
      hero_subtitle: 'Fifty-four sanctuaries of rest and serenity in the archaeological epicenter of Central America.',
      hero_cta: 'Check Availability',

      // Historia Section
      hist_kicker: 'Heritage & Tradition Since 1948',
      hist_title_html: 'The first official hotel in Copán, <br /><span class="italic font-normal font-serif text-brand-primary">a living chapter</span> of Mayan history.',
      hist_p1_html: 'Founded in <strong>1948</strong> by <strong>Don Raúl Welchez and Doña Marinita Villamil</strong>, Hotel Marina Copán was born to provide shelter and hospitality to the first international archaeologists and researchers —including renowned Mayanist <em>Sylvanus Morley</em>— who arrived to decipher the enigmas of the Mayan civilization.',
      hist_p2_html: 'For over seven decades, this four-star property has preserved its handcrafted tiled floors, clay-tile roofs, timber beams, and extra-thick adobe walls, having hosted world-renowned dignitaries such as <strong>Princess Sayako of Japan</strong> and <strong>John F. Kennedy Jr.</strong> in its historic <em>Suite 259</em>.',
      hist_stat1_label: 'Founded',
      hist_stat2_label: 'Rooms & Suites',
      hist_stat3_label: 'Conventions',
      hist_quote: '"Hotel Marina Copán preserves the noble soul of our land. Here, time stands still to appreciate the eternal beauty of Copán."',
      hist_quote_author: '— Raúl Welchez & Marinita Villamil, Founders (1948)',
      hist_mosaic_1_tag: 'Pool & Courtyards',
      hist_mosaic_1_title: 'Colonial Courtyards & Pool (Hotel Marina Copán)',
      hist_mosaic_2_tag: 'Galleries',
      hist_mosaic_2_title: 'Exterior Galleries with Wood Beams & Clay Tiles',
      hist_mosaic_3_tag: 'Noble Lobby',
      hist_mosaic_3_title: 'Historic Lobby & Stone Arches',
      hist_mosaic_4_title: 'Botanical Gardens & Interior Courtyards',
      hist_badge: 'First Official Hotel in Copán Ruinas • Founded in 1948',

      // Habitaciones Section
      rooms_kicker: 'Corporate & Luxury Hospitality',
      rooms_title: 'Collection of 54 Rooms & Suites',
      rooms_subtitle: '54 accommodations (37 Colonial, 12 Premium Deluxe, 2 Executive Suites, 1 Family Suite, 1 Honeymoon Suite, and 1 Grand Presidential Suite) featuring soundproof windows, Smart TVs, high-speed Wi-Fi, and complimentary buffet breakfast.',
      rooms_filter_all: 'All (54)',
      rooms_filter_colonial: 'Colonial (37)',
      rooms_filter_premium: 'Premium (12)',
      rooms_filter_suites: 'Suites (5)',
      rooms_corp_title: 'Need corporate room blocks for conventions or weddings?',
      rooms_corp_desc: 'We offer preferential group rates, laundry services, and executive transfers from San Pedro Sula.',
      rooms_corp_cta: 'Quote Group Blocks',

      // Gastronomía Section
      gastro_badge: 'Glifos Restaurant • Since 1991',
      gastro_card_title: 'Traditional Pork Cazuela & Legendary Buffet Breakfast',
      gastro_lightbox_1: 'Glifos Restaurant (Since 1991) • Hotel Marina Copán',
      gastro_lightbox_2: 'Welchez Cafe & Jaguar Venado Bar',
      gastro_cafe_sub: 'Shade-Grown Arabica Coffee',
      gastro_cafe_alt: 'Finca Santa Isabel (1,000-1,300 masl)',
      gastro_kicker: 'Culinary Excellence',
      gastro_title: 'Over three decades of culinary tradition and highland coffee.',
      gastro_desc_html: 'Opened in <strong>1991</strong>, <strong>Glifos Restaurant</strong> offers a masterful blend of international cuisine and regional treasures, featuring wood-grilled prime cuts and the <em>traditional Copán pork cazuela</em>, alongside its celebrated daily buffet breakfast (6:00 a.m. to 9:30 p.m.).',
      gastro_item1_title: 'Glifos Restaurant (6:00 a.m. - 9:30 p.m.)',
      gastro_item1_desc: 'Full morning buffet, signature grilled meats, and service in the colonial courtyard or air-conditioned dining rooms.',
      gastro_item2_title: 'Welchez Cafe (6:30 a.m. - 9:30 p.m.)',
      gastro_item2_desc: 'Facing Central Park: fine pastries, coconut flan, and sugar-free chocolate delicacies.',
      gastro_item3_title: 'Jaguar Venado Bar (2:30 p.m. - 10:30 p.m.)',
      gastro_item3_desc: 'Signature cocktails, aged reserve rums, and a curated wine cellar in an intimate colonial setting.',
      gastro_btn_menu: 'View Culinary Menu',
      gastro_btn_reserve: 'Reserve a Table',

      // Convenciones Section
      conv_kicker: 'Leading MICE Infrastructure',
      conv_title: 'Marina Copán Convention Center',
      conv_subtitle_html: 'The largest events complex in western Honduras: over <strong>1,219 m²</strong> of modular space with capacity for up to <strong>800 guests</strong>, just a 5-minute drive from the historic center.',
      conv_bento1_tag: 'Café, Cacao & Tabaco Halls (820 m²)',
      conv_bento1_cap: '800 Guests',
      conv_bento1_title: 'Soundproof Panels & Plenary Hall',
      conv_bento1_desc: 'Capacity for 750 guests in theater style, 650 in cocktail, or 500 in banquet. Divisible into 3 independent halls (Café Hall 300 m², Cacao 300 m², Tabaco 220 m²) with zero acoustic interference.',
      conv_bento1_img_tag: 'Plenary Hall • Banquets & Conventions • 800 Guests',
      conv_bento1_lightbox: 'Marina Copán Convention Center • Grand Plenary Hall',
      conv_form_kicker: 'Executive MICE Quote',
      conv_form_title: 'Plan Your Event',
      conv_form_sub: 'Tailored proposal in under 24 business hours.',
      conv_form_type: 'Event Type',
      conv_form_opt1: 'Destination Wedding / Ceremony',
      conv_form_opt2: 'Corporate Congress / MICE Convention',
      conv_form_opt3: 'Social / Commemorative Gathering',
      conv_form_opt4: 'Diplomatic / Institutional Committee',
      conv_form_pax: 'No. of Guests',
      conv_form_pax_ph: 'Up to 800 guests',
      conv_form_date: 'Estimated Date',
      conv_form_date_ph: 'e.g. November 2026',
      conv_form_org: 'Organizer Name',
      conv_form_org_ph: 'Full Name / Organization',
      conv_form_email: 'Email Address',
      conv_form_email_ph: 'events@company.com',
      conv_form_wa: 'WhatsApp',
      conv_form_submit: 'Request MICE Proposal',
      conv_bento2_tag: 'Outdoor Spaces • Conservation',
      conv_bento2_title: 'Guacamaya Garden (800 m² • 600 guests)',
      conv_bento2_desc: 'Covered Guacamaya Plaza (216 m²), Front Garden (375 m²), and free-flight macaw botanical trail.',
      conv_bento2_lightbox: 'Guacamaya Garden (800 m²) • Natural Setting & Conservation',
      conv_bento3_tag: 'In-Hotel Ballroom',
      conv_bento3_title: 'Escribanos Hall (126 m² • 100 guests)',
      conv_bento3_desc: 'Located inside the hotel for board meetings, diplomatic committees, and private receptions.',
      conv_bento3_lightbox: 'Escribanos Hall (126 m²) • Executive Boardroom',

      // Experiencias Section
      exp_kicker: 'Copán Ruinas Destination • Experiential Ecosystem',
      exp_title_html: 'Beyond relaxation, <br /><span class="italic font-normal font-serif text-brand-primary">a journey through</span> time',
      exp_subtitle: 'Explore ancient temples, biodiversity sanctuaries, and coffee estates with the exclusive assistance of our concierge.',
      exp_prev_aria: 'Previous experience',
      exp_next_aria: 'Next experience',
      exp_discover: 'Discover more',
      exp_c1_tag: 'Minutes Away • UNESCO Heritage 1980',
      exp_c1_title: 'Acropolis, Hieroglyphic Stairway & Rosalila Temple',
      exp_c1_desc: 'The pinnacle of Mayan sculptural art (400-800 AD peak) and full-scale Rosalila replica at the Sculpture Museum.',
      exp_c2_tag: '10 Minutes Away • Conservation Sanctuary',
      exp_c2_title: 'Macaw Mountain & Free-Flight Macaws',
      exp_c2_desc: '14-acre sanctuary housing over 300 birds and 130+ scarlet macaws (Ara macao) reintroduced to the Copán valley.',
      exp_c3_tag: 'San Jerónimo • Welchez Coffee Since 1950',
      exp_c3_title: 'Finca Santa Isabel: From Bean to Cup',
      exp_c3_desc: 'Shade-grown coffee at 1,000-1,300 masl, guided trails, roasting plant, professional cupping, and lunch at Las Cascadas.',
      exp_c4_tag: 'Agua Caliente • 13 Mayan Stations',
      exp_c4_title: 'Luna Jaguar Spa: Ancestral Relaxation',
      exp_c4_desc: 'Volcanic hot springs in the rainforest with 13 therapeutic stations inspired by Mayan cosmology and mineral mud baths.',
      exp_c5_tag: 'Archaeology & Landscape',
      exp_c5_title: 'Los Sapos & Valley Hiking',
      exp_c5_desc: 'Ancient zoomorphic rock carvings offering privileged panoramic views over the historic Copán valley.',
      exp_cta_title: 'Would you like to arrange executive transfers or incentive tours?',
      exp_cta_desc: 'Our concierge team assists with logistics from San Pedro Sula Airport (SAP) and certified bilingual guides.',
      exp_cta_btn: 'Contact Concierge (+504 9979-8531)',

      // Testimonios Section
      test_kicker: 'Proven Excellence',
      test_title: 'Guest Reviews',
      test_reviews_count: 'Google & TripAdvisor (1,400+ reviews)',
      test_prev_aria: 'Previous',
      test_next_aria: 'Next',
      test_1_badge: 'Google Verified',
      test_1_quote: '"An unmatched colonial gem in Central America. The flower-filled gardens, evening serenity, and Welchez coffee in the morning make you want to extend your stay."',
      test_1_meta: 'Madrid, Spain • Stayed in Grand Presidential Suite',
      test_2_badge: "TripAdvisor Traveler's Choice",
      test_2_quote: '"Dinner at Glifos Restaurant featuring the traditional pork cazuela and prime cuts was the finest culinary experience of our entire Maya Route journey."',
      test_2_meta: 'Buenos Aires, Argentina • Honeymoon Suite',
      test_3_badge: 'Google Verified',
      test_3_quote: '"We hosted our regional medical congress at the Convention Center. The soundproofed halls, acoustics, and five-star catering were impeccable."',
      test_3_meta: 'Tegucigalpa, Honduras • Regional MICE Congress',
      test_4_badge: 'Booking.com 9.5/10',
      test_4_quote: '"Unbeatable location right across from Central Park. The colonial rooms have unique historic charm, the sauna is restorative, and the pool is deeply relaxing."',
      test_4_meta: 'London, United Kingdom • Frequent Travelers',

      // Footer
      footer_desc: 'Founded in 1948 by Don Raúl Welchez and Doña Marinita Villamil. 54 colonial rooms, Glifos Restaurant, Welchez Cafe, 1,219 m² Convention Center, and Finca Santa Isabel.',
      footer_nav_title: 'Navigation',
      footer_nav_1: 'History (1948)',
      footer_nav_2: 'Accommodations (54)',
      footer_nav_3: 'Glifos Restaurant',
      footer_nav_4: 'Welchez Cafe',
      footer_nav_5: 'Convention Center',
      footer_nav_6: 'Experiences',
      footer_nav_7: 'Verified Reviews',
      footer_contact_title: 'Official Contact',
      footer_address: 'Across from Central Park, Copán Ruinas, Honduras.',
      footer_hours: '24-Hour Front Desk • Breakfast Included',
      footer_club_title: 'Exclusive Club',
      footer_club_desc: 'Receive direct booking privileges, Welchez single-origin coffee tastings, and seasonal benefits.',
      footer_club_ph: 'executive@company.com',
      footer_club_note: 'Privacy guaranteed. No intrusive communications.',
      footer_copyright: '© 2026 Hotel Marina Copán. All rights reserved.',
      footer_legal_terms: 'Terms of Service',
      footer_legal_privacy: 'Privacy Policy',
      footer_legal_sustainability: 'MICE Sustainability',

      // Reservar Page
      res_breadcrumb_home: 'Home',
      res_breadcrumb_current: 'Official Booking Engine',
      res_badge_rate: 'Best Rate Guaranteed',
      res_badge_breakfast: '• Glifos buffet breakfast included',
      res_backup_btn: 'Trouble viewing the booking engine? Open in full window',
      res_loader_title: 'Loading Official Booking Engine',
      res_loader_sub: 'Direct, encrypted, and secure connection with ZugaTech',
      res_iframe_title: 'Official Booking Engine - Hotel Marina Copán',
      res_feat_1: 'Instant confirmation',
      res_feat_2: 'No booking fees',
      res_feat_3: 'Daily breakfast included',

      // Dynamic Toasts & Modals
      toast_newsletter: 'Subscription confirmed to the Marina Copán Club!',
      toast_event_quote: 'Opening WhatsApp (+504 9979-8531) with your event proposal request.',
      toast_direct_booking: 'Reservation request received successfully. Our front desk team will contact you shortly.',
      toast_concierge_prefix: 'Concierge request sent for',
      toast_concierge_suffix: '! We will assist you via WhatsApp (+504 9979-8531).',
      toast_music_error: 'Could not load the lobby audio file.',
      toast_music_blocked: 'Tap the "Lobby Music" button to enable ambient audio.',
      room_photos_expand: 'photos (Expand)',
      room_details_btn: 'View Details',
      room_book_btn: 'Book Now',
      room_modal_expand: '(Expand)',
      room_modal_inv_label: 'Official Inventory',
      room_modal_inv_suffix: 'in our 54-room colonial complex',
      room_modal_desc_label: 'Accommodation Description',
      room_modal_amen_label: 'Corporate & Luxury Amenities',
      room_modal_close: 'Close',
      room_modal_confirm: 'Confirm Selection & Book',
      menu_modal_kicker: 'Glifos Restaurant (Since 1991) & Welchez Cafe',
      menu_modal_title: 'Curated Culinary Menu',
      menu_tab_desayunos: 'Glifos Breakfasts',
      menu_tab_platos: 'Lunch & Dinner',
      menu_tab_cafe: 'Welchez Cafe & Desserts',
      menu_tab_cocteleria: 'Jaguar Venado Bar',
      menu_modal_hours: '* Glifos Hours: 6:00 a.m. to 9:30 p.m. • Welchez Cafe: 6:30 a.m. to 9:30 p.m.',
      menu_modal_cta: 'Reserve a Table',
      concierge_kicker: 'Exclusive Concierge Service',
      concierge_title: 'Plan Your Experience',
      concierge_sub: 'Certified bilingual guides, VIP park entries, and private transfers.',
      concierge_selected: 'Selected Interest:',
      concierge_name: 'Full Name',
      concierge_name_ph: 'e.g. Robert Smith',
      concierge_wa: 'Contact WhatsApp',
      concierge_date: 'Estimated Date',
      concierge_date_ph: 'e.g. November 2026',
      concierge_submit: 'Coordinate with Marina Concierge (+504 9979-8531)',
      legal_footer: 'Hotel Marina Copán • Committed to excellence since 1948',
      legal_understood: 'Understood',
      legal_close_aria: 'Close modal',
      lightbox_close_aria: 'Close gallery'
    }
  };

  function t(key) {
    const dict = translations[currentLang] || translations.es;
    return dict[key] !== undefined ? dict[key] : (translations.es[key] || key);
  }

  function updateMetadata() {
    document.documentElement.lang = currentLang;
    const isReservar = window.location.pathname.includes('reservar') || !!document.getElementById('booking-iframe');

    const titleKey = isReservar ? 'meta_reservar_title' : 'meta_home_title';
    const descKey = isReservar ? 'meta_reservar_desc' : 'meta_home_desc';

    document.title = t(titleKey);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t(descKey));
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t(titleKey));
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', t(descKey));
    }
  }

  function updateToggleUI() {
    const container = document.getElementById('lang-toggle-container');
    if (!container) return;

    container.setAttribute('data-active-lang', currentLang);
    const buttons = container.querySelectorAll('[data-lang]');
    buttons.forEach(btn => {
      const isBtnActive = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isBtnActive);
      btn.setAttribute('aria-pressed', isBtnActive ? 'true' : 'false');
    });
  }

  function applyStaticTranslations() {
    updateMetadata();

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    document.querySelectorAll('[data-i18n-lightbox-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-lightbox-title');
      if (key) el.setAttribute('data-lightbox-title', t(key));
    });

    // Update selected event label if present & matches default option
    const selectedEventLabel = document.getElementById('selected-event-label');
    if (selectedEventLabel) {
      const activeEventItem = document.querySelector('.event-option-item.text-\\[\\#A81C53\\] span[data-i18n]');
      if (activeEventItem) {
        selectedEventLabel.textContent = activeEventItem.textContent;
      }
    }

    // Update table reservation WhatsApp link dynamically
    const reserveTableBtn = document.getElementById('reserve-table-wa-btn');
    if (reserveTableBtn) {
      const msg = currentLang === 'en'
        ? 'Hello, I would like to reserve a table at Glifos Restaurant'
        : 'Hola, deseo reservar una mesa en Restaurante Glifos';
      reserveTableBtn.setAttribute('href', `https://wa.me/50494078165?text=${encodeURIComponent(msg)}`);
    }

    updateToggleUI();
  }

  function setLanguage(lang, persist = true) {
    if (lang !== 'es' && lang !== 'en') return;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        // Ignore storage errors
      }
    }
    applyStaticTranslations();

    // Notify app.js dynamic components
    window.dispatchEvent(new CustomEvent('hmc:languageChanged', { detail: { lang: currentLang } }));
  }

  function initLanguageToggle() {
    const container = document.getElementById('lang-toggle-container');
    if (container) {
      const buttons = container.querySelectorAll('[data-lang]');
      buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const targetLang = btn.getAttribute('data-lang');
          if (targetLang && targetLang !== currentLang) {
            setLanguage(targetLang, true);
          }
        });
      });
    }

    applyStaticTranslations();
  }

  window.HMC_I18N = {
    getLang: () => currentLang,
    setLang: (lang) => setLanguage(lang, true),
    t,
    applyStaticTranslations
  };

  // Apply metadata immediately to avoid title/lang flicker
  updateMetadata();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageToggle);
  } else {
    initLanguageToggle();
  }
})();

