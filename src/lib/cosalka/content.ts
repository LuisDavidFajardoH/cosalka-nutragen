import type { StageName } from "@/lib/scroll-engine";

/* ────────────────────────────────────────────────────────────────────────
   Cosalka · Nutragen — REAL client content.
   Sources (client Drive folder "Nutragen logo y productos"):
   · COLSALKA NUTRAGEN etiquetas pdf  → claims, 500 ml, anti-picor,
     ingredientes (Neem, Cola de Caballo, Ortiga, Verbena, Hialurónico),
     "Hecho en México", "No probado en animales", Cosalka International.
   · ebook_psoriasis_nutragen_final.pdf → ciencia real (IL-17, TNF-α,
     NF-kB, intestino permeable, Candida, sal marina 84 minerales,
     protocolo maestro 30 días, 4 pilares de hábitos).
   · nutragen.mx (sitio del cliente) → estructura narrativa y promesas
     ("Paquete Doble Acción", "Personas reales. Fechas reales.",
     "Te acompañamos 30 días", "México, Estados Unidos y toda LATAM").
   ──────────────────────────────────────────────────────────────────────── */

/* ── Navigation — every section is a REAL route (Amazon-style) ─────── */
export const NAV_LINKS: Array<{ label: string; href: string }> = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Tienda", href: "/tienda" },
  { label: "FAQ", href: "/faq" },
  { label: "Contacto", href: "/contacto" },
];

/* ── Hero hook (mirror of nutragen.mx's opening question) ───────────── */
export const HERO = {
  kicker: "Tecnología Nutragenética · Hecho en México",
  sub: "Parches temporales, no — barrera y fortaleza. Nutragenética de vanguardia.",
};

/* ── Preview value strip — the essence, zero prices ─────────────────── */
export const VERDAD = {
  kicker: "01 — Lo esencial",
  line: "Nutrición pura para tu estrato córneo — no un apagafuegos químico.",
  chips: ["Sin esteroides", "Sin cortisona", "Sin efecto rebote"],
};

/* ── 02 · Doble acción — paso 1 + paso 2 (etiquetas reales) ─────────── */
export const RUTINA = {
  kicker: "02 — Doble acción",
  steps: [
    {
      n: "Paso 1",
      title: "Treatment · Anti-picor",
      body: "Crema orgánica que ayuda a eliminar escamas y reducir rojeces.",
      img: "/images/client/producto-paso1.jpg",
      slug: "paso-1-treatment",
    },
    {
      n: "Paso 2",
      title: "Moisturizer · Calma",
      body: "Hidratación profunda que alivia la comezón y la tirantez.",
      img: "/images/client/producto-paso2.jpg",
      slug: "paso-2-moisturizer",
    },
  ],
  meta: "Paso 1 + Paso 2 · 500 ml cada uno · garantía de 30 días",
};

/* ── 3D Hotspots (anchored to the bottle in the actúa stage) ────────── */
export interface HotspotDef {
  id: string;
  title: string;
  body: string;
  stat: string;
  statLabel: string;
  /** local position relative to the bottle group */
  position: [number, number, number];
  /** which side the info card opens toward (screen space) */
  side: "left" | "right";
}

export const HOTSPOTS: HotspotDef[] = [
  {
    id: "sellado",
    title: "Complejo botánico Neem + Ortiga",
    body: "El Neem purifica y la Ortiga calma la picazón desde la primera aplicación.",
    stat: "Anti-Picor",
    statLabel: "Acción clínica",
    position: [0.0, 1.32, 0],
    side: "right",
  },
  {
    id: "nanoparticulas",
    title: "Cola de Caballo + Ácido hialurónico",
    body: "Silicio orgánico que repara la matriz de colágeno e hidrata en profundidad.",
    stat: "500 ml",
    statLabel: "Formato clínico",
    position: [-0.68, -0.1, 0.3],
    side: "right",
  },
  {
    id: "pureza",
    title: "Fórmula orgánica certificada",
    body: "Sin corticoides ni esteroides. Vegana y no testeada en animales.",
    stat: "100%",
    statLabel: "Origen botánico",
    position: [0.52, -0.95, 0.26],
    side: "left",
  },
];

/* ── 04 · Origen — la historia (padre e hijo) ───────────────────────── */
export const ORIGEN = {
  kicker: "04 — Origen",
  line: "Padre e hijo. Doce años de investigación botánica. Hoy: la fórmula Nutragen de Cosalka.",
  timeline: [
    { year: "Día 0", label: "Un diagnóstico decía “un par de meses”." },
    { year: "12 años", label: "Investigación en plantas medicinales." },
    { year: "Hoy", label: "Nutragen — Cosalka. Piel que vuelve a sentirse piel." },
  ],
};

/* ── 05 · Qué es / qué no es (claims reales de etiqueta) ────────────── */
export const ESNO = {
  kicker: "05 — Honestidad clínica",
  es: [
    "Cosmético tópico de uso diario",
    "Con Neem, Cola de Caballo, Ortiga y Verbena",
    "Ácido hialurónico + manteca de karité",
    "No probado en animales",
    "Hecho en México por Cosalka International",
  ],
  noEs: [
    "No es un medicamento",
    "No sustituye a tu dermatólogo",
    "Sin corticoides ni esteroides",
    "Sin promesas de milagros",
    "Sin dependencia ni efecto rebote",
  ],
};

/* ── 06 · Cuatro hábitos (protocolo real del ebook "Domina la
        Psoriasis" — capítulos 2, 3 y 4 + protocolo maestro) ─────────── */
export const HABITOS = [
  {
    id: "agua",
    title: "Agua viva con sal marina",
    body: "Una pizca de sal marina virgen: 84 minerales que reactivan la hidratación celular.",
  },
  {
    id: "sol",
    title: "Jugos verdes al extractor",
    body: "Pepino, apio, espinaca y limón: magnesio líquido que apaga el sistema nervioso.",
  },
  {
    id: "roce",
    title: "Sudar y mover la linfa",
    body: "30 minutos de caminata o ejercicio: abrir poros, expulsar ácidos y frenar el cortisol.",
  },
  {
    id: "constancia",
    title: "Eje emocional en calma",
    body: "Lo que la boca calla, la piel lo grita. Respira 4 segundos, exhala 8. Todos los días.",
  },
];

/* ── 07 · Voces — testimonios reales + media real del cliente ───────── */
export const VOCES = {
  kicker: "07 — Personas reales",
  quote: "No pidas milagros. Queremos que lo compruebes tú mismo.",
  items: [
    {
      text: "Tenía cuello y pecho en carne viva. Ya puedo usar escote otra vez sin pensar en quién me está viendo.",
      name: "Guadalupe R.",
      ctx: "Psoriasis en cuello y pecho",
      when: "Día 48",
    },
    {
      text: "En cuatro días la placa de la nuca bajó casi por completo. No lo creía hasta que comparé mis propias fotos.",
      name: "María E.",
      ctx: "Cuero cabelludo",
      when: "Semana 2",
    },
    {
      text: "Semana 2 y al fin usé shorts. Ya no me da pena salir.",
      name: "José Manuel",
      ctx: "Psoriasis en piernas",
      when: "Semana 3",
    },
  ],
  legal: "Experiencias individuales. Los resultados varían según cada piel.",
  /** Real before/after case photos from the client archive. */
  casos: [
    {
      before: "/images/client/antes-cuero.jpg",
      after: "/images/client/despues-cuero.jpg",
      ctx: "Cuero cabelludo",
      when: "Día 21",
    },
    {
      before: "/images/client/antes-brazo.jpg",
      after: "/images/client/despues-brazo.jpg",
      ctx: "Antebrazo",
      when: "Día 30",
    },
  ],
  /**
   * Real archive records that don't follow the pair format:
   * "combined" = single photo with both moments side by side;
   * "ongoing" = honest before-only record still under treatment.
   */
  registros: [
    {
      src: "/images/client/antes-despues-piernas.jpg",
      ctx: "Piernas",
      when: "Semana 3",
      kind: "combined" as const,
    },
    {
      src: "/images/client/antes-espalda.jpg",
      ctx: "Espalda",
      when: "Semana 2",
      kind: "ongoing" as const,
    },
  ],
  /** Real unscripted video testimonials from the client archive. */
  videos: [
    { src: "/video/testimonio-1.mp4", ctx: "Testimonio real · sin guion" },
    { src: "/video/testimonio-2.mp4", ctx: "Testimonio real · sin guion" },
  ],
};

/* ── 09 · Envíos (mercados reales: México · USA · LATAM) ────────────── */
export const ENVIOS = {
  kicker: "09 — Envíos",
  stats: [
    { value: "24/72 h", label: "Entrega nacional" },
    { value: "$1,500", label: "Envío gratis desde" },
    { value: "GPS", label: "Seguimiento en tiempo real" },
  ],
  regiones: "México · Estados Unidos · Toda Latinoamérica",
};

/* ── 10 · Garantía (nutragen.mx: "Te acompañamos 30 días") ──────────── */
export const GARANTIA = {
  kicker: "10 — Garantía",
  line: "No te vendemos un frasco: te acompañamos 30 días. Si no ves resultados, te devolvemos el 100%.",
  email: "clinica@cosalka.com",
};

/* ── Science section stats (ciencia real del ebook) ─────────────────── */
export const SCIENCE_STATS = [
  { value: "IL-17 · TNF-α", label: "Vía inflamatoria" },
  { value: "84", label: "Minerales de sal marina" },
  { value: "500 ml", label: "Formato clínico" },
];

/* ── FAQ — las dudas que más nos escriben (respuestas reales) ───────── */
export const FAQ_ITEMS = [
  {
    q: "¿Qué aporta usar Nutragen en casa?",
    a: "Integra humectación y cuidado en tu horario con la rutina de dos pasos. Complementa tu día a día entre consultas; el dermatólogo sigue siendo quien evalúa tu piel.",
  },
  {
    q: "¿Contiene corticoides o esteroides?",
    a: "No. Cero corticoides, cero esteroides. Es una crema corporal orgánica con tecnología nutragenética: Neem, Cola de Caballo, Ortiga, Verbena y ácido hialurónico.",
  },
  {
    q: "¿Lo puedo usar en niños?",
    a: "Sí. Al ser una fórmula orgánica sin esteroides es apta para toda la familia; en menores y pieles lesionadas consulta antes con un profesional.",
  },
  {
    q: "¿Por qué el formato de 500 ml?",
    a: "Es nuestra unidad clínica: un ciclo completo del protocolo Doble Acción sellado para estabilidad total. Ningún frasco pequeño alcanza para los 30 días.",
  },
  {
    q: "¿Hacia dónde envían?",
    a: "A todo México en 24–72 h con seguimiento, y también a Estados Unidos y toda Latinoamérica en 3–7 días laborables.",
  },
  {
    q: "¿Y si no veo resultados?",
    a: "No te vendemos un frasco: te acompañamos 30 días. Si sigues el protocolo y no ves resultados, te devolvemos el 100%. Sin letras chiquitas.",
  },
];

/* ── Cierre ─────────────────────────────────────────────────────────── */
export const CIERRE = {
  line: "Bienestar, atención y confianza — empieza hoy tu protocolo.",
  cta: "Empezar mi protocolo",
};

/* ── Flagship reference for hero CTA (el offer real de nutragen.mx) ─── */
export const FLAGSHIP_SLUG = "paquete-doble-accion";

export type { StageName };

/**
 * WhatsApp contact (floating button on every page). Number in international
 * format, digits only: country code + number, e.g. "5215512345678" for México.
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER in the environment or edit the fallback here.
 */
export const WHATSAPP = {
  number: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "525573640533").replace(/\D/g, ""),
  message: "Hola, me interesa el protocolo Nutragen de Cosalka. ¿Me pueden dar más información?",
};

/* ── Efectividad ─────────────────────────────────────────────────────────
 * TODO: completar `source` con la referencia del documento de respaldo
 * que envía Cosalka (estudio, muestra y fecha).
 */
export const EFECTIVIDAD = {
  value: "95%",
  label: "de efectividad",
  note: "*Según el estudio de efectividad de Cosalka.",
  source: "",
};

/* ── Nuestra historia ────────────────────────────────────────────────────
 * Texto enviado por Mauricio García (fundador), publicado tal cual;
 * solo se corrigieron acentos y ortografía.
 */
export const HISTORIA = {
  kicker: "Nuestra historia · Marca y fundación",
  intro:
    "Este emprendimiento tiene una gran historia y les contaremos cómo es que decidimos crear esta marca y fundación.",
  paragraphs: [
    "Mi padre hace 12 años le diagnosticaron cáncer sarcoma, del cual es uno de los tipos con menos información acerca de cómo combatir este tumor.",
    "Con la suerte en contra, sin ningún tipo de seguro médico, el pronóstico para la vida de mi padre era desfavorable.",
    "A mi padre, como a muchas personas, lo desahuciaron, le dieron un par de meses para sobrevivir e intentaron convencerlo de hacer quimioterapia y radiación; sin embargo, se negó a ese tratamiento debido a sus efectos secundarios.",
    "Decidió empezar una investigación a base de más de 500 plantas alrededor del mundo para poder curarse, experimentando con su propio cuerpo sin importar las consecuencias, ya que él estaba decidido a curarse y encontrar la verdad acerca de estas enfermedades.",
    "Al día de hoy, 15 de septiembre del 2025, después de 12 años, él sigue en pie y se dedica a tratar cáncer y VIH con métodos 100% alternativos.",
    "Hace 5 años empezamos una nueva investigación para enfermedades en la piel, ya que yo empecé a padecer psoriasis. Le comenté: «Padre, si podemos curar esas enfermedades, deberíamos probarlo en el órgano más grande, que es la dermis, y ver en cuáles padecimientos hay resultados más efectivos para ayudar a más personas».",
    "Dentro de nuestra investigación los resultados fueron completamente impactantes. Personas que sufrían de #Dermatitis, #Psoriasis, #HerpesZóster y #Rosácea mostraban resultados positivos libres de efectos secundarios.",
    "Ahora que ya tenemos perfeccionada nuestra fórmula, estamos aquí para ayudar a quienes lo necesiten aquí en México. Pueden ponerse en contacto para poder brindarles asesoramiento y grandes descuentos en nuestra línea a cambio de su testimonio, para poder llegar a más personas no solo en México sino en todo el mundo. ❤️🇲🇽🙌",
  ],
  signature: "Mauricio García · Fundador de Cosalka",
  stats: [
    { value: "12", label: "años de investigación" },
    { value: "+500", label: "plantas estudiadas" },
    { value: "5", label: "años en dermatología" },
  ],
  disclaimer:
    "Historia personal de la familia fundadora. Nutragen es un producto cosmético para el cuidado de la piel y no sustituye el diagnóstico ni el tratamiento médico.",
};

/* ── Casos reales con fotos (antes / después) ────────────────────────────
 * Fotos reales con consentimiento firmado. Menores sin nombre real.
 */
export interface CasoReal {
  id: string;
  name: string;
  condition: string;
  /** Leave empty when the patient sent photos but no words of their own. */
  quote?: string;
  /** Pair of photos; a single photo is shown without before/after labels. */
  photos: { src: string; label?: "Antes" | "Después"; alt: string }[];
  /** CSS aspect ratio for the photo frames. */
  aspect: string;
}

export const CASOS: CasoReal[] = [
  {
    id: "nina-cuello",
    name: "Mamá de paciente",
    condition: "Dermatitis atópica en cuello",
    quote: "Mi niña ya regresó a clases con mejor autoestima.",
    photos: [
      { src: "/images/testimonios/nina-cuello-antes.jpg", label: "Antes", alt: "Cuello de una niña con dermatitis atópica antes del protocolo" },
      { src: "/images/testimonios/nina-cuello-despues.jpg", label: "Después", alt: "Cuello de la misma niña después del protocolo" },
    ],
    aspect: "1 / 1",
  },
  {
    id: "guadalupe",
    name: "Guadalupe R.",
    condition: "Psoriasis en cuello y pecho · Día 48",
    quote: "Tenía cuello y pecho en carne viva. Ya puedo usar escote otra vez sin pensar en quién me está viendo.",
    photos: [
      { src: "/images/testimonios/guadalupe-antes.jpg", label: "Antes", alt: "Cuello y pecho con psoriasis antes del protocolo" },
      { src: "/images/testimonios/guadalupe-despues.jpg", label: "Después", alt: "Cuello y pecho después de 48 días" },
    ],
    aspect: "1 / 1",
  },
  {
    id: "rocio",
    name: "Rocío N.",
    condition: "Psoriasis en pies y rodillas · Semana 2",
    photos: [
      { src: "/images/testimonios/rocio-antes.jpg", label: "Antes", alt: "Pierna con placas de psoriasis antes del protocolo" },
      { src: "/images/testimonios/rocio-despues.jpg", label: "Después", alt: "La misma pierna en la semana 2" },
    ],
    aspect: "1 / 1",
  },
  {
    id: "gustavo",
    name: "Gustavo Robles",
    condition: "Psoriasis palmar",
    quote: "La psoriasis me llegó a afectar tanto que no podía trabajar; estuve a punto de ser despedido del taller hasta que probé estos productos.",
    photos: [
      { src: "/images/testimonios/gustavo-antes.jpg", label: "Antes", alt: "Palma de la mano con psoriasis y piel agrietada" },
      { src: "/images/testimonios/gustavo-despues.jpg", label: "Después", alt: "Palma de la mano sin lesiones después del protocolo" },
    ],
    aspect: "3 / 4",
  },
  {
    id: "estudiante",
    name: "Estudiante de bachillerato",
    condition: "Dermatitis atópica severa",
    quote: "Soy estudiante de bachillerato y tenía que cursar en línea, ya que mi problema me afectó mucho; llegué a un punto muy fuerte por depresión. Conocí al dueño y me ayudó con mi problema. Comparto mi historia para que más personas la usen.",
    photos: [
      { src: "/images/testimonios/estudiante-antes.jpg", label: "Antes", alt: "Rostro con dermatitis atópica severa alrededor de los ojos" },
      { src: "/images/testimonios/estudiante-despues.jpg", label: "Después", alt: "Párpados sin lesiones después del protocolo" },
    ],
    aspect: "16 / 9",
  },
  {
    id: "bebe-dermatitis",
    name: "Mamá de paciente",
    condition: "Dermatitis en bebé",
    quote: "Como madre siempre nos preocupamos por nuestros hijos y buscamos siempre lo mejor. Me enteré de la historia de Mauricio, nos orientó sobre los productos; estoy muy agradecida.",
    photos: [
      { src: "/images/testimonios/bebe-antes.jpg", label: "Antes", alt: "Mejilla de un bebé enrojecida por dermatitis" },
      { src: "/images/testimonios/bebe-despues.jpg", label: "Después", alt: "El mismo bebé con la piel de la cara sin enrojecimiento" },
    ],
    aspect: "3 / 4",
  },
  {
    id: "nino-corticoides",
    name: "Familia de paciente",
    condition: "Dermatitis atópica",
    quote: "Los corticoides eran demasiado agresivos y no dejaban dormir a mi niño hasta que encontramos Nutragen.",
    photos: [
      { src: "/images/testimonios/nino-dormido.jpg", alt: "Niño durmiendo tranquilo durante el protocolo" },
    ],
    aspect: "16 / 9",
  },
];
