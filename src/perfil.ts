import type {
  MarginaliaPortfolioTemplateProps,
  MgnProject,
  MgnSection,
  MgnTool,
} from "@/components/marginalia-portfolio-template"

/*
 * ============================================================
 *  PERFIL — todo o conteúdo do portfólio vive aqui.
 *  Edita este ficheiro para mudar textos, projetos, cores, etc.
 *
 *  Marcação nos textos (bio e summary dos projetos):
 *    *frase*   → sublinhado a caneta
 *    [frase]   → oval a caneta à volta
 * ============================================================
 */

const U = "https://images.unsplash.com/photo-"
const SITE = "https://fafonso.netlify.app/assets/img"

const projetos: MgnProject[] = [
  {
    name: "Aurora Palace",
    tagline: "Luxo, a um clique da reserva.",
    kind: "Hotelaria · Website institucional",
    summary:
      "Website de um hotel de luxo com *reservas, galeria imersiva* e navegação fluida. Layout responsivo com hierarquia visual elegante e [foco na conversão].",
    challenge: "Transmitir sofisticação sem sacrificar a velocidade de carregamento.",
    note: "HTML5 · CSS3 · JavaScript · Responsivo",
    images: [SITE + "/projetos-img/aurora-palace-hotel.png", U + "1566073771259-6a8506099945", U + "1582719508461-905c673771fd"],
    screens: ["cover", "detail", "feed"],
    accent: "#b08d57",
    tag: "website",
    href: "https://aurorapalace.netlify.app/",
  },
  {
    name: "JBL Auditive",
    tagline: "O som, em primeiro plano.",
    kind: "E-commerce · Landing de produto",
    summary:
      "Landing page de produto de áudio com apresentação imersiva e *micro-interações*. Uma experiência rápida e visualmente marcante, pensada para [destacar o produto].",
    challenge: "Fazer o produto brilhar sem distrair do essencial.",
    note: "HTML5 · CSS3 · JavaScript · UI animada",
    images: [SITE + "/projetos-img/jbl.png", U + "1505740420928-5e560c06d30e", U + "1546435770-a3e426bf472b"],
    screens: ["cover", "feed", "detail"],
    accent: "#ff5a00",
    tag: "landing page",
    href: "https://jblauditive.netlify.app/",
  },
  {
    name: "SoFitness",
    tagline: "Treina hoje. Inscreve-te agora.",
    kind: "Fitness · Website de academia",
    summary:
      "Website para uma academia com planos, agenda de aulas e CTAs de inscrição. Visual *energético e dinâmico*, totalmente responsivo e [orientado à ação].",
    challenge: "Levar o visitante da curiosidade à inscrição em poucos cliques.",
    note: "HTML5 · CSS3 · JavaScript · Responsivo",
    images: [SITE + "/projetos-img/sofitnessgym.png", U + "1534438327276-14e5300c3a48", U + "1571019613454-1cb2f99b2d8b"],
    screens: ["cover", "stats", "detail"],
    accent: "#e11d48",
    tag: "website",
    href: "https://sofitnessgym.netlify.app/",
  },
]

const ferramentas: MgnTool[] = [
  { name: "HTML", mark: "</>", bg: "#e44d26", fg: "#ffffff", note: "a base de tudo, semântica e acessível" },
  { name: "CSS", mark: "{ }", bg: "#264de4", fg: "#ffffff", note: "grid, flex, animações e muita paciência" },
  { name: "JavaScript", mark: "JS", bg: "#f7df1e", fg: "#1a1a1a", note: "interações que dão vida às páginas" },
  { name: "React", mark: "Re", bg: "#20232a", fg: "#61dafb", note: "componentes reutilizáveis e escaláveis" },
  { name: "Node.js", mark: "No", bg: "#215732", fg: "#8cc84b", note: "APIs e servidores robustos" },
  { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff", note: "do wireframe à interface final" },
]

/*
 * Secções visíveis, por ordem. Disponíveis:
 * "cover", "hello", "education", "skills", "projects", "cases", "facts", "thanks"
 *
 * "education" (formação + idiomas + QR do CV) e "facts" (curiosidades) estão
 * desligadas porque ainda não há conteúdo real para elas. Para as ativar,
 * preenche os campos comentados no fim deste objeto e adiciona-as aqui.
 */
const seccoes: MgnSection[] = ["cover", "hello", "skills", "projects", "cases", "thanks"]

export const perfil: MarginaliaPortfolioTemplateProps = {
  name: "Francisco Afonso",
  role: "Desenvolvedor Web Full-Stack",
  year: "2026",
  location: "Bragança, PT",
  title: "Portfólio",
  docLabel: "Curriculum Vitae",

  portrait: SITE + "/foto-perfil/foto-perfil.png",
  traits: ["criativo", "detalhista", "focado", "curioso", "resolve problemas", "comunicativo"],
  greeting: "Olá.",
  bio:
    "Sou o Francisco, desenvolvedor web full-stack baseado em Bragança. Entrego websites profissionais com foco em *usabilidade, performance e identidade visual*. Desenvolvo experiências digitais com aparência sofisticada, código organizado e usabilidade clara, aplicando as melhores práticas modernas para entregar [interfaces eficientes e responsivas] — soluções digitais claras e alinhadas ao negócio.",

  tools: ferramentas,
  toolNote: "passa o rato por uma ferramenta",
  skillsIntro:
    "Do front-end ao back-end: interfaces responsivas e atraentes, servidores, bases de dados e APIs, sempre com atenção ao detalhe e à performance.",
  skills: [
    "HTML5", "CSS3", "JavaScript", "React", "Angular", "Tailwind",
    "Bootstrap", "jQuery", "Node.js", "PHP", "Python", "MySQL",
    "MongoDB", "Git & GitHub", "Design UI/UX", "Prototipagem",
  ],
  books: [],

  projectsNote: "alguns dos projetos de que mais me orgulho",
  projects: projetos,

  thanks: "Obrigado",
  email: "afonso.webdev@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/afonsowebdev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/francisco-ngonde-afonso/" },
    { label: "Instagram", href: "https://www.instagram.com/afonso.developer" },
    { label: "WhatsApp", href: "https://wa.me/351916995148" },
  ],
  letter:
    "Obrigado por chegares até aqui — isso já diz muito sobre ti.\n\nPara oportunidades, projetos ou apenas uma boa conversa sobre desenvolvimento web, estou a um clique. Vamos trabalhar juntos?",
  signature: "Francisco",

  sections: seccoes,
  colors: { paper: "#f4f1ea", night: "#0f0f12", ink: "#141416", pen: "#2a4cff" },

  /* ---- Para ativar "education", preenche e descomenta: ----
  educationIntro: "Uma frase sobre o teu percurso.",
  education: [
    { title: "Curso / Licenciatura", place: "Instituição", period: "2022 — 25", circled: true },
  ],
  cvUrl: "https://link-para-o-teu-cv.pdf",   // vira um QR code real (máx. 106 caracteres)
  cvNote: "o meu currículo",
  languages: [
    { name: "Português", level: "nativo", value: 1 },
    { name: "Inglês", level: "B2", value: 0.7 },
  ],
  */

  /* ---- Para ativar "facts", preenche e descomenta: ----
  factsNote: "o que não cabe num CV",
  facts: [
    { doodle: "coffee", text: "..." },   // doodles: guitar, dumbbell, music, plane, coffee, camera,
    { doodle: "music", text: "..." },    // plant, book, headphones, globe, cat, pencil, mountain, heart
  ],
  */
}
