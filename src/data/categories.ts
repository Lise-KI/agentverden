export type Category = {
  slug: string;
  name: string;
  description: string;
  count: number;
  en: { name: string; description: string };
};

export const categories: Category[] = [
  {
    slug: "penger-regninger",
    name: "Penger, regninger & støtte",
    description:
      "Ukrevde penger, refusjoner, oppsagte abonnement, lavere regninger, skatt og forsikring.",
    count: 0,
    en: { name: "Money, bills & benefits", description: "Unclaimed money, refunds, cancelled subscriptions, lower bills, tax and insurance." },
  },
  {
    slug: "hus-hverdag",
    name: "Hus & hverdagsliv",
    description: "Husholdning, ærend hjemme, planlegging og daglige rutiner.",
    count: 0,
    en: { name: "Home & everyday life", description: "Household chores, errands at home, planning and daily routines." },
  },
  {
    slug: "shopping-errend",
    name: "Shopping & ærend",
    description: "Kjøp, salg, bestillinger og praktiske ærend.",
    count: 0,
    en: { name: "Shopping & errands", description: "Buying, selling, orders and practical errands." },
  },
  {
    slug: "reise-bestilling",
    name: "Reise & bestillinger",
    description: "Reisebooking, restaurantbord, billetter og overvåking av tilbud.",
    count: 0,
    en: { name: "Travel & bookings", description: "Trip bookings, restaurant tables, tickets and deal tracking." },
  },
  {
    slug: "jobb-drift",
    name: "Jobb & drift",
    description: "Arbeidsoppgaver, interne prosesser og driftsautomatisering.",
    count: 0,
    en: { name: "Work & operations", description: "Work tasks, internal processes and operations automation." },
  },
  {
    slug: "salg-markedsforing",
    name: "Salg, markedsføring & support",
    description: "Leadgenerering, kundeservice og markedsføringsautomatisering.",
    count: 0,
    en: { name: "Sales, marketing & support", description: "Lead generation, customer service and marketing automation." },
  },
  {
    slug: "forskning-kunnskap",
    name: "Forskning & kunnskap",
    description: "Research, analyse og kunnskapsinnhenting.",
    count: 0,
    en: { name: "Research & knowledge", description: "Research, analysis and gathering knowledge." },
  },
  {
    slug: "innhold-kreativt",
    name: "Innhold & kreativt",
    description: "Tekst, bilder, video og annet kreativt innhold.",
    count: 0,
    en: { name: "Content & creative", description: "Writing, images, video and other creative work." },
  },
  {
    slug: "programvare-devops",
    name: "Programvare & DevOps",
    description: "Koding, vibe coding, deploy og utviklerverktøy.",
    count: 0,
    en: { name: "Software & DevOps", description: "Coding, vibe coding, deployment and developer tools." },
  },
  {
    slug: "spill-simulering",
    name: "Spill & simulering",
    description: "Videospill, spillbotter og simuleringer.",
    count: 0,
    en: { name: "Games & simulation", description: "Video games, game bots and simulations." },
  },
  {
    slug: "sikkerhet-vitenskap",
    name: "Sikkerhet, vitenskap & maskinvare",
    description: "Sikkerhet, forskning og fysisk maskinvare.",
    count: 0,
    en: { name: "Security, science & hardware", description: "Security, research and physical hardware." },
  },
];
