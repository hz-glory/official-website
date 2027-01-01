export type Locale = "zh" | "en";

export type NavItem = {
  href: string;
  label: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  results: string[];
  modules?: { title: string; body: string }[];
  highlights?: string[];
  applicable?: string[];
  format?: "full" | "brief";
  group?: "enterprise" | "public";
  featured?: boolean;
  path?: { entry: string; loop: string; expand: string };
  stage?: {
    current: 1 | 2 | 3;
    note: string;
  };
  disclosure: "high" | "medium" | "low";
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    nameEn: string;
    tagline: string;
  };
  nav: NavItem[];
  cta: {
    consult: string;
    methodology: string;
    contact: string;
    careers: string;
    invest: string;
    learnMore: string;
    viewCase: string;
    backHome: string;
    discussCase: string;
    compute: string;
    inquiry: string;
    guide: string;
    more: string;
    pilot: string;
  };
  sectionCta: {
    title: string;
    sub: string;
    secondaryAbout: string;
  };
  home: {
    hero: {
      brand: string;
      headline: string;
      sub: string;
      primaryCta: string;
      secondaryCta: string;
    };
    pain: {
      title: string;
      sub: string;
      items: { title: string; body: string }[];
    };
    method: {
      title: string;
      sub: string;
      steps: { title: string; body: string }[];
    };
    capabilities: {
      title: string;
      sub: string;
      items: { title: string; body: string }[];
    };
    industries: {
      title: string;
      sub: string;
      primary: { title: string; body: string }[];
      secondary: string[];
    };
    cases: {
      title: string;
      sub: string;
    };
    growth: {
      title: string;
      sub: string;
      stages: { title: string; body: string; period: string }[];
      note: string;
    };
    trust: {
      title: string;
      sub: string;
      points: string[];
    };
    outlook: {
      title: string;
      body: string;
    };
    products: {
      eyebrow: string;
      title: string;
      sub: string;
      cta: string;
      families: { name: string; units: string; body: string }[];
    };
    compute: {
      eyebrow: string;
      title: string;
      body: string;
      primaryCta: string;
      secondaryCta: string;
      pills: string[];
    };
    pilot: {
      eyebrow: string;
      title: string;
      tagline: string;
      body: string;
      primaryCta: string;
      secondaryCta: string;
      facts: { label: string; value: string }[];
    };
    finalCta: {
      title: string;
      sub: string;
      items: { label: string; href: string; desc: string }[];
    };
  };
  pilot: {
    title: string;
    sub: string;
    eyebrow: string;
    tagline: string;
    intro: string;
    factsTitle: string;
    facts: { label: string; value: string }[];
    servicesTitle: string;
    servicesSub: string;
    services: { title: string; body: string }[];
    processTitle: string;
    processSub: string;
    process: { title: string; body: string }[];
    teamTitle: string;
    teamBody: string;
    referralTitle: string;
    referralBody: string;
    ctaTitle: string;
    ctaSub: string;
  };
  about: {
    title: string;
    sub: string;
    story: { title: string; paragraphs: string[] };
    method: {
      title: string;
      intro: string;
      palantir: { title: string; body: string };
      local: { title: string; points: string[] };
      lifecycle: { title: string; steps: string[] };
    };
    team: { title: string; sub: string; members: TeamMember[] };
    committee: { title: string; body: string };
  };
  solutions: {
    title: string;
    sub: string;
    supplyTitle: string;
    supplyBody: string;
    metricNote: string;
    familiesTitle: string;
    familiesSub: string;
    families: { name: string; units: string; body: string; href?: string }[];
    deliveryTitle: string;
    deliverySub: string;
    deliveries: { code: string; title: string; body: string }[];
    productsTitle: string;
    productsSub: string;
    products: { name: string; body: string; anchor: string; fit: string }[];
    items: {
      title: string;
      badge?: string;
      pain: string;
      method: string;
      deliverables: string;
      fit: string;
    }[];
  };
  compute: {
    title: string;
    sub: string;
    eyebrow: string;
    intro: string;
    guideLabel: string;
    guideUrl: string;
    guideNote: string;
    scopesTitle: string;
    scopes: { title: string; body: string }[];
    modelsTitle: string;
    modelsSub: string;
    leaseCta: string;
    purchaseCta: string;
    models: { id: string; name: string; tag: string; body: string; points: string[] }[];
    modesTitle: string;
    modes: { title: string; body: string }[];
    regionsTitle: string;
    regions: { title: string; body: string; points: string[] }[];
    processTitle: string;
    processSub: string;
    process: { title: string; body: string }[];
    principlesTitle: string;
    principles: string[];
    ctaTitle: string;
    ctaSub: string;
  };
  computeInquiry: {
    title: string;
    sub: string;
    eyebrow: string;
    disclaimer: string;
    confirm: string;
    required: string;
    optional: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    back: string;
    selectedOffer: string;
    changeOffer: string;
    sections: {
      basic: { title: string; lead: string };
      specs: { title: string; lead: string };
      scenario: { title: string; lead: string };
      commercial: { title: string; lead: string };
      timeline: { title: string; lead: string };
      other: { title: string; lead: string };
    };
    labels: Record<string, string>;
  };
  industries: {
    title: string;
    sub: string;
    items: {
      title: string;
      priority: "primary" | "core" | "secondary";
      persona: string;
      scenarios: string[];
      problems: string[];
    }[];
  };
  cases: {
    title: string;
    sub: string;
    labels: {
      challenge: string;
      approach: string;
      solution: string;
      results: string;
      modules: string;
      highlights: string;
      applicable: string;
      enterpriseTitle: string;
      enterpriseLead: string;
      publicTitle: string;
      publicLead: string;
      entry: string;
      loop: string;
      expand: string;
      metricNote: string;
      stage: string;
      stageNames: [string, string, string];
    };
    items: CaseStudy[];
  };
  insights: {
    title: string;
    sub: string;
    categories: string[];
    empty: string;
    placeholders: { title: string; category: string; excerpt: string }[];
  };
  careers: {
    title: string;
    sub: string;
    why: { title: string; points: string[] };
    culture: { title: string; body: string };
    roles: { title: string; empty: string; items: { title: string; type: string; loc: string }[] };
  };
  contact: {
    title: string;
    sub: string;
    office: string;
    officeValue: string;
    form: {
      intent: string;
      intents: { value: string; label: string }[];
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      notConfigured: string;
      privacyNote: string;
      computeHint: string;
    };
  };
  footer: {
    blurb: string;
    rights: string;
  };
};
