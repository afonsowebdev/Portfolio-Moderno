/* ============================================================
   i18n.js — PT/EN translations + language & theme toggles
   ============================================================ */
(function () {
  "use strict";

  var dict = {
    pt: {
      "nav.role": "Desenvolvedor Web",
      "nav.about": "Sobre",
      "nav.projects": "Projetos",
      "nav.services": "Serviços",
      "nav.skills": "Habilidades",
      "nav.contact": "Contactar",
      "nav.menu": "Menu",
      "mm.home": "Início",
      "mm.contact": "Contato",

      "hero.role": "Desenvolvedor Web Full-Stack",
      "hero.desc": 'Entrego websites profissionais com foco em <strong>usabilidade</strong>, <strong>performance</strong> e identidade visual. Soluções digitais claras, eficientes e alinhadas ao negócio.',
      "hero.cta1": "Ver projetos",
      "hero.cta2": "Contactar",

      "about.badge": "Desenvolvimento Web",
      "about.eyebrow": "Sobre mim",
      "about.title": "Código que funciona tão bem quanto parece.",
      "about.body": 'Desenvolvo experiências digitais com aparência sofisticada, código organizado e usabilidade clara. <span class="dim">Meu foco é aplicar as melhores práticas modernas para entregar interfaces eficientes, responsivas e otimizadas para performance.</span>',
      "about.stat1": "Projetos em destaque",
      "about.stat2": "Setores atendidos",
      "about.stat3": "Foco em usabilidade",
      "about.cta1": "Entrar em contato",
      "about.cta2": "Baixar currículo",

      "projects.eyebrow": "Trabalho selecionado",
      "projects.title": "Meus Projetos",
      "projects.lead": "Projetos desenvolvidos com foco em qualidade técnica e na experiência do utilizador.",
      "proj.live": "Ver ao vivo →",
      "proj.tag.responsive": "Responsivo",
      "proj.tag.animated": "UI Animada",
      "proj.aurora.kind": "Hotelaria · Website institucional",
      "proj.aurora.desc": "Website de um hotel de luxo com reservas, galeria imersiva e navegação fluida. Layout responsivo com hierarquia visual elegante e foco na conversão.",
      "proj.jbl.kind": "E-commerce · Landing de produto",
      "proj.jbl.desc": "Landing page de produto de áudio com apresentação imersiva, micro-interações e foco em destacar o produto. Experiência rápida e visualmente marcante.",
      "proj.sofitness.kind": "Fitness · Website de academia",
      "proj.sofitness.desc": "Website para uma academia com planos, agenda de aulas e CTA's de inscrição. Visual energético e dinâmico, totalmente responsivo e orientado à ação.",

      "services.eyebrow": "O que eu faço",
      "services.title": "Meus Serviços",
      "service1.title": "Desenvolvimento Front-End",
      "service1.desc": "Criação de interfaces responsivas e atraentes, com atenção ao detalhe e à performance.",
      "service2.title": "Desenvolvimento Back-End",
      "service2.desc": "Implementação de servidores, bancos de dados e APIs robustas e escaláveis.",
      "service3.title": "Design UI/UX",
      "service3.desc": "Designs intuitivos e centrados no utilizador, do wireframe à interface final.",
      "service.prototyping": "Prototipagem",
      "service.usability": "Usabilidade",

      "skills.eyebrow": "Stack técnico",
      "skills.title": "Minhas Habilidades",
      "skills.all": "Todas",

      "contact.eyebrow": "Vamos conversar",
      "contact.title": "Entre em<br />Contato",
      "contact.lead": "Para oportunidades, projetos ou apenas uma boa conversa sobre desenvolvimento web — estou a um clique.",
      "contact.phone": "Telefone",
      "contact.email": "E-mail",
      "contact.whatsapp": "Conversar agora",
      "contact.location": "Localização",
      "form.fname": "Primeiro nome",
      "form.lname": "Último nome",
      "form.email": "E-mail",
      "form.msg": "Mensagem",
      "form.email.ph": "seu@email.com",
      "form.msg.ph": "Conte-me sobre o seu projeto…",
      "form.err.fname": "Por favor, insira seu primeiro nome.",
      "form.err.lname": "Por favor, insira seu sobrenome.",
      "form.err.email": "Por favor, insira um endereço de e-mail válido.",
      "form.err.msg": "Por favor, insira sua mensagem.",
      "form.submit": "Enviar mensagem",
      "form.success": "✓ Mensagem validada — pronta para envio.",

      "footer.big": "Vamos<br />trabalhar juntos.",
      "footer.rights": "Todos os direitos reservados.",
      "footer.made": "Desenhado & desenvolvido em Bragança, PT"
    },

    en: {
      "nav.role": "Web Developer",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.services": "Services",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.menu": "Menu",
      "mm.home": "Home",
      "mm.contact": "Contact",

      "hero.role": "Full-Stack Web Developer",
      "hero.desc": 'I build professional websites focused on <strong>usability</strong>, <strong>performance</strong> and visual identity. Clear, efficient digital solutions aligned with your business.',
      "hero.cta1": "View projects",
      "hero.cta2": "Contact",

      "about.badge": "Web Development",
      "about.eyebrow": "About me",
      "about.title": "Code that works as well as it looks.",
      "about.body": 'I craft digital experiences with a sophisticated look, organized code and clear usability. <span class="dim">My focus is applying modern best practices to deliver efficient, responsive and performance-optimized interfaces.</span>',
      "about.stat1": "Featured projects",
      "about.stat2": "Industries served",
      "about.stat3": "Focus on usability",
      "about.cta1": "Get in touch",
      "about.cta2": "Download résumé",

      "projects.eyebrow": "Selected work",
      "projects.title": "My Projects",
      "projects.lead": "Projects built with a focus on technical quality and user experience.",
      "proj.live": "View live →",
      "proj.tag.responsive": "Responsive",
      "proj.tag.animated": "Animated UI",
      "proj.aurora.kind": "Hospitality · Brand website",
      "proj.aurora.desc": "A luxury hotel website with bookings, an immersive gallery and fluid navigation. Responsive layout with elegant visual hierarchy and a conversion focus.",
      "proj.jbl.kind": "E-commerce · Product landing",
      "proj.jbl.desc": "An audio product landing page with immersive presentation, micro-interactions and a product-first focus. A fast, visually striking experience.",
      "proj.sofitness.kind": "Fitness · Gym website",
      "proj.sofitness.desc": "A gym website with plans, class schedules and sign-up CTAs. An energetic, dynamic look — fully responsive and action-oriented.",

      "services.eyebrow": "What I do",
      "services.title": "My Services",
      "service1.title": "Front-End Development",
      "service1.desc": "Building responsive, attractive interfaces with attention to detail and performance.",
      "service2.title": "Back-End Development",
      "service2.desc": "Implementing robust, scalable servers, databases and APIs.",
      "service3.title": "UI/UX Design",
      "service3.desc": "Intuitive, user-centered design — from wireframe to final interface.",
      "service.prototyping": "Prototyping",
      "service.usability": "Usability",

      "skills.eyebrow": "Tech stack",
      "skills.title": "My Skills",
      "skills.all": "All",

      "contact.eyebrow": "Let's talk",
      "contact.title": "Get in<br />Touch",
      "contact.lead": "For opportunities, projects or just a good chat about web development — I'm one click away.",
      "contact.phone": "Phone",
      "contact.email": "Email",
      "contact.whatsapp": "Chat now",
      "contact.location": "Location",
      "form.fname": "First name",
      "form.lname": "Last name",
      "form.email": "Email",
      "form.msg": "Message",
      "form.email.ph": "you@email.com",
      "form.msg.ph": "Tell me about your project…",
      "form.err.fname": "Please enter your first name.",
      "form.err.lname": "Please enter your last name.",
      "form.err.email": "Please enter a valid email address.",
      "form.err.msg": "Please enter your message.",
      "form.submit": "Send message",
      "form.success": "✓ Message validated — ready to send.",

      "footer.big": "Let's work<br />together.",
      "footer.rights": "All rights reserved.",
      "footer.made": "Designed & developed in Bragança, PT"
    }
  };

  var lang = "pt";

  function t(key) {
    return (dict[lang] && dict[lang][key] != null) ? dict[lang][key]
         : (dict.pt[key] != null ? dict.pt[key] : key);
  }

  function apply(l) {
    lang = (l === "en") ? "en" : "pt";
    var table = dict[lang];
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (table[k] != null) el.textContent = table[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (table[k] != null) el.innerHTML = table[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (table[k] != null) el.setAttribute("placeholder", table[k]);
    });

    var toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) {
      toggle.textContent = (lang === "pt") ? "EN" : "PT";
      toggle.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para Português");
    }
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  /* ---- Theme ---- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function setTheme(theme) {
    var d = document.documentElement;
    d.classList.add("theme-trans");
    if (theme === "dark") d.setAttribute("data-theme", "dark");
    else d.removeAttribute("data-theme");
    try { localStorage.setItem("theme", theme); } catch (e) {}
    window.setTimeout(function () { d.classList.remove("theme-trans"); }, 520);
  }

  window.I18N = { apply: apply, t: t, get lang() { return lang; } };

  /* ---- Init + wire toggles ---- */
  function init() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    if (!saved) {
      var nav = (navigator.language || "pt").toLowerCase();
      saved = nav.indexOf("en") === 0 ? "en" : "pt";
    }
    apply(saved);

    var langBtn = document.querySelector("[data-lang-toggle]");
    if (langBtn) {
      langBtn.addEventListener("click", function (e) {
        e.preventDefault();
        apply(lang === "pt" ? "en" : "pt");
      });
    }
    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
