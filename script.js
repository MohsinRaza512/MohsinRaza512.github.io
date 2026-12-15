/* ==========================================================================
   Mohsin Raza — Portfolio Interactions (EN/DE i18n, Theme, Filter, Copy)
   Zero dependencies, zero cookies, zero external requests.
   ========================================================================== */

(function () {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to content",
      nav_projects: "Projects",
      nav_experience: "Experience",
      nav_skills: "Skills & Certs",
      nav_education: "Education",
      nav_contact: "Contact",
      hero_status: "Open to Full-Time Roles in Germany · Available Immediately",
      hero_subtitle: "Data Science, Applied AI, Cloud & Python/IoT Engineer",
      hero_lead:
        "M.Sc. Artificial Intelligence candidate at Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) and Gold Medalist in M.S. Computer Science, based in Nuremberg, Germany. Combining German enterprise database modernization experience at Ingersoll Rand with 5+ years of ICT systems and data analytics leadership to build reliable, production-oriented ML, data, and cloud/IoT solutions.",
      cta_projects: "View Projects",
      cta_contact: "Contact",
      hl_fau: "Erlangen-Nürnberg · 85 / 120 ECTS completed",
      hl_gold_val: "Gold Medal",
      hl_gold_lbl: "M.S. Computer Science · 3.80/4.0 (1.2 DE equiv.)",
      hl_ir_val: "Grade 1.0",
      hl_ir_lbl: 'Ingersoll Rand reference ("vollste Zufriedenheit")',
      hl_exp_val: "5+ Years",
      hl_exp_lbl: "Enterprise data, ICT operations & analytics",
      proj_kicker: "Selected Work",
      proj_title: "Featured Projects & Research",
      proj_desc:
        "Verified engineering, machine learning, multi-agent AI, and data pipeline work with reproducible benchmarks and public GitHub repositories.",
      filter_all: "All",
      filter_ml: "ML & AI",
      filter_agents: "AI Agents",
      filter_data: "Data & IoT",
      p1_title: "HOMO-LUMO Gap Prediction (COMPAS-2D)",
      p1_desc:
        "Leak-free machine learning pipeline over 52,000 heteroaromatic molecules (FAU Digital Alchemy, 10 ECTS). Engineered 1,264-dimensional RDKit + Morgan fingerprint features with verified zero-overlap Murcko scaffold splits and uniform RandomizedSearchCV across 7 regression models, plus ablation and outlier diagnostics.",
      p2_title: "Fine-Tuning SAM-Med for Cardiac Segmentation",
      p2_desc:
        "Fine-tuned the SAM-Med medical foundation model (frozen image encoder, trainable prompt encoder + mask decoder with BCE + Dice loss) on a small cardiac dataset at FAU AIBE / IDEA Lab. Built a reproducible prompt-sensitivity and spatial perturbation evaluation suite tracking Dice overlap and HD95 boundary stability.",
      p3_title: "Multi-Agent Content Workflow (maya-content-workflow)",
      p3_desc:
        "Orchestrated multi-agent AI pipeline implementing a Planner → parallel writers → judge → critic architecture. Built with durable step orchestration in Inngest and strict end-to-end runtime schema validation using Zod in TypeScript.",
      p4_title: "Autonomous API Agent & Onboarding Canary (marx-swarm-agent)",
      p4_desc:
        "Autonomous AI agent for the marx.finance API combined with an automated onboarding canary and offline test suite that instruments the developer activation funnel and surfaces reproducible API defects.",
      p5_badge: "Academic Thesis · In Progress · NDA",
      p5_title: "Master's Thesis — ML Anomaly Detection & IoT/LPWAN Interface",
      p5_desc:
        "Master's thesis (in progress) at FAU Chair of Information Technology and Communication Electronics (LIKE) in collaboration with the mioty Alliance. Focuses on extending a thin-gateway base-station-to-cloud IoT/LPWAN interface using production-style Python with secure WebSocket/TLS communication on Linux/Raspberry Pi, alongside ML-based anomaly and intrusion detection.",
      exp_kicker: "Career Track",
      exp_title: "Work Experience",
      exp_desc:
        "Hands-on German industrial enterprise experience combined with over five years of multi-site ICT systems and data evaluation leadership.",
      exp1_role: "Working Student — Data Analyst, Database Modernization & IT Quality Assurance",
      exp1_loc: "Bad Neustadt a. d. Saale, Germany (Hybrid)",
      exp1_b1:
        "Collaborated with cross-functional IT and engineering teams to support migrating a legacy database system to a centralized, secure cloud-based platform, improving scalability and data reliability.",
      exp1_b2:
        "Analyzed legacy database architectures, executed SQL upgrades, and performed thorough data integrity testing and validation.",
      exp1_b3:
        "Processed, cleaned, and analyzed operational datasets using Python, SQL, MS Excel, and SAP to produce quality-control reports and visualizations for decision-making.",
      exp1_b4:
        "Supported IT project planning and implementation, maintained intranet and product documentation, and authored clear technical workflow records.",
      exp1_ref: 'Official German Reference (Arbeitszeugnis): Grade 1 — "stets zu unserer vollsten Zufriedenheit"',
      exp2_role: "Assistant Education Officer (BS-16) — ICT & Data Analytics",
      exp2_comp: "School Education Department, Government of Punjab",
      exp2_b1:
        "Implemented ICT-based education initiatives with international partners to expand digital infrastructure and adoption across multiple schools.",
      exp2_b2:
        "Delivered technical training for teaching and administrative staff while providing ongoing hardware/software IT support and system maintenance across multi-site facilities.",
      exp2_b3:
        "Conducted data-driven evaluations of enrollment, retention KPIs, and monthly assessment metrics (LND/PEC), producing structured reports with actionable recommendations.",
      exp2_b4:
        "Supervised performance indicators, compliance, and asset/record audits, coordinating annual improvement plans across assigned schools.",
      sk_kicker: "Capabilities",
      sk_title: "Technical Stack & Certifications",
      sk_g1: "Languages & Data",
      sk_g2: "ML, AI & Agentic Workflows",
      sk_g3: "Cloud, Systems & IoT",
      cert_sec: "Security, Industry & Data",
      edu_kicker: "Academic Foundation",
      edu_title: "Education & Languages",
      edu1_period: "Oct 2023 – Present (Expected Oct 2027)",
      edu1_detail:
        "85 / 120 ECTS completed in Germany. Key modules: Advanced Design & Programming (1.7), People Analytics (2.0), Enterprise Knowledge Management (2.0), Digital Alchemy (2.3), Pattern Recognition, Speech & Language Processing, Representation Learning.",
      edu2_deg: "M.S. Computer Science (Gold Medal)",
      edu2_detail:
        "CGPA 3.80 / 4.0 (German grade equivalent 1.2). Gold Medal Distinction, High Achievers Award, and Merit Scholarship. Focus on Machine Learning, Advanced AI, Computer Networks, Operating Systems, and Data Mining.",
      edu3_detail:
        "CGPA 3.65 / 4.0 (80.97%). Strong core computer science foundation across Data Structures & Algorithms, Database Systems, Computer Architecture, Software Engineering, Operating Systems, and Neural Networks.",
      lang_title: "Languages",
      lang_en: "<strong>English:</strong> C1 (Fluent · IELTS 7.0)",
      lang_de: "<strong>German:</strong> A2 (Actively Learning B1)",
      lang_ur: "<strong>Urdu &amp; Punjabi:</strong> Native",
      cnt_kicker: "Get In Touch",
      cnt_title: "Open to Full-Time Opportunities Across Germany",
      cnt_desc:
        "Looking for full-time roles in Data Analytics, Data Science, Applied AI/ML, Cloud & Solutions, IT/Data Center Operations, or Python/IoT Engineering. Based in Nuremberg and open to relocation across Germany.",
      cnt_visa:
        "I am a non-EU student in Germany; for full-time employment I would apply for an EU Blue Card.",
      cnt_copy: "Copy Email Address",
      cnt_copied: "Email copied to clipboard!",
      footer_privacy_badge: "Zero cookies · Zero tracking",
      footer_legal: "Privacy & Legal Notice (Datenschutz / Hinweis)",
      legal_title: "Privacy & Site Notice (Datenschutz & Hinweis)",
      legal_p1:
        "This is a strictly personal, non-commercial portfolio website for job application purposes (Mohsin Raza, Nuremberg, Germany — Contact: mohsin512raza@gmail.com).",
      legal_p2:
        "Privacy (GDPR / DSGVO): This static site sets no cookies, uses no third-party analytics or tracking scripts, and loads no external web fonts. Theme and language preferences are stored strictly locally in your browser (localStorage). Hosting is provided via GitHub Pages (GitHub, Inc.), which may process standard server access logs (such as IP address) for technical delivery and security."
    },
    de: {
      skip: "Zum Inhalt springen",
      nav_projects: "Projekte",
      nav_experience: "Erfahrung",
      nav_skills: "Skills & Zertifikate",
      nav_education: "Ausbildung",
      nav_contact: "Kontakt",
      hero_status: "Offen für Vollzeitstellen in Deutschland · Ab sofort verfügbar",
      hero_subtitle: "Data Science, Applied AI, Cloud & Python/IoT Engineer",
      hero_lead:
        "M.Sc.-Student der Künstlichen Intelligenz an der Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) und Goldmedaillen-Absolvent im M.S. Computer Science mit Sitz in Nürnberg. Ich verbinde Industrieerfahrung aus der Datenbankmodernisierung bei Ingersoll Rand mit über 5 Jahren Praxis in IKT-Systemen und Datenanalyse, um verlässliche ML-, Daten- und Cloud-/IoT-Lösungen umzusetzen.",
      cta_projects: "Projekte ansehen",
      cta_contact: "Kontakt",
      hl_fau: "Erlangen-Nürnberg · 85 / 120 ECTS abgeschlossen",
      hl_gold_val: "Goldmedaille",
      hl_gold_lbl: "M.S. Informatik · 3,80/4,0 (dt. Äquivalent 1,2)",
      hl_ir_val: "Note 1,0",
      hl_ir_lbl: 'Arbeitszeugnis Ingersoll Rand („vollste Zufriedenheit“)',
      hl_exp_val: "5+ Jahre",
      hl_exp_lbl: "Unternehmensdaten, IKT-Betrieb & Analytik",
      proj_kicker: "Ausgewählte Arbeiten",
      proj_title: "Projekte & Forschung",
      proj_desc:
        "Verifizierte Projekte aus Machine Learning, Multi-Agenten-KI, Data Engineering und IoT mit reproduzierbaren Benchmarks und öffentlichen GitHub-Repositories.",
      filter_all: "Alle",
      filter_ml: "ML & KI",
      filter_agents: "KI-Agenten",
      filter_data: "Daten & IoT",
      p1_title: "HOMO-LUMO-Gap-Vorhersage (COMPAS-2D)",
      p1_desc:
        "Leakage-freie Machine-Learning-Pipeline auf 52.000 heteroaromatischen Molekülen (FAU Digital Alchemy, 10 ECTS). Entwicklung von 1.264-dimensionalen RDKit- und Morgan-Fingerprint-Features mit geprüften Murcko-Scaffold-Splits, einheitlicher RandomizedSearchCV über 7 Regressionsmodelle sowie Ablations- und Ausreißeranalysen.",
      p2_title: "Fine-Tuning von SAM-Med für Herzsegmentierung",
      p2_desc:
        "Fine-Tuning des medizinischen Foundation-Modells SAM-Med (eingefrorener Image-Encoder, trainierbarer Prompt-Encoder + Mask-Decoder mit BCE + Dice Loss) auf einem kleinen kardiologischen Datensatz am FAU AIBE / IDEA Lab. Reproduzierbare Evaluation von Prompt-Sensitivität, Dice-Score und HD95-Grenzstabilität.",
      p3_title: "Multi-Agenten-Content-Workflow (maya-content-workflow)",
      p3_desc:
        "Orchestrierte Multi-Agenten-KI-Pipeline mit Planner → parallele Writer → Judge → Critic Architektur. Umgesetzt mit robuster Schritt-Orchestrierung in Inngest und strikter Laufzeit-Schemavalidierung über Zod in TypeScript.",
      p4_title: "Autonomer API-Agent & Onboarding-Canary (marx-swarm-agent)",
      p4_desc:
        "Autonomer KI-Agent für die marx.finance-API kombiniert mit einem automatisierten Onboarding-Canary und Offline-Testsuite zur Instrumentierung des Developer-Activation-Funnels und Aufdeckung reproduzierbarer API-Fehler.",
      p5_badge: "Masterarbeit · Laufend · NDA",
      p5_title: "Masterarbeit — ML-Anomalieerkennung & IoT/LPWAN-Schnittstelle",
      p5_desc:
        "Masterarbeit (laufend) am Lehrstuhl für Informationstechnik (LIKE) der FAU in Zusammenarbeit mit der mioty Alliance. Fokus auf der Erweiterung einer Thin-Gateway-Schnittstelle (Basisstation ↔ Cloud) im IoT-/LPWAN-Umfeld in produktionsnahem Python mit sicherer WebSocket-/TLS-Kommunikation auf Linux/Raspberry Pi sowie ML-basierter Anomalie- und Angriffserkennung.",
      exp_kicker: "Beruflicher Werdegang",
      exp_title: "Berufserfahrung",
      exp_desc:
        "Praxiserfahrung in einem deutschen Industrieunternehmen kombiniert mit über fünf Jahren standortübergreifender IKT- und Datenanalyse-Verantwortung.",
      exp1_role: "Werkstudent — Datenanalyse, Datenbankmodernisierung & IT-Qualitätssicherung",
      exp1_loc: "Bad Neustadt a. d. Saale, Deutschland (Hybrid)",
      exp1_b1:
        "Zusammenarbeit mit bereichsübergreifenden IT- und Engineering-Teams bei der Migration eines Legacy-Datenbanksystems auf eine zentrale, sichere Cloud-Plattform zur Steigerung von Skalierbarkeit und Zuverlässigkeit.",
      exp1_b2:
        "Analyse von Bestandsdatenbank-Architekturen, Durchführung von SQL-Upgrades sowie umfassende Datenintegritätstests und Validierungen.",
      exp1_b3:
        "Aufbereitung, Bereinigung und Analyse operativer Datensätze mit Python, SQL, MS Excel und SAP für Qualitätsberichte und datengestützte Visualisierungen.",
      exp1_b4:
        "Unterstützung bei IT-Projektplanung und -umsetzung, Pflege von Intranet- und Produktinformationen sowie Erstellung technischer Workflow-Dokumentationen.",
      exp1_ref: 'Offizielles Arbeitszeugnis: Note 1 — „stets zu unserer vollsten Zufriedenheit“',
      exp2_role: "Assistant Education Officer (BS-16) — IKT & Datenanalyse",
      exp2_comp: "School Education Department, Government of Punjab",
      exp2_b1:
        "Umsetzung IKT-gestützter Bildungsprojekte mit internationalen Partnern zum Ausbau der digitalen Infrastruktur an mehreren Schulstandorten.",
      exp2_b2:
        "Durchführung technischer Schulungen für Lehr- und Verwaltungspersonal sowie laufender Hard-/Software-IT-Support und Systemwartung über mehrere Standorte.",
      exp2_b3:
        "Datengestützte Auswertung von Schüler-KPIs und monatlichen Leistungsmetriken (LND/PEC) inklusive strukturierter Berichte und Handlungsempfehlungen.",
      exp2_b4:
        "Überwachung von Leistungsindikatoren, Compliance- und Bestandsprüfungen sowie Koordination jährlicher Verbesserungspläne.",
      sk_kicker: "Kompetenzen",
      sk_title: "Technologie-Stack & Zertifikate",
      sk_g1: "Sprachen & Daten",
      sk_g2: "ML, KI & Agenten-Workflows",
      sk_g3: "Cloud, Systeme & IoT",
      cert_sec: "Sicherheit, Industrie & Daten",
      edu_kicker: "Akademischer Hintergrund",
      edu_title: "Ausbildung & Sprachen",
      edu1_period: "10/2023 – heute (voraussichtlich 10/2027)",
      edu1_detail:
        "85 / 120 ECTS abgeschlossen in Deutschland. Relevante Module: Advanced Design & Programming (1,7), People Analytics (2,0), Enterprise Knowledge Management (2,0), Digital Alchemy (2,3), Pattern Recognition, Speech & Language Processing, Representation Learning.",
      edu2_deg: "M.S. Computer Science (Goldmedaille)",
      edu2_detail:
        "CGPA 3,80 / 4,0 (dt. Notenäquivalent 1,2). Auszeichnung mit Goldmedaille, High Achievers Award und Leistungsstipendium. Schwerpunkte: Machine Learning, Advanced AI, Rechnernetze, Betriebssysteme und Data Mining.",
      edu3_detail:
        "CGPA 3,65 / 4,0 (80,97 %). Fundierte Informatik-Grundlagen in Datenstrukturen & Algorithmen, Datenbanksystemen, Rechnerarchitektur, Software Engineering, Betriebssystemen und Neuronalen Netzen.",
      lang_title: "Sprachen",
      lang_en: "<strong>Englisch:</strong> C1 (Fließend · IELTS 7.0)",
      lang_de: "<strong>Deutsch:</strong> A2 (aktiv im Aufbau Richtung B1)",
      lang_ur: "<strong>Urdu &amp; Punjabi:</strong> Muttersprache",
      cnt_kicker: "Kontakt",
      cnt_title: "Offen für Vollzeitstellen in ganz Deutschland",
      cnt_desc:
        "Ich suche eine Vollzeitstelle in den Bereichen Data Analytics, Data Science, Applied AI/ML, Cloud & Solutions, IT-/Rechenzentrumsbetrieb oder Python-/IoT-Engineering. Wohnhaft in Nürnberg und deutschlandweit umzugsbereit.",
      cnt_visa:
        "Ich bin Nicht-EU-Student in Deutschland; für eine Vollzeitbeschäftigung würde ich eine Blaue Karte EU beantragen.",
      cnt_copy: "E-Mail-Adresse kopieren",
      cnt_copied: "E-Mail-Adresse kopiert!",
      footer_privacy_badge: "Keine Cookies · Kein Tracking",
      footer_legal: "Datenschutz & Hinweis",
      legal_title: "Datenschutz & Hinweis",
      legal_p1:
        "Dies ist eine rein private, nicht-kommerzielle Portfolio-Website zu Bewerbungszwecken (Mohsin Raza, Nürnberg, Deutschland — Kontakt: mohsin512raza@gmail.com).",
      legal_p2:
        "Datenschutz (DSGVO): Diese statische Website setzt keine Cookies, verwendet keine Analyse- oder Tracking-Skripte Dritter und lädt keine externen Webfonts. Sprach- und Design-Einstellungen werden ausschließlich lokal in Ihrem Browser (localStorage) gespeichert. Das Hosting erfolgt über GitHub Pages (GitHub, Inc.), wobei aus technischen Sicherheitsgründen reguläre Server-Zugriffsprotokolle (z. B. IP-Adresse) verarbeitet werden können."
    }
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (key.startsWith("lang_en") || key.startsWith("lang_de") || key.startsWith("lang_ur")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      localStorage.setItem("mr_portfolio_lang", lang);
    } catch (_) {}
  }

  // Theme management
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = document.getElementById("iconSun");
    const moon = document.getElementById("iconMoon");
    if (sun && moon) {
      sun.style.display = theme === "dark" ? "block" : "none";
      moon.style.display = theme === "dark" ? "none" : "block";
    }
    try {
      localStorage.setItem("mr_portfolio_theme", theme);
    } catch (_) {}
  }

  // Init saved preferences (default: light + English)
  try {
    const savedTheme = localStorage.getItem("mr_portfolio_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    }
    const savedLang = localStorage.getItem("mr_portfolio_lang");
    if (savedLang === "de" || savedLang === "en") {
      applyLanguage(savedLang);
    }
  } catch (_) {}

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Theme button
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Project category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "mohsin512raza@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = translations[currentLang].cnt_copied;
        setTimeout(() => {
          copyFeedback.textContent = "";
        }, 2600);
      } catch (_) {
        copyFeedback.textContent = email;
      }
    });
  }

  // Expandable Privacy / Legal Notice
  const legalToggle = document.getElementById("legalToggle");
  const legalPanel = document.getElementById("legalPanel");
  if (legalToggle && legalPanel) {
    legalToggle.addEventListener("click", () => {
      const isHidden = legalPanel.hasAttribute("hidden");
      if (isHidden) {
        legalPanel.removeAttribute("hidden");
        legalToggle.setAttribute("aria-expanded", "true");
        legalPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        legalPanel.setAttribute("hidden", "");
        legalToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Keep copyright year current
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
