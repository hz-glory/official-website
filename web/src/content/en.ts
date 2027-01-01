import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Glorion Intelligence",
    description:
      "Glorion Intelligence combines business consulting with technical delivery for enterprise AI. Start from one concrete workflow, prove the effect in 30 days, then decide whether to expand.",
  },
  brand: {
    name: "光荣智能",
    nameEn: "Glorion Intelligence",
    tagline: "Start from one business problem. Prove it in 30 days.",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/solutions", label: "Products" },
    { href: "/pilot", label: "30-Day Pilot" },
    { href: "/compute", label: "Compute & APIs" },
    { href: "/industries", label: "Selection guide" },
    { href: "/cases", label: "Case Studies" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ],
  cta: {
    consult: "Request a diagnostic consultation",
    methodology: "Our methodology",
    contact: "Contact us",
    careers: "Join us",
    invest: "Investment inquiry",
    learnMore: "Learn more",
    viewCase: "View details",
    backHome: "Back to home",
    discussCase: "Discuss a similar project",
    compute: "Inquire about compute",
    inquiry: "Complete the procurement form",
    guide: "View trading guide",
    more: "More",
    pilot: "Apply for the 30-day pilot",
  },
  sectionCta: {
    title: "Begin with one concrete business problem",
    sub: "Please provide one time-consuming workflow and a set of anonymized samples. We first confirm the pilot scope, owner, and acceptance metrics, then start a 30-day free pilot. Expansion is considered only after acceptance. If the criteria are not met, there is no obligation to continue.",
    secondaryAbout: "Read the FDE methodology",
  },
  home: {
    hero: {
      brand: "Glorion Intelligence",
      headline: "Business consulting and technical delivery, in one enterprise AI team",
      sub: "Start from one concrete business problem and validate the outcome over 30 days. Success is measured by improvements in efficiency, cost, and quality, rather than by a software handoff alone. One business problem, 30 days, and a no-cost pilot: agree quantitative acceptance criteria first, then decide whether to expand.",
      primaryCta: "Apply for the 30-day free pilot",
      secondaryCta: "View products and delivery modes",
    },
    pain: {
      title: "Three common constraints",
      sub: "Many digital investments do not become operating results. The constraint is rarely a shortage of technology.",
      items: [
        {
          title: "Traditional outsourcing ships deliverables, not outcomes",
          body: "Acceptance closes the project. Whether the system is used, and whether performance improves, often sits outside the vendor’s accountability.",
        },
        {
          title: "Generic products ignore real workflows",
          body: "SaaS and foundation-model tools often struggle to fit concrete processes and imperfect data, and therefore stall after launch.",
        },
        {
          title: "Internal teams want change, but lack a closed loop",
          body: "Diagnosis, co-building, iteration, and KPI delivery rarely connect into one accountable path.",
        },
      ],
    },
    method: {
      title: "The FDE four-step loop",
      sub: "Our forward-deployed team works on site, with consulting and delivery in one engagement. Quantitative acceptance criteria are agreed before implementation begins.",
      steps: [
        {
          title: "Diagnose",
          body: "Map the business goal and the data, then agree measurable acceptance criteria.",
        },
        {
          title: "Co-build on site",
          body: "Engineers work on site and design the approach with the operating team.",
        },
        {
          title: "Iterate in the field",
          body: "Collect operational feedback. If results deviate, access is tightened first to control risk.",
        },
        {
          title: "Accept on results",
          body: "Review efficiency, cost, and quality. Retain effective methods, then adjust the plan.",
        },
      ],
    },
    capabilities: {
      title: "Capability progression",
      sub: "From compute and models, through consulting, custom build, and operations, to reusable industry products.",
      items: [
        {
          title: "Compute and models",
          body: "Lease or purchase RTX 5090, H200, and B300, and assist with domestic and overseas model-API settlement, so compute, models, applications, and delivery remain in one loop.",
        },
        {
          title: "Business and technology consulting",
          body: "Start from one concrete problem and align goals, data, and acceptance criteria that can be verified.",
        },
        {
          title: "Custom development",
          body: "FDE engineers keep consulting and delivery in one team, and add capability on top of systems the client already runs.",
        },
        {
          title: "Long-term operations and iteration",
          body: "After launch, continue iterating against operating metrics and embed effective methods in the operating environment.",
        },
        {
          title: "Industry productization",
          body: "Proven methods can later become reusable industry products. Clients still face one delivery interface.",
        },
      ],
    },
    industries: {
      title: "Typical clients and entry paths",
      sub: "Five common client types each have a preferred entry point. Begin with a scoped pilot, then expand according to acceptance results.",
      primary: [
        {
          title: "Manufacturers",
          body: "Start with a manufacturing agent or a single-department pilot, then extend to scheduling, manufacturing execution, and system connectors.",
        },
        {
          title: "Cross-border brands",
          body: "First test classification and policy matching, then connect content production and customer follow-up.",
        },
        {
          title: "Education and retail",
          body: "Start from one campus or one store with a training platform or commerce mini-program, then copy headquarters templates and follow-up.",
        },
        {
          title: "IT service firms",
          body: "Trial one or two operations and security products, then package log, access, and security lines.",
        },
        {
          title: "Hardware brands",
          body: "Preload AI software on one device line, then extend per-unit licensing to more categories.",
        },
      ],
      secondary: ["Compute and models", "Public services", "Trade coordination"],
    },
    cases: {
      title: "Selected cases",
      sub: "Each project is presented by entry point, closed-loop path, and subsequent expansion. Outcomes follow the acceptance criteria of that project.",
    },
    growth: {
      title: "Engagement model",
      sub: "A free pilot validates the outcome. Expansion is decided by the result. There is no obligation to continue.",
      stages: [
        {
          title: "Paid validation of the operating problem",
          body: "After a successful 30-day free pilot, use 1–3 months to confirm that the approach addresses the operating problem.",
          period: "1–3 months",
        },
        {
          title: "Institutionalize the method as a system",
          body: "Convert effective methods into systems the team can continue to use, and reuse them across more departments.",
          period: "3–6 months",
        },
        {
          title: "Productize reusable capability",
          body: "Proven capability can later be offered more widely, while clients still meet one delivery interface.",
          period: "After 6 months",
        },
      ],
      note: "The next stage begins only when the agreed metrics are met. Timing alone does not advance the engagement.",
    },
    trust: {
      title: "Team & technical judgment",
      sub: "Core leaders bring senior engineering and platform experience from leading technology companies.",
      points: [
        "Deep engineering and platform backgrounds across Alibaba, Ant Group, Huawei, Mogujie, and more",
        "A technical committee that safeguards critical architecture and AI decisions",
        "Consulting and delivery in one loop—so strategy and implementation stay aligned",
      ],
    },
    outlook: {
      title: "Why this moment",
      body: "Foundation models have lowered the cost of building intelligent features. The remaining difficulty is embedding capability into workflows and sustaining operating results. The forward-deployed model closes the gap among field understanding, engineering, and KPI accountability. Matching compute hardware and model APIs determines whether training and inference can run on time and through compliant channels. Repeatable methods and resource coordination determine whether deep projects can become scalable assets.",
    },
    products: {
      eyebrow: "Product system",
      title: "One interface, eight product families",
      sub: "Glorion’s own capability, together with partner and open-source offerings. Clients work through one interface, delivered by FDE engineers, without assembling multiple vendors independently.",
      cta: "View products",
      families: [
        { name: "Agent platforms and delivery", units: "11 units", body: "Our industry agents, plus partner agent platforms." },
        { name: "Enterprise AI stack", units: "12 units", body: "Application, hub, business, and foundation layers." },
        { name: "Growth and customer operations", units: "7 units", body: "Content loops, plus omnichannel service and follow-up." },
        { name: "IT operations and security", units: "38 products", body: "Operations, log, and security tools that can be trialed first." },
        { name: "Productivity tools", units: "18 products", body: "Local-first desktop and mobile tools. Data can stay on the device." },
        { name: "AI infrastructure", units: "6 units", body: "Lightweight, commercially usable runtime components." },
        { name: "Compute and models", units: "4 units", body: "RTX 5090, H200, B300, and model-API inquiries." },
        { name: "AI hardware", units: "4 units", body: "AI displays, portable screens, and frames, with preload licensing." },
      ],
    },
    compute: {
      eyebrow: "New offering",
      title: "Compute brokerage: hardware and model APIs",
      body: "Public hardware models are RTX 5090, H200, and B300, available to lease or purchase. This page does not publish batches or prices. Please submit the inquiry form, and we will confirm specifications, budget, and timing in writing.",
      primaryCta: "Submit the inquiry form",
      secondaryCta: "Inquire about compute",
      pills: ["RTX 5090", "H200", "B300", "Lease / purchase"],
    },
    pilot: {
      eyebrow: "30-day free pilot",
      title: "Complete a scoped delivery before deciding on a contract",
      tagline: "Trust is established through delivery.",
      body: "A one-month, no-cost engineering pilot with a defined scope. We can work with the client’s existing team or deliver a clearly bounded pilot project. If the outcome is satisfactory, a longer partnership can be discussed. There is no obligation to continue.",
      primaryCta: "Apply for the 30-day pilot",
      secondaryCta: "See the full program",
      facts: [
        { label: "Pilot length", value: "30 Days" },
        { label: "Customer cost", value: "$0" },
        { label: "Engagement style", value: "Scope-based" },
        { label: "Follow-on contract", value: "No obligation" },
      ],
    },
    finalCta: {
      title: "Begin with one concrete business problem",
      sub: "Please prepare one time-consuming workflow and a set of anonymized samples. We first agree the pilot scope, owner, and acceptance metrics, then start the 30-day free pilot.",
      items: [
        {
          label: "30-Day Pilot",
          href: "/contact?intent=pilot&from=home-final",
          desc: "One business problem, 30 days, no-cost pilot",
        },
        {
          label: "Client inquiry",
          href: "/contact?intent=client",
          desc: "Book a digital / AI diagnostic",
        },
        {
          label: "Compute & APIs",
          href: "/compute/inquiry",
          desc: "GPU hardware or domestic / overseas model APIs",
        },
        {
          label: "Join us",
          href: "/careers",
          desc: "Work on site with strong engineers",
        },
      ],
    },
  },
  pilot: {
    title: "30-Day Engineering Pilot Program",
    sub: "Validate the partnership with a scoped free pilot before entering a commercial contract.",
    eyebrow: "30-Day Engineering Pilot",
    tagline: "Trust is established through delivery.",
    intro:
      "Start from one concrete business problem. Please provide one time-consuming workflow and a set of anonymized samples. We first agree the pilot scope, owner, and acceptance metrics, then run a 30-day, no-cost pilot. Expansion is considered only after acceptance. If the criteria are not met, there is no obligation to continue.",
    factsTitle: "Pilot framework",
    facts: [
      { label: "Pilot length", value: "30 Days" },
      { label: "Customer cost", value: "$0" },
      { label: "Engagement style", value: "Scope-based" },
      { label: "Follow-on contract", value: "No obligation" },
    ],
    servicesTitle: "Technical services available",
    servicesSub: "Select one or more capabilities for a scoped pilot, and confirm the success criteria before work begins.",
    services: [
      {
        title: "Software Engineering",
        body: "Backend, frontend, and full-stack development for defined tasks and feature delivery.",
      },
      {
        title: "AI & Agent Development",
        body: "AI agents, RAG, LLM integration, and workflow automation.",
      },
      {
        title: "Architecture & Modernization",
        body: "System design, cloud-native architecture, and legacy modernization.",
      },
      {
        title: "Cloud & DevOps",
        body: "Cloud infrastructure, Kubernetes, and CI/CD.",
      },
    ],
    processTitle: "How the pilot works",
    processSub: "Reduce lengthy evaluation and judge long-term fit through delivered results.",
    process: [
      {
        title: "Discovery & Requirements",
        body: "Understand your business and technical needs.",
      },
      {
        title: "Scope & Success Criteria",
        body: "Define the pilot scope and acceptance criteria.",
      },
      {
        title: "30-Day Pilot",
        body: "Build, collaborate, and deliver tangible outcomes.",
      },
      {
        title: "Delivery Review",
        body: "Assess delivery quality and working experience.",
      },
      {
        title: "Commercial Partnership",
        body: "Enter a formal commercial engagement only if both sides choose to.",
      },
    ],
    teamTitle: "Who you work with",
    teamBody:
      "Our team includes experienced engineers from Alibaba and other leading technology companies in China, with expertise in software engineering, system architecture, cloud infrastructure, and AI solutions. We aim to serve clients worldwide with high-quality engineering, establishing trust through delivery rather than a prolonged interview process.",
    referralTitle: "Referrals welcome",
    referralBody:
      "Organizations that wish to introduce teams seeking engineering talent or a development partner are welcome to do so. Referral rewards and preferential terms are available for subsequent formal engagements.",
    ctaTitle: "Start a pilot assessment",
    ctaSub: "Please provide one time-consuming workflow and a set of anonymized samples. We first confirm the pilot scope, owner, and acceptance metrics. Expansion is considered only after acceptance. If the criteria are not met, there is no obligation to continue.",
  },
  about: {
    title: "About Glorion",
    sub: "We work on site, with consulting and delivery held in the same accountability loop.",
    story: {
      title: "Story & vision",
      paragraphs: [
        "Glorion Intelligence was founded on the view that digital and AI programs should not end at go-live acceptance. Many systems become unused after the contract closes, while business teams see little movement in operating metrics.",
        "We chose the Forward Deployed Engineer model over classic outsourcing or a pure product-only path—because effective intelligence happens in the client’s operating reality: workflows, data quality, and how people collaborate.",
        "Our vision is to be a trusted long-term partner: start from one concrete business problem, prove the effect in 30 days, then decide by operating metrics whether to expand. Success is improvement in efficiency, cost, and quality, rather than a software handoff alone.",
        "Alongside on-site intelligence delivery, we now broker compute resources: matching RTX 5090, H200, and B300 for lease or purchase, plus domestic and overseas foundation-model APIs, and coordinating specification confirmation, contracting, and delivery.",
      ],
    },
    method: {
      title: "FDE methodology",
      intro:
        "The FDE model became widely known through practices associated with firms such as Palantir: engineers embed with clients and unite business understanding with technical delivery. Glorion localizes this approach for institutional and industrial contexts in China.",
      palantir: {
        title: "Reference: Forward Deployed Engineers",
        body: "Forward deployment emphasizes co-creation on site: engineers learn the business language, operators join technical trade-offs, and iteration follows real usage. We treat this as a method reference.",
      },
      local: {
        title: "How Glorion practices it locally",
        points: [
          "Our FDE team works on site, with consulting and delivery in one engagement",
          "Quantitative acceptance is agreed first, then reviewed against efficiency, cost, and quality",
          "If operating results deviate, access is tightened before the method is expanded",
          "We can also undertake FDE engagements on partner platforms such as Soiawork and Gravity",
        ],
      },
      lifecycle: {
        title: "Engagement lifecycle",
        steps: [
          "Diagnose: clarify goals and data, then agree measurable acceptance criteria",
          "Co-build on site: engineers design with the operating team",
          "Iterate on site: collect operational feedback and tighten access if results deviate",
          "Accept on results: review efficiency, cost, and quality, then retain effective methods",
        ],
      },
    },
    team: {
      title: "Leadership team",
      sub: "Engineering depth and delivery judgment are how we earn client trust.",
      members: [
        {
          name: "An Shun",
          role: "CEO",
          bio: "Senior technology leader with experience at Alibaba, Youzan, and Red Bear AI; combines engineering leadership with strong team-building practice.",
        },
        {
          name: "Yun Yi",
          role: "CTO",
          bio: "Senior expert from Huawei, Alibaba, and Ant Group; R&D GM at Red Bear AI, focused on complex systems and AI engineering organizations.",
        },
        {
          name: "Byron",
          role: "VP of Engineering",
          bio: "Senior technologist from Dangdang, Alibaba, Mogujie, and Weimob; experienced in large-scale internet systems and platform capabilities.",
        },
        {
          name: "Liu He",
          role: "VP of Delivery",
          bio: "Senior Alibaba engineering and delivery leader; focused on making solutions work in the field and building durable collaboration models.",
        },
        {
          name: "Ye Ping",
          role: "VP of Business",
          bio: "Senior commercial VP with experience at iFLYTEK, eSign, and NetEase, focused on strategic business development and large-account ecosystem partnerships.",
        },
        {
          name: "Qing Fei",
          role: "VP of Quality",
          bio: "Senior Alibaba testing expert; builds quality systems that keep intelligent applications reliable in production.",
        },
      ],
    },
    committee: {
      title: "Technical committee",
      body: "Our technical committee reviews critical architecture choices, AI roadmaps, and major technical risks. The purpose is to ensure that each investment can withstand field validation and long-term evolution.",
    },
  },
  solutions: {
    title: "Products and solutions",
    sub: "Eight product families and about 100 sellable units. Clients meet one interface. FDE engineers deliver it. Specs, price, and timing are confirmed in writing.",
    supplyTitle: "A 1+8 supply structure",
    supplyBody:
      "Glorion’s own capability, seven partners, and one open-source project. Clients work through one interface rather than coordinating multiple vendors independently. FDE engineers implement the selected capability on site and can also undertake FDE engagements on partner platforms.",
    metricNote:
      "Quantitative notes below come from product documents or past project language. They are for selection only. Each client’s result is judged by that project’s acceptance criteria, and is not a performance promise.",
    familiesTitle: "Eight product families",
    familiesSub: "Select a product family first, then a delivery mode. Compute and models remain inquiry-based.",
    families: [
      {
        name: "Agent platforms and delivery",
        units: "11 units",
        body: "Five of our industry agents, plus partner capability such as Soiawork, Agent, data tools, and IDP.",
      },
      {
        name: "Enterprise AI stack",
        units: "12 units",
        body: "YunYi YUWOM is implemented in application, hub, business, and foundation layers, graded by integration readiness.",
      },
      {
        name: "Growth and customer operations",
        units: "7 units",
        body: "KeQu closes the loop from content production to review. Baiying Gravity covers omnichannel service, collections, and care.",
      },
      {
        name: "IT operations and security",
        units: "38 products",
        body: "ManageEngine operations and security products. Trial one or two products first, then combine them as required.",
      },
      {
        name: "Productivity tools",
        units: "18 products",
        body: "Ruoran local-first tools for macOS and mobile. The emphasis is data staying on the device.",
      },
      {
        name: "AI infrastructure",
        units: "6 units",
        body: "The Harnix family: a lightweight runtime under Apache-2.0, usable for development and commercial work.",
      },
      {
        name: "Compute and models",
        units: "4 own units",
        body: "Lease or purchase RTX 5090, H200, and B300, and assist with domestic and overseas model-API settlement. Inquiry only.",
        href: "/compute",
      },
      {
        name: "AI hardware",
        units: "4 units",
        body: "Datou AI displays, portable screens, and frames. AI licenses can be preloaded for hardware partners. Minimum quantities are confirmed in writing.",
      },
    ],
    deliveryTitle: "Eight delivery modes",
    deliverySub: "The same product family can follow more than one commercial and delivery mode. Confirm the mode before defining scope.",
    deliveries: [
      { code: "D1", title: "Project delivery", body: "Deliver a pilot or project scope. Acceptance follows the agreed metrics." },
      { code: "D2", title: "Private deploy + license + on-site", body: "Run in the client environment, with licensing and field support." },
      { code: "D3", title: "SaaS subscription + customization", body: "Subscribe to the standard capability, then customize the workflow." },
      { code: "D4", title: "Agency + original license", body: "Provide the original vendor license through an agency, with implementation coordination." },
      { code: "D5", title: "Download / buyout + online subscription", body: "Fits productivity tools: buy out or subscribe, under the product rules." },
      { code: "D6", title: "Open source + commercial license", body: "Open-source components can be evaluated. Commercial use follows the matching license." },
      { code: "D7", title: "Inquiry", body: "Compute and model APIs do not publish batch prices. Inquire by spec and budget." },
      { code: "D8", title: "Hardware agency + per-unit license", body: "Hardware supply and software licensing are confirmed separately, then extended per unit." },
    ],
    productsTitle: "Core products",
    productsSub: "The information below is for selection. Our industry agents are designed to work with existing systems, rather than requiring those systems to be replaced first.",
    products: [
      {
        name: "Our industry agents",
        body: "Manufacturing, content and GEO, cross-border product compliance, education and training, and commerce mini-programs. Compatible with WorkBuddy, Doubao, Qwen, Soiawork, and AWS Quick Desktop.",
        anchor: "Does not replace the systems already in place",
        fit: "Teams with live business systems that want agent capability added first",
      },
      {
        name: "Soiawork",
        body: "Computer-use agents, an in-house model, and a patent set, for enterprise work that has to be done inside real software screens.",
        anchor: "Product documents: OSWorld 90.2%",
        fit: "Organizations whose work crosses several systems and still depends on dense manual operation",
      },
      {
        name: "YunYi YUWOM stack",
        body: "Graded by integration readiness: add connectors when readiness is high, customize when it is middling, and upgrade the platform first when it is low.",
        anchor: "Implemented by readiness grade",
        fit: "Organizations that need an enterprise AI stack, not a single tool",
      },
      {
        name: "Baiying Gravity",
        body: "Service and follow-up agents across voice, WeCom, WhatsApp, and SMS, with quality checks and alerts. Go-live timing follows project assessment.",
        anchor: "Product documents: omnichannel agents, as fast as about one day",
        fit: "Teams that need service, collections, or care closed across channels",
      },
      {
        name: "KeQu content growth",
        body: "Batch production, execution, return, and review form one loop for multi-account content operations.",
        anchor: "Product documents: content cost −98%, efficiency +90%",
        fit: "Brand and cross-border teams producing content",
      },
      {
        name: "ManageEngine operations and security",
        body: "IT service management, logs, and security operations. Trial first, then decide whether to combine products.",
        anchor: "Trial 1–2 products first; the 30-day window follows vendor rules",
        fit: "IT service firms and companies that need an operations and security baseline",
      },
      {
        name: "Harnix infrastructure",
        body: "A lightweight runtime, built for fast start and extension, and usable in constrained development environments. Performance figures follow product documents and measured tests.",
        anchor: "Product documents: prompt tokens −63%, peak memory about 1/13",
        fit: "Engineering teams that need a controllable AI runtime",
      },
      {
        name: "Our compute and models",
        body: "H200 for training and inference, B300 for higher-spec inference, RTX 5090 for multi-GPU workstations, plus help settling model APIs.",
        anchor: "Inquiry only. Batch prices are not published",
        fit: "Teams that need to lease or buy GPUs, or settle model interfaces together",
      },
      {
        name: "Ruoran productivity tools",
        body: "MuseTerm, WillDeep, some.im, and other local-first tools. AI is built in and does not force a network connection.",
        anchor: "Data can stay on the device",
        fit: "People and small teams sensitive to data leaving the device",
      },
      {
        name: "Datou AI hardware",
        body: "AI displays, portable screens, and frames. Production and channel status follow the current written note.",
        anchor: "AI license preloaded on hardware",
        fit: "Hardware brands that want AI capability on the device",
      },
    ],
    items: [
      {
        title: "Compute and model-API brokerage",
        badge: "New",
        pain: "Training and inference need stable, compliant, clearly specified compute and model interfaces—but supply is fragmented, lease and purchase terms differ, and deployment paths have different compliance requirements.",
        method: "As a matching and coordination partner, we start from the inquiry form—model, lease or purchase, scale, budget, and timing—then match RTX 5090, H200, or B300, and assist with domestic and overseas foundation-model API access and settlement.",
        deliverables: "Specification alignment, supply–demand matching, and contracting / delivery coordination; China and Southeast Asia deployment-path guidance; model-API access and settlement support.",
        fit: "AI companies, institutions, and overseas-facing teams that need GPU systems or leases, or access to domestic and international model APIs.",
      },
      {
        title: "Business & technology consulting",
        pain: "Teams often do not know where to start—weak data foundations, unclear scenario priority, or unrealistic expectations of AI.",
        method: "Start with digital / AI maturity diagnostics across manufacturing and institutional scenarios, then produce an actionable roadmap.",
        deliverables: "Maturity assessment, AI capability review, phased roadmap, and pilot recommendations.",
        fit: "Manufacturers, institutions, and growth companies that want clarity before scaling spend.",
      },
      {
        title: "Custom development",
        pain: "Off-the-shelf tools miss real workflows; in-house builds lack an integrated business-to-engineering path.",
        method: "Deliver agentic process automation (IPA), vertical agents, and integrations—with engineers iterating on site.",
        deliverables: "Production-ready agent / automation solutions, integrations, enablement, and iteration plans.",
        fit: "Teams with concrete operating issues who need production systems rather than demonstration prototypes.",
      },
      {
        title: "Long-term operations & iteration",
        pain: "After launch, drift and process change quietly erase gains without continuous optimization.",
        method: "Provide on-site or cadence-based support with SLAs and improvement loops so systems evolve with the business.",
        deliverables: "Operations support, outcome monitoring, release iteration, and business collaboration routines.",
        fit: "Clients with critical systems who want projects to become durable capability assets.",
      },
      {
        title: "Industry products",
        pain: "Pure custom work does not scale; pure products rarely solve deep scenario problems.",
        method: "After proving value with a client, abstract reusable engines into industry products or information services—such as import-trade operations coordination and government knowledge services.",
        deliverables: "Reusable engines / frameworks and productized offerings (names update as packaging matures).",
        fit: "Partners who want extensible capability from deep collaboration, or who follow our product roadmap.",
      },
    ],
  },
  compute: {
    title: "Compute & model APIs",
    sub: "Glorion now brokers compute resources: matching GPU hardware and domestic and overseas foundation-model APIs, and helping confirm specifications, match supply, and coordinate contracting and delivery.",
    eyebrow: "Compute brokerage",
    intro:
      "Deploying intelligent applications requires more than on-site engineering. It also requires stable, compliant, and clearly specified compute and model interfaces. We match RTX 5090, H200, and B300 for lease or purchase, and can assist with domestic and overseas model API access and settlement. Prices, inventory, and lead times are not published on this page.",
    guideLabel: "View the compute trading guide",
    guideUrl: "https://xiejinian.github.io/tech_docs/glory/nvida.html",
    guideNote:
      "The guide outlines the trading process and rule framework for both sides. This site page is a public introduction only—it is not a quote or a performance commitment.",
    scopesTitle: "Trading scope",
    scopes: [
      {
        title: "Compute hardware",
        body: "Help match RTX 5090, H200, and B300 for lease or purchase. Model, GPU count, interconnect, and facility conditions are written on the inquiry form before we discuss terms.",
      },
      {
        title: "Domestic and overseas model APIs",
        body: "Help connect domestic and overseas model interfaces, and confirm region, settlement, and access arrangements for training, inference, and application integration.",
      },
    ],
    modelsTitle: "Hardware you can inquire about",
    modelsSub: "These three systems are the public catalog. This page does not list batches, inventory, or reference prices. After selecting a model and lease or purchase, please provide specifications, budget, and timing on the inquiry form.",
    leaseCta: "Inquire to lease",
    purchaseCta: "Inquire to buy",
    models: [
      {
        id: "rtx5090",
        name: "NVIDIA RTX 5090",
        tag: "Inference / multi-GPU workstation",
        body: "For inference, fine-tuning, and multi-GPU workstations. Please specify cards per server, memory configuration, and facility requirements on the inquiry form.",
        points: ["Lease or purchase", "Specs and price are confirmed in writing after the inquiry"],
      },
      {
        id: "h200",
        name: "NVIDIA H200",
        tag: "Training + inference",
        body: "Hopper generation for mixed training and inference. Interconnect, memory, and cluster scale need to be written before we match supply.",
        points: ["Lease or purchase", "Please indicate on the form whether delivery can be awaited"],
      },
      {
        id: "b300",
        name: "NVIDIA B300",
        tag: "Higher-spec inference",
        body: "Blackwell Ultra generation for higher-spec inference. Cooling and facility conditions decide whether a deployment is viable.",
        points: ["Lease or purchase", "Note liquid-cooling or other facility needs in the form"],
      },
    ],
    modesTitle: "Commercial modes",
    modes: [
      {
        title: "Lease",
        body: "Use servers for a term. Contract length, payment cadence, and budget are filled on a monthly basis.",
      },
      {
        title: "Purchase",
        body: "Buy the hardware. Budget is the expected contract total. Delivery and acceptance are confirmed in writing after the inquiry.",
      },
    ],
    regionsTitle: "Deployment paths",
    regions: [
      {
        title: "China",
        body: "For teams that need data localization and RMB settlement, sourced and deployed through compliant channels.",
        points: [
          "Supply chain and facility options are relatively complete",
          "Compliant channels are required; facilities need the relevant qualifications",
        ],
      },
      {
        title: "Southeast Asia",
        body: "For overseas-facing applications and inference closer to international users. Local entity and compliance paths should be planned early.",
        points: [
          "Singapore and Malaysia are common discussion destinations",
          "Contracting entity, end-use declarations, and review requirements should be aligned in advance",
        ],
      },
    ],
    processTitle: "How we coordinate",
    processSub: "We do not replace either party as the contracting entity. We help align specifications, lead times, and delivery cadence.",
    process: [
      {
        title: "Clarify the need",
        body: "Training or inference, scale and lead time, deployment location, and whether the need is hardware or a model API.",
      },
      {
        title: "Confirm specifications",
        body: "Align model, memory, GPU count, interconnect, and facility conditions—or the region and settlement method for a model API.",
      },
      {
        title: "Match supply",
        body: "Match available supply by lease or purchase, and by China or Southeast Asia. Avoid comparing prices when specifications are incomplete.",
      },
      {
        title: "Coordinate contracting and delivery",
        body: "Help both sides align contract essentials, acceptance cadence, and next steps toward verifiable delivery.",
      },
    ],
    principlesTitle: "Public principles",
    principles: [
      "Complete specifications before comparing prices: model, memory, GPU count, interconnect, facility, and cooling. If any of these is missing, quotes cannot be compared reliably.",
      "Lease and purchase follow different commercial terms. Whether delivery can be awaited should also be aligned in writing.",
      "Source and deploy through compliant channels. China and Southeast Asia follow different paths; overseas deployments need the entity and reviews planned early.",
      "Align the contract and delivery plan before moving to subsequent funding steps.",
    ],
    ctaTitle: "Submit a compute or model requirement",
    ctaSub: "Please complete the inquiry form. Clearer model, lease or purchase, quantity, budget, and timing make it possible to assess whether the requirement can proceed.",
  },
  computeInquiry: {
    title: "Compute procurement requirements",
    sub: "Please provide specifications, use case, commercial framework, and timing so we can match available supply. This form is for matching only and is not a purchase commitment.",
    eyebrow: "Customer form",
    disclaimer:
      "Information here is used only to match compute resources. It is not a purchase commitment, and we use it only to respond.",
    confirm:
      "I confirm the information is accurate and is provided only for compute-matching evaluation—not as a purchase commitment.",
    required: "Required",
    optional: "Optional",
    submit: "Submit requirements",
    sending: "Sending…",
    success: "We have received your requirements and will match available supply, then follow up.",
    error: "The submission could not be completed. Please try again, or contact us by email.",
    back: "Back to compute & APIs",
    selectedOffer: "Model and lease or purchase are prefilled. You can still edit them before submit.",
    changeOffer: "Choose a different model",
    sections: {
      basic: {
        title: "01 Company & contacts",
        lead: "Company background and procurement contacts",
      },
      specs: {
        title: "02 Compute specifications",
        lead: "Complete specifications improve matching quality",
      },
      scenario: {
        title: "03 Use case & context",
        lead: "Used to match the appropriate resource configuration",
      },
      commercial: {
        title: "04 Contract & funding",
        lead: "A defined commercial framework reduces later disagreement",
      },
      timeline: {
        title: "05 Timing & delivery",
        lead: "State the earliest required date, and whether delivery can be awaited",
      },
      other: {
        title: "06 Other requirements",
        lead: "Compliance, supplier qualifications, and notes",
      },
    },
    labels: {
      company: "Legal company name",
      creditCode: "Unified social credit code",
      registeredCapital: "Registered capital (RMB 10k)",
      revenueRange: "Recent revenue range (approx.)",
      companyType: "Company type",
      companyTypeOther: "Other company type",
      businessDesc: "Core business and AI-related work",
      contactName: "Primary contact name",
      contactTitle: "Title",
      contactPhone: "Phone / WeChat",
      email: "Email",
      decisionMaker: "Final decision maker (if different)",
      contactRole: "This contact’s role in the procurement",
      acquireMode: "Buy / lease preference",
      gpuModels: "Preferred GPU models (multi-select)",
      machineCount: "Number of servers",
      gpusPerMachine: "GPUs per server",
      network: "Compute network",
      storage: "Storage",
      software: "OS / software stack",
      softwareOther: "Other software needs",
      batchDelivery: "Can accept phased delivery",
      location: "Preferred facility region",
      usages: "Primary use (multi-select)",
      usageOther: "Other use",
      loadPattern: "Load pattern",
      existingPlatform: "Existing compute platform",
      projectBackground: "Project background (upstream buyer, government support, etc.)",
      contractTerm: "Preferred contract term",
      paymentStructure: "Acceptable payment structure",
      budgetRange: "Budget scale (monthly rent if leasing, expected contract total if buying)",
      contractingEntity: "Contracting / paying entity if different from the company",
      fundingSource: "Funding source",
      invoice: "Invoice requirements",
      invoiceNote: "Specific tax notes",
      earliestDate: "Earliest needed date",
      latestDate: "Latest acceptable delivery date",
      urgency: "Urgency",
      acceptForward: "Can accept forward / reservation supply",
      hardDeadline: "Hard go-live date",
      hardDeadlineDate: "Hard go-live date value",
      phasedDelivery: "Can start using in batches",
      compliance: "Data security / compliance",
      supplierQual: "Preferred supplier qualifications",
      extraNotes: "Other notes / special requirements",
    },
  },
  industries: {
    title: "Selection guide",
    sub: "Identify the client type first, then the entry point and subsequent expansion. Pilot scope, owner, and acceptance metrics are agreed in writing before the engagement starts.",
    items: [
      {
        title: "Manufacturers",
        priority: "primary",
        persona: "Teams that need AI embedded in shop-floor and planning work, rather than a platform that is unlikely to be used.",
        scenarios: [
          "Start: a manufacturing agent or a single-department pilot",
          "Next: scheduling, manufacturing execution, and system connectors",
          "A shop-floor problem such as cutting or a production board is enough to begin",
        ],
        problems: [
          "Experienced scheduling is hard to reproduce",
          "Shop-floor progress is opaque",
          "Pilots lack an operating metric that can be accepted",
        ],
      },
      {
        title: "Cross-border brands",
        priority: "primary",
        persona: "Products are sold overseas, while classification, policy review, and follow-up sit across different roles.",
        scenarios: [
          "Start: cross-border compliance, beginning with classification and policy matching",
          "Next: multi-account content production",
          "Later: service and customer follow-up",
        ],
        problems: [
          "Compliance judgment depends on manual policy review",
          "Content production and placement lack a feedback loop",
          "Inbound inquiries are not followed through to closure",
        ],
      },
      {
        title: "Education and retail",
        priority: "primary",
        persona: "Validate the method in one campus or one store before considering headquarters replication.",
        scenarios: [
          "Start: a training platform or a commerce mini-program",
          "Next: headquarters templates",
          "Later: follow-up and customer operations",
        ],
        problems: [
          "Store workflows and headquarters requirements are not aligned",
          "Commerce and service touchpoints are split",
          "There is no operating template that can be copied",
        ],
      },
      {
        title: "IT service firms",
        priority: "primary",
        persona: "Teams that need operations and security products they can trial and later combine, rather than purchasing the full set at once.",
        scenarios: [
          "Start: trial 1–2 operations and security products",
          "Next: package log, access, and security lines",
        ],
        problems: [
          "Too many tools, inconsistent figures",
          "Security and operations data are hard to relate",
          "Purchases lack a real-environment trial",
        ],
      },
      {
        title: "Hardware brands",
        priority: "primary",
        persona: "Brands that need AI capability on the device, licensed category by category.",
        scenarios: [
          "Start: preload AI software on one device line",
          "Next: license per unit and extend to more categories",
        ],
        problems: [
          "Hardware supply and software licensing are not confirmed separately",
          "Minimum quantity and delivery cadence are not clearly defined",
          "Prototype, production, and channel status need to be confirmed separately",
        ],
      },
      {
        title: "Compute and foundation-model services",
        priority: "core",
        persona:
          "AI companies, research institutions, and overseas-facing teams that need training / inference compute or access to domestic and overseas foundation-model APIs.",
        scenarios: [
          "RTX 5090 / H200 / B300 lease or purchase",
          "China and Southeast Asia deployment paths",
          "Foundation-model API access and settlement support",
          "Specification confirmation and contracting / delivery coordination",
        ],
        problems: [
          "Fragmented supply makes incomplete specs hard to compare",
          "Lease and purchase terms, lead times, and facility requirements vary widely",
          "Cross-border deployment and compliance paths need early alignment",
        ],
      },
      {
        title: "Public services and institutions",
        priority: "core",
        persona:
          "Large public-service and institutional organizations that require stability, compliance, and auditable long-term construction.",
        scenarios: [
          "Emergency and government knowledge bases with intelligent Q&A",
          "Intelligent customer service, voice navigation, and outbound calling",
          "Cross-system data hubs and flow monitoring",
          "High-volume consumer-protection case handling",
        ],
        problems: [
          "High scale and constraints demand disciplined engineering",
          "Business continuity leaves little room for fragile experiments",
          "Need a trusted long-term partner, not a one-off vendor",
        ],
      },
      {
        title: "Trade & supply-chain digitization",
        priority: "core",
        persona:
          "Import-trade and supply-chain teams with long chains, many documents, and complex handoffs.",
        scenarios: [
          "Contract, container, inventory, and customs coordination",
          "Price-fixing and treasury ledgers",
          "Operating monitors, alerts, and audit trail",
        ],
        problems: [
          "Spreadsheets and chat create silos and duplicate entry",
          "Fulfillment, logistics, and finance disagree on numbers",
          "Complex settlement and controls are hard to close by hand",
        ],
      },
      {
        title: "Agentic process automation",
        priority: "core",
        persona:
          "Growing companies and middle-/back-office teams with repetitive, multi-step workflows.",
        scenarios: [
          "Document processing and information extraction",
          "Cross-system process orchestration",
          "Human-in-the-loop approvals and exception handling",
        ],
        problems: [
          "Classic RPA is brittle against unstructured change",
          "Business rules live in people’s heads and documents",
          "Need an Agent-powered upgrade path beyond scripts",
        ],
      },
      {
        title: "RV / mobility",
        priority: "secondary",
        persona: "Mobility and equipment businesses focused on operations efficiency and customer experience.",
        scenarios: ["Operations scheduling assistance", "Service agents", "Supply and inventory coordination"],
        problems: ["Weak multi-system coordination", "Fragmented customer touchpoints"],
      },
      {
        title: "Human resources / local hiring",
        priority: "secondary",
        persona: "District and industrial-cluster job platforms, and HR service organizations.",
        scenarios: [
          "Multi-channel recruiting platform upgrades",
          "Localized filters and intelligent search",
          "Closed-loop job seeker and employer workflows",
        ],
        problems: [
          "National job boards miss local operating habits",
          "Channels are fragmented and core flows are incomplete",
        ],
      },
      {
        title: "Hospitality / services",
        priority: "secondary",
        persona: "Multi-location service brands seeking consistent quality and frontline efficiency.",
        scenarios: ["Service response assistance", "Operations automation", "Multi-site knowledge sharing"],
        problems: ["High turnover erodes institutional knowledge", "Peak-hour quality is unstable"],
      },
    ],
  },
  cases: {
    title: "Case studies",
    sub: "Each project is presented by entry point, closed-loop path, and subsequent expansion. Cases are anonymized. Outcomes follow the acceptance criteria of that project.",
    labels: {
      challenge: "Background & challenge",
      approach: "How we engaged",
      solution: "Solution overview",
      results: "Outcomes",
      modules: "What we built",
      highlights: "Key highlights",
      applicable: "Where it applies",
      enterpriseTitle: "Industry and growing businesses",
      enterpriseLead:
        "Nesting and cutting, trade documents, local hiring, and import-trade coordination—systems built around the operating constraint that blocks daily work.",
      publicTitle: "Public services",
      publicLead:
        "Emergency knowledge services, intelligent contact centers, and consumer-protection case handling for government operations.",
      entry: "Where it started",
      loop: "How the loop closed",
      expand: "What could expand",
      metricNote: "Outcome figures follow each project’s acceptance criteria. They are not a promise for other clients.",
      stage: "Current stage",
      stageNames: [
        "Stage 1 · Paid validation",
        "Stage 2 · Product abstraction",
        "Stage 3 · External expansion",
      ],
    },
    items: [
      {
        id: "import-trade-platform",
        format: "full",
        group: "enterprise",
        featured: true,
        path: {
          entry: "Start from the operating chain of contracts, containers, inventory, and settlement, and make each role’s work traceable.",
          loop: "Put pricing, customs, treasury ledgers, and operation traces on the same chain.",
          expand: "Once the main chain runs, add cross-border compliance checks and more operating monitors.",
        },
        title: "Import-trade full-chain management platform",
        industry: "Bulk-commodity trade",
        summary:
          "A main chain of contract, container, inventory, pricing, customs, and settlement, moving import trade from spreadsheet and messaging coordination into a traceable operating system.",
        challenge:
          "Import trade is a long chain with many parties, currencies, documents, and time points. Traditional work splits knowledge: sales holds contracts, documentation holds containers, the warehouse holds stock, and finance reconciles again. As volume grows, duplicate entry, inconsistent figures, and difficult tracing increase, and operating judgment arrives too late.",
        approach:
          "We aligned on site around contract, fulfillment, and settlement, converted each role’s work into status-based queues, then added treasury ledgers, document templates, and control traces, so the system would do more than store contracts.",
        solution:
          "A collaboration platform covering master data, contracts, containers, inventory, pricing, customs, funds settlement, and monitoring. Purchase, domestic, and sales contracts link to containers, goods, and funds. Pricing and customs enter each role’s queue by status. Finance keeps ledgers by fund type and handles offsets, overpayments, claims, and other non-standard settlement.",
        modules: [
          {
            title: "Master data and contract chain",
            body: "Unify partners, goods, origin, and permissions. Capture foreign, domestic, and sales contracts—with goods, amounts, payment terms, and attachments on one chain.",
          },
          {
            title: "Container execution and inventory",
            body: "Register containers, bills of lading, carriers, and packing; link inbound/outbound weight allocation so logistics status and stock gaps can be traced back to the contract.",
          },
          {
            title: "Pricing and customs work pools",
            body: "Split queues by not-yet-priced, no-pricing-needed, and priced, and by not-cleared, second filing, and cleared, so each role enters its own list rather than reviewing a master spreadsheet.",
          },
          {
            title: "Settlement and controls",
            body: "Separate ledgers for purchase payments, fulfillment costs, sales receipts, special settlement, and operating cost. Role permissions, login trail, operation trail, and field diffs stay auditable; documents generate from templates.",
          },
          {
            title: "Operating monitor",
            body: "Overview, alerts, and traces in one place—exceptions, accountability, and operating judgment no longer wait for after-the-fact reconciliation.",
          },
        ],
        results: [
          "Contracts track fulfillment, containers, inventory, and settlement, beyond archival storage",
          "Pricing, customs, and alerts enter role queues by status, cutting cross-role reconciliation",
          "Complex settlement (offsets, overpayments, claims, discounts, interest) with an audit trail",
        ],
        highlights: [
          "A complete contract chain covering archive and subsequent execution",
          "Status-based work pools that lower collaboration cost",
          "Engineered delivery that can be deployed and operated over time",
        ],
        applicable: [
          "Import trades centered on lots or containers",
          "Small and mid-size traders that need purchase–logistics–warehouse–sales–finance collaboration",
          "Extendable with approvals, credit, profit analysis, mobile, and external-system integration",
        ],
        disclosure: "medium",
      },
      {
        id: "local-talent-platform",
        format: "full",
        group: "enterprise",
        title: "County talent-hiring platform digital upgrade",
        industry: "Human resources / local hiring",
        summary:
          "Upgrade a traditional job site into a multi-end local talent platform covering search, hiring, communication, and interviews, while preserving existing data and avoiding a full shutdown during cutover.",
        challenge:
          "Local hiring differs from a national job board. Employers need nearby talent, prompt communication, and low-friction posting; job seekers need commute distance, authentic local roles, and simple flows. The legacy site had inconsistent branding, deep filter trees, a weak local and township default, scattered member centers, experience gaps across PC, mobile web, mini program, and app, and fragile upload and messaging paths.",
        approach:
          "We upgraded progressively on the existing business data: unify visual language and core flows first, then localized filters and multi-end collaboration, so the platform could keep running and go live in stages.",
        solution:
          "A unified hiring visual and information architecture; local jobs and talent first, with township-level and wider-area filters; rebuilt job-seeker (resume → search → apply → chat → interview) and employer (post → receive → screen → chat → invite) centers; PC, mobile web, mini program, and native app on one account layer; plus harder uploads, messaging, rate limits, backups, and containerized operations.",
        modules: [
          {
            title: "Brand and page experience",
            body: "Upgrade home, jobs, talent, featured employers, salary lookup, job/company detail, and member centers—one navigation, card, tag, and primary-action language.",
          },
          {
            title: "Localized filters and search",
            body: "Default to local jobs and talent, with township-level geography plus neighboring and out-of-area filters; combine keyword, pay, experience, education, industry, and recency, with room for intelligent search and recommendations.",
          },
          {
            title: "Job-seeker loop",
            body: "Modular profile, intent, education, and work history; resume and certificate uploads; favorites, browsing, applications, interview notices, and privacy settings.",
          },
          {
            title: "Employer hiring desk",
            body: "Hiring overview, job posting and management, resume screening, recommendations and instant chat, interview invites and progress, message reply, plus company profile and verification.",
          },
          {
            title: "Multi-end and reliability",
            body: "Four channels share accounts and data. Native clients are used for high-frequency core work; secure web views cover complex low-frequency work. Upload checks, retries, rate limits, backups, and health checks are strengthened.",
          },
        ],
        results: [
          "Main pages share one visual and interaction language, so the brand is easier to recognize",
          "Job-seeker and hiring flows are continuous; employers can post, screen, chat, and interview",
          "Four channels cover core scenarios with unified accounts and more stable uploads and messaging",
        ],
        highlights: [
          "Localization is not locking a single city: local-first, township reach, and a path to grow",
          "The upgrade covers job-seeker, employer, and production operations, beyond a visual refresh",
          "Progressive upgrade on the existing system, fit for a live hiring platform",
        ],
        applicable: [
          "County- and city-level talent-site upgrades",
          "Digital platforms for HR service firms",
          "Park, association, and industrial-cluster hiring platforms",
          "Projects extending from PC sites to mini programs and apps",
        ],
        disclosure: "medium",
      },
      {
        id: "ai-cutting",
        format: "brief",
        group: "enterprise",
        featured: true,
        path: {
          entry: "Start from shop-floor cutting, and first put a nesting plan and a production board into operation.",
          loop: "Orders and sheet constraints become a computable cutting plan, with progress on the board.",
          expand: "After validation, connect a manufacturing agent and a fuller scheduling and execution capability.",
        },
        title: "Shop-floor AI nesting and cutting",
        industry: "Smart manufacturing / SME",
        summary:
          "Use algorithms to nest and schedule cutting, reduce material waste, and show live status on a production board. A processing plant can start from one shop-floor constraint, rather than a manufacturing system that is unlikely to be adopted.",
        challenge:
          "Nesting still depends on a few experienced staff: planning is slow, leftover stock is high, and live status has limited visibility, so material cost and due dates are hard to control.",
        approach:
          "Start with one line’s cutting step: put a computable nesting plan and a production board into operation, then expand to neighboring processes after validation.",
        solution:
          "AI nesting plus a production board: take orders and sheet constraints, propose an executable cutting plan, and keep shop-floor status on the same board so teams can compare and adjust.",
        results: [
          "Nesting plans can be computed and compared, reducing dependence on informal handover",
          "Progress is visible on the board, so exceptions show up sooner",
          "A small loop that can go live, then connect to broader planning and process work",
        ],
        highlights: [
          "An SME manufacturer can start with one shop-floor closed loop",
          "Nesting and the production board are delivered together, without first building an unused platform",
        ],
        applicable: [
          "Sheet, profile, and similar cutting shops",
          "Plants that want less waste first, then a wider digital path",
        ],
        disclosure: "medium",
      },
      {
        id: "ai-trade-docs",
        format: "brief",
        group: "enterprise",
        title: "AI generation of trade documents",
        industry: "Trade supply chain / SME",
        summary:
          "Move contracts, invoices, packing lists and other trade documents from re-keying to AI-assisted drafting and review, so documentation staff can focus on exceptions rather than retyping every form.",
        challenge:
          "Document types are numerous, fields are repeated, and manual entry is error-prone. When volume rises, documentation becomes the bottleneck; incorrect documents then delay customs, settlement, and delivery.",
        approach:
          "Cover the most-used document types and review rules first as a daily drafting assistant, rather than integrating every external system at the outset.",
        solution:
          "Draft documents from existing contract and cargo data, check completeness and consistency by rule, then confirm before export or archive, removing re-keying from the critical path.",
        results: [
          "Common documents pull master data automatically, with less duplicate entry",
          "Obvious gaps and mismatches can be caught before submit",
          "Staff review exceptions instead of filling every field again",
        ],
        highlights: [
          "A short-cycle loop for small and mid-size trade teams",
          "Drafting and checking in one process, so incorrect documents have less impact on fulfillment",
        ],
        applicable: [
          "Exporters whose documents still move on spreadsheets",
          "Supply-chain teams that want documentation throughput first",
        ],
        disclosure: "medium",
      },
      {
        id: "skills-market",
        format: "brief",
        group: "enterprise",
        title: "Internal skills and knowledge market for manufacturers",
        industry: "Equipment manufacturing / knowledge",
        summary:
          "Turn experienced staff knowledge and scattered files into an internal skills market, so process, maintenance, and operating knowledge can be searched and reused, and new hires can become productive sooner.",
        challenge:
          "Critical skill sits with a few experienced staff. Technical files are stored in shared drives and messaging tools. New hires take longer to become productive, and the same questions are asked and answered repeatedly.",
        approach:
          "Capture high-frequency skills and typical issues first as a searchable internal market, then add expert notes and incentives as usage proves out.",
        solution:
          "An internal skills and knowledge entry: skill cards, experience notes, and Q&A search in one place, so line staff can find a usable method by process or fault type without repeated personal inquiry.",
        results: [
          "High-frequency skills become searchable items rather than informal verbal handover",
          "Similar issues can reuse what already worked",
          "A single place for later expert collaboration and training packs",
        ],
        highlights: [
          "A manufacturer can start with knowledge capture, not a heavy knowledge platform",
          "The skills market turns experience into a reusable asset",
        ],
        applicable: [
          "Plants where process and repair know-how sits with a few people",
          "Equipment and processing teams that need a shorter ramp for the line",
        ],
        disclosure: "medium",
      },
      {
        id: "consumer-protection",
        format: "full",
        group: "public",
        featured: true,
        path: {
          entry: "Start from intake and routing of complaints, and cut duplicate entry across systems.",
          loop: "Handling, return, quality checks, and risk alerts sit on the same closed loop.",
          expand: "Once the loop is stable, extend omnichannel service and more public-service scenes.",
        },
        title: "Integrated internet consumer-protection handling",
        industry: "Market regulation / public-sector digital",
        summary:
          "A “one library, one platform, one cockpit” architecture for complaints and reports, with the national complaints platform and local handling on the same closed loop.",
        challenge:
          "Online consumer complaints are high-volume and time-bound. Limited staff put mediation quality under pressure, and complex procedures are easy to overlook. Systems were built in batches with scattered data; the case repository was weakly used for outbreak warning. Cases diverted from the national platform still risked duplicate entry, with key results difficult to write back.",
        approach:
          "We rebuilt handling flows with the operations team, putting data fusion, case work, risk warning, and cross-platform collaboration in one architecture: centralized intake and dispatch first, then complex cases and prevention.",
        solution:
          "A themed consumer-protection library fusing national complaint data and assigned/transferred clues, with entity and key-person risk warning; an integrated platform for ordinary cases and overlapping complaint/case scenes; and a digital cockpit. Local handling round-trips with the national complaints platform at first review, verification, and closure—less duplicate entry, results written back.",
        results: [
          "Centralized intake, intelligent dispatch, and online handling of complex cases",
          "A shift from reactive handling to risk warning and prevention",
          "National and local systems collaborate so handling can write back and close the loop",
        ],
        highlights: [
          "“One library, one platform, one cockpit” covering data, operations, and decisions",
          "AI risk warning for high-volume online consumer protection",
          "Cross-platform collaboration that cuts duplicate entry",
        ],
        applicable: [
          "Very large-scale complaint, report, and clue handling",
          "Market-regulation scenarios that need risk warning and a digital cockpit",
        ],
        disclosure: "low",
      },
      {
        id: "emergency-knowledge",
        format: "full",
        group: "public",
        title: "Emergency-management intelligent knowledge base",
        industry: "Emergency management / public-sector digital",
        summary:
          "An intelligent knowledge system covering accidents, natural disasters, regulations, and emergency plans—supporting monitoring, enforcement, and rescue with searchable knowledge.",
        challenge:
          "Emergency knowledge is large and heterogeneous; much of it had not been digitized or structured. A graph foundation existed, but unified handling, after-action warning, relationship models, similar-object analysis, and time-series analysis were still too weak for frontline search and Q&A.",
        approach:
          "We defined knowledge scope and service scenarios with the operations team, then co-built in stages across processing, construction, and graph applications, so the library could be operated after handover.",
        solution:
          "Professional libraries for accidents, natural disasters, laws and regulations, emergency plans, and emergency knowledge; unified management of heterogeneous sources; graph analysis for relationships, similar objects, and time series; and a portal for intelligent search, Q&A, and recommendations.",
        results: [
          "Professional knowledge bases covering the emergency-management domain",
          "A chain from knowledge graph to search, Q&A, and recommendations",
          "Heterogeneous knowledge that can be managed and analyzed in more than one dimension",
        ],
        highlights: [
          "A complete path from knowledge engineering to intelligent applications",
          "Graph visualization for relationship and time-series analysis",
        ],
        disclosure: "low",
      },
      {
        id: "municipal-police-ivr",
        format: "full",
        group: "public",
        title: "Public-security intelligent contact center and voice portal",
        industry: "Public security / public-sector digital",
        summary:
          "Upgrade intelligent customer service across voice navigation, human handoff, outbound calling, and recording—turning high-frequency public inquiries into an operable full-chain voice service.",
        challenge:
          "Public inquiries cover high-frequency services such as household registration and entry-exit. The legacy contact center needed simultaneous upgrades across the voice robot, IVR, human handoff, SMS, recording, business-system integration, and precinct-level phone access before it could serve the full scene—not a single-point robot demo.",
        approach:
          "Live call flow was treated as the operating field. The voice portal, contact center, and business systems were designed as one path: navigation and human handoff first, then outbound calling, SMS, and recording into the ticket archive.",
        solution:
          "An intelligent voice robot with a redesigned IVR so calls reach a robot node; real-time human handoff; SMS and ticket-system invocation; connections to household-registration, entry-exit, and other business systems; outbound calling for precinct phones; and ongoing voice/text navigation operations.",
        results: [
          "Coverage of high-frequency inquiries such as household registration and entry-exit",
          "A closed loop from navigation through handoff, outbound, and recording",
          "Integration across the contact center, SMS, tickets, and business systems",
        ],
        highlights: [
          "Full-chain voice intelligence across the contact-center workflow",
          "Service that can reach precinct-level phone access",
        ],
        disclosure: "low",
      },
    ],
  },

  insights: {
    title: "Insights",
    sub: "Methodology notes, industry observations, and project retrospectives—field experience made shareable.",
    categories: ["Methodology", "Industry trends", "Project retrospectives"],
    empty: "Additional articles are in preparation. To discuss a specific topic, please contact us through the Contact page.",
    placeholders: [
      {
        title: "Why FDE beats turnkey outsourcing for AI programs",
        category: "Methodology",
        excerpt:
          "The hard part is not calling a model—it is workflows, data quality, and how organizations collaborate.",
      },
      {
        title: "In smart manufacturing, which scenario shows KPIs first?",
        category: "Industry trends",
        excerpt:
          "From exception response to quality assistance, selection should follow milestones rather than conceptual proposals.",
      },
      {
        title: "From POC to reusable engine: pacing what we learned",
        category: "Project retrospectives",
        excerpt:
          "Stage gates, metric definitions, and IP boundaries decide whether a project becomes an asset.",
      },
    ],
  },
  careers: {
    title: "Careers",
    sub: "For engineers and consultants who work in the client’s operating environment and turn technology into measurable business outcomes.",
    why: {
      title: "Why Glorion",
      points: [
        "Real operating environments, accountable to business KPIs and delivered results",
        "Technical committee and learning systems that invest in craft",
        "A full path across consulting, engineering, delivery, and productization",
        "Collaboration with colleagues who bring experience from leading technology platforms",
      ],
    },
    culture: {
      title: "Culture & working style",
      body: "Forward-deployed work requires communication and empathy: team members must understand business language and explain technical constraints clearly. We favor candor, short feedback loops, and measurable outcomes. Growth comes from turning ambiguous needs into verifiable milestones.",
    },
    roles: {
      title: "Open roles",
      empty: "Roles update continuously—open applications are welcome.",
      items: [
        {
          title: "Forward Deployed Engineer",
          type: "Full-time",
          loc: "Hangzhou / client sites",
        },
        {
          title: "AI Application Engineer",
          type: "Full-time",
          loc: "Hangzhou",
        },
        {
          title: "Digital Transformation Consultant",
          type: "Full-time",
          loc: "Hangzhou / hybrid",
        },
      ],
    },
  },
  contact: {
    title: "Contact",
    sub: "Please describe your requirement. We will respond as soon as possible.",
    office: "Office",
    officeValue: "Hangzhou, China",
    form: {
      intent: "Inquiry type",
      intents: [
        { value: "pilot", label: "30-day pilot application" },
        { value: "client", label: "Client partnership" },
        { value: "compute", label: "Compute & model APIs" },
        { value: "career", label: "Careers" },
        { value: "invest", label: "Investment" },
      ],
      name: "Name",
      email: "Email",
      company: "Company / organization",
      message: "Describe one time-consuming workflow, the anonymized samples you can provide, and the acceptance metrics you expect",
      submit: "Submit",
      sending: "Sending…",
      success: "We have received your message and will respond shortly.",
      error: "The submission could not be completed. Please try again, or contact us by email.",
      notConfigured:
        "Inquiry delivery is not configured yet. Please try again later or use the published contact details.",
      privacyNote:
        "We only use your submission to respond to this inquiry—not for unsolicited marketing.",
      computeHint: "to match GPU and model resources faster. You can also leave a short note below.",
    },
  },
  footer: {
    blurb:
      "Glorion Intelligence — business consulting and technical delivery for enterprise AI. Start from one concrete problem and prove the effect in 30 days.",
    rights: "© Glorion Intelligence. All rights reserved.",
  },
};
