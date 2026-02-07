const fallbackData = {
  kicker: "Petit-dejeuner entreprise en Suisse romande",
  title: "Offrez a vos equipes une pause qui donne envie de venir au bureau.",
  subtitle:
    "passpain.ch livre des paniers artisanaux pour vos matins d'equipe, reunions et evenements internes. Une seule commande, une livraison fiable, des produits qui plaisent vraiment.",
  problem:
    "Organiser des moments d'equipe prend du temps: comparer des offres, verifier les allergies, relancer les fournisseurs et gerer les imprevus le matin.",
  solution:
    "Vous choisissez votre formule, vos contraintes et votre frequence. passpain gere la coordination artisan, la logistique et la regularite des livraisons.",
  highlights: [
    { text: "Moins de charge admin pour vos equipes internes." },
    { text: "Des livraisons ponctuelles sur votre site." },
    { text: "Une qualite artisanale qui valorise votre culture d'entreprise." }
  ],
  marketStats: [
    { value: "24h", label: "Pour recevoir une proposition adaptee" },
    { value: "1 clic", label: "Pour reprogrammer une livraison" },
    { value: "100%", label: "Formules modulables (allergenes, sale/sucre)" },
    { value: "365j", label: "Possibilite de planning recurrent" }
  ],
  offers: [
    {
      name: "Formule Bureau",
      price: "6-9 CHF / pers.",
      description:
        "Pour vos petits-dejeuners internes hebdomadaires. Mix viennoiseries, pains artisanaux et options boisson."
    },
    {
      name: "Formule Reunion",
      price: "9-14 CHF / pers.",
      description:
        "Pour comites, ateliers et reunions clients. Offre plus complete avec options salees et alternatives alimentaires."
    },
    {
      name: "Formule Evenement",
      price: "15-25 CHF / pers.",
      description:
        "Pour lancements, celebrations et accueil partenaires. Presentation premium et assortiment sur mesure."
    }
  ],
  features: [
    {
      title: "1. Brief rapide",
      description:
        "Vous indiquez taille d'equipe, frequence et contraintes alimentaires. En moins de 2 minutes c'est cale."
    },
    {
      title: "2. Proposition claire",
      description:
        "Vous recevez une recommandation de formule et un prix indicatif selon votre contexte."
    },
    {
      title: "3. Livraison fiable",
      description:
        "Les artisans partenaires preparent, passpain coordonne, votre equipe recoit sans friction."
    },
    {
      title: "4. Ajustements continus",
      description:
        "Vous adaptez quantites, contenu et frequence selon les retours internes et l'occupation des bureaux."
    }
  ],
  testimonials: [
    {
      quote:
        "On a gagne un temps enorme. Avant on gerait 3 fournisseurs differents, maintenant tout passe par un seul flux.",
      author: "Office Manager",
      company: "Scale-up SaaS, Lausanne"
    },
    {
      quote:
        "La qualite est constante et les options allergenes sont bien gerees. Nos equipes attendent ce moment chaque semaine.",
      author: "Responsable RH",
      company: "Cabinet conseil, Geneve"
    },
    {
      quote:
        "Simple, fiable, bon. C'est exactement ce qu'il nous fallait pour nos reunions clients du mardi matin.",
      author: "Direction Operations",
      company: "Societe industrielle, Nyon"
    }
  ],
  faqs: [
    {
      question: "Quel est le minimum de commande ?",
      answer:
        "Le minimum depend de la zone et de la formule. En general, nous commencons a partir d'une equipe d'environ 10 personnes."
    },
    {
      question: "Peut-on gerer les allergies et preferences ?",
      answer:
        "Oui. Sans gluten, sans lactose, vegetarien et autres contraintes peuvent etre integrees dans vos commandes recurrentes."
    },
    {
      question: "Peut-on commander ponctuellement et en recurrent ?",
      answer:
        "Oui. Vous pouvez tester en one-shot puis passer sur une frequence hebdomadaire ou bi-mensuelle."
    },
    {
      question: "Dans quelles villes livrez-vous ?",
      answer:
        "Nous ciblons l'arc lemanique (Geneve, Nyon, Lausanne et environs) en phase initiale."
    }
  ]
};

function setText(selector, text) {
  const el = document.querySelector(selector);
  if (el && typeof text === "string" && text.trim()) {
    el.textContent = text;
  }
}

function renderList(containerId, items, template) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(items) || items.length === 0) {
    return;
  }

  container.innerHTML = "";
  items.forEach((item, idx) => {
    const node = template(item, idx);
    if (node) {
      container.appendChild(node);
    }
  });
}

function buildSimpleLi(text) {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
}

function renderLanding(data) {
  setText("#hero-kicker", data.kicker);
  setText("#hero-title", data.title);
  setText("#hero-subtitle", data.subtitle);
  setText("#problem-text", data.problem);
  setText("#solution-text", data.solution);

  renderList("hero-highlights", data.highlights, (item) => buildSimpleLi(item?.text || ""));

  renderList("market-stats", data.marketStats, (item) => {
    const block = document.createElement("article");
    block.className = "stat";
    block.innerHTML = `<strong>${item?.value || "-"}</strong><span>${item?.label || ""}</span>`;
    return block;
  });

  renderList("offers-list", data.offers, (item) => {
    const block = document.createElement("article");
    block.className = "card";
    block.innerHTML = `
      <h3>${item?.name || "Offre"}</h3>
      <p class="price">${item?.price || "Sur devis"}</p>
      <p>${item?.description || ""}</p>
    `;
    return block;
  });

  renderList("features-list", data.features, (item) => {
    const block = document.createElement("article");
    block.className = "card";
    block.innerHTML = `
      <h3>${item?.title || "Etape"}</h3>
      <p>${item?.description || ""}</p>
    `;
    return block;
  });

  renderList("testimonials-list", data.testimonials, (item) => {
    const block = document.createElement("article");
    block.className = "card";
    block.innerHTML = `
      <p class="quote">"${item?.quote || ""}"</p>
      <p class="quote-meta"><strong>${item?.author || "Client"}</strong><br />${item?.company || ""}</p>
    `;
    return block;
  });

  renderList("faq-list", data.faqs, (item) => {
    const block = document.createElement("article");
    block.className = "card faq-item";
    block.innerHTML = `
      <h3>${item?.question || "Question"}</h3>
      <p>${item?.answer || ""}</p>
    `;
    return block;
  });
}

async function fetchSanityLanding(config) {
  const query = `*[_type == "landingPage" && slug.current == "home"][0]{
    kicker,
    title,
    subtitle,
    problem,
    solution,
    highlights[]{text},
    marketStats[]{value, label},
    offers[]{name, price, description},
    features[]{title, description},
    testimonials[]{quote, author, company},
    faqs[]{question, answer}
  }`;

  const base = `https://${config.projectId}.api.sanity.io/${config.apiVersion}`;
  const endpoint = `${base}/data/query/${config.dataset}?query=${encodeURIComponent(query)}`;
  const response = await fetch(endpoint, {
    headers: config.useCdn ? { "Cache-Control": "max-age=120" } : {}
  });

  if (!response.ok) {
    throw new Error(`Sanity query failed (${response.status})`);
  }

  const payload = await response.json();
  return payload?.result;
}

async function boot() {
  const appConfig = window.PASSPAIN_CONFIG?.sanity;
  if (!appConfig?.enabled) {
    renderLanding(fallbackData);
    return;
  }

  try {
    const remoteData = await fetchSanityLanding(appConfig);
    renderLanding({ ...fallbackData, ...(remoteData || {}) });
  } catch (error) {
    console.warn("Sanity unavailable, fallback local data in use.", error);
    renderLanding(fallbackData);
  }
}

boot();
