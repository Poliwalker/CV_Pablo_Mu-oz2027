/* ============================================================
   CONFIG.JS — Acá editás TODO el contenido del sitio.
   No hace falta tocar index.html ni el CSS.
   Reglas simples:
   - Mantené las comillas "" y las comas , al final de cada línea.
   - Para agregar un ítem a una lista, copiá una línea o bloque
     completo, pegalo debajo y cambiá los textos.
   - Para borrar un ítem, borrá el bloque completo (con su coma).
   ============================================================ */

window.SITE = {

  /* ---------- 1. ENLACES Y CONTACTO ---------- */

  // PDF del CV: subí tu archivo a la raíz del repositorio con el nombre cv.pdf
  CV_URL: "./cv.pdf",
  CV_FILENAME: "CV_Pablo_Daniel_Muñoz.pdf", // nombre con el que se descarga

  LINKEDIN: "https://www.linkedin.com/in/pablo-muñoz-828bb1372",

  // Abre el redactor de Gmail en una pestaña nueva
  MAIL: "https://mail.google.com/mail/?view=cm&fs=1&to=pablodanielmunoz.1992@gmail.com",
  EMAIL_TEXT: "pablodanielmunoz.1992@gmail.com", // texto visible del botón
  PHONE_TEXT: "(011) 15-2879-4519",              // texto visible
  PHONE_TEL: "tel:+541128794519",                // enlace para llamar

  /* ---------- 2. PRESENTACIÓN (HERO) ---------- */

  NAME: "Pablo Daniel Muñoz",
  HEADLINE: "Técnico Superior en Aduanas | Operador SIM Semi Senior | Ejecutivo de Comercio Exterior",
  LOCATION: "Florencio Varela, GBA",
  SUMMARY: "Especialista en gestión documental, operativa aduanera y coordinación logística internacional (marítima, aérea y terrestre). Foco en regímenes de importación a consumo, temporales, tránsitos y exportación para cuentas industriales y retail, previniendo demoras, rectificaciones y extracostos en terminal.",
  FOOTER_TEXT: "Pablo Daniel Muñoz — Comercio Exterior & Aduana",

  /* ---------- 3. KPIs (tarjetas destacadas) ---------- */
  // [ valor grande, descripción ]
  KPIS: [
    ["1.200+", "Despachos oficializados y liberados en tiempo y forma"],
    ["500+", "Operaciones gestionadas en GENAO-COMEX"],
    ["3 modalidades", "Marítima, aérea y terrestre"],
    ["IA aplicada", "Automatización de cargas masivas en SIDOM"],
  ],

  /* ---------- 4. EXPERIENCIA PRINCIPAL (timeline) ---------- */
  // El primero es el más reciente. "p" = lista de logros (viñetas).
  JOBS: [
    {
      r: "Operador SIM Semi Senior",
      c: "Hernán Marotta y Asociados S.A.",
      d: "Dic 2024 – Actualidad",
      p: [
        "1.200+ despachos oficializados y liberados en tiempo y forma para cuentas como Interbaires S.A. (Free Shop Internacional de Ezeiza), Taranto S.A. y Alstom Argentina, mitigando extracostos de terminal, almacenaje y rectificaciones.",
        "Gestión y carga de Certificados de Origen Digitales (COD) ante la CERA para JTEKT (exportación de sensores para volantes de dirección).",
        "Control documental exhaustivo y trazabilidad integral (importación a consumo, temporales y tránsitos).",
        "Articulación directa con navieras, agentes de carga, importadores, exportadores y proveedores para destrabar desvíos.",
        "Operación en KIT María, SINTIA, SIDOM, MI SIM y Malvina ATA, junto con Excel, Google Sheets y DUX.",
        "Implementación de herramientas de IA para automatizar cargas masivas de despachos extensos en SIDOM.",
      ],
    },
    {
      r: "Ejecutivo de Cuentas",
      c: "GENAO-COMEX",
      d: "Jun 2023 – Dic 2024",
      p: [
        "500+ operaciones gestionadas y liberadas en tiempo y forma (despachos de importación, permisos de embarque y temporales) para cuentas industriales como Ampacet South America y Plaquimet S.A.",
        "Monitoreo preventivo de arribos marítimos y seguimiento multimodal para evitar demoras y almacenajes.",
        "Validación documental (BL, CRT, HAWB, factura comercial, packing list, certificados de origen).",
        "Oficialización en SIM (IC04, IC05, IC06, IT14, IT15, IT16), autorizaciones temporales y presentaciones ante AAE, CERA, Aduana y UTV.",
        "Control de exportaciones de punta a punta (hoja valor, CTIT, certificados de origen y permisos de embarque) asegurando ingreso dentro del cut-off.",
      ],
    },
  ],

  /* ---------- 5. EXPERIENCIAS PREVIAS (tarjetas) ---------- */
  // [ puesto, empresa, período, descripción ]
  PREV: [
    ["Logística", "Mapuesa S.A.", "Ene 2023 – Jun 2023", "Abastecimiento continuo de locales en AMBA e interior, control de stock y armado de pedidos."],
    ["Control de Mercaderías", "Trapal S.R.L.", "May 2016 – Dic 2022", "Verificación documental y física en recepción mayorista."],
    ["Fletero / Logística de Distribución", "Mayorista El Gran Tornado (Burzaco)", "2015", "Carga, descarga y planificación de recorridos mayoristas."],
    ["Jóvenes Profesionales", "Maan S.R.L.", "Jun 2014 – Dic 2014", "Trámites ante Aduana, UTV y SENASA; Sistema Informático María y carga de DJAIs."],
  ],

  /* ---------- 6. PLANILLA DEMO DE CARGAS (datos ficticios) ---------- */
  // Columnas: [ ID, Cliente, Modalidad, Régimen, ETA / Cut-off, Estado, Próxima acción ]
  // Estados válidos (deben escribirse igual): En tránsito, Arribado, Oficializado, Liberado
  ROWS: [
    ["OP-2401", "Retail Ezeiza", "Aéreo", "IC04", "ETA 22/12", "En tránsito", "Monitorear arribo y preparar documentación"],
    ["OP-2402", "Cuenta Industrial A", "Marítimo", "IC04", "ETA 19/12", "Arribado", "Validar BL y solicitar turno de descarga"],
    ["OP-2403", "Automotriz B", "Terrestre", "Permiso de Embarque", "Cut-off 20/12", "Oficializado", "Confirmar ingreso a terminal antes del cut-off"],
    ["OP-2404", "Cuenta Industrial A", "Marítimo", "IT14", "ETA 27/12", "En tránsito", "Controlar plazo de tránsito"],
    ["OP-2405", "Retail Ezeiza", "Aéreo", "IC06", "ETA 18/12", "Liberado", "Coordinar retiro y cierre del legajo"],
    ["OP-2406", "Automotriz B", "Terrestre", "COD", "Cut-off 23/12", "Oficializado", "Cargar COD ante entidad certificante"],
    ["OP-2407", "Cuenta Industrial C", "Marítimo", "IC05", "ETA 21/12", "Arribado", "Oficializar y seguir canal asignado"],
    ["OP-2408", "Retail Ezeiza", "Aéreo", "IC04", "ETA 29/12", "En tránsito", "Validar HAWB y factura comercial"],
  ],
  DEMO_NOTE: "Vista demostrativa con datos ficticios anonimizados.",

  /* ---------- 7. HABILIDADES, EDUCACIÓN Y CURSOS ---------- */
  // [ título del grupo, [ítems...] ]
  SKILLS: [
    ["Sistemas aduaneros", ["KIT María", "SINTIA", "SIDOM", "MI SIM", "Malvina ATA"]],
    ["Herramientas de gestión", ["Excel", "Google Sheets", "DUX", "Paquete Office", "Herramientas de Google", "IA aplicada a cargas masivas (SIDOM)"]],
    ["Idioma", ["Inglés intermedio (B1)"]],
  ],

  // [ título, institución, años ]
  EDUCATION: [
    ["Técnico Superior en Aduanas", "I.F.T.S. N° 6", "2012–2014"],
    ["Bachiller en Economía", "E.E.M. N° 8 Julio Cortázar", "2008–2010"],
  ],

  COURSES: [
    "Clasificación de Textiles (2024)",
    "Clasificación ALADI (2024)",
    "Copilot: Fundamentos de IA de Microsoft — Santander Open Academy",
  ],
};
