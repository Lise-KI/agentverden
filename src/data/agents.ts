export type Agent = {
  slug: string;
  name: string;
  initials: string;
  count: number;
  nameEn?: string; // bare der navnet er norsk
};

// Søketittel og kort innledning per agent og språk. Innledningen sier bare
// hva agenten er, uten priser eller annet som endrer seg ofte.
export type AgentSeo = { title: string; lead: string };

export const agentSeo: Record<string, { no: AgentSeo; en: AgentSeo }> = {
  chatgpt: {
    no: { title: "ChatGPT på norsk: hva folk bruker den til", lead: "ChatGPT er AI-assistenten fra OpenAI. Du skriver til den på vanlig norsk, og den svarer, skriver utkast, forklarer og hjelper deg å planlegge." },
    en: { title: "ChatGPT use cases: real everyday examples", lead: "ChatGPT is the AI assistant from OpenAI. You write to it in plain language, and it answers, drafts, explains and helps you plan." },
  },
  "chatgpt-agent": {
    no: { title: "ChatGPT Agent: eksempler på hva den gjør", lead: "ChatGPT Agent er modusen i ChatGPT der AI-en selv bruker nettleser og verktøy for å løse en oppgave, og spør deg før viktige steg." },
    en: { title: "ChatGPT Agent use cases: real examples", lead: "ChatGPT Agent is the mode in ChatGPT where the AI uses a browser and tools on its own to finish a task, and asks you before important steps." },
  },
  claude: {
    no: { title: "Claude på norsk: hva folk bruker den til", lead: "Claude er AI-assistenten fra Anthropic. Du kan skrive til den på norsk og få hjelp med tekst, dokumenter, analyser og planlegging." },
    en: { title: "Claude use cases: real everyday examples", lead: "Claude is the AI assistant from Anthropic. It helps with writing, documents, analysis and planning, in plain language." },
  },
  "claude-code": {
    no: { title: "Claude Code: eksempler på hva folk bygger", lead: "Claude Code er kodeagenten fra Anthropic. Den leser og endrer filer og kjører kommandoer, så du kan lage verktøy og nettsider uten å kunne programmere selv." },
    en: { title: "Claude Code examples: what people build", lead: "Claude Code is the coding agent from Anthropic. It reads and edits files and runs commands, so you can build tools and websites without being a programmer." },
  },
  "claude-cowork": {
    no: { title: "Claude Cowork: eksempler på hva folk gjør", lead: "Claude Cowork er agenten i Claude-appen som jobber med filene og oppgavene dine på datamaskinen, mens du følger med og godkjenner." },
    en: { title: "Claude Cowork use cases: real examples", lead: "Claude Cowork is the agent in the Claude app that works with the files and tasks on your computer while you watch and approve." },
  },
  codex: {
    no: { title: "Codex: eksempler på hva folk lager med den", lead: "Codex er kodeagenten fra OpenAI. Du beskriver hva du vil ha, og den skriver og tester koden for deg." },
    en: { title: "Codex use cases: what people build with it", lead: "Codex is the coding agent from OpenAI. You describe what you want, and it writes and tests the code for you." },
  },
  gemini: {
    no: { title: "Gemini på norsk: hva folk bruker den til", lead: "Gemini er AI-assistenten fra Google. Den henger sammen med Gmail, Kalender og resten av Google, og kan hjelpe med både spørsmål og små oppgaver." },
    en: { title: "Gemini use cases: real everyday examples", lead: "Gemini is the AI assistant from Google. It works with Gmail, Calendar and the rest of Google, and helps with questions and small tasks." },
  },
  "grok-bot": {
    no: { title: "Grok Bot: eksempler på hva den kan gjøre", lead: "Grok Bot bygger på Grok, AI-en fra xAI, og kan ta seg av større oppgaver som bestillinger på dine vegne." },
    en: { title: "Grok Bot use cases: real examples", lead: "Grok Bot builds on Grok, the AI from xAI, and can handle larger tasks such as bookings on your behalf." },
  },
  manus: {
    no: { title: "Manus AI: eksempler på hva folk bruker den til", lead: "Manus er en AI-agent som selv planlegger og gjennomfører oppgaver i flere steg, som reiseplaner, research og enkle nettsider." },
    en: { title: "Manus AI use cases: real examples", lead: "Manus is an AI agent that plans and carries out multi-step tasks on its own, such as travel plans, research and simple websites." },
  },
  "meta-muse": {
    no: { title: "Meta Muse: eksempler på hva folk bruker den til", lead: "Meta Muse kommer fra Meta og kan kobles til e-post og kalender og hjelpe deg å planlegge dagen." },
    en: { title: "Meta Muse use cases: real examples", lead: "Meta Muse comes from Meta and can connect to email and calendar and help you plan your day." },
  },
  n8n: {
    no: { title: "n8n: AI-automatisering med ekte eksempler", lead: "n8n er et automatiseringsverktøy der du kobler sammen apper i arbeidsflyter, også med AI-agenter som gjør deler av jobben." },
    en: { title: "n8n use cases: AI automation examples", lead: "n8n is an automation tool where you connect apps into workflows, including AI agents that do parts of the work." },
  },
  openclaw: {
    no: { title: "OpenClaw: eksempler på hva folk bruker den til", lead: "OpenClaw er en personlig AI-assistent med åpen kildekode som du kjører selv, og som du snakker med via chat-apper." },
    en: { title: "OpenClaw use cases: what people actually do", lead: "OpenClaw is an open-source personal AI assistant you run yourself and talk to through chat apps." },
  },
  "egen-agent": {
    no: { title: "Lag din egen AI-agent: ekte eksempler", lead: "Noen bygger sin egen agent, ofte koblet til Telegram, e-post eller kalender. Her ser du hvordan andre har gjort det." },
    en: { title: "Build your own AI agent: real examples", lead: "Some people build their own agent, often connected to Telegram, email or a calendar. Here is how others have done it." },
  },
};

export const agents: Agent[] = [
  { slug: "grok-bot", name: "Grok Bot", initials: "GB", count: 0 },
  { slug: "claude-code", name: "Claude Code", initials: "CC", count: 0 },
  { slug: "claude", name: "Claude", initials: "CL", count: 0 },
  { slug: "n8n", name: "n8n", initials: "N8", count: 0 },
  { slug: "openclaw", name: "OpenClaw", initials: "OC", count: 0 },
  { slug: "chatgpt-agent", name: "ChatGPT Agent", initials: "GA", count: 0 },
  { slug: "claude-cowork", name: "Claude Cowork", initials: "CW", count: 0 },
  { slug: "codex", name: "Codex", initials: "CX", count: 0 },
  { slug: "meta-muse", name: "Meta Muse", initials: "MM", count: 0 },
  { slug: "gemini", name: "Gemini", initials: "GE", count: 0 },
  { slug: "chatgpt", name: "ChatGPT", initials: "GP", count: 0 },
  { slug: "manus", name: "Manus", initials: "MA", count: 0 },
  { slug: "egen-agent", name: "Egen agent", nameEn: "Custom agent", initials: "··", count: 0 },
];
