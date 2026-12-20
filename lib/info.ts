export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://podokaunis-web.vercel.app").replace(/\/$/, "");

export const BIZ = {
  name: "PodoKaunis",
  short: "PodoKaunis",
  street: "Intisuyo 258",
  locality: "San Miguel",
  postalCode: "15088",
  city: "Lima",
  country: "PE",
  phoneDisplay: "+51 972 615 900",
  phoneTel: "+51972615900",
  lat: -12.0741233,
  lng: -77.0910956,
  maps:
    "https://www.google.com/maps/place/PodoKaunis/@-12.0741233,-77.0910956,17z/data=!3m1!4b1!4m6!3m5!1s0x9105c90b91de2a9b:0x100cbd754d51ed3d!8m2!3d-12.0741233!4d-77.0910956!16s%2Fg%2F11lcn5v96x?authuser=0&hl=es-419&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapsEmbed: "https://www.google.com/maps?q=-12.0741233,-77.0910956&z=17&output=embed",
  hoursShort: "Todos los días · 8:00 a. m. – 8:00 p. m.",
};

export const WA_NUMBER = "51972615900";
export const WA_MESSAGE =
  "Hola, quiero solicitar información y consultar cómo agendar una cita en PodoKaunis.";

export function waLink(message: string = WA_MESSAGE) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_URL = waLink();

export type IconName = "foot" | "leaf" | "chat" | "calendar" | "heart";
export type Care = { slug: string; title: string; text: string; icon: IconName; message: string };

export const CARE: Care[] = [
  {
    slug: "atencion-podologica",
    title: "Atención podológica",
    text: "Cuidado de tus pies con una atención cercana y tranquila. Si tienes una molestia o una duda, cuéntanosla por WhatsApp.",
    icon: "foot",
    message: "Hola, quisiera información sobre la atención podológica en PodoKaunis y consultar cómo agendar una cita.",
  },
  {
    slug: "bienestar-de-tus-pies",
    title: "Bienestar de tus pies",
    text: "Tus pies te sostienen todo el día. Te invitamos a darles un espacio de cuidado y a conversar con nosotros sobre cómo se sienten.",
    icon: "leaf",
    message: "Hola, quisiera información sobre el cuidado y bienestar de los pies en PodoKaunis.",
  },
  {
    slug: "consulta-personalizada",
    title: "Consulta personalizada",
    text: "Cada persona y cada pie son distintos. Escríbenos tu caso y te orientamos sobre el siguiente paso antes de tu visita.",
    icon: "chat",
    message: "Hola, quisiera una consulta personalizada en PodoKaunis. Les cuento mi caso:",
  },
  {
    slug: "agenda-por-whatsapp",
    title: "Agenda por WhatsApp",
    text: "Coordina tu cita de forma directa por WhatsApp, todos los días de 8:00 a. m. a 8:00 p. m.",
    icon: "calendar",
    message: "Hola, quisiera agendar una cita en PodoKaunis. ¿Qué horarios tienen disponibles?",
  },
];

export const STEPS = [
  { n: "01", title: "Escríbenos por WhatsApp", text: "Cuéntanos brevemente qué necesitas o qué duda tienes sobre tus pies." },
  { n: "02", title: "Coordinamos tu cita", text: "Te ayudamos a elegir el día y la hora que mejor te acomoden. Atendemos todos los días." },
  { n: "03", title: "Visítanos en San Miguel", text: "Te esperamos en Intisuyo 258, San Miguel, para tu atención podológica." },
];

export const FAQ = [
  {
    q: "¿Cómo agendo una cita?",
    a: "Escríbenos por WhatsApp al +51 972 615 900 y coordinamos contigo el día y la hora.",
  },
  {
    q: "¿Atienden todos los días?",
    a: "Sí. El horario de atención es todos los días, de 8:00 a. m. a 8:00 p. m.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "En Intisuyo 258, San Miguel 15088, Lima, Perú.",
  },
  {
    q: "Tengo una necesidad específica, ¿cómo sé si pueden ayudarme?",
    a: "Escríbenos por WhatsApp y cuéntanos tu caso. Te responderemos y te orientaremos sobre tu consulta.",
  },
];

export type Credit = { file: string; use: string; photographer: string; url: string };

export const CREDITS: Credit[] = [
  { file: "hero.webp", use: "Portada", photographer: "Funkcinės Terapijos Centras", url: "https://www.pexels.com/photo/physiotherapist-massaging-foot-20860612/" },
  { file: "consulta.webp", use: "Consulta personalizada y Open Graph", photographer: "Natalia Lara", url: "https://www.pexels.com/photo/medical-consultation-with-doctor-examining-foot-33934620/" },
  { file: "bienestar.webp", use: "Bienestar de tus pies", photographer: "KoolShooters", url: "https://www.pexels.com/photo/a-person-having-a-foot-massage-6628700/" },
  { file: "cuidado.webp", use: "Cuidado de tus pies", photographer: "Kaboompics.com", url: "https://www.pexels.com/photo/a-person-having-a-massage-6629561/" },
];
