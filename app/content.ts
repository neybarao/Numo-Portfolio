// All page copy lives here. The page, the metadata and the structured data read
// from the same source, so what search engines get always matches what people see.

export const site = {
  url: "https://designwithnumo.com",
  name: "Numo",
  email: "hello@designwithnumo.com",
  title: "Numo | Product design studio for SaaS, apps and websites",
  description:
    "Numo is an independent product design studio. Product design, prototypes, design systems, websites and branding for digital products.",
};

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "formats", label: "How we work" },
  { id: "questions", label: "Questions" },
];

export const situations = [
  {
    title: "Your team is good and out of time",
    text: "The schedule has no room left to evolve the product with care. Numo takes on the design work and keeps it moving alongside your roadmap.",
  },
  {
    title: "Rework costs more than the work",
    text: "Screens get built, questioned and built again. A prototype settles the decision before anyone writes the code.",
  },
  {
    title: "Every release looks a little different",
    text: "Buttons, patterns and exceptions pile up as the product grows. A design system gives the team one set of decisions to build on.",
  },
];

export const services = [
  {
    image: "web",
    alt: "Two people seen from below through a glass floor, holding a large coral diamond-shaped frame",
    name: "Web design and websites",
    description:
      "For companies whose site no longer explains what they are worth. Numo designs and delivers the site, from concept to launch.",
    tags: ["Company sites", "Landing pages", "One-page sites"],
  },
  {
    image: "product",
    alt: "Woman with silver hair holding a small coral diamond-shaped frame up to the window light",
    name: "Product design",
    description:
      "For product ideas that need a shape people can use. Interface and experience design for SaaS, apps and platforms.",
    tags: ["SaaS", "Apps", "Platforms"],
  },
  {
    image: "strategy",
    alt: "Aerial view of six people and their long shadows around a coral diamond-shaped frame on an empty square",
    name: "Product strategy and structure",
    description:
      "For teams that have more requests than direction. Numo diagnoses the product, organizes its information architecture and sets the priorities.",
    tags: ["New products", "Redesigns", "Diagnosis"],
  },
  {
    image: "prototype",
    alt: "Man with round glasses studying a white cardboard model behind a finished coral diamond-shaped frame on his worktable",
    name: "Prototyping",
    description:
      "For ideas that should be tested before development starts. You get a navigable prototype to put in front of users, partners or investors.",
    tags: ["Proof of concept", "Validation", "Pitch"],
  },
  {
    image: "system",
    alt: "Man in a black suit standing at the end of a tunnel of white diamond-shaped frames, one of them coral",
    name: "Design systems",
    description:
      "For products that grew faster than their rules. Components, patterns and documentation that keep new screens consistent.",
    tags: ["Components", "Patterns", "Documentation"],
  },
  {
    image: "identity",
    alt: "Woman hanging from ropes on a tall white facade while she fixes a coral diamond-shaped frame to the wall",
    name: "Identity and branding",
    description:
      "For products whose brand has fallen behind their ambition. A visual identity with the guidelines to apply it everywhere.",
    tags: ["Identity", "Guidelines", "Application"],
  },
];

export const formats = [
  {
    name: "Fixed scope",
    when: "The problem and the deliverable are clear.",
    how: "Scope, timeline and price are agreed before the work starts, with checkpoints along the way.",
    get: "The finished design with its documentation.",
    fit: "A website, a redesign or a design system with a clear brief.",
  },
  {
    name: "Open scope",
    when: "The need is clear and some answers are missing.",
    how: "Weekly or biweekly cycles. Priorities can change between one cycle and the next.",
    get: "A clear output at the end of every cycle.",
    fit: "Early-stage startups and products with a roadmap still taking shape.",
  },
  {
    name: "Team extension",
    when: "Your team needs more design capacity.",
    how: "Numo joins your team and follows your processes, tools and rituals.",
    get: "Ongoing design work inside your own workflow.",
    fit: "Companies with constant design needs and no time for a hiring cycle.",
  },
];

export const questions = [
  {
    q: "What does Numo do?",
    a: "Numo is an independent product design studio. It designs SaaS products, apps, platforms and websites, and also takes on product strategy, prototyping, design systems and brand identity.",
  },
  {
    q: "Who will I work with?",
    a: "You work directly with the designer who leads Numo, from the first conversation to the final delivery.",
  },
  {
    q: "Do I need a finished brief to start?",
    a: "No. Tell us what is stuck and what you already know. If the scope is still open, the work can run in weekly or biweekly cycles while the answers take shape.",
  },
  {
    q: "How much does a project cost?",
    a: "The price depends on the scope, the timeline and the format. The first conversation is free. For fixed scope projects, you then get a detailed proposal with scope, timeline and investment.",
  },
  {
    q: "Does Numo also build what it designs?",
    a: "Websites go from concept to live site. For digital products, Numo delivers the interface design and a navigable prototype that your engineering team can build from.",
  },
  {
    q: "Where is Numo based?",
    a: "Numo works remotely from Campo Grande, Brazil, with clients anywhere.",
  },
];
