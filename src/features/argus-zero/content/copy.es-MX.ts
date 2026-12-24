import type { ArgusZeroCopy } from "./copy.types";

export const ARGUS_ZERO_ES: ArgusZeroCopy = {
  header: {
    back: "Looma One",
    telemetry: "CÓDIGO ABIERTO · AUTOALOJADO",
    eyebrow: "Argus Zero · GitHub App · Del equipo de Boxode",
    headline: "Un segundo par de ojos que nunca se cansa.",
    accent: "nunca se cansa.",
    lead: "Argus Zero es una GitHub App autoalojada que revisa cada pull request y cada push en busca de código malicioso, secretos filtrados y vulnerabilidades, audita tus repositorios todos los días y vuelve a ejecutar las Actions fallidas antes de molestarte. Y dice con claridad lo que no pudo revisar.",
    primaryCta: "Ver en GitHub",
    secondaryCta: "Cómo funciona",
    meta: [
      { label: "Licencia", value: "Apache 2.0" },
      { label: "Corre en", value: "Node.js 24+" },
      { label: "Estado", value: "Sin base de datos" },
      { label: "Versión", value: "1.0.0 · primera versión" },
    ],
    heroCardLabel: "Check run · Argus Zero",
    heroCardNote: "Ejemplo simulado",
  },
  why: {
    eyebrow: "Por qué existe",
    title: "Las revisiones se aprueban con prisa.",
    lead: "Un script postinstall, un token pegado “solo para probar”, una dependencia con el nombre a una letra de distancia o un workflow que entrega secretos a un fork pueden pasar una revisión cansada. Argus Zero lee cada cambio de la misma manera, siempre.",
    note: "Argus Zero complementa la revisión humana, CodeQL, el escaneo de secretos y Dependabot. No los reemplaza.",
    principles: [
      {
        title: "Nunca aprobar por error",
        description:
          "Si la revisión falla, el check se pone en rojo. Si no se pudo leer una parte del cambio, el check no queda en verde.",
      },
      {
        title: "Mínimo privilegio",
        description:
          "No puede cambiar código, fusionar pull requests ni editar la configuración. Casi todos sus permisos son de solo lectura.",
      },
      {
        title: "No ayudar al atacante",
        description:
          "El sistema de alertas nunca escribe detalles de seguridad en un repositorio público.",
      },
      {
        title: "Un PR no puede apagar su propia revisión",
        description:
          "La configuración siempre se lee de la rama por defecto, nunca del cambio que se está revisando.",
      },
      {
        title: "El código revisado es dato no confiable",
        description:
          "Incluso el texto dentro de él dirigido a una IA revisora. Las instrucciones ocultas en un diff no se obedecen.",
      },
    ],
  },
  review: {
    eyebrow: "Revisión de pull requests",
    title: "Mira lo que dirá el check antes de que lo diga.",
    lead: "Elige un cambio. Argus Zero publica un check por pull request, con anotaciones en las líneas y un solo comentario que actualiza en su lugar. El peor hallazgo decide el resultado: alto bloquea, medio avisa, bajo informa.",
    scenarios: {
      "install-script": {
        title: "Script de instalación",
        summary: "Un hook postinstall que descarga y ejecuta un script remoto.",
      },
      "pasted-token": {
        title: "Token pegado",
        summary: "Un token de GitHub escrito directamente en el código.",
      },
      "workflow": {
        title: "Workflow riesgoso",
        summary: "Un workflow con acceso a secretos que además confía en texto del PR.",
      },
      "lookalike": {
        title: "Paquete parecido",
        summary: "Una dependencia nueva con el nombre a una letra de uno popular.",
      },
      "hardening": {
        title: "Falta de refuerzo",
        summary: "Un hash débil como llave de caché. Conviene saberlo, no bloquear.",
      },
      "ignored": {
        title: "Ruta ignorada",
        summary: "Parte del cambio coincide con ignore_paths, así que no se revisa.",
      },
    },
    ui: {
      pickLabel: "Elige un cambio",
      diffLabel: "Líneas modificadas",
      notReviewed: "Sin revisar (coincide con ignore_paths)",
      annotationLabel: "Anotación en la línea",
      checkLabel: "Argus Zero",
      findingsLabel: "Hallazgos",
      noFindings: "Sin hallazgos",
      strictLabel: "STRICT=true",
      strictHint: "Bloquea también cuando algo no se pudo revisar.",
      requiredLabel: "Check obligatorio",
      requiredHint: "Agregado al ruleset del repositorio.",
      results: {
        failure: { label: "Failure", detail: "Un hallazgo alto, o la revisión misma falló." },
        neutral: { label: "Neutral", detail: "Un hallazgo medio, o una revisión parcial." },
        success: { label: "Success", detail: "Sin hallazgos, o solo bajos." },
      },
      merge: {
        blocked: "Fusión bloqueada por el check obligatorio",
        warned: "Fusión permitida. El resultado es una advertencia.",
        open: "Fusión permitida. No hay nada que bloquear.",
        unprotected:
          "El check está en rojo, pero no es obligatorio: la fusión sigue siendo posible.",
      },
      severity: { high: "alto", medium: "medio", low: "bajo", varies: "según el aviso" },
      disclaimer:
        "Ilustración hecha con los identificadores reales de las reglas. El resultado real depende del repositorio y su configuración.",
    },
  },
  catalog: {
    eyebrow: "Qué detecta",
    title: "Sesenta y tantas reglas, cada una con un nombre que puedes silenciar.",
    lead: "Cada regla tiene un identificador que puedes poner en disabled_rules y una severidad que se traduce directo al resultado del check. Filtra por área o por severidad.",
    categories: {
      malware: "Código malicioso",
      secrets: "Secretos",
      vulnerabilities: "Vulnerabilidades",
      workflows: "Workflows e infraestructura",
      dependencies: "Dependencias",
    },
    all: "Todas",
    countLabel: "reglas",
    severityNote: "Alto bloquea · medio avisa · bajo informa",
    severityVaries: "según el aviso",
    searchLabel: "Buscar reglas",
    searchPlaceholder: "Busca por nombre o texto",
    empty: "Ninguna regla coincide con esa búsqueda.",
    footnote:
      "opaque-binary es media en pull requests y baja en auditorías. Espera falsos positivos y ataques que no detecta.",
    rules: {
      "remote-exec": "Descargar y ejecutar un script remoto",
      "powershell-download": "Descarga y ejecución con PowerShell o comandos codificados",
      "obfuscated-exec": "Ejecución de código decodificado u ofuscado",
      "reverse-shell": "Shells inversas",
      "env-exfil": "Enviar todas las variables de entorno a otro lugar",
      "exfil-host": "Servicios que se usan comúnmente para sacar datos",
      "bidi-chars": "Caracteres bidireccionales de Trojan Source",
      "invisible-chars": "Unicode invisible que puede esconder código o instrucciones a una IA",
      "wallet-theft": "Acceso a archivos de credenciales o carteras cripto",
      "insecure-registry": "Paquetes descargados por HTTP sin cifrar",
      "homoglyph": "Letras latinas mezcladas con cirílicas o griegas parecidas",
      "hidden-code": "Código empujado fuera de pantalla con espacios",
      "long-base64": "Bloques base64 muy largos",
      "install-hook": "Scripts que se ejecutan solos al instalar",
      "huge-line": "Líneas minificadas u ofuscadas que nadie puede revisar",
      "opaque-binary": "Ejecutables y archivos compilados",
      "private-key": "Llaves privadas",
      "github-token": "Tokens de GitHub",
      "gitlab-token": "Tokens de GitLab",
      "aws-key": "Llaves de acceso de AWS",
      "azure-storage": "Cadenas de conexión de Azure Storage",
      "google-key": "Llaves de API de Google",
      "slack-token": "Tokens de Slack",
      "stripe-key": "Llaves live de Stripe",
      "sendgrid-key": "Llaves de SendGrid",
      "ai-key": "Llaves de API de proveedores de IA",
      "npm-token": "Tokens de npm y PyPI",
      "db-url": "URLs de base de datos con contraseña",
      "hardcoded-password": "Contraseñas o secretos escritos en el código",
      "jwt-none": "JWT aceptado sin verificar la firma",
      "sql-injection": "Consultas armadas con texto variable",
      "command-injection": "Comandos armados con texto variable",
      "unsafe-deserialization": "Deserialización que puede ejecutar código",
      "php-unserialize": "Entrada del usuario que llega a ejecución de código en PHP",
      "dynamic-eval": "Evaluación de cadenas dinámicas",
      "tls-disabled": "Verificación de certificados desactivada",
      "weak-random": "Math.random() usado para tokens o contraseñas",
      "weak-password-hash": "Costo de bcrypt menor a 10",
      "sensitive-log": "Datos sensibles escritos en los logs",
      "error-leak": "Errores internos enviados a los usuarios",
      "insecure-cookie": "Cookies sin banderas de protección",
      "brute-force": "Rutas de inicio de sesión sin límite visible de intentos",
      "xss-sink": "Falta de refuerzo: puntos de inyección de HTML",
      "weak-hash": "Falta de refuerzo: MD5 o SHA-1",
      "timing-compare": "Falta de refuerzo: secretos comparados en tiempo variable",
      "user-enumeration": "Falta de refuerzo: mensajes que revelan si una cuenta existe",
      "open-cors": "Falta de refuerzo: CORS abierto a todos",
      "debug-enabled": "Falta de refuerzo: modo debug encendido",
      "all-secrets": "Workflows que exponen todos los secretos",
      "secret-exfil": "Workflows que envían secretos a un host remoto",
      "pr-target": "pull_request_target con acceso a secretos",
      "script-injection": "Texto de terceros interpolado en un workflow",
      "write-all": "Workflows que piden escritura en todo",
      "privileged-container": "Contenedores privilegiados",
      "public-cloud": "Recursos de nube públicos",
      "docker-secret": "Secretos dentro de las capas de la imagen",
      "unpinned-action": "Actions de terceros sin versión fija",
      "docker-latest": "Imágenes base sin versión fija",
      "malicious-package": "Paquetes reportados como maliciosos en OSV",
      "vulnerable-dependency":
        "Vulnerabilidades conocidas, agrupadas con la versión que las corrige",
      "typosquat": "Nombres a una edición de un paquete popular de npm o PyPI",
      "unusual-source": "Paquetes que no vienen del registro oficial",
    },
    extras: [
      {
        title: "Seis ecosistemas de paquetes",
        description:
          "npm, Python, Rust, Go, PHP y Ruby. Un hallazgo por paquete y versión, contrastado con OSV.dev.",
      },
      {
        title: "Secretos que se borraron después",
        description:
          "Los pushes revisan todas las ramas, incluso un secreto agregado y quitado en un commit posterior (últimos 30 commits del push).",
      },
      {
        title: "Archivos que una persona debe leer",
        description:
          "Workflows, la configuración de Argus Zero, CODEOWNERS, configuración de registros, archivos de editor y dev containers, instrucciones para asistentes de IA, infraestructura, código de autenticación y pagos, migraciones y submódulos.",
      },
      {
        title: "Señales de advertencia",
        description:
          "Un colaborador nuevo, más de 800 líneas cambiadas, un lockfile modificado sin package.json, una descripción vacía. Informan; no bloquean.",
      },
    ],
  },
  audit: {
    eyebrow: "Auditoría diaria",
    title: "Una nota para qué tan bien se defiende el repositorio.",
    lead: "Una vez al día Argus Zero lee todo el código, las dependencias y la configuración de cada repositorio donde está instalada la App. Trece controles reciben una nota de A a F, cada uno con el ajuste exacto que debes cambiar. Haz clic en un control para alternarlo: cumple, falla o no se pudo verificar.",
    gradeLabel: "Nota de postura",
    noGrade: "Sin nota",
    noGradeHint:
      "Se pudo verificar menos de la mitad de los controles, así que Argus Zero no da nota.",
    states: { ok: "Cumple", fail: "Falla", unknown: "Sin verificar" },
    cycleHint: "Clic para cambiar",
    verifiedLabel: "verificados",
    scoreLabel: "Puntaje ponderado",
    weights: "Pesos: alto = 3 · medio = 2 · bajo = 1",
    thresholds: "A desde 90 % · B desde 75 % · C desde 60 % · D desde 40 % · F por debajo",
    reset: "Reiniciar",
    controls: {
      "review-required": "Los PR necesitan aprobación para llegar a la rama por defecto",
      "check-required": "El check de Argus Zero es obligatorio",
      "secret-scanning": "Escaneo de secretos activado",
      "push-protection": "Protección de push activada",
      "stale-reviews": "Las aprobaciones se descartan con commits nuevos",
      "force-push": "Force push bloqueado",
      "dependabot": "Alertas de Dependabot activadas",
      "token-readonly": "El token de los workflows es de solo lectura por defecto",
      "workflows-approve": "Los workflows no pueden aprobar PR",
      "deploy-keys": "Sin deploy keys con escritura",
      "webhooks-https": "Los webhooks usan HTTPS verificado",
      "codeowners": "Existe CODEOWNERS",
      "security-policy": "Existe una política de seguridad",
    },
    reports: [
      {
        title: "Un reporte de seguridad por repositorio",
        description:
          "Se actualiza en su lugar, nunca se duplica. Solo notifica cuando aparece algo de severidad alta.",
      },
      {
        title: "Un reporte de calidad de código aparte",
        description:
          "Archivos y funciones demasiado grandes, bloques repetidos, lógica enredada. Sugiere; nunca bloquea.",
      },
      {
        title: "Eventos riesgosos, cuando ocurren",
        description:
          "Repositorio vuelto público, protecciones quitadas, deploy keys con escritura, colaboradores nuevos y alertas de seguridad de GitHub.",
      },
      {
        title: "Fusiones que se saltaron la revisión",
        description:
          "Un PR fusionado sin aprobación, con commits añadidos tras la aprobación o mientras Argus Zero estaba en rojo. También pushes directos y forzados a la rama por defecto.",
      },
    ],
  },
  workflows: {
    eyebrow: "GitHub Actions fallidas",
    title: "Primero reintenta y solo después te molesta.",
    lead: "Las ejecuciones inestables se arreglan solas. Argus Zero vuelve a ejecutar solo los jobs fallidos, hasta tres veces, y abre un issue únicamente cuando reintentar ya no ayuda. Elige qué hace el workflow y mira cómo decide la política.",
    scenarios: {
      flaky: { label: "Prueba inestable", description: "Falla dos veces y luego pasa." },
      broken: { label: "Falla real", description: "Falla en cada intento." },
      invalid: { label: "Workflow inválido", description: "Ni siquiera arranca." },
      excluded: {
        label: "Workflow excluido",
        description: "Un despliegue que nunca quieres reintentar.",
      },
    },
    maxRerunsLabel: "MAX_RERUNS",
    run: "Ejecutar la política",
    replay: "Ejecutar de nuevo",
    original: "Ejecución original",
    rerunLabel: "Reintento",
    attemptLabel: "Intento",
    conclusions: { failure: "failure", success: "success", startup_failure: "startup_failure" },
    actions: {
      rerun: "Reejecutar solo los jobs fallidos",
      escalate: "Abrir un issue y notificar",
      resolve: "Cerrar el issue",
    },
    outcomes: {
      idle: "Pulsa ejecutar para ver qué hace Argus Zero con cada intento.",
      resolve: "Pasó en un reintento. Nadie tuvo que mirar.",
      escalate: "Sigue fallando tras los reintentos. Un issue explica lo que pasó.",
      escalateExcluded:
        "Los workflows excluidos nunca se reejecutan. Se abre un issue de inmediato.",
      escalateInvalid: "Reejecutar no arregla un workflow inválido. Se abre un issue de inmediato.",
    },
    issueTitle: "Qué contiene el issue",
    issueIncludes: [
      "Los pasos fallidos de hasta 5 jobs",
      "Una categoría: red, límite de uso, memoria, disco, permisos, instalación de dependencias, compilación, pruebas, lint o tiempo agotado",
      "Un extracto del log con los secretos detectados censurados",
      "Los jobs que se omitieron",
      "Con AI_EXPLAIN=true: causa probable, evidencia y pasos sugeridos",
    ],
    footnote: "Las ejecuciones cancelled y skipped se ignoran. Un éxito posterior cierra el issue.",
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Un proceso de Node.js. GitHub guarda el estado.",
    lead: "GitHub envía webhooks firmados, Argus Zero los verifica con HMAC y corre sus reglas en memoria. Los resultados vuelven a GitHub como checks, comentarios e issues.",
    nodes: {
      github: { title: "GitHub", subtitle: "webhooks firmados" },
      server: { title: "Argus Zero", subtitle: "un solo proceso de Node.js" },
      rules: { title: "Motor de reglas", subtitle: "corre en memoria" },
      osv: { title: "OSV.dev", subtitle: "avisos de dependencias" },
      claude: { title: "API de Claude", subtitle: "funciones de IA" },
      outputs: {
        title: "Checks, comentarios en PR, issues",
        subtitle: "se escriben de vuelta en GitHub",
      },
      notify: { title: "Slack o cualquier webhook", subtitle: "títulos de alertas y enlaces" },
    },
    optional: "opcional",
    stateTitle: "Sin base de datos",
    stateBody:
      "Cada issue y comentario lleva una marca oculta, así Argus Zero actualiza lo que ya abrió en lugar de duplicar, y solo confía en marcas escritas por un bot.",
    eventsTitle: "Eventos que escucha",
    events: [
      {
        event: "pull_request",
        handler: "Revisión, el check de Argus Zero y la política de fusión",
      },
      {
        event: "push",
        handler: "Check Argus Zero / push, secretos en el historial, pushes directos y forzados",
      },
      { event: "workflow_run", handler: "Reintentar, escalar o cerrar" },
      {
        event: "repository · member · deploy_key · rulesets",
        handler: "Alertas administrativas de seguridad",
      },
      {
        event: "*_alert",
        handler: "Alertas de Dependabot, escaneo de secretos y escaneo de código",
      },
    ],
  },
  safety: {
    eyebrow: "Seguridad y privacidad",
    title: "Hecha para que una llave robada no pueda reescribir tu código.",
    lead: "El bot mismo es la pieza más sensible, así que pide lo mínimo. Casi todo es de solo lectura y no se guarda nada.",
    cannotTitle: "Lo que nunca puede hacer",
    cannot: ["Cambiar código", "Fusionar pull requests", "Editar la configuración del repositorio"],
    cannotNote:
      "Si alguien robara la llave privada del bot, aun así no podría reescribir tu código, fusionar un pull request ni tocar tu configuración. La llave es el activo más sensible: mantenla fuera del repositorio y rótala si tienes dudas.",
    writeTitle: "Escritura (lo mínimo para actuar)",
    write: [
      { name: "Actions", use: "Leer logs y reejecutar jobs fallidos" },
      { name: "Checks", use: "Publicar el check" },
      { name: "Issues", use: "Alertas, el comentario del PR y las etiquetas" },
    ],
    readTitle: "Solo lectura",
    read: [
      { name: "Metadata, Contents, Pull requests", use: "Revisar el código" },
      { name: "Administration", use: "Auditar protecciones y deploy keys" },
      { name: "Webhooks", use: "Auditar webhooks" },
      { name: "Alertas de seguridad", use: "Dependabot, escaneo de secretos y de código" },
      { name: "Members (organización)", use: "Avisar de colaboradores nuevos" },
    ],
    leavesTitle: "Lo que sale de tu servidor",
    leaves: [
      { what: "Nombres y versiones de paquetes", where: "OSV.dev (salvo los prefijos privados)" },
      { what: "Títulos de alertas y enlaces", where: "Tu webhook de notificaciones" },
      { what: "Código o logs censurados", where: "API de Claude, solo si la activas" },
    ],
    alertsTitle: "Dónde se escriben los detalles de seguridad",
    alerts: [
      "En ALERTS_REPO, si está definido y es privado.",
      "Si no, en el repositorio afectado, solo si es privado.",
      "Si no, en ningún lado: registra la alerta y te pide configurar ALERTS_REPO.",
    ],
  },
  ai: {
    eyebrow: "Funciones de IA",
    title: "Opcionales, y apagadas hasta que las enciendas.",
    lead: "El motor de reglas no necesita IA. Tres funciones opcionales usan la API de Anthropic con tu propia llave y se cobran a tu cuenta.",
    offBadge: "Apagadas por defecto",
    features: [
      {
        title: "Revisión profunda",
        description:
          "Busca inyecciones, autorización rota, fugas de datos, puertas traseras, condiciones de carrera y controles de seguridad eliminados. Una segunda pasada intenta refutar cada hallazgo para reducir falsos positivos.",
      },
      {
        title: "Sugerencias de calidad",
        description:
          "Propone cómo dividir, deduplicar y simplificar código demasiado grande o repetido.",
      },
      {
        title: "Explicación de fallos",
        description: "Lee el extracto del log de un workflow fallido y explica la causa probable.",
      },
    ],
    warning:
      "Encenderlas envía código o logs a la API de Anthropic. Los secretos detectados se censuran antes, en la medida de lo posible, y a los modelos se les indica tratar el código y los logs como no confiables.",
    unverified:
      "Estas funciones están cubiertas por pruebas con una API simulada, pero todavía no se han verificado contra la API real de Claude.",
  },
  start: {
    eyebrow: "Primeros pasos",
    title: "Registra la App y corre un proceso.",
    lead: "Necesitas Node.js 24 o más reciente, un servidor con una URL HTTPS pública para los webhooks y permiso para crear una GitHub App en tu organización o cuenta.",
    steps: [
      {
        title: "Registra la GitHub App",
        description:
          "Settings → Developer settings → GitHub Apps → New. Apunta el webhook a https://TU-HOST/api/github/webhooks con un secreto largo y aleatorio, otorga los permisos de arriba, genera una llave privada e instálala en los repositorios que quieras vigilar.",
      },
      {
        title: "Crea un repositorio privado de alertas",
        description:
          "Instala la App también ahí. Muy recomendado, y obligatorio si vigilas repositorios públicos.",
      },
      {
        title: "Configura y ejecuta",
        description:
          "Copia .env.example a .env, completa APP_ID, PRIVATE_KEY_PATH y WEBHOOK_SECRET, e instala, compila y arranca.",
      },
      {
        title: "Haz obligatorio el check",
        description:
          "En cada repositorio: Settings → Rules → Rulesets. Exige un pull request con al menos 1 aprobación y agrega Argus Zero como status check obligatorio.",
      },
    ],
    requiredTitle: "Sin el paso 4 solo avisa",
    requiredBody:
      "Un check en rojo que no es obligatorio no puede detener una fusión. Argus Zero solo puede impedir lo que el ruleset le permite impedir.",
    tryTitle: "Pruébala antes de exponer un servidor",
    tryBody:
      "La auditoría no necesita una URL pública, así que es la forma más rápida de ver a Argus Zero trabajar. Aun así lee WEBHOOK_SECRET, así que pon cualquier valor.",
    configTitle: "Configuración por repositorio",
    configBody:
      "Archivo opcional .github/argus-zero.yml, que siempre se lee de la rama por defecto. Una clave desconocida o un valor inválido hace que registre el error y use los valores seguros por defecto.",
    requirementsTitle: "Requisitos",
    requirements: [
      "Node.js 24 o más reciente",
      "Un servidor con una URL HTTPS pública",
      "Permiso para crear una GitHub App",
    ],
    copy: "Copiar",
    copied: "Copiado",
  },
  limits: {
    eyebrow: "Límites honestos",
    title: "Un check en verde significa “no encontré nada”, no “es seguro”.",
    lead: "Ninguna herramienta garantiza seguridad total. Estos son los límites que Argus Zero documenta sobre sí misma.",
    items: [
      "Espera falsos positivos y ataques que no detecta. Úsala junto con CodeQL, el escaneo de secretos, Dependabot y la revisión humana.",
      "Vigila repositorios de GitHub, no servidores, bases de datos ni aplicaciones en ejecución. Encuentra código que permitiría fuerza bruta, pero no puede ver ni detener un ataque en curso.",
      "Las fusiones sin revisión se reportan después de ocurrir. Evitarlas requiere el ruleset.",
      "Si el proceso se reinicia a media revisión, ese check queda pendiente hasta el siguiente push. GitHub no reenvía automáticamente los webhooks perdidos.",
      "La auditoría descarga archivo por archivo y puede toparse con límites de API en organizaciones muy grandes. Los archivos de más de 1 MB (20 MB en lockfiles) se omiten y se reportan.",
      "La censura de secretos antes de las solicitudes de IA es de mejor esfuerzo. Los logs del servidor hoy se escriben en español.",
    ],
    status: {
      title: "Versión 1.0.0",
      body: "El primer release estable está publicado en GitHub. Se entrega como código fuente, no como instalador ni como servicio alojado: lo compilas y lo ejecutas en tu propio servidor.",
    },
  },
  faq: {
    eyebrow: "Preguntas",
    title: "Antes de instalarla.",
    lead: "Primero la respuesta corta y debajo el detalle. Todo lo de aquí sale de la documentación del propio proyecto.",
    groups: [
      {
        label: "El proyecto",
        items: [
          {
            question: "¿Argus Zero es parte de Looma One?",
            answer:
              "Sí. Es parte de Looma One, publicada con un nombre propio que no lleva la marca Looma.",
            points: [
              "Mismo equipo: la construye y mantiene Boxode, igual que el resto de la suite.",
              "Mismos principios: código abierto con Apache 2.0 y honesta sobre lo que no puede hacer.",
              "Identidad propia: el nombre y el logotipo de Argus Zero no están cubiertos por la licencia Apache.",
              "Ejecución propia: corre como un servicio en tu servidor, no dentro de la app de escritorio de Looma.",
            ],
          },
          {
            question: "¿Es un servicio alojado?",
            answer: "No. La alojas tú, en tu propio servidor.",
            points: [
              "Un solo proceso de Node.js 24+ con una URL HTTPS pública para los webhooks de GitHub.",
              "Sin base de datos: GitHub guarda el estado (checks, issues e intentos de ejecución).",
              "Se publica como código fuente. La compilas y la ejecutas en tu propio servidor.",
            ],
          },
          {
            question: "¿Tiene algún costo?",
            answer:
              "El software es gratuito con Apache 2.0. Solo pagas lo que elijas usar para ejecutarlo.",
            points: [
              "Tu propio servidor, donde decidas alojarla.",
              "El uso de la API de Anthropic en tu cuenta, solo si activas las funciones de IA opcionales.",
            ],
          },
        ],
      },
      {
        label: "Confianza y datos",
        items: [
          {
            question: "¿Reemplaza a CodeQL, al escaneo de secretos o a Dependabot?",
            answer: "No. Los complementa, igual que a la revisión humana; no reemplaza a ninguno.",
            points: [
              "Lee sus alertas: Dependabot, escaneo de secretos y escaneo de código.",
              "Agrega revisiones orientadas a trucos de cadena de suministro, como workflows riesgosos, nombres de paquetes parecidos y Unicode invisible.",
              "Un check en verde significa que no encontró nada, no que el cambio sea seguro.",
            ],
          },
          {
            question: "¿Guarda mi código?",
            answer: "No. El análisis ocurre en memoria y no hay base de datos.",
            points: [
              "Los nombres y versiones de paquetes van a OSV.dev, salvo los prefijos privados que configures.",
              "El código o los logs censurados van a la API de Claude solo si activas las funciones de IA.",
              "Los detalles de seguridad nunca se escriben en un repositorio público.",
            ],
          },
          {
            question: "¿Puede fusionar o cambiar mi código?",
            answer:
              "No. No tiene permiso de escritura sobre el contenido, los pull requests ni la configuración.",
            points: [
              "Sus únicos permisos de escritura son Actions, Checks e Issues.",
              "Si le robaran la llave privada, un atacante tampoco podría reescribir código ni fusionar.",
              "La configuración siempre se lee de la rama por defecto, así que un pull request no puede apagar su propia revisión.",
            ],
          },
        ],
      },
      {
        label: "Día a día",
        items: [
          {
            question: "¿Puede bloquear una fusión?",
            answer:
              "Solo si haces obligatorio el check de Argus Zero en un ruleset del repositorio.",
            points: [
              "Sin ese paso avisa, pero no puede detener una fusión.",
              "Un hallazgo alto pone el check en rojo; uno medio es neutral; uno bajo es informativo.",
              "Con STRICT=true también bloquea cuando una parte del cambio no se pudo revisar.",
            ],
          },
          {
            question: "¿En qué idiomas publica?",
            answer: "Inglés por defecto, con español como opción.",
            points: [
              "Define ARGUS_LANGUAGE en el servidor, o language en .github/argus-zero.yml por repositorio.",
              "Las etiquetas de issues y PR siempre están en inglés para mantenerlas consistentes.",
              "Los logs del servidor hoy se escriben en español.",
            ],
          },
        ],
      },
    ],
  },
  cta: {
    eyebrow: "Argus Zero",
    title: "Que algo que nunca se cansa lea primero el diff.",
    accent: "nunca se cansa",
    subtitle:
      "Código abierto con Apache 2.0, autoalojada y honesta sobre lo que no puede ver. Lee el código antes de confiar en ella.",
    code: "ARGUS_ZERO · UN PROCESO · SIN BASE DE DATOS",
    primary: "Ver en GitHub",
    secondary: "Volver a Looma One",
    ledger: [
      { label: "Licencia", value: "Apache 2.0" },
      { label: "Entorno", value: "Node.js 24+" },
      { label: "Alojamiento", value: "Tu propio servidor" },
      { label: "IA", value: "Opcional, apagada por defecto" },
    ],
  },
};
