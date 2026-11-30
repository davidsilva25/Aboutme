const translations = {
  pt: {
    page_title: "David Moura Silva | Cartão Interativo",
    tab_about: "Sobre",
    tab_projects: "Projetos",
    tab_contacts: "Contactos",
    sec_desc: "Descrição",
    bio_text:
      "Licenciado em Engenharia Informática, com interesse nas áreas de Backend e Infraestruturas, mas disponível para abraçar diferentes desafios profissionais. Com grande capacidade de resolução de problemas, facilidade de comunicação e gosto pelo trabalho em equipa. Tenho bastante autonomia e adapto-me rapidamente a novas tecnologias e ambientes dinâmicos.",
    sec_skills: "Competências",
    skill_c: "C (linguagem de programação)",
    skill_web: "Desenvolvimento web",
    sec_languages: "Idiomas",
    lang_pt: "Português",
    lang_es: "Espanhol",
    lang_en: "Inglês",
    level_native: "Fluente ou nativo",
    level_advanced: "Nível avançado",
    sec_education: "Formação Académica",
    edu_uni: "Universidade de Évora",
    edu_uni_course: "Engenharia Informática",
    edu_school: "Escola Secundária Mouzinho da Silveira",
    edu_school_course: "Ciências e Tecnologias",
    see_more: "Ver mais",
    see_less: "Ver menos",
    meta_course: "Disciplina em que foi desenvolvida:",
    meta_tech: "Tecnologias/Linguagens utilizadas:",
    proj1_title: "Plataforma de Alojamento Estudantil",
    proj1_desc:
      "Plataforma web full-stack desenvolvida para simplificar a procura, verificação e gestão de alojamento para estudantes, integrando autenticação segura e validação de identidade.",
    proj1_course: "Estágio",
    proj2_title: "Sistema Distribuído de Monitorização Ambiental",
    proj2_desc:
      "Arquitetura distribuída para recolha, processamento e consulta de métricas ambientais em tempo real provenientes de sensores remotos, com comunicação assíncrona e serviços contentorizados.",
    proj2_course: "Sistemas Distribuídos",
    proj3_desc:
      "Aplicação móvel nativa para Android focada no registo e acompanhamento de treinos, planos de exercícios e evolução de carga, construída seguindo a arquitetura MVVM.",
    proj3_course: "Sistemas Móveis e Aplicações",
    proj4_title: "Simulador de Sistema Operativo",
    proj4_desc:
      "Simulador modular do núcleo de um sistema operativo em ambiente Linux, implementando o ciclo de vida de processos e threads, escalonamento Round-Robin e gestão de memória paginada.",
    proj4_course: "Sistemas Operativos",
    proj4_tech: "C • Linux • Escalonamento & Paginação",
    contact_intro:
      "Motivado para novos desafios, novas aprendizagens e oportunidades no mundo da tecnologia.",
    sec_channels: "Canais Diretos",
    action_open: "Abrir ↗",
    action_copy: "Copiar",
    action_call: "Ligar",
    label_phone: "Telemóvel",
    copied_msg: "Copiado para a área de transferência:",
    value_msg: "Valor:"
  },
  en: {
    page_title: "David Moura Silva | Interactive Card",
    tab_about: "About",
    tab_projects: "Projects",
    tab_contacts: "Contacts",
    sec_desc: "Summary",
    bio_text:
      "BSc graduate in Computer Engineering with strong interest in Backend and Infrastructure, yet open to embracing diverse professional challenges. Strong problem-solving skills, clear communication, and enjoyment of teamwork. Highly autonomous and quick to adapt to new technologies and dynamic environments.",
    sec_skills: "Skills",
    skill_c: "C (programming language)",
    skill_web: "Web development",
    sec_languages: "Languages",
    lang_pt: "Portuguese",
    lang_es: "Spanish",
    lang_en: "English",
    level_native: "Fluent or native",
    level_advanced: "Advanced level",
    sec_education: "Education",
    edu_uni: "University of Évora",
    edu_uni_course: "Computer Engineering",
    edu_school: "Mouzinho da Silveira Secondary School",
    edu_school_course: "Science and Technology",
    see_more: "See more",
    see_less: "See less",
    meta_course: "Course / Context:",
    meta_tech: "Technologies / Languages used:",
    proj1_title: "Student Housing Platform",
    proj1_desc:
      "Full-stack web platform built to simplify searching, verifying, and managing student accommodation, integrating secure authentication and identity verification.",
    proj1_course: "Internship",
    proj2_title: "Distributed Environmental Monitoring System",
    proj2_desc:
      "Distributed architecture for collecting, processing, and querying real-time environmental metrics from remote sensors using asynchronous messaging and containerized services.",
    proj2_course: "Distributed Systems",
    proj3_desc:
      "Native Android mobile application focused on logging and tracking workouts, exercise routines, and load progression, built using the MVVM architecture.",
    proj3_course: "Mobile Systems and Applications",
    proj4_title: "Operating System Simulator",
    proj4_desc:
      "Modular OS kernel simulator in a Linux environment implementing process and thread lifecycles, Round-Robin scheduling, and paged memory management.",
    proj4_course: "Operating Systems",
    proj4_tech: "C • Linux • Scheduling & Paging",
    contact_intro:
      "Motivated for new challenges, continuous learning, and opportunities in the tech world.",
    sec_channels: "Direct Channels",
    action_open: "Open ↗",
    action_copy: "Copy",
    action_call: "Call",
    label_phone: "Phone",
    copied_msg: "Copied to clipboard:",
    value_msg: "Value:"
  }
};

let currentLang = "pt";

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Atualiza texto do botão "Ver mais / Ver menos" conforme estado aberto/fechado
  document.querySelectorAll(".project-item").forEach((item) => {
    const toggleText = item.querySelector(".toggle-text");
    if (toggleText) {
      toggleText.textContent = item.classList.contains("open")
        ? dict.see_less
        : dict.see_more;
    }
  });
}

// Alternância de idioma PT / EN
const langButtons = document.querySelectorAll(".lang-btn");
langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedLang = btn.dataset.lang;
    if (selectedLang === currentLang) return;

    langButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyLanguage(selectedLang);
  });
});

// Alternância de separadores
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;

    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabPanels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

// Acordeão dos projetos (Ver mais / Ver menos)
const projectHeaders = document.querySelectorAll(".project-header");
projectHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.closest(".project-item");
    const isOpen = item.classList.toggle("open");
    header.setAttribute("aria-expanded", String(isOpen));

    const toggleText = header.querySelector(".toggle-text");
    if (toggleText) {
      toggleText.textContent = isOpen
        ? translations[currentLang].see_less
        : translations[currentLang].see_more;
    }
  });
});

// Botões de copiar contactos
const copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
const feedback = document.getElementById("copy-feedback");

copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const valueToCopy = btn.dataset.copy;
    const dict = translations[currentLang];
    try {
      await navigator.clipboard.writeText(valueToCopy);
      feedback.textContent = `${dict.copied_msg} ${valueToCopy}`;
      setTimeout(() => {
        feedback.textContent = "";
      }, 3000);
    } catch {
      feedback.textContent = `${dict.value_msg} ${valueToCopy}`;
    }
  });
});