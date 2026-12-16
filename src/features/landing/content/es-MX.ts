import type { SiteContent } from "./types";

export const esMXContent: SiteContent = {
  locale: "es-MX",
  meta: {
    title: "Looma One — Una IA. Todo tu trabajo.",
    description:
      "Looma One reúne Looma Docs, Looma Sheets y Looma Slides alrededor de una sola IA con contexto compartido en la web y en Windows.",
    domainPlaceholder: "[DOMINIO]",
    versionPlaceholder: "[vX.Y.Z]",
  },
  skipToContent: "Saltar al contenido principal",
  brand: {
    suiteName: "Looma One",
    tagline: "Una IA. Todo tu trabajo.",
    apps: {
      docs: "Looma Docs",
      sheets: "Looma Sheets",
      slides: "Looma Slides",
    },
  },
  nav: {
    homeLabel: "Inicio",
    apps: {
      label: "Looma Apps",
      statusTag: "SUITE ORBITAL LOOMA",
      items: [
        {
          id: "docs",
          label: "Looma Docs",
          meta: ".ldoc · .docx",
          description: "Escritura viva asistida por IA con control de cambios.",
          href: "/apps/docs",
          accent: "docs",
        },
        {
          id: "sheets",
          label: "Looma Sheets",
          meta: ".lsht · .xlsx",
          description: "Fórmulas en lenguaje natural y rangos enlazados.",
          href: "/apps/sheets",
          accent: "sheets",
        },
        {
          id: "slides",
          label: "Looma Slides",
          meta: ".lsld · .pptx",
          description: "Presentaciones conectadas directo a tus documentos y datos.",
          href: "/apps/slides",
          accent: "slides",
        },
        {
          id: "pdf",
          label: "Looma PDF",
          meta: ".pdf · PDF/A · OCR",
          description: "Edición nativa de PDF, firmas con sello, OCR y censura permanente.",
          href: "/apps/pdf",
          accent: "slides",
        },
        {
          id: "desktop",
          label: "Looma Escritorio",
          meta: "Windows .msi",
          description: "Aplicación nativa para trabajar sin conexión con tu núcleo IA.",
          href: "/apps/desktop",
          badge: "Sin conexión",
          accent: "star",
        },
        {
          id: "memory",
          label: "Memoria Compartida IA",
          meta: "Núcleo único",
          description: "Una sola inteligencia sincronizando Docs, Sheets y Slides.",
          href: "/#contexto",
          accent: "star",
        },
      ],
      footerNote: "Web y escritorio sincronizados en tiempo real.",
    },
    resources: {
      label: "Recursos",
      statusTag: "BIBLIOTECA Y MARCA",
      items: [
        {
          id: "news",
          label: "Noticias",
          description: "Novedades de producto, lanzamientos y avances del ecosistema.",
          meta: "Ecosistema",
          accent: "star",
        },
        {
          id: "faq",
          label: "Preguntas frecuentes",
          description: "Privacidad, créditos de IA, compatibilidad y uso offline.",
          href: "/faq",
          accent: "docs",
        },
        {
          id: "press-kit",
          label: "Press Kit y Guía de estilo",
          description: "Logotipos, paleta Looma Starlight y sistema tipográfico oficial.",
          meta: "Identidad",
          accent: "slides",
        },
        {
          id: "tutorials",
          label: "Tutoriales",
          description: "Guías prácticas para tejer Docs, Sheets y Slides en equipo.",
          href: "/#contexto",
          badge: "Guías",
          accent: "sheets",
        },
      ],
      footerNote: "Tipografía y sistema visual: Instrument Serif · Geist · JetBrains Mono.",
    },
    support: {
      label: "Soporte",
      statusTag: "SISTEMA OPERATIVO · WEB Y WINDOWS",
      items: [
        {
          id: "help-center",
          label: "Centro de ayuda",
          description: "Respuestas directas y solución rápida antes de empezar",
          href: "/faq",
          accent: "docs",
        },
        {
          id: "compatibility",
          label: "Compatibilidad y formatos",
          description: "Soporte abierto .docx, .xlsx, .pptx, .pdf y .csv",
          href: "/#compatibilidad",
          accent: "sheets",
        },
        {
          id: "priority-support",
          label: "Soporte para equipos",
          description: "Atención prioritaria y administración centralizada",
          href: "/pricing",
          accent: "star",
        },
      ],
    },
    pricingLabel: "Precios",
    pricingHref: "/pricing",
    items: [
      { label: "Docs", href: "/apps/docs", accent: "docs" },
      { label: "Sheets", href: "/apps/sheets", accent: "sheets" },
      { label: "Slides", href: "/apps/slides", accent: "slides" },
      { label: "Escritorio", href: "/apps/desktop" },
      { label: "Precios", href: "/pricing" },
    ],
    studio: {
      label: "Studio",
      statusTag: "LOOMA STUDIO · VIDEO & IMAGEN IA",
      headline: "Creación audiovisual e imagen con IA.",
      description:
        "Entorno creativo para producir video e imágenes de estudio integrados directamente en tus documentos y presentaciones.",
      subscriptionNote:
        "Incluye modelos generativos de video e imagen mediante suscripción dedicada.",
      tracks: [
        {
          id: "video",
          title: "Video IA",
          detail: "Secuencias cinematográficas y clips desde guion o instrucción.",
          specs: "00:00 — 00:08 · 24 FPS",
          capabilities: ["Dirección de cámara", "Escenas desde Docs", "Exportación a Slides"],
        },
        {
          id: "image",
          title: "Imagen IA",
          detail: "Dirección visual, renders fotorrealistas y piezas de marca.",
          specs: "RAW · 4K · ASPECT 16:9",
          capabilities: ["Consistencia de marca", "Edición por capas IA", "Inserción directa"],
        },
      ],
    },
    primaryCta: "Probar gratis",
    openMenuLabel: "Abrir menú de navegación",
    closeMenuLabel: "Cerrar menú de navegación",
    mobileMenuTitle: "Navegación de Looma One",
  },
  hero: {
    telemetryIdle: "CONSTELACIÓN EN ESPERA",
    telemetryWeaving: "TEJIENDO CONTEXTO COMPARTIDO",
    telemetryDone: "UNIVERSO ENLAZADO · 3 APPS ACTIVAS",
    headline: "Todo tu espacio de trabajo, tejido en tiempo real.",
    headlineAccent: "tejido en tiempo real.",
    subheadline:
      "Docs, Sheets, Slides y PDF orquestados desde una sola memoria viva: velocidad nativa, privacidad local-first y cero copiar y pegar entre archivos.",
    openSource: {
      badgeLabel: "Código abierto",
      badgeText: "Gratis para siempre · sin tarjeta · sin anuncios",
      repoLabel: "Ver en GitHub",
      repoUrl: "https://github.com/boxode/looma-one",
      cloneCommand: "git clone https://github.com/boxode/looma-one.git",
      copyLabel: "Copiar comando",
      copiedLabel: "Copiado",
      promptEyebrow: "Pruébalo aquí · sin crear cuenta",
      pillars: [
        { id: "free", value: "$0", label: "Para siempre, sin tarjeta" },
        { id: "open", value: "100%", label: "Código abierto y auditable" },
        { id: "private", value: "0", label: "Anuncios o rastreadores" },
        { id: "platforms", value: "Web + Win", label: "La misma suite en ambos" },
      ],
    },
    promptLabel: "Describe el proyecto o entrega que quieres tejer",
    promptSubmitLabel: "Tejer universo",
    promptResetLabel: "Reiniciar vista",
    rotatingPlaceholders: [
      "Lanza mi cafetería de especialidad en Roma Norte...",
      "Plan de marketing del Q1 con presupuesto por canal...",
      "Reporte de ventas del mes listo para presentar...",
    ],
    examples: [
      {
        id: "cafeteria",
        chipLabel: "Lanza mi cafetería",
        promptText: "Lanza mi cafetería de especialidad con plan de arranque y costos",
        docs: {
          fileName: "Concepto_Cafeteria.ldoc",
          heading: "Bruma Café · Manifiesto de Apertura",
          lines: [
            "Propuesta: barra de tueste local con suscripción semanal de grano recién molido.",
            "Ubicación objetivo: local de 48 m² con barra abierta y flujo para llevar.",
            "Meta mes 1: equilibrar costos fijos mediante 95 tickets diarios promedio.",
          ],
        },
        sheets: {
          fileName: "Inversion_Inicial.lsht",
          columns: ["Partida", "Presupuesto", "Margen"],
          rows: [
            ["Máquina espresso", "$84,000", "Activo"],
            ["Insumos mes 1", "$21,500", "68%"],
            ["Renta y adecuación", "$46,000", "Fijo"],
            ["Proyección mes 1", "$148,200", "+24%"],
          ],
          formulaNote: "=SUMA(B2:B4) · vinculado a Slide 03",
          chartBars: [
            { label: "Sem 1", value: 42 },
            { label: "Sem 2", value: 58 },
            { label: "Sem 3", value: 76 },
            { label: "Sem 4", value: 94 },
          ],
        },
        slides: {
          fileName: "Pitch_Bruma.lsld",
          deckTitle: "Bruma Café · Pitch de Lanzamiento",
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Identidad y barra de autor",
              caption: "Basado en el manifiesto de Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Estructura de costos e ingresos",
              caption: "Rango en vivo B2:C5 de Looma Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Ruta de apertura en 30 días",
              caption: "Calendario de proveedores y prueba piloto",
            },
          ],
        },
      },
      {
        id: "marketing-q1",
        chipLabel: "Plan de marketing del Q1",
        promptText: "Plan de marketing del Q1 con canales, metas y deck ejecutivo",
        docs: {
          fileName: "Estrategia_Q1.ldoc",
          heading: "Plan Trimestral Q1 · Crecimiento Orgánico",
          lines: [
            "Enfoque: reducir costo de adquisición priorizando contenido educativo y alianzas.",
            "Canal principal: boletín semanal, casos de uso reales y demostraciones en vivo.",
            "Cadencia: 3 entregas semanales coordinadas entre producto y comunidad.",
          ],
        },
        sheets: {
          fileName: "Presupuesto_Q1.lsht",
          columns: ["Canal", "Inversión", "ROAS"],
          rows: [
            ["Contenido & SEO", "$18,000", "4.2x"],
            ["Eventos locales", "$14,500", "3.1x"],
            ["Pauta segmentada", "$22,000", "2.8x"],
            ["Total Q1", "$54,500", "3.4x"],
          ],
          formulaNote: "=PROMEDIO(C2:C4) · actualizado",
          chartBars: [
            { label: "Ene", value: 48 },
            { label: "Feb", value: 71 },
            { label: "Mar", value: 89 },
            { label: "Cierre", value: 96 },
          ],
        },
        slides: {
          fileName: "Deck_Marketing_Q1.lsld",
          deckTitle: "Hoja de Ruta Q1 · Dirección",
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Objetivos y narrativa Q1",
              caption: "Extraído de Estrategia_Q1.ldoc",
            },
            {
              indexLabel: "02 / 03",
              title: "Distribución de presupuesto",
              caption: "Tabla sincronizada con Presupuesto_Q1",
            },
            {
              indexLabel: "03 / 03",
              title: "Hitos de febrero y marzo",
              caption: "Responsables y entregables semanales",
            },
          ],
        },
      },
      {
        id: "ventas-mes",
        chipLabel: "Reporte de ventas del mes",
        promptText: "Reporte de ventas del mes con resumen ejecutivo y gráficas",
        docs: {
          fileName: "Resumen_Mensual.ldoc",
          heading: "Cierre Comercial · Octubre",
          lines: [
            "Resumen: la retención de cuentas recurrentes impulsó el crecimiento neto del periodo.",
            "Hallazgo clave: el segmento pyme duplicó renovaciones anuales frente al mes previo.",
            "Siguiente paso: expandir onboarding guiado en las primeras 48 horas.",
          ],
        },
        sheets: {
          fileName: "Ventas_Octubre.lsht",
          columns: ["Región", "Ingresos", "Var."],
          rows: [
            ["Centro", "$192,400", "+18%"],
            ["Norte", "$141,800", "+12%"],
            ["Bajío", "$98,600", "+21%"],
            ["Consolidado", "$432,800", "+16%"],
          ],
          formulaNote: "=CRECIMIENTO(B2:B4) · enlazado",
          chartBars: [
            { label: "S1", value: 54 },
            { label: "S2", value: 66 },
            { label: "S3", value: 82 },
            { label: "S4", value: 95 },
          ],
        },
        slides: {
          fileName: "Junta_Comercial.lsld",
          deckTitle: "Reporte Mensual · Junta Directiva",
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Pulso comercial de octubre",
              caption: "Síntesis redactada desde Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Desempeño por región",
              caption: "Cifras vivas de Ventas_Octubre.lsht",
            },
            {
              indexLabel: "03 / 03",
              title: "Prioridades del próximo cierre",
              caption: "Acciones enfocadas en retención",
            },
          ],
        },
      },
    ],
    primaryCta: "Probar gratis en la web",
    secondaryCta: "Descargar para Windows",
    secondaryCtaMeta: "[vX.Y.Z] · .msi sin conexión",
    tierLabels: {
      high: "ÓPTICA 3D ALTA",
      medium: "ÓPTICA 3D MEDIA",
      low: "MODO LIGERO",
    },
    reducedMotionNote: "Vista estática activa por preferencia de movimiento reducido.",
  },
  journey: {
    telemetry: "T+00:12 · TRAVESÍA PLANETARIA",
    heading: "Tres mundos diseñados para pensar contigo.",
    scrollHint: "Desplaza para recorrer cada órbita",
    stops: [
      {
        id: "docs",
        telemetry: "PLANETA 01 · ESCRITURA",
        appName: "Looma Docs",
        headline: "Selecciona un párrafo, dile qué quieres y acepta o rechaza el cambio.",
        flows: [
          "Edición directa sobre el texto con control de cambios visible.",
          "Tono y longitud ajustables sin reescribir desde cero.",
          "Citas automáticas desde tus hojas y notas del proyecto.",
        ],
      },
      {
        id: "sheets",
        telemetry: "PLANETA 02 · DATOS",
        appName: "Looma Sheets",
        headline: "Describe la fórmula en lenguaje natural.",
        flows: [
          "Convierte preguntas en fórmulas reales y auditables.",
          "Detecta anomalías y limpia columnas en un paso.",
          "Publica rangos vivos hacia documentos y presentaciones.",
        ],
      },
      {
        id: "slides",
        telemetry: "PLANETA 03 · PRESENTACIONES",
        appName: "Looma Slides",
        headline: "Convierte este documento en una presentación con tu marca.",
        flows: [
          "Genera estructura visual respetando tipografía y paleta.",
          "Mantiene gráficas enlazadas a tus celdas de origen.",
          "Adapta el ritmo de láminas para lectura o exposición.",
        ],
      },
    ],
    docsDemo: {
      fileName: "Propuesta_Cliente.ldoc",
      promptChip: 'IA: "Hazlo más concreto e incluye el dato del cierre"',
      originalText:
        "Durante este periodo logramos avanzar de forma positiva en varias cuentas clave y mejorar la estabilidad operativa del equipo.",
      proposedText:
        "En octubre elevamos 16% el ingreso consolidado ($432,800) gracias a la retención en Centro y Bajío, duplicando renovaciones anuales.",
      acceptLabel: "Aceptar cambio",
      rejectLabel: "Rechazar",
      resetLabel: "Ver comparación",
      acceptedBadge: "Cambio aplicado al documento",
      rejectedBadge: "Se conservó la redacción original",
    },
    sheetsDemo: {
      fileName: "Finanzas_Q4.lsht",
      presets: [
        {
          id: "margen",
          naturalQuery: "Suma ingresos de regiones con margen mayor a 15%",
          formula: '=SUMAR.SI(D2:D4, ">15%", C2:C4)',
          resultLabel: "Resultado vivo",
          resultValue: "$291,000",
        },
        {
          id: "promedio",
          naturalQuery: "Calcula el ticket promedio ponderado por región",
          formula: "=PROMEDIO(C2:C4)",
          resultLabel: "Promedio regional",
          resultValue: "$144,267",
        },
        {
          id: "proyeccion",
          naturalQuery: "Proyecta el cierre con crecimiento de 12% mensual",
          formula: "=SUMA(C2:C4)*1.12",
          resultLabel: "Cierre proyectado",
          resultValue: "$484,736",
        },
      ],
      rows: [
        { item: "Cuentas Centro", region: "Centro", amount: "$192,400", margin: "18%" },
        { item: "Cuentas Norte", region: "Norte", amount: "$141,800", margin: "12%" },
        { item: "Cuentas Bajío", region: "Bajío", amount: "$98,600", margin: "21%" },
      ],
    },
    slidesDemo: {
      fileName: "Deck_Marca.lsld",
      sourceDocSnippet: "Fuente: Propuesta_Cliente.ldoc + Finanzas_Q4.lsht",
      themes: [
        { id: "obsidian", label: "Modo Noche" },
        { id: "starlight", label: "Luz Cálida" },
      ],
      slides: [
        {
          index: "01",
          title: "Pulso del trimestre",
          subtitle: "Resumen ejecutivo tejido desde Looma Docs",
          metric: "+16% YoY",
        },
        {
          index: "02",
          title: "Ingresos por región",
          subtitle: "Rango B2:D4 sincronizado desde Looma Sheets",
          metric: "$432,800",
        },
        {
          index: "03",
          title: "Plan de expansión",
          subtitle: "Próximos pasos para cuentas recurrentes",
          metric: "Q1 · 2027",
        },
      ],
    },
  },
  sharedContext: {
    telemetry: "T+00:24 · NÚCLEO LOOMA ONE",
    heading: "Una sola IA. Una sola memoria.",
    subheadline:
      "Cambia una cifra en Looma Sheets y mira cómo viaja por el hilo de luz hasta Looma Slides y Looma Docs al instante.",
    coreMessage: "No copias ni pegas entre pestañas: todo tu proyecto comparte el mismo contexto.",
    scenarios: [
      {
        id: "base",
        label: "Escenario actual ($432,800)",
        sheetsTotal: "$432,800",
        sheetsDelta: "+16%",
        slideHeadline: "Consolidado Q4: $432,800 (+16%)",
        docSummary:
          "El cierre actual alcanza $432,800 (+16%), manteniendo flujo positivo para abrir dos rutas regionales.",
      },
      {
        id: "optimista",
        label: "Simular cierre +24% ($462,600)",
        sheetsTotal: "$462,600",
        sheetsDelta: "+24%",
        slideHeadline: "Consolidado Q4: $462,600 (+24%)",
        docSummary:
          "Con el ajuste a $462,600 (+24%), el presupuesto habilita la segunda fase de expansión sin deuda.",
      },
    ],
    threads: [
      {
        id: "sheets-star",
        label: "Rango vivo C2:C5 → Estrella IA",
        detail: "Looma Sheets expone totales y fórmulas auditadas al núcleo compartido.",
      },
      {
        id: "star-docs",
        label: "Estrella IA → Párrafo ejecutivo",
        detail: "Looma Docs redacta conclusiones citando la cifra exacta del tablero.",
      },
      {
        id: "star-slides",
        label: "Estrella IA → Lámina 02",
        detail: "Looma Slides actualiza tarjetas, gráficas y títulos sin volver a exportar.",
      },
    ],
  },
  collaboration: {
    telemetry: "T+00:36 · COLABORACIÓN EN VIVO",
    heading: "Edita en equipo sin pisarse los pasos.",
    subheadline:
      "Cursores con nombre, selección por celda y comentarios en tiempo real entre texto y hoja de cálculo.",
    docTitle: "Minuta_Lanzamiento.ldoc",
    docLines: [
      "1. Confirmar empaque final con proveedor antes del viernes.",
      "2. Validar margen mínimo de 68% en la tabla de costos.",
      "3. Compartir versión final del pitch con socios.",
    ],
    sheetTitle: "Costos_Lanzamiento.lsht",
    sheetRows: [
      ["Empaque kraft", "$6,400", "Listo"],
      ["Tueste lote 01", "$15,100", "En curso"],
      ["Margen neto", "68.4%", "Verificado"],
    ],
    typingLabel: "Sofía M. está editando la línea 2…",
    collaborators: [
      { name: "Sofía M.", role: "Estrategia", initials: "SM", tone: "docs" },
      { name: "Diego R.", role: "Finanzas", initials: "DR", tone: "sheets" },
      { name: "Camila V.", role: "Diseño", initials: "CV", tone: "slides" },
    ],
  },
  desktop: {
    telemetry: "T+00:48 · MODO ESCRITORIO WINDOWS",
    heading: "Funciona sin conexión. Vive en tu Windows.",
    subheadline:
      "Construida con Rust y Tauri v2 (cero Electron) para abrir archivos locales, fuentes del sistema e IA offline con arranque instantáneo.",
    capsuleStatus: "CÁPSULA ACOPLADA · MODO LOCAL LISTO",
    windowTitle: "Looma One Desktop — Proyecto_Local.looma",
    windowBadge: "SIN CONEXIÓN · AUTO-SYNC",
    features: [
      {
        title: "Abre archivos locales al instante",
        detail: "Trabaja directo sobre carpetas de tu equipo sin subir documentos primero.",
      },
      {
        title: "Cero interrupciones sin internet",
        detail: "Redacta, recalcula fórmulas y edita láminas completamente offline.",
      },
      {
        title: "Sincronización al volver en línea",
        detail: "Cada cambio local se reconcilia en orden cuando recuperas conexión.",
      },
      {
        title: "IA local integrada + MCP y BYOK",
        detail:
          "Ejecuta modelos locales según tu RAM/CPU o conecta servidores MCP y tus propias API keys.",
      },
    ],
    ctaLabel: "Descargar Looma One",
    versionTag: "v1.0.0",
    requirementsNote: "Windows 10 / 11 (64-bit) · Instaladores .exe y .msi · 8 GB RAM recomendados",
    downloadHub: {
      defaultBadge: "INSTALADOR RECOMENDADO · GESTOR DE APPS",
      defaultNote:
        "Abre una ventana dedicada para descargar, actualizar y administrar todas tus aplicaciones Looma desde un solo lugar.",
      platformLabels: {
        win: "Windows (.exe / .msi)",
        mac: "macOS (.dmg)",
      },
      installerBadges: {
        exe: "Estándar (.exe)",
        msi: "Empresarial (.msi)",
        dmg: "Universal (.dmg)",
      },
      individualToggleShow: "¿Prefieres descargar cada app por separado?",
      individualToggleHide: "Ocultar descargas individuales",
      individualSubtitle:
        "Instaladores independientes por aplicación, listos para descargar sin instalar el gestor completo.",
      directDownloadLabel: "Descargar",
      openInHubLabel: "Abrir en Looma One",
      comingSoonLabel: "Próximamente",
      shaLabel: "SHA-256",
      copyShaLabel: "Copiar",
      copiedShaLabel: "Copiado",
      cdnEndpointLabel: "CDN",
    },
  },
  compatibility: {
    telemetry: "T+00:56 · COMPATIBILIDAD DE ARCHIVOS",
    heading: "Tus archivos actuales entran y salen sin fricción.",
    subheadline:
      "Abre tus entregables existentes, edítalos dentro de Looma One y expórtalos cuando necesites compartir con clientes o colegas.",
    importLabel: "ENTRADA",
    coreLabel: "NÚCLEO LOOMA ONE",
    exportLabel: "SALIDA LIMPIA",
    honestyNote:
      "Compatibilidad centrada en texto, estilos, tablas, fórmulas estándar y láminas; las macros heredadas de terceros no se ejecutan.",
    formats: [
      {
        ext: ".docx",
        targetApp: "docs",
        appLabel: "Looma Docs",
        note: "Importa y exporta documentos con títulos, listas, tablas y comentarios.",
      },
      {
        ext: ".xlsx",
        targetApp: "sheets",
        appLabel: "Looma Sheets",
        note: "Conserva hojas, formatos numéricos y fórmulas de uso cotidiano.",
      },
      {
        ext: ".pptx",
        targetApp: "slides",
        appLabel: "Looma Slides",
        note: "Abre presentaciones editables y exporta láminas limpias.",
      },
      {
        ext: ".pdf",
        targetApp: "star",
        appLabel: "Looma PDF",
        note: "Edita texto nativo, firma con sello, aplica OCR y organiza páginas en Looma PDF.",
      },
      {
        ext: ".csv",
        targetApp: "sheets",
        appLabel: "Looma Sheets",
        note: "Carga tablas de datos en segundos con detección automática de columnas.",
      },
    ],
  },
  pricing: {
    telemetry: "T+01:04 · PLANES Y CRÉDITOS IA",
    heading: "Empieza gratis. Escala cuando tu equipo lo pida.",
    subheadline:
      "Suite ofimática abierta y gratuita para siempre. Añade créditos compartidos para Looma Studio (imagen, video y edición IA) o conecta tus propias API keys.",
    billingMonthly: "Mensual",
    billingAnnual: "Anual (-20%)",
    annualHint: "Facturación anual",
    creditsExplainer:
      "La edición manual y el trabajo sin conexión son ilimitados ($0). Los créditos aplican únicamente a generación IA en la nube (imagen, video, edición y copilot) y se reembolsan automáticamente si un render falla.",
    tiers: [
      {
        id: "gratis",
        name: "Gratis",
        description: "Para estudiantes, notas personales y primeros proyectos en la web o Windows.",
        monthlyLabel: "$0",
        annualLabel: "$0",
        creditsNote: "100 créditos iniciales · Suite Core gratis siempre",
        features: [
          "Looma Docs, Looma Sheets y Looma Slides sin límites",
          "Aplicación de escritorio Windows (.msi) offline + BYOK",
          "Importación y exportación .docx, .xlsx, .pptx, .pdf y .csv",
        ],
        ctaLabel: "Probar gratis en la web",
      },
      {
        id: "pro",
        name: "Pro",
        badge: "MÁS POPULAR",
        highlighted: true,
        description: "Para creadores y profesionales que generan imagen, video y decks cada día.",
        monthlyLabel: "$35 USD",
        annualLabel: "$28 USD",
        creditsNote: "3,900 créditos / mes · Studio Imagen + Video + Suite",
        features: [
          "~975 imágenes Nano Banana o ~260 renders Pro / 130 en 4K",
          "~243 s de video Seedance 2.0 o ~177 s en Kling 3.0 Pro",
          "Contexto compartido continuo, IA local Windows y prioridad GPU",
        ],
        ctaLabel: "Ver modelos y empezar",
      },
      {
        id: "equipo",
        name: "Studio Max",
        description: "Para estudios y equipos con alto volumen en video cinematográfico y decks.",
        monthlyLabel: "$60 USD",
        annualLabel: "$48 USD",
        creditsNote: "6,800 créditos / mes · Máxima capacidad audiovisual",
        features: [
          "~1,700 imágenes Nano Banana o ~453 renders Pro / 226 en 4K",
          "~425 s de video Seedance 2.0 o ~309 s en Kling 3.0 Pro",
          "Colaboración en tiempo real, plantillas de marca y soporte prioritario",
        ],
        ctaLabel: "Explorar planes y recargas",
      },
    ],
  },
  faqFinalCta: {
    telemetry: "T+01:12 · PREGUNTAS FRECUENTES",
    heading: "Respuestas directas antes de empezar.",
    items: [
      {
        id: "privacidad",
        question: "¿Looma One usa mis documentos para entrenar modelos públicos?",
        answer:
          "No. Tu contenido y tus datos se procesan exclusivamente para responder dentro de tu espacio de trabajo y mantener el contexto entre tus propios archivos.",
      },
      {
        id: "contexto",
        question: "¿Qué significa exactamente que Looma Docs, Sheets y Slides compartan memoria?",
        answer:
          "Cuando enlazas un proyecto en Looma One, una cifra que cambia en Looma Sheets puede actualizar el resumen de Looma Docs y las láminas de Looma Slides sin copiar ni pegar manualmente.",
      },
      {
        id: "offline",
        question: "¿Puedo trabajar sin internet en la versión de Windows?",
        answer:
          "Sí. La aplicación de escritorio (.msi) abre archivos locales, edita texto, recalcula hojas y arma presentaciones completamente sin conexión. Al volver en línea, los cambios se sincronizan en orden.",
      },
      {
        id: "formatos",
        question: "¿Qué pasa si ya tengo archivos en Word, Excel o PowerPoint?",
        answer:
          "Puedes abrir y exportar formatos .docx, .xlsx, .pptx, .pdf y .csv. Conservamos estructura, estilos principales, tablas y fórmulas estándar; las macros heredadas de terceros no se ejecutan por seguridad.",
      },
      {
        id: "creditos",
        question: "¿Cómo funcionan los créditos de IA en los planes?",
        answer:
          "Solo consumes créditos cuando pides a la IA redactar, transformar un rango o generar láminas. Escribir, calcular fórmulas manualmente, colaborar y abrir archivos locales nunca consume créditos.",
      },
      {
        id: "plataformas",
        question: "¿En qué plataformas está disponible Looma One?",
        answer:
          "Puedes usar Looma One directamente desde cualquier navegador moderno en la web o instalar la versión nativa de escritorio para Windows 10 y Windows 11 (64-bit).",
      },
    ],
    finalCta: {
      telemetry: "T+01:18 · CIERRE DE ÓRBITA",
      headline: "Tu próximo proyecto empieza en un solo hilo.",
      subheadline:
        "Abre Looma One en tu navegador o descarga la versión sin conexión para Windows.",
      promptPlaceholder: "Describe lo que quieres construir hoy...",
      primaryCta: "Probar gratis en la web",
      secondaryCta: "Descargar para Windows",
      versionTag: "[vX.Y.Z]",
      rewindLabel: "Contraer estrella",
    },
  },
  footer: {
    telemetryStamp: "TELEMETRÍA // SECTOR LOOMA-01 · WEB + WIN64",
    statusText: "Núcleo IA compartido · Listo en web y escritorio",
    description:
      "Una suite nativa de IA donde texto, hojas de cálculo y presentaciones comparten contexto real.",
    columns: [
      {
        heading: "Suite",
        links: [
          { label: "Looma Docs", href: "/apps/docs" },
          { label: "Looma Sheets", href: "/apps/sheets" },
          { label: "Looma Slides", href: "/apps/slides" },
          { label: "Looma PDF", href: "/apps/pdf" },
          { label: "Looma Escritorio", href: "/apps/desktop" },
        ],
      },
      {
        heading: "Plataforma",
        links: [
          { label: "Probar gratis en la web", href: "/#hero" },
          { label: "Memoria Compartida IA", href: "/#contexto" },
          { label: "Compatibilidad de archivos", href: "/#compatibilidad" },
          { label: "Precios y modelos", href: "/pricing" },
        ],
      },
      {
        heading: "Legal y soporte",
        links: [
          { label: "Preguntas frecuentes", href: "/faq" },
          { label: "Aviso de privacidad", href: "/privacy" },
          { label: "Términos de servicio", href: "/terms" },
          { label: "Contacto", href: "/contact" },
        ],
      },
    ],
    legalNote: "Documentos legales finales disponibles antes del lanzamiento público.",
    copyright: "© 2026 Looma One",
  },
};
