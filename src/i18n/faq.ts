import type { Locale } from "./config";

export interface FaqCategory {
  title: string;
  items: { q: string; a: string }[];
}

export interface FaqPageData {
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaBtn: string;
  categories: FaqCategory[];
}

export const faqPages: Record<Locale, FaqPageData> = {
  en: {
    title: "SEO & Marketing Q&A",
    metaTitle: "SEO & Marketing Q&A — Frequently Asked Questions",
    description: "Practical answers on JSON-LD schema markup, Google SERP pixel limits, UTM tracking, llms.txt for AI search, robots.txt, and ROAS calculation.",
    intro: "Quick, practical answers to the most common technical SEO, structured data, campaign tracking, and privacy questions.",
    ctaTitle: "Ready to put this into practice?",
    ctaDesc: "All 8 core tools run 100% in your browser with sample data and one-click export.",
    ctaBtn: "Open all SEO tools",
    categories: [
      {
        title: "General & Privacy",
        items: [
          { q: "Is SEO Toolkit Hub completely free to use?", a: "Yes. Every generator, previewer, and calculator is free with no sign-up or usage limits. The site is funded by ads and optional affiliate recommendations." },
          { q: "Does any of my data get uploaded to a server?", a: "No. All computations run 100% locally inside your browser. Recent history is stored only in your browser's localStorage and can be cleared anytime." },
          { q: "Why is generated code always in English even when I switch languages?", a: "Technical standards such as schema.org JSON-LD properties, UTM keys, robots.txt directives, and llms.txt syntax are international English specifications. Only the UI and guides are localized." },
        ],
      },
      {
        title: "Structured Data & SERP Optimization",
        items: [
          { q: "Does adding JSON-LD schema directly boost Google rankings?", a: "Structured data is not a direct ranking factor, but it unlocks rich results (stars, prices, FAQs, breadcrumbs) that improve visibility and click-through rate (CTR)." },
          { q: "Why does Google truncate my title even under 60 characters?", a: "Google truncates titles and meta descriptions by rendered pixel width (around 600px on desktop), not character count. Wide characters like W, M, or CJK glyphs take more pixels." },
          { q: "How do I keep my social share thumbnails from getting cropped?", a: "Use a 1200×630px (1.91:1) image in og:image with an absolute HTTPS URL, and place key text or logos near the center safe zone." },
        ],
      },
      {
        title: "Technical SEO & AI Search (GEO)",
        items: [
          { q: "What is llms.txt and how does it differ from robots.txt?", a: "robots.txt controls crawler permissions (Allow/Disallow), while llms.txt is a curated Markdown index at /llms.txt that helps AI engines like ChatGPT, Perplexity, and Claude read your best pages accurately." },
          { q: "If I block GPTBot in robots.txt, will it hurt my Google Search rankings?", a: "No. Googlebot and GPTBot are independent crawlers. You can block AI training scrapers while keeping Googlebot, OAI-SearchBot, and PerplexityBot allowed." },
          { q: "Does robots.txt remove a page from Google Search?", a: "No. robots.txt only stops crawling. To prevent a URL from appearing in search results, use a noindex meta tag or X-Robots-Tag header." },
        ],
      },
      {
        title: "UTM Tracking, Keywords & ROAS",
        items: [
          { q: "Should I put UTM parameters on internal links inside my website?", a: "Never. Adding UTM tags to internal links overwrites the visitor's original acquisition source and breaks session attribution in GA4." },
          { q: "What is the difference between ROAS and ROI?", a: "ROAS measures gross revenue per ad dollar (Revenue ÷ Ad Spend), while ROI measures net profit percentage after subtracting product costs and ad spend." },
          { q: "How do I calculate Break-Even ROAS?", a: "Divide 100 by your gross profit margin (%). For example, if your profit margin is 40%, your Break-Even ROAS is 2.50x (250%)." },
        ],
      },
    ],
  },
  ko: {
    title: "SEO & 마케팅 실무 Q&A",
    metaTitle: "SEO & 마케팅 자주 묻는 질문(Q&A) — 테크니컬 SEO 가이드",
    description: "JSON-LD 스키마, 구글 SERP 픽셀 기준, UTM 트래킹, AI 검색 llms.txt, robots.txt, ROAS 손익분기점 계산까지 실무 핵심 질문과 답변을 모았습니다.",
    intro: "테크니컬 SEO, 구조화 데이터, 캠페인 트래킹, AI 검색 최적화(GEO)에 대해 실무에서 가장 자주 묻는 질문과 답변을 정리했습니다.",
    ctaTitle: "지금 바로 도구로 적용해 보세요",
    ctaDesc: "8가지 핵심 SEO·마케팅 도구가 가입 없이 브라우저에서 100% 무료로 작동합니다.",
    ctaBtn: "전체 SEO 도구 보기",
    categories: [
      {
        title: "서비스 이용 & 보안",
        items: [
          { q: "SEO Toolkit Hub는 정말 무료인가요?", a: "네. 모든 생성기, 미리보기, 계산기는 회원가입이나 횟수 제한 없이 무료로 이용할 수 있습니다. 광고와 선택적 제휴 추천으로 운영됩니다." },
          { q: "입력한 데이터가 외부 서버로 전송되나요?", a: "아니요. 모든 연산은 사용자 브라우저 내부에서 100% 클라이언트 사이드로 처리됩니다. 최근 기록도 브라우저 localStorage에만 저장되며 언제든 삭제할 수 있습니다." },
          { q: "언어를 한국어로 바꿔도 생성 코드는 왜 영문인가요?", a: "JSON-LD 스키마 속성, UTM 파라미터, robots.txt 지시어, llms.txt 포맷은 국제 표준 영문 규격이기 때문입니다. UI와 실무 가이드만 선택한 언어로 번역됩니다." },
        ],
      },
      {
        title: "구조화 데이터 & SERP·OG 최적화",
        items: [
          { q: "JSON-LD 스키마를 넣으면 구글 검색 순위가 바로 오르나요?", a: "직접적인 순위 요소는 아니지만, 별점·가격·FAQ·브레드크럼 같은 리치 결과가 노출되어 시각적 주목도와 클릭률(CTR)을 크게 높여 줍니다." },
          { q: "제목이 35자 이하인데도 구글에서 잘리는 이유는 무엇인가요?", a: "구글은 글자 수가 아니라 실제 화면에 그려지는 픽셀(px) 너비(데스크톱 약 600px)로 제목을 자릅니다. 한글 전각 문자나 영문 대문자는 픽셀을 더 많이 차지합니다." },
          { q: "카카오톡이나 X(트위터) 공유 썸네일이 깨지거나 잘리지 않게 하려면?", a: "og:image에 https://로 시작하는 1200×630px(1.91:1) 이미지를 지정하고, 핵심 텍스트나 로고는 이미지 중앙 안전 영역 안에 배치하세요." },
        ],
      },
      {
        title: "테크니컬 SEO & AI 검색 최적화(GEO)",
        items: [
          { q: "llms.txt와 robots.txt의 차이는 무엇인가요?", a: "robots.txt는 봇의 크롤링 허용/차단 권한을 제어하고, llms.txt는 ChatGPT·Perplexity·Claude 같은 AI 검색엔진이 사이트의 핵심 문서를 쉽게 읽도록 안내하는 마크다운 인덱스입니다." },
          { q: "robots.txt에서 GPTBot을 차단하면 구글 검색 노출에 불이익이 있나요?", a: "아니요. Googlebot과 GPTBot은 완전히 별개입니다. AI 학습 크롤러만 차단하고 Googlebot이나 AI 검색 인용 봇(OAI-SearchBot, PerplexityBot)은 허용할 수 있습니다." },
          { q: "robots.txt로 막으면 구글 검색 결과에서 바로 사라지나요?", a: "아닙니다. robots.txt는 크롤링만 막을 뿐 색인 제외를 보장하지 않습니다. 검색 결과에서 완전히 숨기려면 페이지에 noindex 메타 태그를 적용해야 합니다." },
        ],
      },
      {
        title: "UTM 트래킹 · 키워드 · ROAS 계산",
        items: [
          { q: "내 웹사이트 내부 메뉴나 배너에도 UTM을 붙여도 되나요?", a: "절대 안 됩니다. 내부 링크에 UTM을 달면 기존 외부 유입 세션 정보가 덮어씌워져 GA4 전환 데이터가 왜곡됩니다." },
          { q: "ROAS와 ROI의 차이는 무엇인가요?", a: "ROAS는 광고비 대비 총매출 비율(매출÷광고비)이고, ROI는 상품 원가와 광고비를 모두 제외한 순이익 기준 수익률((매출총이익−광고비)÷광고비×100)입니다." },
          { q: "손익분기 ROAS(BEP)는 어떻게 계산하나요?", a: "100을 매출총이익률(마진 %)로 나누면 됩니다. 예를 들어 마진율이 40%라면 ROAS 2.50x(250%)가 손익분기점입니다." },
        ],
      },
    ],
  },
  ja: {
    title: "SEO＆マーケティング Q&A",
    metaTitle: "SEO＆マーケティング よくある質問（Q&A）",
    description: "JSON-LDスキーマ、Google SERPピクセル幅、UTM計測、AI検索向けllms.txt、robots.txt、ROAS損益分岐点の疑問に実務目線で回答します。",
    intro: "テクニカルSEO、構造化データ、広告計測、AI検索最適化（GEO）についてよく寄せられる質問をまとめました。",
    ctaTitle: "今すぐツールで試してみましょう",
    ctaDesc: "8つのコアツールはすべて登録不要・ブラウザ完結で無料利用できます。",
    ctaBtn: "すべてのSEOツールを見る",
    categories: [
      {
        title: "全般・プライバシー",
        items: [
          { q: "SEO Toolkit Hubは本当に無料ですか？", a: "はい。すべてのジェネレーター、プレビュー、計算機は登録不要・回数無制限で無料です。広告と任意のアフィリエイト紹介で運営しています。" },
          { q: "入力したデータがサーバーに送信されますか？", a: "いいえ。すべての処理はブラウザ内で100%ローカル実行されます。履歴もブラウザのlocalStorageにのみ保存されます。" },
          { q: "日本語に切り替えても生成コードが英語なのはなぜ？", a: "schema.org属性、UTMパラメータ、robots.txt、llms.txtは国際標準の英語仕様であるためです。UIとガイドのみ多言語化しています。" },
        ],
      },
      {
        title: "構造化データ・SERP・OG最適化",
        items: [
          { q: "JSON-LDを入れると検索順位は直接上がりますか？", a: "直接のランキング要因ではありませんが、星評価・価格・FAQなどのリッチリザルトによりCTRと視認性が大きく向上します。" },
          { q: "文字数が短いのにGoogleでタイトルが切れる理由は？", a: "Googleは文字数ではなく描画ピクセル幅（PC約600px）で省略するためです。全角文字や英大文字はより多くのピクセルを使います。" },
          { q: "SNSシェア時のサムネイル切れを防ぐコツは？", a: "og:imageにhttps://の絶対URLで1200×630px（1.91:1）の画像を指定し、重要な文字は中央に配置してください。" },
        ],
      },
      {
        title: "テクニカルSEO・AI検索（GEO）",
        items: [
          { q: "llms.txtとrobots.txtの違いは？", a: "robots.txtはクローラーのアクセス制御、llms.txtはChatGPTやPerplexityなどのAIに重要ページを案内するMarkdown索引です。" },
          { q: "GPTBotをブロックするとGoogle検索順位に影響しますか？", a: "いいえ。GooglebotとGPTBotは別個のクローラーなのでGoogle検索には影響しません。" },
          { q: "robots.txtでブロックすれば検索結果から消えますか？", a: "いいえ、クロール制限のみです。検索結果から確実に除外するにはnoindexメタタグを使用してください。" },
        ],
      },
      {
        title: "UTM計測・キーワード・ROAS",
        items: [
          { q: "自社サイト内の内部リンクにUTMを付けてもよいですか？", a: "避けてください。元の流入セッションが上書きされ、GA4の計測データが壊れてしまいます。" },
          { q: "ROASとROIの違いは何ですか？", a: "ROASは広告費に対する売上の倍率、ROIは原価と広告費を差し引いた純利益ベースの投資収益率です。" },
          { q: "損益分岐ROAS（BEP）の計算式は？", a: "「100 ÷ 粗利率（％）」です。粗利率40%なら2.50x（250%）が損益分岐点になります。" },
        ],
      },
    ],
  },
  es: {
    title: "Preguntas y Respuestas de SEO y Marketing",
    metaTitle: "Q&A de SEO y Marketing — Preguntas frecuentes",
    description: "Respuestas prácticas sobre schema JSON-LD, límites de píxeles en SERP, seguimiento UTM, llms.txt para IA, robots.txt y cálculo de ROAS.",
    intro: "Respuestas directas a las dudas más habituales sobre SEO técnico, datos estructurados, medición de campañas y privacidad.",
    ctaTitle: "¿Listo para aplicarlo en tu sitio?",
    ctaDesc: "Las 8 herramientas principales funcionan 100 % en tu navegador, gratis y sin registro.",
    ctaBtn: "Ver todas las herramientas SEO",
    categories: [
      {
        title: "General y Privacidad",
        items: [
          { q: "¿SEO Toolkit Hub es completamente gratis?", a: "Sí. Todos los generadores, vistas previas y calculadoras son gratuitos, sin registro ni límites de uso." },
          { q: "¿Se envían mis datos a algún servidor?", a: "No. Todo se calcula localmente en tu navegador y el historial solo se guarda en tu propio localStorage." },
          { q: "¿Por qué el código generado sigue en inglés al cambiar de idioma?", a: "Porque las propiedades de schema.org, parámetros UTM, robots.txt y llms.txt siguen estándares internacionales en inglés." },
        ],
      },
      {
        title: "Datos Estructurados, SERP y OG",
        items: [
          { q: "¿Añadir JSON-LD mejora directamente el ranking?", a: "No es un factor de ranking directo, pero habilita resultados enriquecidos que elevan el CTR orgánico." },
          { q: "¿Por qué Google corta mi título con menos de 60 caracteres?", a: "Google recorta por ancho real en píxeles (~600px en escritorio), no por número exacto de caracteres." },
          { q: "¿Cómo evitar que se recorten las miniaturas en redes sociales?", a: "Usa imágenes 1200×630px (1.91:1) con URL HTTPS absoluta en og:image y centra los elementos clave." },
        ],
      },
      {
        title: "SEO Técnico y Búsqueda IA (GEO)",
        items: [
          { q: "¿Qué diferencia hay entre llms.txt y robots.txt?", a: "robots.txt controla permisos de rastreo, mientras llms.txt es un índice en Markdown que guía a modelos como ChatGPT, Perplexity y Claude." },
          { q: "¿Bloquear GPTBot afecta a Google Search?", a: "No. Googlebot y GPTBot son independientes; bloquear rastreadores de entrenamiento IA no perjudica tu SEO en Google." },
          { q: "¿robots.txt elimina una URL de Google?", a: "No, solo bloquea el rastreo. Para desindexar una página debes usar la metaetiqueta noindex." },
        ],
      },
      {
        title: "UTM, Keywords y ROAS",
        items: [
          { q: "¿Debo usar parámetros UTM en enlaces internos?", a: "Nunca. Sobreescriben la fuente original de adquisición y distorsionan los informes de GA4." },
          { q: "¿Cuál es la diferencia entre ROAS y ROI?", a: "El ROAS mide ingresos brutos frente a inversión publicitaria; el ROI mide el beneficio neto porcentual tras descontar costes." },
          { q: "¿Cómo se calcula el ROAS de equilibrio (BEP)?", a: "Divide 100 entre tu margen bruto (%). Con un 40% de margen, el punto de equilibrio es 2,50x (250%)." },
        ],
      },
    ],
  },
};
