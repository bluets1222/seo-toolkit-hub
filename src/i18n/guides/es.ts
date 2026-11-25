import type { GuideMap } from "./types";

const es: GuideMap = {
  "schema-generator": {
    heading: "Cómo funciona el marcado Schema JSON-LD",
    intro:
      "JSON-LD (JavaScript Object Notation for Linked Data) es el formato recomendado por Google para datos estructurados. Insertado dentro de una etiqueta <script type=\"application/ld+json\"> en el <head> o <body> de tu página, traduce el contenido visible en entidades estandarizadas de schema.org que permiten activar resultados enriquecidos como acordeones de FAQ, precios, estrellas y fichas de negocio local.",
    howToHeading: "Uso paso a paso",
    howTo: [
      "Elige el tipo de schema (FAQ, Producto, Artículo o Negocio local) o pulsa Rellenar con datos de ejemplo para ver una plantilla válida.",
      "Completa los campos obligatorios marcados con asterisco y añade atributos recomendados como imágenes, fechas o valoraciones.",
      "Revisa el panel Validador para asegurar cero errores de sintaxis y copia o descarga el archivo .json.",
    ],
    tipsHeading: "Consejos prácticos de SEO",
    tips: [
      "Asegúrate de que los datos estructurados coincidan siempre con el contenido visible de la página para evitar acciones manuales.",
      "Usa URLs absolutas con HTTPS para imágenes, logotipos y enlaces de autor.",
      "Comprueba la URL publicada con la Prueba de resultados enriquecidos de Google tras el despliegue.",
    ],
    faqHeading: "Preguntas frecuentes",
    faq: [
      { q: "¿JSON-LD mejora directamente el posicionamiento?", a: "No es un factor de ranking directo, pero los resultados enriquecidos aumentan la visibilidad y el CTR orgánico." },
      { q: "¿Puedo incluir varios bloques JSON-LD en una misma página?", a: "Sí, puedes añadir varios bloques script o agrupar entidades dentro de un único array @graph." },
      { q: "¿Dónde debo pegar el código generado?", a: "Dentro de la etiqueta <head> o al final del <body>; Google admite ambas ubicaciones sin problemas." },
    ],
  },
  "faq-schema-generator": {
    heading: "Guía práctica de Schema FAQPage (JSON-LD)",
    intro:
      "Los datos estructurados FAQPage indican a los buscadores y motores de respuesta con IA que tu página contiene pares explícitos de pregunta (Question) y respuesta (acceptedAnswer). Este marcado claro facilita la extracción precisa de citas por parte de LLMs y habilita fragmentos ampliados en sitios informativos elegibles.",
    howToHeading: "Cómo crear schema de FAQ",
    howTo: [
      "Añade cada pregunta tal como aparece en los encabezados o acordeones visibles de tu página.",
      "Redacta respuestas claras, autosuficientes y sin texto promocional innecesario.",
      "Comprueba que el Validador no muestre errores y pega el bloque <script> en tu plantilla.",
    ],
    tipsHeading: "Consejos prácticos de SEO",
    tips: [
      "Usa FAQPage solo para preguntas redactadas por el sitio; para foros donde responden usuarios utiliza QAPage.",
      "Mantén cada respuesta entre 40 y 120 palabras para facilitar citas limpias en buscadores e IA.",
      "Evita duplicar las mismas preguntas en todas las URLs; personaliza el FAQ según la intención de cada página.",
    ],
    faqHeading: "Preguntas sobre FAQ Schema",
    faq: [
      { q: "¿Cuántas preguntas conviene incluir?", a: "No hay un límite estricto, pero entre 3 y 8 preguntas de alta intención por página ofrecen el mejor equilibrio." },
      { q: "¿Pueden las respuestas incluir enlaces HTML?", a: "Google admite etiquetas básicas como <a> o <ul> dentro de acceptedAnswer.text, aunque el texto plano es más compatible." },
      { q: "¿Por qué no aparecen de inmediato los resultados FAQ?", a: "Google muestra fragmentos enriquecidos de forma selectiva según la intención de búsqueda y la autoridad del dominio." },
    ],
  },
  "product-schema-generator": {
    heading: "Guía de Schema de Producto para SEO en E-commerce",
    intro:
      "El marcado Product JSON-LD comunica atributos clave de comercio electrónico —nombre, marca, SKU, precio, moneda, disponibilidad y aggregateRating— directamente a Google Search y Google Shopping. Con propiedades Offer y valoraciones válidas, tus fichas pueden mostrar precio, estado de stock y estrellas en las SERP.",
    howToHeading: "Cómo generar Product JSON-LD",
    howTo: [
      "Introduce el nombre exacto del producto, marca, SKU y una URL HTTPS de imagen en alta resolución.",
      "Indica el precio numérico, el código de moneda ISO 4217 (EUR, USD, etc.) y la disponibilidad actual.",
      "Añade valoración media y número de reseñas reales si están visibles en la ficha del producto.",
    ],
    tipsHeading: "Consejos prácticos de SEO",
    tips: [
      "Sincroniza siempre el precio y el stock del schema con la página de pago para evitar rechazos en Merchant Center.",
      "Aplica el marcado Product en páginas de detalle individual y no en listados de categoría.",
      "Usa imágenes limpias de al menos 1200px de ancho sin textos promocionales superpuestos.",
    ],
    faqHeading: "Preguntas sobre Product Schema",
    faq: [
      { q: "¿Es obligatorio incluir reseñas?", a: "No, basta con nombre y Offer, pero añadir valoraciones reales mejora notablemente el CTR." },
      { q: "¿Qué formato debe llevar el precio?", a: "Un número plano con punto decimal (ej. 89.99) acompañado del código ISO en priceCurrency." },
      { q: "¿Sirve Product para planes SaaS?", a: "Para software por suscripción suele encajar mejor SoftwareApplication, aunque Product funciona para licencias puntuales." },
    ],
  },
  "article-schema-generator": {
    heading: "Guía de Schema Article y BlogPosting",
    intro:
      "Los datos estructurados Article, BlogPosting y NewsArticle ayudan a los buscadores a identificar el titular, autor, logotipo del editor, imagen destacada y fechas de publicación y actualización. Un marcado editorial correcto refuerza las señales E-E-A-T y mejora la elegibilidad para Google Discover.",
    howToHeading: "Cómo crear Article JSON-LD",
    howTo: [
      "Selecciona Article, BlogPosting o NewsArticle según el tipo de publicación.",
      "Completa el titular (menos de 110 caracteres), imagen destacada, nombre y URL del autor y datos del editor.",
      "Configura datePublished y dateModified en formato ISO 8601 (YYYY-MM-DD) y copia el código.",
    ],
    tipsHeading: "Consejos prácticos de SEO",
    tips: [
      "Enlaza author.url a una página de biografía real para reforzar autoridad temática y E-E-A-T.",
      "Actualiza dateModified solo cuando realices cambios sustanciales en el contenido.",
      "Usa imágenes de al menos 1200px de ancho para optar a miniaturas grandes en Google Discover.",
    ],
    faqHeading: "Preguntas sobre Article Schema",
    faq: [
      { q: "¿Debo usar Article o BlogPosting?", a: "Ambos son válidos: BlogPosting para entradas de blog, NewsArticle para prensa y Article para guías generales." },
      { q: "¿Por qué importa dateModified?", a: "Comunica frescura del contenido a los rastreadores y ayuda a mostrar fechas actualizadas en las SERP." },
      { q: "¿El titular debe coincidir con el H1?", a: "Sí, mantener headline alineado con el H1 visible evita inconsistencias." },
    ],
  },
  "local-business-schema-generator": {
    heading: "Guía de Schema LocalBusiness para SEO Local",
    intro:
      "LocalBusiness JSON-LD ofrece a los buscadores datos verificados de NAP (Nombre, Dirección y Teléfono), coordenadas geográficas, rango de precios y horario de apertura. Mantener este marcado coherente con Google Business Profile fortalece la visibilidad en el Local Pack y las búsquedas por voz.",
    howToHeading: "Cómo generar LocalBusiness JSON-LD",
    howTo: [
      "Elige el subtipo más específico para tu actividad (Restaurant, Store, Dentist, ProfessionalService, etc.).",
      "Introduce el nombre oficial, dirección postal, ciudad, código postal y código de país ISO de dos letras (ES, MX, US).",
      "Añade latitud, longitud y horario en formato estándar (ej. Mo-Fr 09:00-18:00).",
    ],
    tipsHeading: "Consejos prácticos de SEO local",
    tips: [
      "Asegúrate de que Nombre, Dirección y Teléfono coincidan exactamente con tu ficha de Google Business Profile.",
      "Si tienes varias sucursales, crea una página dedicada y un bloque LocalBusiness distinto para cada ubicación.",
      "Usa formato telefónico internacional (+34-91-000-0000) para facilitar llamadas desde móviles.",
    ],
    faqHeading: "Preguntas sobre LocalBusiness Schema",
    faq: [
      { q: "¿En qué página se coloca LocalBusiness?", a: "En la portada si tienes un solo local, o en cada página de sucursal si gestionas varias ubicaciones." },
      { q: "¿Son obligatorias la latitud y longitud?", a: "Son opcionales, pero eliminan ambigüedades en centros comerciales o zonas nuevas." },
      { q: "¿Cómo se escriben los horarios?", a: "Con códigos de día en inglés de dos letras (Mo-Su) y reloj de 24 horas, como Mo-Fr 09:00-18:00." },
    ],
  },
  "serp-preview": {
    heading: "Cómo funciona el truncado por píxeles en Google SERP",
    intro:
      "Google no recorta títulos y meta descripciones por número de caracteres, sino por ancho real en píxeles. Letras anchas como W o M ocupan mucho más espacio que i o l. Nuestro simulador mide el texto en HTML5 Canvas con Arial 20px para títulos (~600px escritorio / ~660px móvil) y 14px para descripciones (~960px escritorio / ~740px móvil) para optimizar tu CTR antes de publicar.",
    howToHeading: "Cómo optimizar tu snippet",
    howTo: [
      "Escribe el título, la meta descripción y la URL, y alterna entre las vistas Escritorio y Móvil.",
      "Ajusta el texto hasta que los medidores estén en verde para que tu palabra clave y CTA no se corten.",
      "Activa estrellas, fecha o breadcrumbs y pulsa Crear etiquetas OG para transferir el copy automáticamente.",
    ],
    tipsHeading: "Consejos prácticos de CTR",
    tips: [
      "Coloca la palabra clave principal en los primeros 30 caracteres para que destaque también en móviles.",
      "Si Google muestra fecha de publicación, ese ancho se resta a tu descripción: redacta textos más concisos.",
      "Usa Compartir enlace para enviar propuestas de título y descripción a clientes o editores.",
    ],
    faqHeading: "Preguntas sobre vista previa SERP",
    faq: [
      { q: "¿Por qué Google reescribe a veces mi etiqueta title?", a: "Ocurre cuando el título es demasiado largo, repite palabras clave en exceso o no concuerda con el H1 y la intención de búsqueda." },
      { q: "¿Cuál es la longitud ideal en caracteres?", a: "Apunta a 50–60 caracteres (menos de 600px) en el título y 140–155 caracteres en la meta descripción." },
      { q: "¿La meta descripción influye en el ranking?", a: "No directamente, pero un texto persuasivo eleva el CTR orgánico y atrae tráfico más cualificado." },
    ],
  },
  "utm-builder": {
    heading: "Guía de seguimiento UTM y convención de nombres",
    intro:
      "Los parámetros UTM (Urchin Tracking Module) son etiquetas añadidas a la URL para que GA4 y otras herramientas atribuyan correctamente el origen, canal y campaña de cada visita. Combinar utm_source, utm_medium y utm_campaign con utm_id, utm_term y utm_content ofrece visibilidad completa sobre el rendimiento de cada acción.",
    howToHeading: "Cómo crear enlaces UTM",
    howTo: [
      "Usa el modo Individual para un enlace o el modo Masivo para combinar múltiples URLs y campañas (hasta 500 enlaces).",
      "Elige un preset de plataforma o completa manualmente fuente, medio y campaña.",
      "Mantén activa la normalización a minúsculas, copia o descarga el CSV y conviértelo a código QR si lo necesitas.",
    ],
    tipsHeading: "Consejos prácticos de analítica",
    tips: [
      "Nunca añadas parámetros UTM en enlaces internos de tu propio sitio; sobreescribirías la sesión de adquisición original en GA4.",
      "Usa siempre minúsculas y guiones bajos porque GA4 distingue entre Facebook y facebook.",
      "Acuerda una taxonomía común con tu equipo para mantener limpios los informes de pago, email y redes sociales.",
    ],
    faqHeading: "Preguntas sobre el constructor UTM",
    faq: [
      { q: "¿Los parámetros UTM perjudican el SEO?", a: "No, siempre que tus páginas incluyan una etiqueta rel=\"canonical\" limpia sin parámetros UTM." },
      { q: "¿Qué ocurre si la URL ya tiene parámetros o un #ancla?", a: "La herramienta conserva los parámetros existentes y el fragmento # en el orden correcto." },
      { q: "¿Cuántos enlaces genera el modo masivo?", a: "Hasta 500 combinaciones de URL × campaña al instante, listas para exportar en CSV." },
    ],
  },
  "google-ads-utm-builder": {
    heading: "Guía de UTM y parámetros ValueTrack en Google Ads",
    intro:
      "Aunque el etiquetado automático (gclid) conecta Google Ads con GA4, los parámetros UTM explícitos son esenciales para CRMs como HubSpot o Salesforce y paneles BI externos. Con macros ValueTrack como {keyword}, {creative} y {campaignid}, una sola plantilla rellena automáticamente los datos reales de cada clic.",
    howToHeading: "Cómo configurar UTMs para Google Ads",
    howTo: [
      "Elige un preset (Búsqueda, Display, YouTube o Shopping) para cargar fuente, medio y tokens ValueTrack.",
      "Introduce la URL de destino y la campaña, o utiliza el modo masivo para varios grupos de anuncios.",
      "Copia la URL generada: las llaves como {keyword} se mantienen sin codificar para que Google Ads las expanda.",
    ],
    tipsHeading: "Consejos prácticos de PPC",
    tips: [
      "Mantén activo el etiquetado automático junto con tus UTMs para conservar los datos de coste en GA4.",
      "Usa utm_medium=cpc en campañas de búsqueda para encajar en el canal Paid Search de GA4.",
      "Incluye {campaignid} en utm_id si importas costes publicitarios en herramientas externas.",
    ],
    faqHeading: "Preguntas sobre UTM en Google Ads",
    faq: [
      { q: "¿Por qué no se codifica {keyword} en la URL?", a: "Google Ads necesita llaves literales ({}) para sustituir el macro en el momento del clic." },
      { q: "¿Dónde se pega en Google Ads?", a: "En la Plantilla de seguimiento a nivel de cuenta o campaña usando {lpurl} como URL base." },
      { q: "¿Qué utm_medium usar en YouTube?", a: "Usa video o paid_video para separar correctamente las campañas de vídeo en GA4." },
    ],
  },
  "meta-ads-utm-builder": {
    heading: "Guía de parámetros UTM para Meta Ads (Facebook e Instagram)",
    intro:
      "Tras los cambios de privacidad en iOS, es habitual ver diferencias entre las conversiones reportadas por Meta Ads Manager y las sesiones de GA4. Los parámetros dinámicos de Meta ({{campaign.name}}, {{ad.name}}, {{campaign.id}}) rellenan automáticamente cada etiqueta al publicar el anuncio para ofrecer una atribución más clara.",
    howToHeading: "Cómo etiquetar anuncios de Meta",
    howTo: [
      "Selecciona Facebook Ads, Instagram Ads o Messenger para cargar utm_medium=paid_social y tokens dinámicos.",
      "Introduce la URL de destino y ajusta utm_content si comparas creatividades.",
      "Copia el enlace o pega la cadena en el campo «Parámetros de URL» del anuncio en Meta.",
    ],
    tipsHeading: "Consejos prácticos de Paid Social",
    tips: [
      "Utiliza utm_medium=paid_social para que GA4 clasifique automáticamente el tráfico en el canal Paid Social.",
      "Los tokens dinámicos como {{campaign.name}} guardan el nombre que tenía la campaña al publicarse inicialmente.",
      "Usa utm_content={{placement}} si deseas comparar rendimiento entre Reels, Stories y Feed.",
    ],
    faqHeading: "Preguntas sobre UTM en Meta Ads",
    faq: [
      { q: "¿Dónde debo pegar los UTM en Meta Ads Manager?", a: "Meta recomienda dejar limpia la URL del sitio web y añadir las etiquetas en el campo dedicado «Parámetros de URL»." },
      { q: "¿Por qué no coinciden las conversiones con GA4?", a: "Meta incluye atribución post-impresión y clics a 7 días, mientras GA4 trabaja por sesiones." },
      { q: "¿Cómo distinguir clics de Instagram y Facebook?", a: "Configura utm_source={{site_source_name}} para registrar automáticamente fb, ig o msg." },
    ],
  },
  "email-campaign-utm-builder": {
    heading: "Guía de etiquetado UTM para campañas de email y newsletters",
    intro:
      "Los clics desde clientes de correo de escritorio o apps móviles suelen perder el referrer y aparecer como tráfico Directo en GA4. Etiquetar cada enlace con utm_medium=email garantiza que tus boletines, secuencias de bienvenida y promociones reciban el crédito real en tus informes de ingresos.",
    howToHeading: "Cómo etiquetar enlaces de email",
    howTo: [
      "Selecciona el preset de tu plataforma (Newsletter, Mailchimp, Klaviyo, HubSpot o Automation).",
      "Define un utm_campaign descriptivo y diferencia cada botón con utm_content (hero_cta, footer_link).",
      "Usa el modo masivo para etiquetar todos los enlaces de un envío de una sola vez y exportar el CSV.",
    ],
    tipsHeading: "Consejos prácticos de email marketing",
    tips: [
      "Usa siempre utm_medium=email en minúsculas para entrar en el canal Email por defecto de GA4.",
      "Nunca incluyas datos personales (PII) como el correo del suscriptor dentro de un parámetro UTM.",
      "Etiqueta botones principales y enlaces de texto con distintos utm_content para optimizar el CTR.",
    ],
    faqHeading: "Preguntas sobre UTM en email",
    faq: [
      { q: "¿Necesito esto si mi ESP añade UTMs automáticamente?", a: "El etiquetado manual te permite unificar nombres entre varias herramientas y medir cada botón por separado." },
      { q: "¿Qué pongo en utm_source para una newsletter?", a: "Un nombre consistente como newsletter, klaviyo o weekly_digest en todos tus envíos." },
      { q: "¿Los UTM afectan a la entregabilidad?", a: "No, los parámetros UTM estándar no activan filtros de spam siempre que el dominio de destino sea coherente." },
    ],
  },
  "llms-txt-generator": {
    heading: "Guía de llms.txt y optimización para buscadores de IA (GEO)",
    intro:
      "La especificación llms.txt propone ofrecer un índice limpio en Markdown en /llms.txt para que sistemas de IA como ChatGPT, Claude y Perplexity descubran tu documentación y páginas clave sin ruido de menús ni scripts HTML. Acompañarlo de /llms-full.txt proporciona además contexto completo en una sola lectura.",
    howToHeading: "Cómo crear y validar llms.txt",
    howTo: [
      "Escribe el nombre de tu sitio o proyecto (H1) y un resumen breve en formato cita (>).",
      "Organiza tus guías y páginas clave bajo secciones H2 con el formato Título | URL | descripción.",
      "Abre la pestaña Validador para comprobar encabezados y URLs, descarga el archivo y súbelo a la raíz de tu dominio.",
    ],
    tipsHeading: "Consejos prácticos de GEO",
    tips: [
      "Marca la sección Optional para recursos secundarios; así los modelos con contexto limitado priorizan lo esencial.",
      "Redacta descripciones claras y factuales, evitando lenguaje publicitario excesivo.",
      "Publica también llms-full.txt si quieres que los agentes de IA ingieran documentación extensa de golpe.",
    ],
    faqHeading: "Preguntas sobre llms.txt",
    faq: [
      { q: "¿En qué se diferencia llms.txt de robots.txt?", a: "robots.txt controla permisos de rastreo, mientras llms.txt es un índice curado en Markdown que guía a los modelos de IA." },
      { q: "¿Dónde debo alojar el archivo?", a: "En la raíz del dominio (https://tudominio.com/llms.txt) servido en UTF-8 como text/plain o text/markdown." },
      { q: "¿Cuándo conviene usar llms-full.txt?", a: "Cuando deseas ofrecer guías completas o referencias API consolidadas en un único archivo." },
    ],
  },
  "robots-txt-generator": {
    heading: "Guía de SEO técnico para robots.txt y Sitemap XML",
    intro:
      "El archivo robots.txt en la raíz de tu web indica a los rastreadores —tanto buscadores clásicos como Googlebot y rastreadores de IA como GPTBot o ClaudeBot— qué rutas pueden visitar. Combinado con un Sitemap XML válido, optimiza el presupuesto de rastreo y acelera la indexación de nuevas páginas.",
    howToHeading: "Cómo generar robots.txt y sitemap.xml",
    howTo: [
      "Define la regla por defecto (User-agent: *) y activa o bloquea cada bot de búsqueda o IA con las casillas.",
      "Añade rutas privadas como /admin/ en Disallow e indica la URL absoluta de tu sitemap.",
      "Cambia a la pestaña Sitemap XML para crear una plantilla limpia y pulsa Crear llms.txt para reforzar tu GEO.",
    ],
    tipsHeading: "Consejos prácticos de SEO técnico",
    tips: [
      "No bloquees carpetas de CSS o JavaScript necesarias para renderizar tu web, o Googlebot evaluará mal el diseño móvil.",
      "Recuerda que robots.txt bloquea el rastreo, no la indexación: usa la metaetiqueta noindex para ocultar una URL en Google.",
      "Puedes bloquear bots de entrenamiento (GPTBot, CCBot) mientras permites bots de búsqueda IA (OAI-SearchBot, PerplexityBot).",
    ],
    faqHeading: "Preguntas sobre robots.txt y Sitemap",
    faq: [
      { q: "¿Bloquear GPTBot afecta a mi posicionamiento en Google?", a: "No, Googlebot y GPTBot son independientes; bloquear rastreadores de entrenamiento IA no impacta en Google Search." },
      { q: "¿Respeta Googlebot la directiva Crawl-delay?", a: "No, Googlebot la ignora, aunque Bingbot y YandexBot sí la tienen en cuenta." },
      { q: "¿Cuántas URLs caben en un sitemap XML?", a: "Hasta 50.000 URLs y 50 MB sin comprimir por archivo; para sitios mayores utiliza un índice de sitemaps." },
    ],
  },
  "og-preview": {
    heading: "Guía de Open Graph (OG) y tarjetas sociales",
    intro:
      "Las metaetiquetas Open Graph (og:title, og:description, og:image, og:url) y Twitter Cards controlan la vista previa de tus enlaces al compartirse en X, LinkedIn, Facebook, Slack y KakaoTalk. Una imagen nítida de 1200×630 y un titular claro elevan notablemente los clics desde redes sociales.",
    howToHeading: "Cómo previsualizar y exportar etiquetas OG",
    howTo: [
      "Introduce título, descripción, URL canónica y una imagen de 1200×630 (o llega directamente desde Vista previa SERP).",
      "Alterna entre las pestañas X, LinkedIn, Facebook, Slack y KakaoTalk para revisar recortes y truncado.",
      "Copia el bloque HTML o descarga el archivo .html y colócalo dentro del <head> de tu página.",
    ],
    tipsHeading: "Consejos prácticos de redes sociales",
    tips: [
      "Utiliza una relación 1.91:1 (1200×630px) en PNG, JPG o WebP menor a 5 MB para evitar recortes inesperados.",
      "Sitúa el texto o logotipo importante en el centro para que siga visible en recortes cuadrados.",
      "Si actualizas la imagen y no cambia la vista previa, añade ?v=2 a la URL o usa los depuradores de Facebook y LinkedIn.",
    ],
    faqHeading: "Preguntas sobre Open Graph",
    faq: [
      { q: "¿Puedo usar una ruta relativa como /og.png en og:image?", a: "No, la mayoría de redes exigen una URL absoluta completa que comience por https://." },
      { q: "¿Necesito tanto etiquetas og:* como twitter:*?", a: "X lee las etiquetas og:* como respaldo, pero incluir twitter:card=\"summary_large_image\" garantiza la tarjeta grande." },
      { q: "¿Por qué sigue saliendo la miniatura antigua?", a: "Las redes sociales cachean las tarjetas; cambia el nombre de archivo o refresca la URL en su depurador." },
    ],
  },
  "keyword-mixer": {
    heading: "Guía de combinación de keywords long tail y concordancias",
    intro:
      "Las palabras clave long tail combinan un término central con modificadores de intención (gratis, mejor, comprar), ubicación o año. Aunque tienen menor volumen individual, convierten mejor y presentan menor CPC. Esta herramienta calcula el producto cartesiano de hasta 4 grupos y aplica los tipos de concordancia de Google Ads al instante.",
    howToHeading: "Cómo mezclar palabras clave",
    howTo: [
      "Escribe modificadores en el Grupo 1, términos principales en el Grupo 2, categorías en el Grupo 3 y ubicaciones o años en el Grupo 4.",
      "Elige separador, minúsculas, eliminación de duplicados y marca concordancia Amplia, de Frase o Exacta.",
      "Copia el listado o exporta en .txt o .csv para subirlo directamente a Google Ads Editor o al Planificador.",
    ],
    tipsHeading: "Consejos prácticos de SEO y SEM",
    tips: [
      "La concordancia amplia capta variaciones, la de frase (\"keyword\") conserva el sentido y la exacta ([keyword]) enfoca el presupuesto en alta intención.",
      "Agrupa los resultados por intención de búsqueda antes de crear páginas de destino específicas.",
      "Complementa tus campañas con palabras clave negativas para evitar clics irrelevantes.",
    ],
    faqHeading: "Preguntas sobre el mezclador de keywords",
    faq: [
      { q: "¿Cuántas combinaciones puedo generar?", a: "Hasta 5.000 palabras clave por ejecución al instante y sin ralentizar tu navegador." },
      { q: "¿Puedo dejar vacíos los grupos 3 o 4?", a: "Sí, los grupos vacíos se omiten automáticamente para combinar 2, 3 o 4 listas." },
      { q: "¿El CSV sirve para Google Ads Editor?", a: "Sí, incluye una única columna con cabecera keyword lista para importar o pegar." },
    ],
  },
  "roas-calculator": {
    heading: "Guía de fórmulas de ROAS, ROAS de equilibrio (BEP), ROI y CAC",
    intro:
      "El ROAS (Ingresos ÷ Inversión publicitaria) mide la eficiencia bruta, pero la rentabilidad real depende de tu margen bruto. El ROAS de equilibrio se calcula como 100 ÷ Margen bruto (%): con un 40% de margen necesitas al menos 2,50x para no perder dinero. Esta calculadora conecta inversión, CPC, CTR, CVR, AOV y margen para proyectar ingresos, beneficio neto, CPA y ROI en vivo.",
    howToHeading: "Cómo simular la rentabilidad",
    howTo: [
      "Elige la moneda e introduce inversión, CPC medio, CTR (%), CVR (%) y valor medio del pedido (AOV).",
      "Indica tu margen bruto real (%) descontando coste de producto, envío y comisiones de pago.",
      "Compara el ROAS estimado frente al ROAS de equilibrio en el gráfico y comparte el escenario con Compartir enlace.",
    ],
    tipsHeading: "Consejos prácticos de marketing",
    tips: [
      "Nunca evalúes una campaña solo por ROAS: un 3,0x es muy rentable con 50% de margen, pero da pérdidas con un 25%.",
      "Subir la tasa de conversión (CVR) del 2% al 3% reduce tu CPA un 33% sin aumentar el presupuesto publicitario.",
      "En negocios de suscripción o compra recurrente, compara el CAC contra el LTV y no solo contra el primer pedido.",
    ],
    faqHeading: "Preguntas sobre la calculadora ROAS y ROI",
    faq: [
      { q: "¿Cuál es la diferencia entre ROAS y ROI?", a: "El ROAS mide ingresos frente a inversión (Ingresos ÷ Inversión), mientras que el ROI mide el beneficio neto porcentual tras descontar costes ((Beneficio bruto − Inversión) ÷ Inversión × 100)." },
      { q: "¿Cómo se calcula el ROAS de equilibrio (BEP)?", a: "Dividiendo 100 entre tu margen bruto (%). Con un 50% de margen el equilibrio es 2,00x (200%)." },
      { q: "¿Qué ROAS se considera bueno?", a: "Suele citarse 3x–4x en e-commerce, pero el objetivo correcto depende siempre de tus márgenes y recurrencia." },
    ],
  },
};

export default es;
