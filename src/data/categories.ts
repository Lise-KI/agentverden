export type Category = {
  slug: string;
  name: string;
  // Kort navn til emnerutene på forsiden. Det lange navnet brukes ellers.
  short: string;
  description: string;
  count: number;
  en: { name: string; short: string; description: string };
};

export const categories: Category[] = [
  {
    slug: "penger-regninger",
    name: "Penger, regninger & støtte",
    short: "Penger og regninger",
    description:
      "Ukrevde penger, refusjoner, oppsagte abonnement, lavere regninger, skatt og forsikring.",
    count: 0,
    en: { name: "Money, bills & benefits", short: "Money and bills", description: "Unclaimed money, refunds, cancelled subscriptions, lower bills, tax and insurance." },
  },
  {
    slug: "hus-hverdag",
    name: "Hus & hverdagsliv",
    short: "Hus og hverdag",
    description: "Husholdning, ærend hjemme, planlegging og daglige rutiner.",
    count: 0,
    en: { name: "Home & everyday life", short: "Home and everyday life", description: "Household chores, errands at home, planning and daily routines." },
  },
  {
    slug: "shopping-errend",
    name: "Shopping & ærend",
    short: "Shopping og ærend",
    description: "Kjøp, salg, bestillinger og praktiske ærend.",
    count: 0,
    en: { name: "Shopping & errands", short: "Shopping and errands", description: "Buying, selling, orders and practical errands." },
  },
  {
    slug: "reise-bestilling",
    name: "Reise & bestillinger",
    short: "Reise og bestillinger",
    description: "Reisebooking, restaurantbord, billetter og overvåking av tilbud.",
    count: 0,
    en: { name: "Travel & bookings", short: "Travel and bookings", description: "Trip bookings, restaurant tables, tickets and deal tracking." },
  },
  {
    slug: "jobb-drift",
    name: "Jobb & drift",
    short: "Jobb og drift",
    description: "Arbeidsoppgaver, interne prosesser og driftsautomatisering.",
    count: 0,
    en: { name: "Work & operations", short: "Work and operations", description: "Work tasks, internal processes and operations automation." },
  },
  {
    slug: "salg-markedsforing",
    name: "Salg, markedsføring & support",
    short: "Salg og kundeservice",
    description: "Leadgenerering, kundeservice og markedsføringsautomatisering.",
    count: 0,
    en: { name: "Sales, marketing & support", short: "Sales and support", description: "Lead generation, customer service and marketing automation." },
  },
  {
    slug: "forskning-kunnskap",
    name: "Forskning & kunnskap",
    short: "Research og kunnskap",
    description: "Research, analyse og kunnskapsinnhenting.",
    count: 0,
    en: { name: "Research & knowledge", short: "Research", description: "Research, analysis and gathering knowledge." },
  },
  {
    slug: "innhold-kreativt",
    name: "Innhold & kreativt",
    short: "Tekst, bilde og video",
    description: "Tekst, bilder, video og annet kreativt innhold.",
    count: 0,
    en: { name: "Content & creative", short: "Text, images and video", description: "Writing, images, video and other creative work." },
  },
  {
    slug: "programvare-devops",
    name: "Programvare & DevOps",
    short: "Programvare og koding",
    description: "Koding, vibe coding, deploy og utviklerverktøy.",
    count: 0,
    en: { name: "Software & DevOps", short: "Software and coding", description: "Coding, vibe coding, deployment and developer tools." },
  },
  {
    slug: "spill-simulering",
    name: "Spill & simulering",
    short: "Spill",
    description: "Videospill, spillbotter og simuleringer.",
    count: 0,
    en: { name: "Games & simulation", short: "Games", description: "Video games, game bots and simulations." },
  },
  {
    slug: "sikkerhet-vitenskap",
    name: "Sikkerhet, vitenskap & maskinvare",
    short: "Sikkerhet og maskinvare",
    description: "Sikkerhet, forskning og fysisk maskinvare.",
    count: 0,
    en: { name: "Security, science & hardware", short: "Security and hardware", description: "Security, research and physical hardware." },
  },
];
