// Contenu du CV de Papa FALL — source unique pour la page portfolio (cv.html)
// et pour les PDF téléchargeables (cv/print.html). Chaque texte existe en { fr, en }.
window.CV = {
  name: "Papa FALL",
  photo: "assets/papa-fall.jpg",
  title: {
    fr: "Statisticien & Ingénieur en Intelligence Artificielle et Big Data",
    en: "Statistician · Artificial Intelligence & Big Data Engineer"
  },
  tagline: {
    fr: "Je transforme la donnée en décisions mesurables.",
    en: "I turn data into measurable decisions."
  },
  contact: {
    email: "pafndio@gmail.com",
    phone: "+221 77 344 84 85",
    phoneHref: "+221773448485",
    location: { fr: "Ouakam, Dakar — Sénégal", en: "Ouakam, Dakar — Senegal" },
    web: "pafia.tech",
    linkedin: "linkedin.com/in/papa-fall-27b386a3"
  },
  stats: [
    { n: 10, suffix: "+", fr: "années d'expérience", en: "years of experience" },
    { n: 22, suffix: "", fr: "expériences professionnelles", en: "professional engagements" },
    { n: 3, suffix: "", fr: "diplômes en stats, info & IA", en: "degrees in stats, CS & AI" },
    { n: 4, suffix: "", fr: "langues parlées", en: "spoken languages" }
  ],
  profile: {
    fr: "Professionnel expérimenté en suivi-évaluation, recherche et management de programmes, avec plus de 10 années d'expérience dans des contextes humanitaires, institutionnels et de développement — ONG internationales, instituts de recherche, institutions publiques, entrepreneuriat et milieu universitaire. Statisticien de formation, spécialisé en technologies de la donnée, Intelligence Artificielle et Big Data, je conçois des systèmes de suivi-évaluation digitalisés et des tableaux de bord décisionnels qui mobilisent l'automatisation, l'analytique prédictive et la visualisation pour renforcer la planification, le pilotage de la performance et la redevabilité. Ancien Coordonnateur National et Manager Pays, aujourd'hui fondateur et Directeur Général de PAFIA, je combine rigueur analytique, innovation technologique et vision orientée impact.",
    en: "Experienced professional in monitoring & evaluation, research and programme management, with 10+ years across humanitarian, institutional and development contexts — international NGOs, research institutes, public institutions, entrepreneurship and academia. A statistician by training specialising in data technologies, Artificial Intelligence and Big Data, I design digital M&E systems and decision dashboards that harness automation, predictive analytics and visualisation to strengthen planning, performance management and accountability. Former National Programme Coordinator and Country Manager, now founder and CEO of PAFIA, I combine analytical rigour, technological innovation and an impact-driven vision."
  },
  // La chaîne de valeur décisionnelle : de la donnée brute à l'impact
  chain: [
    { k: "01", fr: ["Collecter", "Enquêtes mobiles et bases de données fiables, du terrain au serveur."], en: ["Collect", "Mobile surveys and reliable databases, from the field to the server."], tools: ["KoboToolbox", "SurveyCTO", "ODK", "Magpi"] },
    { k: "02", fr: ["Analyser", "Statistique, modélisation et analyse quanti/quali rigoureuse."], en: ["Analyse", "Statistics, modelling and rigorous quantitative/qualitative analysis."], tools: ["Python", "R", "Excel", "Stats"] },
    { k: "03", fr: ["Prédire & automatiser", "Modèles d'IA, analytique prédictive et automatisation des processus de S&E."], en: ["Predict & automate", "AI models, predictive analytics and M&E process automation."], tools: ["Machine Learning", "Big Data", "Cloud AI", "API"] },
    { k: "04", fr: ["Décider", "Tableaux de bord et visualisations qui éclairent la décision et la redevabilité."], en: ["Decide", "Dashboards and visualisations that inform decisions and accountability."], tools: ["Power BI", "Tableau", "QGIS", "Django · Flask"] }
  ],
  skills: [
    { v: 5, fr: "Statistique et analyse de données", en: "Statistics & data analysis" },
    { v: 5, fr: "Intelligence Artificielle et Big Data", en: "Artificial Intelligence & Big Data" },
    { v: 5, fr: "Management & suivi-évaluation de projets", en: "Project management and M&E" },
    { v: 5, fr: "SIG & data viz (QGIS, Tableau, Power BI)", en: "GIS & data viz (QGIS, Tableau, Power BI)" },
    { v: 5, fr: "Collecte mobile (Kobo, SurveyCTO, Magpi, ODK)", en: "Mobile data collection (Kobo, SurveyCTO, Magpi, ODK)" },
    { v: 5, fr: "Formation & mentorat", en: "Training & mentoring" },
    { v: 4, fr: "Programmation Python / R & applications (Django, Flask, Cloud AI, API)", en: "Python / R programming & apps (Django, Flask, Cloud AI, API)" }
  ],
  languages: [
    { v: 5, fr: "Wolof", en: "Wolof" },
    { v: 5, fr: "Français", en: "French" },
    { v: 4, fr: "Anglais", en: "English" },
    { v: 2, fr: "Arabe", en: "Arabic" }
  ],
  education: [
    { years: "2021 — 2023", fr: ["Master 2 Intelligence Artificielle et Big Data", "École Supérieure Polytechnique — Université Cheikh Anta Diop, Dakar"], en: ["Master's degree, Artificial Intelligence & Big Data", "Polytechnic School (ESP) — Cheikh Anta Diop University, Dakar"] },
    { years: "2019 — 2020", fr: ["Licence Mathématiques Appliquées et Informatique, option Génie Logiciel", "Université Numérique Cheikh Hamidou Kane, Dakar"], en: ["Bachelor, Applied Mathematics & Computer Science — Software Engineering", "Cheikh Hamidou Kane Digital University, Dakar"] },
    { years: "2012 — 2014", fr: ["Diplôme de Technicien Supérieur en Statistique et Informatique Appliquée", "IEFSAGEP — Institut d'Études et de Formation en Statistique Appliquée et Gestion de Projets, Dakar"], en: ["Higher Technician Diploma, Applied Statistics & Computer Science", "IEFSAGEP — Institute of Applied Statistics and Project Management, Dakar"] }
  ],
  courses: [
    { years: "2026", id: "260304601023077", fr: "Certification de participation (Chine) — Formation des Jeunes Leaders des partis politiques africains sur l'économie de basse altitude (drones) et l'Intelligence Artificielle au service de la transformation numérique — Jinhua University of Vocational Training", en: "Certificate of participation (China) — Young Leaders of African Political Parties training on the low-altitude economy (drones) and Artificial Intelligence for digital transformation — Jinhua University of Vocational Training" },
    { years: "2022", fr: "Certification en engagement civique — Académie africaine d'engagement civique, Université de Géorgie", en: "Certification in Civic Engagement — African Academy of Civic Engagement, University of Georgia" }
  ],
  // key: rôle mis en avant (détaillé) ; les autres apparaissent en version compacte
  experience: [
    { key: true, from: "2025-05", to: null, org: "PAFIA", fr: { role: "Directeur Général & Fondateur", place: "PAFIA — Performance, Automatisation, Fiabilité by IA", pts: ["Start-up innovante spécialisée dans l'intelligence artificielle pour le management et le suivi-évaluation de projets.", "Pilotage stratégique, développement de solutions IA et accompagnement des organisations."] }, en: { role: "CEO & Founder", place: "PAFIA — Performance, Automation, Fiability with AI", pts: ["Innovative start-up specialising in Artificial Intelligence for project management and monitoring & evaluation.", "Strategic leadership, AI solution development and support to organisations."] } },
    { key: true, from: "2024-01", to: null, org: "UN-CHK", fr: { role: "Mentor en Intelligence Artificielle", place: "Université Numérique Cheikh Hamidou Kane (UN-CHK)", pts: ["Accompagnement des apprenants du programme FORCE-N dans la réalisation de leurs projets en intelligence artificielle."] }, en: { role: "Artificial Intelligence Mentor", place: "Cheikh Hamidou Kane Digital University (UN-CHK)", pts: ["Supporting FORCE-N programme learners in delivering their Artificial Intelligence projects."] } },
    { key: true, from: "2024-01", to: "2025-10", org: "Free The Slaves", fr: { role: "Manager Pays", place: "ONG Free The Slaves, Sénégal", pts: ["Représentation de FTS auprès des agences gouvernementales et des organisations de la société civile ; appui à la recherche et à l'évaluation.", "Définition et mise en œuvre d'une stratégie contextualisée de lutte contre la traite des êtres humains dans les communautés cibles.", "Coordination des partenaires de mise en œuvre : visites terrain, budgets, outils de suivi, d'apprentissage et d'évaluation.", "Mobilisation de fonds : rédaction et revue de propositions ; renforcement des capacités des OSC partenaires."] }, en: { role: "Country Manager", place: "NGO Free The Slaves, Senegal", pts: ["Represented FTS with government agencies and civil society organisations; supported research and evaluation.", "Defined and implemented a context-driven strategy against human trafficking in targeted communities.", "Coordinated implementing partners: field visits, budgets, monitoring, learning and evaluation tools.", "Fundraising: writing and reviewing proposals; strengthening the capacity of CSO partners."] } },
    { key: true, from: "2021-03", to: "2023-12", org: "Free The Slaves", fr: { role: "Coordonnateur National des Programmes", place: "ONG Free The Slaves, Sénégal", pts: ["Coordination nationale des programmes de lutte contre l'exploitation et la traite au Sénégal."] }, en: { role: "National Programme Coordinator", place: "NGO Free The Slaves, Senegal", pts: ["National coordination of programmes against exploitation and trafficking in Senegal."] } },
    { from: "2021-01", to: "2021-03", org: "Free The Slaves", fr: { role: "Consultant de recherche", place: "ONG Free The Slaves", pts: ["Recherche-action « Renforcer la résilience face à l'exploitation au Sénégal dans le contexte de la Covid-19 »."] }, en: { role: "Research Consultant", place: "NGO Free The Slaves", pts: ["Action research: “Building resilience against exploitation in Senegal in the context of Covid-19”."] } },
    { key: true, from: "2020-02", to: "2020-09", org: "UvA", fr: { role: "Coordonnateur de recherche", place: "Institut de recherche en sciences sociales — Université d'Amsterdam", pts: ["Évaluation finale quanti/quali du programme Her Choice au Sénégal."] }, en: { role: "Research Coordinator", place: "Institute for Social Science Research — University of Amsterdam", pts: ["Final qualitative/quantitative evaluation of the Her Choice programme in Senegal."] } },
    { from: "2019-08", to: "2020-01", org: "COGEMAP", fr: { role: "Consultant en évaluation qualitative et quantitative", place: "Cabinet COGEMAP / CNCPV — Direction de la Coopération Technique", pts: ["Élaboration du premier rapport national sur le volontariat au Sénégal."] }, en: { role: "Qualitative & Quantitative Evaluation Consultant", place: "COGEMAP / CNCPV — Technical Cooperation Directorate", pts: ["Drafted the first national report on volunteering in Senegal."] } },
    { from: "2019-07", to: "2019-08", org: "Enda", fr: { role: "Consultant de recherche", place: "Enda Jeunesse Action", pts: ["Étude baseline sur les abus sexuels — projet SIDA CSO."] }, en: { role: "Research Consultant", place: "Enda Jeunesse Action", pts: ["Baseline study on sexual abuse — SIDA CSO project."] } },
    { from: "2018-01", to: "2018-09", org: "UvA", fr: { role: "Coordonnateur de recherche", place: "Institut de recherche en sciences sociales — Université d'Amsterdam", pts: ["Évaluation à mi-parcours du programme Her Choice au Sénégal."] }, en: { role: "Research Coordinator", place: "Institute for Social Science Research — University of Amsterdam", pts: ["Mid-term evaluation of the Her Choice programme in Senegal."] } },
    { from: "2017-10", to: "2018-08", org: "Enda", fr: { role: "Gestionnaire de base de données", place: "ONG Enda Jeunesse Action", pts: ["Projet Bus Rapid Transit (BRT) — CETUD."] }, en: { role: "Database Manager", place: "NGO Enda Jeunesse Action", pts: ["Bus Rapid Transit (BRT) project — CETUD."] } },
    { from: "2017-05", to: "2017-06", org: "STATAFRICA", fr: { role: "Consultant Data Manager", place: "Cabinet STATAFRICA pour IntraHealth", pts: ["Conception et déploiement de questionnaires sur applications mobiles — étude de base du projet Neema."] }, en: { role: "Data Manager Consultant", place: "STATAFRICA for IntraHealth", pts: ["Designed and deployed mobile-app questionnaires — Neema project baseline study."] } },
    { from: "2016-12", to: "2017-01", org: "Enda", fr: { role: "Consultant analyste de données", place: "ONG Enda Jeunesse Action", pts: ["Rapport statistique du recensement des enfants — projet Zone Libre de Travail des Enfants (ZLTE)."] }, en: { role: "Data Analyst Consultant", place: "NGO Enda Jeunesse Action", pts: ["Statistical report of the child census — Child Labour Free Zone (ZLTE) project."] } },
    { from: "2016-09", to: "2016-09", org: "Enda", fr: { role: "Consultant analyste de données", place: "ONG Enda Jeunesse Action, Pikine", pts: ["Traitement et analyse de l'enquête de référence sur la situation des enfants à Pikine."] }, en: { role: "Data Analyst Consultant", place: "NGO Enda Jeunesse Action, Pikine", pts: ["Processing and analysis of the baseline survey on children in Pikine."] } },
    { from: "2016-08", to: "2016-09", org: "SRSD", fr: { role: "Chef d'équipe / Superviseur", place: "Service régional de la Statistique et de la Démographie, Fatick", pts: ["Enquête du Programme National de Bourses de Sécurité Familiale (PNBSF)."] }, en: { role: "Team Leader / Supervisor", place: "Regional Statistics and Demography Service, Fatick", pts: ["National Family Security Grant Programme (PNBSF) survey."] } },
    { from: "2016-06", to: "2016-09", org: "SRSD", fr: { role: "Stagiaire chargé d'études", place: "Service régional de la Statistique et de la Démographie, Fatick", pts: [] }, en: { role: "Research Intern", place: "Regional Statistics and Demography Service, Fatick", pts: [] } },
    { from: "2016-05", to: "2016-05", org: "Inefsagep", fr: { role: "Technicien d'enquête", place: "Cabinet Inefsagep pour Save the Children", pts: ["Évaluation du projet de prévention et de préparation à la maladie à virus Ebola, région de Kédougou."] }, en: { role: "Field Survey Technician", place: "Inefsagep for Save the Children", pts: ["Evaluation of the Ebola Virus Disease prevention and preparedness project, Kédougou region."] } },
    { from: "2016-01", to: "2016-03", org: "Enda", fr: { role: "Consultant analyste de données", place: "ONG Enda Jeunesse Action, Dakar — Pikine", pts: ["Saisie, traitement, analyse et rédaction du rapport statistique."] }, en: { role: "Data Analyst Consultant", place: "NGO Enda Jeunesse Action, Dakar — Pikine", pts: ["Data entry, processing, analysis and statistical report writing."] } },
    { from: "2015-12", to: "2016-01", org: "Enda", fr: { role: "Consultant analyste de données", place: "ONG Enda Jeunesse Action, Dakar — Kolda", pts: ["Étude sur la situation des enfants dans les régions de Dakar et de Kolda."] }, en: { role: "Data Analyst Consultant", place: "NGO Enda Jeunesse Action, Dakar — Kolda", pts: ["Study on the situation of children in the Dakar and Kolda regions."] } },
    { from: "2015-08", to: "2015-09", org: "Inefsagep", fr: { role: "Agent de collecte de données", place: "Inefsagep pour le Ministère de la Santé, Save the Children, CRS, Christian Aid", pts: ["Enquête CAP sur le virus Ebola."] }, en: { role: "Data Collection Agent", place: "Inefsagep for the Ministry of Health, Save the Children, CRS, Christian Aid", pts: ["KAP survey on the Ebola virus."] } },
    { from: "2014-05", to: "2014-06", org: "ANSD", fr: { role: "Prestataire de services", place: "Agence Nationale de la Statistique et de la Démographie", pts: ["Enquête post-censitaire du RGPHAE 2013 — opération Conciliation."] }, en: { role: "Service Provider", place: "National Agency for Statistics and Demography", pts: ["Post-census survey of the 2013 General Census (RGPHAE) — Reconciliation operation."] } },
    { from: "2014-04", to: "2014-05", org: "ANSD", fr: { role: "Prestataire de services", place: "Agence Nationale de la Statistique et de la Démographie", pts: ["Enquête post-censitaire du RGPHAE 2013 — opération Appariement."] }, en: { role: "Service Provider", place: "National Agency for Statistics and Demography", pts: ["Post-census survey of the 2013 General Census (RGPHAE) — Matching operation."] } }
  ],
  interests: [
    { fr: "Recherche sur l'automatisation du suivi-évaluation par l'intelligence artificielle", en: "Research on automating monitoring & evaluation with artificial intelligence" },
    { fr: "Modèles d'IA pour l'agriculture de précision et la santé", en: "AI models for precision agriculture and healthcare" },
    { fr: "Promotion de l'éducation et de la formation des OSC, notamment en STEM", en: "Promoting education and CSO training, especially in STEM" },
    { fr: "Engagement associatif : éducation, sciences, droits humains et justice sociale", en: "Civic engagement: education, science, human rights and social justice" },
    { fr: "Karaté, natation, fitness et Scrabble", en: "Karate, swimming, fitness and Scrabble" }
  ]
};
