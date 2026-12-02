import { EMPTY_SETTINGS, type GlobalSettings } from "@/lib/model/settings";
import type { MediaRef, PageData } from "@/lib/model/types";
import { newBlockId, type ComponentNode } from "@/lib/serialization/page-data";
import type { Appearance, Background, ResponsiveBox } from "@/builder/styles/types";

export const DEMO_SLUG = "bingos-especiales";
export const DEMO_TITLE = "Bingos Especiales";
export const DEMO_DESCRIPTION = "Explora otras maneras de jugar bingo con Magnetic by Geniality, para eventos presenciales y virtuales.";
export const WHATSAPP_URL = "https://wa.me/573017036890";

export type MediaMap = Record<string, MediaRef | null>;

type Props = Record<string, unknown>;
type TextPair = readonly [title: string, text: string];
const orange = "#ff8a00";
const ink = "#231f20";
const pageRoot = { props: { title: DEMO_TITLE, navbar: "global", sidebar: "global", footer: "global" } };
const center = { desktop: { textAlign: "center", align: "center" } } as const;
const n = (type: string, props: Props = {}): ComponentNode => ({ type, props: { id: newBlockId(type), ...props } });
const heading = (text: string, level = "h2", extra: Props = {}) => n("Heading", { text, level, ...extra });
const subtitle = (text: string, extra: Props = {}) => n("Subtitle", { text, ...extra });
const paragraph = (text: string, extra: Props = {}) => n("Paragraph", { text, ...extra });
const rich = (body: string, extra: Props = {}) => n("RichText", { body, ...extra });
const button = (label: string, href: string, variant = "primary", extra: Props = {}) =>
  n("Button", { label, href, variant, newTab: false, icon: "", ...extra });

function section(content: ComponentNode[], extra: Props = {}) {
  return n("Section", { content, contained: true, tag: "section", background: { type: "none" }, ...extra });
}

function column(content: ComponentNode[], layout: ResponsiveBox = {}, appearance: Appearance = {}) {
  return n("Column", { content, layout, appearance });
}

function grid(content: ComponentNode[], layout: ResponsiveBox) {
  return n("Grid", { content, layout });
}

function list(items: string[]) {
  return n("List", { style: "bullet", items: items.map((text) => ({ text })), layout: { desktop: { gap: "3px" } } });
}

function picture(m: MediaMap, id: string, extra: Props = {}) {
  return n("Image", { image: m[id] ?? null, aspectRatio: "auto", fit: "contain", ...extra });
}

function imageBackground(m: MediaMap, id: string, positionY = 50): Background {
  return { type: "image", image: m[id] ?? null, position: { desktop: { x: 50, y: positionY } } };
}

const heroButtonLayout = (desktopAlign: "start" | "center"): ResponsiveBox => ({
  desktop: { width: "220px", height: "52px", align: desktopAlign },
  tablet: { width: "180px", height: "48px", align: "center" },
  mobile: { width: "100%", height: "48px", align: "stretch" },
});

export function demoSettings(m: MediaMap): GlobalSettings {
  const base = EMPTY_SETTINGS;
  return {
    ...base,
    theme: {
      ...base.theme,
      fonts: { primary: "Helvetica Neue", secondary: "Helvetica Neue" },
      colors: {
        primary: orange,
        secondary: "#2b2b2b",
        accent: orange,
        text: ink,
        muted: "#494747",
        background: "#ffffff",
        surface: "#f4f4f4",
        border: "#e9e7e6",
      },
      headings: {
        ...base.theme.headings,
        h1: { size: { desktop: "clamp(74px,13vw,180px)", tablet: "clamp(66px,13vw,135px)", mobile: "clamp(52px,13vw,84px)" }, weight: 800, lineHeight: ".86", letterSpacing: "-.055em" },
        h2: { size: { desktop: "clamp(52px,6vw,84px)", tablet: "clamp(43px,6vw,62px)", mobile: "clamp(35px,8vw,50px)" }, weight: 300, lineHeight: ".96", letterSpacing: "-.035em" },
        h3: { size: { desktop: "clamp(21px,2.15vw,30px)", mobile: "22px" }, weight: 700, lineHeight: "1.12", letterSpacing: "-.025em" },
      },
      body: { size: { desktop: "clamp(16px,1.45vw,20px)", mobile: "16px" }, lineHeight: "1.32", weight: 400 },
      layout: {
        ...base.theme.layout,
        containerMaxWidth: "min(1040px, max(70vw, min(620px, 88vw)))",
        sectionPaddingY: { desktop: "clamp(25px,2.8vw,42px)", mobile: "26px" },
        gutter: { desktop: "5vw", mobile: "6vw" },
        radius: "15px",
        shadow: "0 3px 16px rgba(0,0,0,.23)",
      },
      buttons: {
        ...base.theme.buttons,
        radius: "999px",
        paddingY: "clamp(12px,1.4vw,20px)",
        paddingX: "clamp(20px,3vw,44px)",
        fontSize: "clamp(15px,1.6vw,22px)",
        fontWeight: 700,
        primary: { background: orange, color: "#2b2b2b", border: orange, hoverBackground: "#ffad49", hoverColor: "#231f20" },
      },
    },
    navbar: {
      ...base.navbar,
      enabled: true,
      style: "transparent",
      sticky: false,
      logo: m["logo-magnetic"] ?? null,
      logoText: "magnetic",
      logoHeight: { desktop: "clamp(24px,2.4vw,35px)", mobile: "24px" },
      links: [
        { id: "home", label: "Home", href: "/#inicio", newTab: false, children: [] },
        { id: "bingo", label: "BINGO", href: `/${DEMO_SLUG}`, highlight: true, newTab: false, children: [] },
        { id: "contacto", label: "Contacto", href: "#contacto", newTab: false, children: [] },
      ],
      colors: { background: "#ffffff", text: "#414141", hover: "#9d4700", transparentText: "#333333", active: "#a84c00" },
      paddingY: "clamp(9px,1.1vw,16px)",
      gap: "clamp(18px,3vw,44px)",
      maxWidth: "min(80vw, 1184px)",
      collapseAt: "mobile",
      mobileMenu: "dropdown",
    },
    footer: {
      ...base.footer,
      enabled: true,
      logo: m["logo-mnet"] ?? null,
      partnerLogo: m["logo-geniality"] ?? null,
      about: "By Geniality",
      colors: { background: "#ffffff", text: ink, muted: "#494747", link: ink },
      paddingY: "clamp(18px,2vw,30px)",
      maxWidth: "min(88vw, 1040px)",
      logoHeight: { desktop: "clamp(30px,3.5vw,48px)", mobile: "30px" },
    },
    site: { siteName: "Magnetic", homeSlug: DEMO_SLUG, favicon: m["favicon-magnetic"] ?? null, language: "es" },
  };
}

function bingoVariant(m: MediaMap, title: string, id: string, copy: TextPair[], imageFirst: boolean, anchorId: string) {
  const image = column([picture(m, id, { layout: { desktop: { width: "100%" }, mobile: { maxWidth: "285px", align: "center" } } })],
    { desktop: { width: "41%" }, mobile: { order: 1 } });
  const text = column(copy.flatMap(([label, body]) => [
    heading(label, "h3", { layout: { desktop: { margin: { bottom: "6px" } } } }),
    paragraph(body, { layout: { desktop: { margin: { bottom: "10px" } } } }),
  ]), { desktop: { width: "54%", gap: "13px" } });

  return section([
    heading(title),
    n("Row", {
      content: imageFirst ? [image, text] : [text, image],
      layout: {
        desktop: { wrap: false, alignItems: "center", direction: "row", justify: "space-between", gap: "clamp(22px,5vw,72px)" },
        mobile: { direction: "column", alignItems: "stretch", gap: "14px" },
      },
    }),
  ], { appearance: { anchorId }, layout: { desktop: { gap: "clamp(22px,3.4vw,48px)" } } });
}

const cartones = [
  "Generación de cartones de forma aleatoria automáticamente",
  "Podrás llenar tu cartón de manera virtual",
  "Descarga el cartón si prefieres llenarlo de manera manual",
];

function featureCard(title: string, body: string[]) {
  return column([heading(title, "h3"), ...body.map((text) => paragraph(text))], {
    desktop: { gap: "20px", padding: { top: "clamp(18px,3vw,42px)", right: "clamp(16px,3vw,42px)", bottom: "clamp(18px,3vw,42px)", left: "clamp(16px,3vw,42px)" } },
  }, { background: "#ffffff", shadow: "theme", border: { radius: "24px" } });
}

export function demoPage(m: MediaMap): PageData {
  const advise = `${WHATSAPP_URL}?text=${encodeURIComponent("Hola, me gustaría solicitar asesoría sobre Bingos Especiales.")}`;
  return {
    root: pageRoot,
    content: [
      n("HeroImage", {
        background: imageBackground(m, "hero", 30),
        ariaLabel: "Bingo mnet",
        appearance: { background: "#cccece", anchorId: "inicio" },
        layout: {
          desktop: { minHeight: "clamp(415px,40vw,620px)", padding: { top: "47px" } },
          mobile: { minHeight: "300px", padding: { top: "64px" } },
        },
        contentPosition: { desktop: { h: "center", v: "center", textAlign: "left" } },
        content: [
          n("Row", {
            layout: { desktop: { direction: "row", wrap: false, alignItems: "center", gap: "1vw" }, mobile: { direction: "row", gap: "4px" } },
            content: [
              column([
                heading("Bingo", "h1", { appearance: { color: "#565959" } }),
                picture(m, "logo-mnet", { priority: true, layout: { desktop: { width: "50%" }, mobile: { width: "68%" } } }),
              ], { desktop: { gap: "8px" } }),
              column([picture(m, "balotas", { priority: true })], { desktop: { width: "48%" } }),
            ],
          }),
        ],
      }),
      section([
        heading(DEMO_TITLE, "h2", {
          layout: { desktop: { maxWidth: "8ch", fontSize: "clamp(62px,7.4vw,106px)", lineHeight: ".83" }, mobile: { fontSize: "clamp(48px,12vw,67px)" } },
        }),
        rich("EXPLORA OTRAS MANERAS DE <strong>JUGAR BINGO</strong>", { layout: { desktop: { fontSize: "clamp(16px,1.9vw,25px)" } } }),
        paragraph("¿Cansado de tener el mismo formato de siempre?", { layout: { desktop: { fontSize: "clamp(21px,2.8vw,40px)", lineHeight: "1.16" } } }),
        rich("¡Sorprende a tu público! <strong>MAGNETIC</strong> mejora la experiencia para jugar bingo en cualquier ocasión: eventos virtuales, presenciales.", {
          layout: { desktop: { maxWidth: "36ch", fontSize: "clamp(21px,2.8vw,40px)", lineHeight: "1.16" } },
        }),
        button("¡Conversemos!", "#contacto"),
      ], { layout: { desktop: { gap: "clamp(15px,2vw,29px)", padding: { top: "clamp(36px,4vw,62px)", bottom: "8px" } } } }),

      section([
        n("Container", {
          layout: { desktop: { gap: "20px" } },
          content: [
            heading("Nuevas maneras de jugar"),
            paragraph("¡Revolucionamos la manera de jugar bingo! Aprovecha las diferentes formas de configurarlo que tenemos para ti, para darle a tu público un momento inigualable. ¡No te limites jugando con números al azar! Crea mejores experiencias con imágenes, pistas o preguntas, haciéndolo más llamativo y aportando mayor impacto dentro de tu evento."),
          ],
        }),
        n("Container", {
          layout: { desktop: { width: "100%", maxWidth: "min(85vw, 1280px)", align: "center", margin: { top: "clamp(10px,2.6vw,36px)" } }, mobile: { width: "100%" } },
          content: [grid([
            picture(m, "carton-imagenes"),
            picture(m, "carton-palabras"),
            picture(m, "carton-numeros"),
            picture(m, "carton-mezclado"),
            picture(m, "carton-pistas"),
          ], { desktop: { columns: 5, gap: "8px" }, mobile: { columns: 3, gap: "8px" } })],
        }),
      ], { contained: false, layout: { desktop: { gap: "20px" } } }),

      section([grid([
        column([
          heading("Bingo Presencial", "h2", { layout: { desktop: { maxWidth: "8ch" } } }),
          paragraph("En el desarrollo del bingo presencial te ofrecemos"),
          list([
            "Una experiencia diferente",
            "Proyección del bingo",
            "No necesitará de elementos adicionales como balotera o tablero digital",
            "Cartón físico / Cartón virtual mobile",
            "Validación de ganadores en segundos",
          ]),
        ], { desktop: { gap: "21px" } }),
        column([
          heading("Bingo Virtual", "h2", { layout: { desktop: { maxWidth: "5ch" } } }),
          paragraph("El participante podrá simultáneamente:"),
          list([
            "Participar en el chat del evento",
            "Consultar reglamento – premios",
            "Revisar balotas que hayan salido",
            "Ver transmisión del evento",
            "Completar el cartón",
            "Cantar bingo",
          ]),
        ], { desktop: { gap: "21px" } }),
      ], { desktop: { columns: 2, gap: "clamp(28px,5.5vw,80px)" }, mobile: { columns: 1, gap: "32px" } })]),

      section([
        heading("Maneras de jugar"),
        paragraph("¿Por qué conformarse con una sola modalidad cuando puedes tenerlo todo? Nuestros bingos mixtos te ofrecen una mezcla irresistible de números, palabras e imágenes, ¡una experiencia única y adictiva!"),
        button("Conoce cómo funciona", "#bingo-con-imagenes"),
      ]),

      bingoVariant(m, "Bingo con imágenes", "detalle-imagenes", [
        ["Sorprende a tu público", "Revive la experiencia de jugar una lotería a través de la plataforma, con imágenes completamente personalizadas para darle un toque exclusivo a tu empresa o evento."],
        ["Juega con las imágenes", "Puedes aprovechar para jugar con tus patrocinadores, imagen corporativa, fotos de tus asistentes. En fin, son muchas las posibilidades para que puedas sacarle el jugo a este tipo de BINGO."],
        ["Configúralo de manera sencilla", "Solo debes cargar tus imágenes, seleccionar este tipo de BINGO y es todo. Ya tus asistentes podrán jugar."],
      ], true, "bingo-con-imagenes"),

      bingoVariant(m, "Bingo con pistas", "detalle-pistas", [
        ["Prueba los conocimientos de tus asistentes", "Pon a prueba tu conocimiento y completa el bingo con las preguntas que se hagan desde el host."],
        ["Dos actividades en una", "Haz mucho más entretenida la actividad. Esta opción de BINGO permite que tus asistentes jueguen cultura general, mientras que al mismo tiempo participan en el BINGO."],
        ["Tus asistentes conectados en todo momento", "Este tipo de BINGO permite que tus asistentes no se desconecten del evento. Se requiere una máxima concentración para ir llenando el cartón con la respuesta correcta de cada pregunta. Un descuido puede hacer que pierdas la oportunidad de ganar."],
      ], false, "bingo-con-pistas"),

      bingoVariant(m, "Bingo con números", "detalle-numeros", [
        ["Bingo Tradicional", "El bingo más conocido y jugado viene listo para jugar, con balotera digital que facilita el juego y evita engorrosas preparaciones."],
        ["Bingo con números / rompe las reglas", "Más allá del bingo tradicional puedes jugar bingos con diferentes cantidades de balotas, diferentes números y diferentes reglas para variar la dificultad o el tiempo de duración del bingo, o según tu estrategia comercial, educativa o de diversión."],
        ["Configura el cartón", "Puedes jugar con las columnas y filas para generar cartones. De esta manera ofrecerás un bingo diferente y acorde a tus necesidades."],
      ], true, "bingo-con-numeros"),

      bingoVariant(m, "Mezclado", "detalle-mezclado", [
        ["Números, palabras e imágenes", "¿Quieres algo más llamativo? Pues esta opción te permite mezclar todas nuestras modalidades para hacer un bingo totalmente innovador para tus eventos."],
        ["Sorprende a tus participantes", "Con cartones y balotas que mezclan preguntas, imágenes y números. Vive una experiencia diferente jugando BINGO."],
        ["Conecta con tus participantes", "Configura el bingo con preguntas para tus asistentes, divierte a tus asistentes con imágenes. Brinda una experiencia completa con cartones, transmisión, chat y juegos en una sola actividad."],
      ], false, "mezclado"),

      section([n("Row", {
        layout: { desktop: { direction: "row", justify: "center", alignItems: "start", wrap: false, gap: "clamp(22px,3.8vw,54px)" }, mobile: { direction: "column", gap: "13px" } },
        content: [
          picture(m, "logo-magnetic-white", { layout: { desktop: { width: "23%", maxWidth: "220px" }, mobile: { width: "115px" } } }),
          heading("Presentes en todos los momentos", "h2", { layout: { desktop: { maxWidth: "11ch" }, mobile: { maxWidth: "100%" } }, appearance: { color: "#ffffff", fontWeight: "800" } }),
        ],
      })], {
        background: { ...imageBackground(m, "momentos", 44), overlay: { enabled: true, color: "#242424", opacity: .64 } },
        appearance: { background: "#2b2b2b" },
        layout: { desktop: { padding: { top: "clamp(52px,8vw,118px)", bottom: "clamp(52px,8vw,118px)" } }, mobile: { padding: { top: "44px", bottom: "44px" } } },
      }),

      section([grid([
        featureCard("Cartones", cartones),
        featureCard("Balotera", [
          "De manera aleatoria se mostrarán las balotas, con el fin de garantizar transparencia y agilidad",
          "Tenemos una sección que permite ver el conteo de las balotas que han salido",
        ]),
        featureCard("Cartones", cartones),
      ], { desktop: { columns: 3, gap: "clamp(16px,2.8vw,40px)" }, mobile: { columns: 1, gap: "16px" } })], {
        layout: { desktop: { padding: { top: "clamp(30px,4vw,58px)" } } },
      }),

      section([
        heading("Servicios Adicionales"),
        grid([
          ["escenarios", "Escenarios", "Disponemos de diferentes estudios de grabación para la producción del evento"],
          ["animacion", "Animación", "Contamos con un amplio catálogo de presentadores con mucha trayectoria y experiencia en el desarrollo de bingos"],
          ["produccion", "Producción", "Los mejores profesionales acompañando el desarrollo del evento. Contamos con productores y equipo de soporte tecnológico"],
        ].map(([id, title, body]) => column([
          picture(m, id, { aspectRatio: "4/3", fit: "cover", radius: "15px" }),
          heading(title, "h3"),
          paragraph(body),
        ], { desktop: { gap: "clamp(12px,2vw,27px)" } })), {
          desktop: { columns: 3, gap: "clamp(15px,2.8vw,40px)" },
          mobile: { columns: 1, gap: "29px" },
        }),
      ], { layout: { desktop: { padding: { bottom: "clamp(45px,6.5vw,96px)" } } } }),

      section([
        rich("<h2>¡Permítenos transformar la manera de realizar <strong>BINGOS</strong> en tu empresa!</h2>", {
          layout: { desktop: { ...center.desktop, maxWidth: "820px" } },
        }),
        n("Row", {
          content: [
            button("SOLICITAR ASESORÍA", advise, "primary", { newTab: true }),
            button("Whatsapp: +57 3017036890", WHATSAPP_URL, "primary", { newTab: true }),
          ],
          layout: { desktop: { direction: "row", wrap: true, justify: "center", alignItems: "center", gap: "16px" }, mobile: { direction: "column" } },
        }),
      ], {
        background: { type: "color", color: "#cccece" },
        appearance: { anchorId: "contacto", border: { width: "0 0 7px", color: "#231f20" } },
        layout: { desktop: { gap: "4px", padding: { top: "clamp(28px,3.5vw,52px)", bottom: "clamp(29px,3.7vw,54px)" } } },
      }),
    ],
  };
}


// ---------- Plantillas base ----------
const placeholderHero = (title: string, sub: string, m: MediaMap, imageId: string) =>
  n("HeroImage", {
    background: { type: "image", image: m[imageId] ?? null, overlay: { enabled: true, color: "#000000", opacity: 0.5 } },
    contentPosition: { desktop: { h: "start", v: "center", maxWidth: "640px", textAlign: "left" }, mobile: { h: "center", textAlign: "center" } },
    layout: { desktop: { minHeight: "620px" }, mobile: { minHeight: "480px" } },
    appearance: { color: "#ffffff" },
    content: [
      heading(title, "h1", { appearance: { color: "#ffffff" } }),
      paragraph(sub, { appearance: { color: "rgba(255,255,255,.88)" } }),
      n("Row", {
        layout: { desktop: { gap: "12px", direction: "row", wrap: true }, mobile: { direction: "column" } },
        appearance: {},
        content: [button("Acción principal", "#", "primary", { layout: heroButtonLayout("start") }), button("Acción secundaria", "#", "outline", { layout: heroButtonLayout("start"), appearance: {} })],
      }),
    ],
  });

const cards = (titles: string[], icons: string[]) =>
  n("Cards", {
    media: "icon",
    items: titles.map((t, i) => ({ icon: icons[i % icons.length], title: t, text: "Describe este punto en una o dos frases.", linkLabel: "", href: "" })),
    layout: { desktop: { columns: 3, gap: "24px" }, tablet: { columns: 2 }, mobile: { columns: 1 } },
    appearance: {},
  });

export function templates(m: MediaMap): { id: string; name: string; category: string; description: string; data: PageData }[] {
  const root = { props: { title: "", navbar: "global", sidebar: "global", footer: "global" } as Props };
  return [
    {
      id: "tpl-corporativa",
      name: "Corporativa",
      category: "corporativa",
      description: "Hero, servicios, sobre nosotros, cifras, testimonios y contacto.",
      data: {
        root,
        content: [
          placeholderHero("Soluciones para tu organización", "Presenta tu propuesta de valor en una frase clara.", m, "momentos"),
          section([subtitle("Servicios", { layout: center }), heading("Lo que hacemos", "h2", { layout: center }), cards(["Consultoría", "Implementación", "Soporte"], ["briefcase", "settings", "shield"])]),
          section([n("Stats", { items: [{ value: "15", label: "años" }, { value: "300+", label: "clientes" }, { value: "98%", label: "satisfacción" }], layout: { desktop: { columns: 3 }, mobile: { columns: 1 } }, appearance: {} })], { background: { type: "color", color: "#f4f8fb" } }),
          section([heading("Lo que dicen nuestros clientes", "h2", { layout: center }), n("Testimonials", { items: [{ quote: "Un equipo comprometido con resultados.", name: "Nombre Apellido", role: "Cargo, Empresa", avatar: null, rating: 5 }, { quote: "Excelente acompañamiento en todo el proceso.", name: "Nombre Apellido", role: "Cargo, Empresa", avatar: m["demo-avatar-2"] ?? null, rating: 5 }], layout: { desktop: { columns: 2 }, mobile: { columns: 1 } }, appearance: {} })]),
          section([n("CTA", { background: { type: "color", color: "#0b3c5d" }, title: "Hablemos de tu proyecto", text: "Te respondemos en menos de 24 horas.", buttons: [{ label: "Contactar", href: "#", variant: "primary" }], align: "center", layout: {}, appearance: {} })]),
        ],
      },
    },
    {
      id: "tpl-producto",
      name: "Producto",
      category: "producto",
      description: "Lanzamiento de producto con beneficios, galería, FAQ y CTA.",
      data: {
        root,
        content: [
          placeholderHero("Tu producto, en una frase", "Explica el problema que resuelve y para quién.", m, "carton-palabras"),
          section([heading("Características principales", "h2", { layout: center }), cards(["Rápido", "Seguro", "Fácil de usar"], ["zap", "lock", "thumbs-up"])]),
          section([heading("Galería", "h2", { layout: center }), n("Gallery", { images: ["escenarios", "animacion", "produccion"].map((id) => ({ image: m[id] ?? null, caption: "" })), aspect: "4/3", lightbox: true, layout: { desktop: { columns: 3 }, tablet: { columns: 2 }, mobile: { columns: 1 } }, appearance: {} })]),
          section([heading("Preguntas frecuentes", "h2", { layout: center }), n("FAQ", { items: [{ question: "¿Cómo funciona?", answer: "Explica el funcionamiento." }, { question: "¿Cuánto cuesta?", answer: "Indica precios o planes." }], openFirst: true, layout: { desktop: { maxWidth: "800px", align: "center" } }, appearance: {} })]),
          section([n("CTA", { background: { type: "gradient", gradient: "linear-gradient(135deg,#0d9488,#0b3c5d)" }, title: "Pruébalo hoy", text: "Sin compromiso.", buttons: [{ label: "Comprar", href: "#", variant: "primary" }], align: "center", layout: {}, appearance: {} })]),
        ],
      },
    },
    {
      id: "tpl-curso",
      name: "Curso",
      category: "curso",
      description: "Curso u online: temario, docentes, testimonios e inscripción.",
      data: {
        root,
        content: [
          placeholderHero("Nombre del curso", "Aprende X en Y semanas con proyectos reales.", m, "carton-mezclado"),
          section([
            n("Row", {
              layout: { desktop: { gap: "48px", direction: "row", alignItems: "center" }, mobile: { direction: "column" } },
              appearance: {},
              content: [
                n("Column", { layout: { desktop: { width: "55%" } }, appearance: {}, content: [heading("Qué aprenderás", "h2"), n("List", { style: "icon", icon: "check", iconColor: "", items: [{ text: "Módulo 1" }, { text: "Módulo 2" }, { text: "Módulo 3" }, { text: "Proyecto final" }], layout: {}, appearance: {} })] }),
                n("Column", { layout: { desktop: { width: "45%" } }, appearance: {}, content: [n("Image", { image: m["escenarios"] ?? null, alt: "", aspectRatio: "4/3", fit: "cover", radius: "16px", layout: {}, appearance: {} })] }),
              ],
            }),
          ]),
          section([heading("Testimonios", "h2", { layout: center }), n("Testimonials", { items: [{ quote: "Aprendí muchísimo.", name: "Estudiante", role: "Cohorte 2026", avatar: null, rating: 5 }], layout: { desktop: { columns: 1, maxWidth: "640px", align: "center" } }, appearance: {} })]),
          section([heading("Inscripción", "h2", { layout: center }), n("Form", { formId: "curso", fields: [{ label: "Nombre", name: "nombre", type: "text", required: true }, { label: "Correo", name: "email", type: "email", required: true }], submitLabel: "Inscribirme", successMessage: "¡Gracias!", buttonVariant: "primary", layout: { desktop: { maxWidth: "520px", align: "center" } }, appearance: {} })]),
        ],
      },
    },
    {
      id: "tpl-evento",
      name: "Evento",
      category: "evento",
      description: "Evento: hero con video, agenda, ponentes, galería y registro.",
      data: {
        root,
        content: [
          n("HeroVideo", {
            background: { type: "video", video: { source: "storage", media: null }, poster: m["hero"] ?? null, overlay: { enabled: true, color: "#000000", opacity: 0.55 } },
            contentPosition: { desktop: { h: "center", v: "center", maxWidth: "760px", textAlign: "center" } },
            layout: { desktop: { minHeight: "700px" }, mobile: { minHeight: "520px" } },
            appearance: { color: "#ffffff" },
            content: [subtitle("Fecha · Ciudad", { appearance: { color: "#5eead4" } }), heading("Nombre del evento", "h1", { appearance: { color: "#ffffff" } }), button("Regístrate", "#registro", "primary", { layout: heroButtonLayout("center") })],
          }),
          section([heading("Agenda", "h2", { layout: center }), cards(["Día 1 · Apertura", "Día 2 · Talleres", "Día 3 · Clausura"], ["calendar", "mic", "trophy"])]),
          section([heading("Galería", "h2", { layout: center }), n("Carousel", { slides: ["escenarios", "animacion", "produccion"].map((id) => ({ image: m[id] ?? null, title: "", text: "", buttonLabel: "", buttonHref: "" })), autoplay: true, interval: 5000, showArrows: true, showDots: true, ariaLabel: "Galería del evento", layout: { desktop: { height: "520px" }, mobile: { height: "320px" } }, appearance: {} })]),
          section([heading("Registro", "h2", { layout: center }), n("Form", { formId: "registro", fields: [{ label: "Nombre", name: "nombre", type: "text", required: true }, { label: "Correo", name: "email", type: "email", required: true }], submitLabel: "Registrarme", successMessage: "¡Registro recibido!", buttonVariant: "primary", layout: { desktop: { maxWidth: "520px", align: "center" } }, appearance: {} })], { appearance: { anchorId: "registro" } }),
        ],
      },
    },
  ];
}
