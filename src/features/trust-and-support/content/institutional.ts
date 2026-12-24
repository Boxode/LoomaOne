import type { Locale } from "@/features/landing/content/types";
import {
  DISCORD_CONTACT_CONFIG_EN,
  FAQ_CATEGORIES_EN,
  FAQ_ENTRIES_EN,
  INSTITUTIONAL_ROUTES_EN,
  PRIVACY_SECTIONS_EN,
  TERMS_SECTIONS_EN,
} from "./institutional.en";

export interface InstitutionalLink {
  id: "faq" | "privacy" | "terms" | "contact";
  indexTag: string;
  label: string;
  href: string;
  subtitle: string;
}

export const INSTITUTIONAL_ROUTES: InstitutionalLink[] = [
  {
    id: "faq",
    indexTag: "01",
    label: "Preguntas frecuentes",
    href: "/faq",
    subtitle: "Documentación técnica, corporativa, de seguridad, IA, MCP y facturación.",
  },
  {
    id: "privacy",
    indexTag: "02",
    label: "Aviso de privacidad",
    href: "/privacy",
    subtitle: "Gobernanza de datos alineada con LFPDPPP/GDPR/CCPA, aislamiento IA y modo local.",
  },
  {
    id: "terms",
    indexTag: "03",
    label: "Términos de servicio",
    href: "/terms",
    subtitle:
      "Condiciones legales vinculantes, propiedad intelectual, IA/MCP, cobros y cumplimiento.",
  },
  {
    id: "contact",
    indexTag: "04",
    label: "Contacto en Discord",
    href: "/contact",
    subtitle: "Atención en vivo, diagnóstico de ingeniería y canal privado de privacidad y legal.",
  },
];

export type FaqCategory = "all" | "ai" | "suite" | "desktop" | "formats" | "billing";

export interface FaqEntry {
  id: string;
  category: Exclude<FaqCategory, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: Array<{ id: FaqCategory; label: string }> = [
  { id: "all", label: "Todas" },
  { id: "ai", label: "IA, Privacidad y MCP" },
  { id: "suite", label: "Memoria y Suite" },
  { id: "desktop", label: "Escritorio Offline y Rust" },
  { id: "formats", label: "Compatibilidad y Seguridad" },
  { id: "billing", label: "Facturación, Créditos y Legal" },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "entrenamiento-modelos",
    category: "ai",
    categoryLabel: "IA, Privacidad y MCP",
    question:
      "¿Looma One utiliza en algún caso documentos, prompts o salidas de clientes para entrenar modelos públicos de IA?",
    answer:
      "Nunca. Los documentos, hojas de cálculo, presentaciones, PDFs, instrucciones y resultados generados se procesan exclusivamente para ejecutar las acciones solicitadas por el usuario y mantener la Memoria Compartida dentro de su espacio de trabajo. Looma One no vende datos, no comparte contenido con anunciantes y opera bajo compromisos contractuales de cero entrenamiento con subprocesadores de inferencia en la nube.",
  },
  {
    id: "ia-local-byok-nube",
    category: "ai",
    categoryLabel: "IA, Privacidad y MCP",
    question:
      "¿Cuál es la diferencia operativa y de privacidad entre IA Local Integrada, BYOK y Créditos en la Nube de Looma?",
    answer:
      "La IA Local Integrada corre directamente en tu equipo (127.0.0.1) con modelos ajustados a tu hardware para que ningún byte salga de tu red. BYOK (Bring Your Own Key) dirige las solicitudes directamente a tu propia cuenta de proveedor (Google Gemini, Anthropic Claude, OpenAI, Grok o FAL), regida por tu contrato con dicho proveedor. Los Créditos en la Nube de Looma operan sobre infraestructura administrada de retención cero compartida entre la suite ofimática y Looma Studio.",
  },
  {
    id: "protocolo-mcp-seguridad",
    category: "ai",
    categoryLabel: "IA, Privacidad y MCP",
    question:
      "¿Cómo funciona la integración con Model Context Protocol (MCP) y quién gobierna los servidores MCP externos?",
    answer:
      "Looma Docs admite conexiones nativas MCP sobre HTTP y stdio para que las sugerencias en línea y los flujos documentales consulten herramientas externas o repositorios internos. Dado que cada servidor MCP es configurado y autorizado por el usuario o su organización, los datos enviados a servidores MCP de terceros se rigen por la postura de seguridad y política de privacidad de dichos terceros. Recomendamos registrar únicamente endpoints internos o auditados.",
  },
  {
    id: "responsabilidad-salidas-ia",
    category: "ai",
    categoryLabel: "IA, Privacidad y MCP",
    question:
      "¿Deben revisarse los textos, fórmulas o cláusulas asistidas por IA antes de su uso formal?",
    answer:
      "Sí. Los modelos de IA generativa son sistemas probabilísticos que pueden producir imprecisiones u omisiones. Looma One presenta las ediciones mediante diffs transparentes línea por línea y fórmulas auditables precisamente para que personas calificadas mantengan la decisión final, especialmente en contratos legales, declaraciones fiscales, reportes financieros o publicaciones reguladas.",
  },
  {
    id: "looma-studio",
    category: "ai",
    categoryLabel: "IA, Privacidad y MCP",
    question:
      "¿Cómo se integra Looma Studio (Imagen, Video y Edición Fotográfica IA) con la suite ofimática?",
    answer:
      "Looma Studio comparte la misma arquitectura de activos y la misma bolsa de créditos en la nube que Looma One. Los renders en 4K, separación de capas vectoriales, recortes de fondo y secuencias de video IA generados en Studio se insertan directamente en Looma Docs y Looma Slides sin conversiones externas.",
  },
  {
    id: "memoria-compartida",
    category: "suite",
    categoryLabel: "Memoria y Suite",
    question:
      "¿Cómo sincroniza la Memoria Compartida IA a Docs, Sheets y Slides evitando fugas entre clientes?",
    answer:
      "La Memoria Compartida IA opera estrictamente dentro de los límites explícitos de cada proyecto en tu espacio aislado. Cuando enlazas un rango de Sheets a un resumen en Docs o a una métrica en Slides, las actualizaciones se propagan de forma determinista únicamente entre archivos autorizados de ese proyecto, nunca entre espacios no relacionados ni terceros.",
  },
  {
    id: "una-instruccion-tres-apps",
    category: "suite",
    categoryLabel: "Memoria y Suite",
    question:
      "¿Puede una sola instrucción generar un documento, su modelo financiero y la presentación de forma coherente?",
    answer:
      "Sí. Desde la consola inicial, un único brief sintetiza una narrativa estructurada en Looma Docs (.ldoc), tablas y fórmulas auditables en Looma Sheets (.lsht) y un deck 16:9 sincronizado en Looma Slides (.lsld) compartiendo cifras coherentes desde el inicio.",
  },
  {
    id: "colaboracion-vivo",
    category: "suite",
    categoryLabel: "Memoria y Suite",
    question:
      "¿Cómo gestiona la colaboración en tiempo real las ediciones simultáneas y los permisos?",
    answer:
      "Los colaboradores editan documentos y celdas de forma concurrente con cursores identificados por nombre, indicadores de celda activa y reconciliación determinista de estado. Los administradores controlan permisos explícitos de invitación para que los expedientes confidenciales permanezcan restringidos a miembros autorizados.",
  },
  {
    id: "arquitectura-rust-tauri",
    category: "desktop",
    categoryLabel: "Escritorio Offline y Rust",
    question: "¿Por qué Looma One está construido con Rust y Tauri v2 en lugar de Electron?",
    answer:
      "Electron empaqueta un navegador Chromium completo por cada aplicación, elevando el consumo de RAM y el tamaño del binario. Looma One combina el WebView nativo del sistema operativo con un backend compilado en Rust (Tauri v2), logrando arranque instantáneo, bajo consumo de memoria, diálogos nativos del sistema (rfd), detección de fuentes e impresoras y binarios verificables con SHA-256.",
  },
  {
    id: "motor-docx-rust",
    category: "desktop",
    categoryLabel: "Escritorio Offline y Rust",
    question: "¿Cómo logra Looma Docs fidelidad 1:1 en archivos .docx sin conexión?",
    answer:
      "Looma Docs implementa un pipeline OpenXML nativo en Rust (roxmltree + zip + ttf-parser) que interpreta estilos, temas, tablas, dibujos vectoriales y métricas reales TrueType de las fuentes instaladas en tu sistema hacia una lista de despliegue paginada 2D, eliminando los desfases típicos de editores puramente HTML.",
  },
  {
    id: "windows-offline",
    category: "desktop",
    categoryLabel: "Escritorio Offline y Rust",
    question: "¿Qué ocurre si pierdo conexión a internet mientras trabajo en Looma One?",
    answer:
      "La edición continúa sin interrupciones. Los archivos abiertos desde tu disco permanecen almacenados en local con recuperación automática de borradores, corrector ortográfico y conteo de palabras nativo en Rust, además de una cola ordenada de sincronización que reconcilia los cambios al reconectar.",
  },
  {
    id: "formatos-compatibles",
    category: "formats",
    categoryLabel: "Compatibilidad y Seguridad",
    question: "¿Qué formatos estándar y abiertos se admiten para importación y exportación?",
    answer:
      "Looma One ofrece importación y exportación bidireccional para .docx, .xlsx, .pptx, .pdf (incluido archivado PDF/A-2B) y .csv, junto con formatos abiertos enlazados (.ldoc, .lsht, .lsld) diseñados para preservar vínculos vivos entre aplicaciones sin encierro propietario.",
  },
  {
    id: "macros-terceros",
    category: "formats",
    categoryLabel: "Compatibilidad y Seguridad",
    question:
      "¿Por qué las macros heredadas de suites de terceros (VBA) están deshabilitadas por diseño?",
    answer:
      "Las macros binarias heredadas constituyen uno de los vectores de malware y ransomware de mayor riesgo en entornos corporativos. Para proteger los equipos de los usuarios y garantizar estabilidad multiplataforma determinista, Looma One no ejecuta scripts VBA ni controles ActiveX de terceros.",
  },
  {
    id: "pdf-censura-permanente",
    category: "formats",
    categoryLabel: "Compatibilidad y Seguridad",
    question:
      "¿La censura en Looma PDF es permanente o solo un rectángulo visual encima del texto?",
    answer:
      "La censura en Looma PDF es destructiva a nivel de estructura: elimina definitivamente los glifos de texto y metadatos subyacentes del árbol de objetos del PDF antes de guardar, garantizando que los datos sensibles no puedan copiarse, buscarse ni recuperarse con herramientas externas.",
  },
  {
    id: "creditos-ia",
    category: "billing",
    categoryLabel: "Facturación, Créditos y Legal",
    question:
      "¿Qué operaciones consumen créditos de IA en la nube y qué sucede si falla un render?",
    answer:
      "Los créditos se consumen únicamente en acciones generativas alojadas en la nube (síntesis de texto en la nube, generación de imagen/video IA y edición fotográfica IA). La edición manual, fórmulas estándar, trabajo offline, enlaces de Memoria Compartida y modos BYOK/IA Local consumen 0 créditos. Si una generación falla por error de servidor, el reembolso de créditos es automático al 100%.",
  },
  {
    id: "plan-gratuito-cancelacion",
    category: "billing",
    categoryLabel: "Facturación, Créditos y Legal",
    question:
      "¿Qué pasa con mis archivos si cancelo mi suscripción o permanezco en el plan gratuito?",
    answer:
      "Conservas el 100% de la titularidad y acceso ininterrumpido a tus documentos y a la suite principal de código abierto. Puedes cancelar planes de pago en cualquier momento sin penalización; los créditos mensuales siguen vigentes hasta el final del ciclo y los paquetes únicos de recarga nunca caducan.",
  },
  {
    id: "propiedad-intelectual-comercial",
    category: "billing",
    categoryLabel: "Facturación, Créditos y Legal",
    question:
      "¿Conservo plenos derechos comerciales y de propiedad intelectual sobre lo que creo en Looma One?",
    answer:
      "Sí. Conforme a nuestros Términos de Servicio, conservas el 100% de la propiedad intelectual sobre tus insumos, documentos, modelos financieros, presentaciones y entregables generados (sujeto a la legislación aplicable y a derechos de terceros en materiales que tú aportes).",
  },
  {
    id: "soporte-cumplimiento-discord",
    category: "billing",
    categoryLabel: "Facturación, Créditos y Legal",
    question:
      "¿Cómo solicito eliminación de datos, derechos ARCO/GDPR, reportes de seguridad o contratos Enterprise?",
    answer:
      "Toda atención técnica, reporte de vulnerabilidades, ejercicio de derechos de privacidad y solicitudes de gobierno corporativo Enterprise se gestiona directamente en nuestros canales oficiales de Discord (incluyendo tickets privados) desde la ruta /contact.",
  },
];

export interface LegalSection {
  id: string;
  index: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "scope",
    index: "01",
    title: "Responsable del tratamiento, alcance y marco normativo",
    paragraphs: [
      "El presente Aviso de Privacidad regula la recopilación, tratamiento, conservación y protección de datos personales y operativos por parte de Looma One ('Looma', 'nosotros') en nuestra plataforma web (getlooma.one), aplicaciones nativas de escritorio (Looma One Launcher, Looma Docs, Looma Sheets, Looma Slides y Looma PDF desarrollados en Rust + Tauri v2), servicios de Memoria Compartida IA, infraestructura de medios en la nube de Looma Studio y canales oficiales de soporte.",
      "Nuestro programa de privacidad se fundamenta en la minimización de datos, limitación de finalidad y soberanía local-first, alineado con los principios del Reglamento General de Protección de Datos de la UE (GDPR), la California Consumer Privacy Act / CPRA (CCPA) y la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México.",
    ],
  },
  {
    id: "data-processed",
    index: "02",
    title: "Categorías de datos personales y operativos tratados",
    paragraphs: [
      "Según utilices Looma exclusivamente sin conexión en escritorio o mediante servicios sincronizados en la nube, tratamos únicamente las categorías estrictamente necesarias para las funciones habilitadas:",
    ],
    bullets: [
      "Datos de cuenta e identidad: nombre para mostrar, correo electrónico o identificador de autenticación, rol en el espacio de trabajo, preferencia de idioma (EN/ES) y nivel de suscripción activo.",
      "Contenido del espacio de trabajo: documentos (.ldoc/.docx), hojas de cálculo (.lsht/.xlsx/.csv), presentaciones (.lsld/.pptx), PDFs, instrucciones (prompts) y activos visuales que creas, importas o decides sincronizar voluntariamente.",
      "Metadatos de facturación y transacciones: ciclo de suscripción, plan contratado, saldo de créditos, comprobantes de recarga y datos fiscales procesados mediante pasarelas conformes con PCI-DSS (Looma no almacena números completos de tarjeta).",
      "Registros técnicos y de seguridad mínimos: contadores de límite de tasa derivados de IP, diagnósticos de fallos críticos y marcas de tiempo de reconciliación estrictamente necesarios para prevenir abusos y preservar la integridad.",
      "Comunicaciones de soporte: reportes técnicos, capturas o solicitudes de privacidad enviadas voluntariamente en nuestros canales oficiales de Discord.",
    ],
  },
  {
    id: "legal-bases",
    index: "03",
    title: "Bases legales y finalidades del tratamiento",
    paragraphs: [
      "Tratamos datos personales exclusivamente cuando existe una base jurídica válida:",
    ],
    bullets: [
      "Ejecución de un contrato: proveer la suite ofimática, sincronizar archivos entre web y escritorio, contabilizar créditos de IA en la nube y brindar soporte técnico.",
      "Interés legítimo: proteger la disponibilidad del servicio, aplicar controles anti-abuso, verificar la integridad de instaladores (SHA-256) y corregir defectos críticos sin perfilamiento invasivo.",
      "Consentimiento expreso: diagnósticos opcionales, sincronización voluntaria en la nube de archivos locales o comunicaciones solicitadas explícitamente por el usuario.",
      "Obligación legal: cumplimiento de deberes fiscales, contables, prevención de fraude o mandatos judiciales y regulatorios vinculantes.",
    ],
  },
  {
    id: "ai-policy",
    index: "04",
    title: "Procesamiento de Inteligencia Artificial, Cero Entrenamiento y aislamiento",
    paragraphs: [
      "Looma One mantiene una política estricta de Cero Entrenamiento: tus documentos, hojas de cálculo, presentaciones, PDFs, instrucciones y resultados NUNCA se utilizan para entrenar, ajustar ni evaluar modelos fundacionales públicos, ni se venden o ceden a intermediarios de datos o redes publicitarias.",
      "Al invocar funciones de IA en la nube o Memoria Compartida IA, la recuperación de contexto permanece aislada lógica y criptográficamente al espacio de trabajo y archivos explícitamente autorizados. Los subprocesadores de inferencia en la nube operan bajo acuerdos contractuales de retención cero y no entrenamiento.",
    ],
  },
  {
    id: "offline-desktop",
    index: "05",
    title: "Arquitectura Local-First en escritorio, IA Local Integrada, BYOK y MCP",
    paragraphs: [
      "En Looma One (Looma One, Looma Docs, Looma Sheets, Looma Slides y Looma PDF construidos con Rust + Tauri v2), los documentos locales, borradores de recuperación automática, métricas de fuentes del sistema y diccionarios ortográficos residen directamente en el almacenamiento de tu equipo y no salen de tu máquina salvo que habilites sincronización en la nube.",
      "La IA Local Integrada ejecuta inferencia localmente en 127.0.0.1 con modelos acordes a tu hardware sin transmitir prompts al exterior. En cambio, si configuras voluntariamente proveedores bajo modalidad BYOK (como OpenAI, Google Gemini, Anthropic Claude, Grok o FAL) o conectas servidores externos mediante Model Context Protocol (MCP por HTTP/stdio), las solicitudes enviadas a dichos endpoints externos se rigen directamente por las políticas de privacidad y términos de esos terceros.",
      "Looma Docs consulta GitHub por sí solo para avisar de versiones nuevas (puede desactivarse). Las sugerencias ortográficas en línea, desactivadas de fábrica, envían la palabra marcada y la anterior al servidor LanguageTool que indiques, y la búsqueda de sinónimos envía la palabra a Wikcionario o FreeDictionaryAPI.com. La lista completa de conexiones está en el archivo PRIVACY.md de Looma Docs.",
    ],
  },
  {
    id: "cookies-storage",
    index: "06",
    title: "Cookies, almacenamiento local y política de cero rastreadores publicitarios",
    paragraphs: [
      "Looma One no instala cookies publicitarias de terceros, rastreadores de comportamiento entre sitios ni píxeles de intermediarios de datos.",
      "Empleamos almacenamiento estrictamente necesario del navegador (como la cookie/localStorage `looma-locale` y tokens esenciales de sesión) únicamente para recordar tu idioma elegido (inglés o español), conservar el estado de la interfaz y proteger solicitudes autenticadas.",
    ],
  },
  {
    id: "subprocessors-transfers",
    index: "07",
    title: "Subprocesadores, transferencias internacionales y no venta de datos",
    paragraphs: [
      "No vendemos información personal. Determinados datos operativos pueden ser procesados por subprocesadores de infraestructura auditados (alojamiento en la nube, distribución CDN, procesamiento de pagos e inferencia IA de retención cero) sujetos a obligaciones escritas de confidencialidad y protección de datos.",
      "Cuando los datos cruzan fronteras internacionales (por ejemplo, entre el EEE, América Latina y Estados Unidos), las transferencias se amparan en salvaguardas jurídicas reconocidas como Cláusulas Contractuales Tipo (SCC) y cifrado robusto en tránsito.",
    ],
  },
  {
    id: "retention-deletion",
    index: "08",
    title: "Plazos de conservación y eliminación segura",
    paragraphs: [
      "Conservamos los datos únicamente durante el tiempo necesario para prestar los servicios activos o cumplir obligaciones legales imperativas:",
    ],
    bullets: [
      "Archivos locales en escritorio: controlados al 100% por el usuario en su disco; al borrarlos se eliminan conforme al sistema de archivos de su equipo.",
      "Contenido sincronizado en la nube: conservado mientras la cuenta permanezca activa y purgado tras la eliminación solicitada por el usuario o cierre de cuenta, sujeto a ventanas rotativas de copias de seguridad cifradas (habitualmente hasta 30 días).",
      "Registros fiscales y de facturación: conservados durante los plazos legales exigidos por la normativa tributaria aplicable.",
      "Registros transitorios anti-abuso: rotados automáticamente en ventanas cortas de memoria/TTL (minutos a horas).",
    ],
  },
  {
    id: "security",
    index: "09",
    title: "Controles de seguridad técnica y organizativa",
    paragraphs: [
      "Implementamos medidas de defensa en profundidad orientadas a proteger la confidencialidad, integridad y disponibilidad:",
    ],
    bullets: [
      "Cifrado moderno TLS 1.3 en tránsito para toda comunicación web, API y sincronización de escritorio.",
      "Aislamiento lógico estricto por espacio de trabajo y controles explícitos de colaboradores por rol.",
      "Desactivación preventiva de macros heredadas de terceros (VBA/ActiveX) en archivos importados para neutralizar vectores comunes de malware.",
      "Censura destructiva de PDF a nivel de estructura y publicación de sumas de verificación SHA-256 para instaladores oficiales.",
    ],
  },
  {
    id: "rights",
    index: "10",
    title: "Tus derechos de protección de datos (ARCO / LFPDPPP, GDPR y CCPA)",
    paragraphs: [
      "Conforme a tu jurisdicción, puedes ejercer pleno control sobre tus datos personales sin discriminación alguna:",
    ],
    bullets: [
      "Acceso y Portabilidad: obtener confirmación del tratamiento y exportar tus archivos en cualquier momento en formatos abiertos estándar (.docx, .xlsx, .pptx, .pdf, .csv).",
      "Rectificación y Cancelación / Supresión: corregir datos inexactos o solicitar la eliminación definitiva de tu cuenta y copias sincronizadas.",
      "Oposición, Limitación y Revocación del consentimiento: restringir tratamientos no esenciales, oponerte a tratamientos basados en interés legítimo o revocar tu consentimiento en cualquier momento.",
      "Confirmación de no venta: Looma One nunca vende ni comparte datos personales para publicidad conductual.",
    ],
  },
  {
    id: "minors",
    index: "11",
    title: "Privacidad de menores de edad",
    paragraphs: [
      "Looma One no está dirigido a menores de 13 años (o menores de 16 años cuando la legislación local así lo exija) sin consentimiento verificable de padres, tutores o instituciones educativas autorizadas. Si detectamos la recopilación de datos de un menor sin autorización válida, procederemos a su eliminación inmediata.",
    ],
  },
  {
    id: "privacy-contact",
    index: "12",
    title: "Gobernanza, modificaciones al aviso y canal directo de privacidad",
    paragraphs: [
      "Cualquier actualización relevante a este Aviso de Privacidad se publicará en esta página indicando la nueva fecha de vigencia antes de surtir efectos. El uso continuado de los servicios en la nube tras dicha fecha implica conocimiento del aviso actualizado.",
      "Para ejercer derechos ARCO/GDPR/CCPA, solicitar un Anexo de Procesamiento de Datos (DPA) corporativo o reportar una vulnerabilidad de seguridad, abre un ticket privado directamente con nuestro equipo en el canal oficial de Discord desde la página de Contacto.",
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    index: "01",
    title: "Acuerdo vinculante, capacidad legal y representación corporativa",
    paragraphs: [
      "Estos Términos de Servicio ('Términos') constituyen un contrato legalmente vinculante entre tú ('Usuario', 'Cliente') y Looma One ('Looma', 'nosotros') que rige el acceso y uso de la plataforma web Looma One (getlooma.one), el software nativo de escritorio (Looma One Launcher, Looma Docs, Looma Sheets, Looma Slides y Looma PDF construidos en Rust + Tauri v2), Memoria Compartida IA, Looma Studio, APIs y documentación asociada (conjuntamente, los 'Servicios').",
      "Al acceder, instalar o utilizar cualquier parte de los Servicios, declaras contar con capacidad legal suficiente para obligarte contractualmente. Si utilizas los Servicios en representación de una empresa, institución educativa u otra persona moral, declaras tener facultades para vincular a dicha entidad a estos Términos.",
    ],
  },
  {
    id: "service-architecture",
    index: "02",
    title: "Alcance de los Servicios y ecosistema de código abierto",
    paragraphs: [
      "Looma One integra: (a) la suite ofimática principal gratuita y de código abierto (Looma Docs, Looma Sheets, Looma Slides, Looma PDF y clientes nativos de escritorio offline), (b) sincronización opcional en la nube y Memoria Compartida IA, y (c) planes opcionales de cómputo en la nube que impulsan Looma Studio (imagen, video y edición fotográfica IA) y acciones IA alojadas.",
      "Los componentes de código abierto publicados en nuestros repositorios se rigen adicionalmente por sus respectivas licencias open source, sin perjuicio de estos Términos respecto a la infraestructura en la nube de Looma, marcas registradas y lanzamientos oficiales firmados.",
    ],
  },
  {
    id: "accounts-security",
    index: "03",
    title: "Registro de cuenta, credenciales y administración de espacios",
    paragraphs: [
      "Cuando las funciones en la nube requieran cuenta, te comprometes a proporcionar información veraz, resguardar tus credenciales y llaves API, y notificarnos de inmediato cualquier acceso no autorizado. Eres responsable de toda actividad realizada bajo tus credenciales y de administrar los permisos de colaboradores en tus espacios de trabajo.",
    ],
  },
  {
    id: "ownership",
    index: "04",
    title: "Propiedad intelectual y titularidad del 100% de tu contenido",
    paragraphs: [
      "Entre tú y Looma, conservas el 100% de los derechos de propiedad intelectual sobre todos los documentos, hojas de cálculo, presentaciones, PDFs, instrucciones, conjuntos de datos y activos visuales que cargues, crees o generes mediante los Servicios ('Contenido del Cliente').",
      "Otorgas a Looma únicamente una licencia operativa limitada, mundial, libre de regalías y no exclusiva, estrictamente necesaria para alojar, almacenar, transmitir, renderizar, respaldar y procesar el Contenido del Cliente con el único fin de prestar los Servicios solicitados. Esta licencia concluye al eliminar tu contenido, sujeto a la rotación estándar de respaldos cifrados. Looma conserva todos los derechos sobre sus marcas, signos distintivos, orquestación propietaria en la nube y sistema visual.",
    ],
  },
  {
    id: "license",
    index: "05",
    title: "Licencia de software, uso aceptable y conductas prohibidas",
    paragraphs: [
      "Sujeto al cumplimiento de estos Términos, Looma te otorga una licencia personal u organizacional, no exclusiva y revocable para utilizar la interfaz web y ejecutar los binarios oficiales de Looma One en equipos bajo tu control. Queda estrictamente prohibido:",
    ],
    bullets: [
      "Utilizar los Servicios o motores de IA para generar, alojar o distribuir malware, contenido ilícito, material abusivo, fraude o contenido que infrinja derechos de autor, marcas o privacidad de terceros.",
      "Eludir límites de tasa, contabilidad de créditos, controles de autenticación o fronteras de seguridad, así como realizar extracción automatizada abusiva sobre endpoints de Looma.",
      "Redistribuir ejecutables manipulados o no autorizados haciéndolos pasar por lanzamientos oficiales de Looma One, Looma Docs, Looma Sheets, Looma Slides o Looma PDF.",
      "Interferir, sobrecargar o degradar intencionalmente la disponibilidad del servicio para otros usuarios.",
    ],
  },
  {
    id: "ai-byok-mcp",
    index: "06",
    title: "Salidas de Inteligencia Artificial, verificación humana, BYOK y MCP",
    paragraphs: [
      "Las capacidades de IA son herramientas de asistencia basadas en modelos probabilísticos cuyas salidas pueden contener errores factuales, omisiones o similitudes no intencionadas. Eres el único responsable de revisar, auditar y validar todo texto, fórmula financiera, cláusula legal o pieza audiovisual asistida por IA antes de depender de ella o publicarla. Looma no presta asesoría legal, médica, fiscal ni financiera.",
      "Si habilitas integraciones BYOK (Bring Your Own Key) o conectas servidores externos mediante Model Context Protocol (MCP por HTTP/stdio), asumes plena responsabilidad por el resguardo de tus llaves API, la facturación de dichos proveedores, los permisos de herramientas y el cumplimiento de sus términos. Looma no responde por fallos, cargos ni tratamiento de datos realizados por endpoints externos BYOK o MCP.",
    ],
  },
  {
    id: "plans-credits",
    index: "07",
    title: "Planes, facturación, créditos de IA en la nube, recargas y reembolsos",
    paragraphs: [
      "La edición ofimática base, fórmulas estándar, uso offline en escritorio, enlaces de Memoria Compartida y modos BYOK/IA Local tienen un costo de $0 sin suscripción obligatoria. Los planes de pago y paquetes de recarga se facturan en USD bajo las siguientes reglas comerciales:",
    ],
    bullets: [
      "Las suscripciones se renuevan automáticamente de forma mensual o anual salvo cancelación previa a la fecha de renovación; cancelar detiene cargos futuros sin penalización.",
      "Las asignaciones mensuales de créditos se reinician en cada ciclo y no son acumulables; los paquetes únicos de recarga (Top-Ups) nunca caducan y se consumen únicamente tras agotar la cuota mensual.",
      "Protección ante fallos de generación: si un render de imagen, video o acción IA en la nube falla por error de servidor de Looma, los créditos correspondientes se reembolsan automáticamente al 100%.",
      "Los precios excluyen impuestos locales aplicables (IVA, ventas o retenciones) salvo indicación expresa al finalizar la compra.",
    ],
  },
  {
    id: "compatibility",
    index: "08",
    title: "Compatibilidad de formatos abiertos y exclusión de macros heredadas",
    paragraphs: [
      "Looma One admite importación y exportación abierta en .docx, .xlsx, .pptx, .pdf y .csv, respaldado en escritorio por nuestro motor nativo OpenXML en Rust. Aunque priorizamos la máxima fidelidad estructural, pueden presentarse diferencias menores ante extensiones propietarias de terceros o fuentes no instaladas en el equipo de destino.",
      "Por seguridad y estabilidad multiplataforma, las macros heredadas de terceros (incluidos scripts VBA y controles ActiveX) permanecen deshabilitadas por diseño y nunca se ejecutan.",
    ],
  },
  {
    id: "availability",
    index: "09",
    title: "Disponibilidad del servicio, continuidad offline y evolución",
    paragraphs: [
      "Trabajamos continuamente para ofrecer alta disponibilidad en nuestra infraestructura web y en la nube, sin garantizar operación ininterrumpida salvo acuerdo SLA Enterprise por escrito. En Looma One, tus archivos locales permanecen accesibles y editables sin conexión ante cualquier interrupción de red.",
      "Podemos actualizar, mejorar o retirar modelos en la nube o funciones beta específicas, procurando aviso razonable ante cambios sustanciales que afecten planes de pago.",
    ],
  },
  {
    id: "warranties-liability",
    index: "10",
    title: "Exclusión de garantías y limitación de responsabilidad",
    paragraphs: [
      "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEGISLACIÓN APLICABLE, LOS SERVICIOS SE PROPORCIONAN 'TAL CUAL' Y 'SEGÚN DISPONIBILIDAD', SIN GARANTÍAS DE NINGÚN TIPO, EXPRESAS, IMPLÍCITAS O LEGALES, INCLUIDAS GARANTÍAS IMPLÍCITAS DE COMERCIABILIDAD, IDONEIDAD PARA UN PROPÓSITO PARTICULAR, EXACTITUD DE SALIDAS DE IA O NO INFRACCIÓN.",
      "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, LOOMA ONE Y SUS COLABORADORES NO SERÁN RESPONSABLES POR DAÑOS INDIRECTOS, INCIDENTALES, ESPECIALES, CONSECUENTES, EJEMPLARES O PUNITIVOS, NI POR PÉRDIDA DE BENEFICIOS, INGRESOS, FONDO DE COMERCIO O DATOS. SALVO PROHIBICIÓN LEGAL, LA RESPONSABILIDAD AGREGADA TOTAL DE LOOMA DERIVADA DE ESTOS TÉRMINOS NO EXCEDERÁ EL MAYOR ENTRE (A) LAS TARIFAS TOTALES PAGADAS POR TI A LOOMA EN LOS DOCE (12) MESES PREVIOS AL RECLAMO O (B) CIEN DÓLARES ESTADOUNIDENSES ($100 USD). NADA EN ESTOS TÉRMINOS EXCLUYE RESPONSABILIDADES QUE NO PUEDAN EXCLUIRSE CONFORME A LEYES IMPERATIVAS DE PROTECCIÓN AL CONSUMIDOR.",
    ],
  },
  {
    id: "indemnification-termination",
    index: "11",
    title: "Indemnización, suspensión y terminación",
    paragraphs: [
      "Aceptas indemnizar y mantener en paz y a salvo a Looma One y sus afiliados frente a reclamaciones de terceros, daños y gastos legales razonables derivados de: (a) Contenido del Cliente ilícito, (b) incumplimiento de estos Términos o de la ley aplicable, o (c) uso no autorizado de servicios externos BYOK o MCP.",
      "Puedes dejar de usar los Servicios o eliminar tu cuenta en cualquier momento. Podemos suspender o terminar el acceso a los servicios en la nube de manera inmediata si es necesario para mitigar amenazas de seguridad, fraude, abuso grave o infracciones legales. Tras la terminación, tus archivos locales permanecen en tu poder y, cuando sea legalmente procedente, facilitaremos una ventana razonable para exportar tus entregables en la nube.",
    ],
  },
  {
    id: "legal-contact",
    index: "12",
    title: "Modificaciones, divisibilidad, fuerza mayor y contacto legal directo",
    paragraphs: [
      "Podemos actualizar estos Términos para reflejar cambios legales, técnicos o comerciales, publicando claramente la nueva fecha de vigencia en esta página. Si alguna cláusula es declarada nula o inaplicable por autoridad competente, las demás permanecerán plenamente vigentes. Ninguna de las partes responderá por retrasos derivados de caso fortuito o fuerza mayor.",
      "Antes de iniciar procedimientos formales, ambas partes acuerdan procurar una resolución amistosa de buena fe durante al menos treinta (30) días. Toda notificación legal, solicitud de contrato Enterprise o aclaración formal se canaliza directamente en nuestro canal legal oficial de Discord en /contact.",
    ],
  },
];

export const DISCORD_CONTACT_CONFIG = {
  inviteUrl: process.env.NEXT_PUBLIC_DISCORD_URL ?? "https://discord.gg/looma-one",
  serverLabel: "discord.gg/looma-one",
  telemetry: "CONTACTO // CANAL DIRECTO DISCORD",
  headline: "Habla directo con el equipo en Discord.",
  subheadline:
    "Sin formularios interminables ni tickets perdidos. Únete al servidor oficial para recibir soporte técnico, reportar errores de archivos o resolver consultas legales y de privacidad en hilo directo.",
  channels: [
    {
      name: "#soporte-general",
      tag: "SOPORTE",
      accent: "#22D3EE",
      description:
        "Dudas sobre uso web, enlaces de Memoria Compartida IA, cuentas y configuración en Windows y macOS.",
      sla: "Atención continua por el equipo",
    },
    {
      name: "#compatibilidad-y-bugs",
      tag: "INGENIERÍA",
      accent: "#10B981",
      description:
        "Reporte de errores con motor Rust .docx, fórmulas .xlsx, presentaciones .pptx o sincronización offline.",
      sla: "Hilo técnico con diagnóstico directo",
    },
    {
      name: "#sugerencias-suite",
      tag: "PRODUCTO",
      accent: "#F43F5E",
      description:
        "Propuestas de nuevas funciones para Docs, Sheets, Slides, Escritorio, MCP y flujo generativo en Studio.",
      sla: "Seguimiento abierto en roadmap",
    },
    {
      name: "#privacidad-legal-y-equipos",
      tag: "CANAL PRIVADO",
      accent: "#FFF4E0",
      description:
        "Derechos ARCO/GDPR, eliminación de datos, DPAs corporativos, prensa, alianzas y despliegues Enterprise.",
      sla: "Ticket privado dentro del servidor",
    },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Entra al servidor oficial",
      detail: "Accede con tu cuenta de Discord en un clic desde navegador o app de escritorio.",
    },
    {
      step: "02",
      title: "Elige el canal o abre hilo",
      detail: "Selecciona el canal según tu consulta y adjunta capturas o contexto al instante.",
    },
    {
      step: "03",
      title: "Respuesta directa de ingeniería",
      detail: "Conversa en tiempo real sin respuestas automáticas genéricas ni correos rebotados.",
    },
  ],
} as const;

export function getInstitutionalContent(locale: Locale = "en") {
  if (locale === "es-MX") {
    return {
      routes: INSTITUTIONAL_ROUTES,
      faqCategories: FAQ_CATEGORIES,
      faqEntries: FAQ_ENTRIES,
      privacySections: PRIVACY_SECTIONS,
      termsSections: TERMS_SECTIONS,
      discord: DISCORD_CONTACT_CONFIG,
    };
  }
  return {
    routes: INSTITUTIONAL_ROUTES_EN,
    faqCategories: FAQ_CATEGORIES_EN,
    faqEntries: FAQ_ENTRIES_EN,
    privacySections: PRIVACY_SECTIONS_EN,
    termsSections: TERMS_SECTIONS_EN,
    discord: DISCORD_CONTACT_CONFIG_EN,
  };
}
