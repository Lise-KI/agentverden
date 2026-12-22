// Guider (pilarsider). Norsk og engelsk er skrevet hver for seg med egne ord,
// ikke oversatt. Priser og planer er sjekket mot leverandørenes egne sider på
// datoen i `sources`, og skal sjekkes på nytt når guiden oppdateres.
// Lenker i tekst skrives som [tekst](/sti/); interne stier får riktig språk.
import type { Lang } from "@/i18n/lang";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
  examples?: string[]; // id-er i useCases.ts (bare gjennomgåtte vises)
};

export type GuideText = {
  title: string;
  seoTitle?: string;
  description: string;
  lead: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};

export type Guide = {
  slug: string;
  published: string;
  updated: string;
  agents: string[]; // agentsider som lenker hit
  sources: { label: Record<Lang, string>; url: string; checked?: string }[];
} & Record<Lang, GuideText>;

const CHECKED = "2026-12-22";

const SRC_CHATGPT = {
  label: { no: "ChatGPT: planer og priser (chatgpt.com)", en: "ChatGPT plans and pricing (chatgpt.com)" },
  url: "https://chatgpt.com/pricing",
  checked: CHECKED,
};
const SRC_CLAUDE = {
  label: { no: "Claude: planer og priser (claude.com)", en: "Claude plans and pricing (claude.com)" },
  url: "https://claude.com/pricing",
  checked: CHECKED,
};

const SRC_COWORK_START = {
  label: { no: "Kom i gang med Claude Cowork (support.claude.com)", en: "Get started with Claude Cowork (support.claude.com)" },
  url: "https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork",
  checked: CHECKED,
};
const SRC_COWORK_DOCS = {
  label: { no: "Claude Cowork og chat i én samtale (claude.com)", en: "Claude Cowork and chat in one conversation (claude.com)" },
  url: "https://claude.com/docs/cowork/overview",
  checked: CHECKED,
};
const SRC_COWORK_MERGE = {
  label: { no: "Claude Cowork og chat er nå én Claude (claude.com, 16.09.2026)", en: "Claude Cowork and chat are now one Claude (claude.com, 16 Sep 2026)" },
  url: "https://claude.com/resources/articles/cowork-is-now-claude",
  checked: CHECKED,
};

const SRC_OAI_CHECKOUT = {
  label: { no: "Buy it in ChatGPT (openai.com, 29.09.2025)", en: "Buy it in ChatGPT (openai.com, 29 Sep 2025)" },
  url: "https://openai.com/index/buy-it-in-chatgpt/",
  checked: CHECKED,
};
const SRC_OAI_DISCOVERY = {
  label: { no: "Powering product discovery in ChatGPT (openai.com, 24.03.2026)", en: "Powering product discovery in ChatGPT (openai.com, 24 Mar 2026)" },
  url: "https://openai.com/index/powering-product-discovery-in-chatgpt/",
  checked: CHECKED,
};
const SRC_VIPPS_SHOP = {
  label: { no: "Vipps gir KI-shopping fast plass (pressemelding, 08.09.2026)", en: "Vipps makes AI shopping permanent (press release in Norwegian, 8 Sep 2026)" },
  url: "https://kommunikasjon.ntb.no/pressemelding/19054936/vipps-gir-ki-shopping-fast-plass?lang=no",
  checked: CHECKED,
};
const SRC_VIPPS_DEV = {
  label: { no: "Vipps MobilePay: Agentic commerce (utviklerdokumentasjon)", en: "Vipps MobilePay: Agentic commerce (developer docs)" },
  url: "https://developer.vippsmobilepay.com/docs/APIs/agentic-commerce/",
  checked: CHECKED,
};
const SRC_NB_AGENTS = {
  label: { no: "Norges Bank: Er vi klare for at KI-agenter betaler for oss? (01.10.2026)", en: "Norges Bank: Are we ready for AI agents to pay for us? (in Norwegian, 1 Oct 2026)" },
  url: "https://www.norges-bank.no/bankplassen/arkiv/2026/er-vi-klare-for-at-ki-agenter-betaler-for-oss/",
  checked: CHECKED,
};

export const guides: Guide[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "hva-er-en-ai-agent",
    published: CHECKED,
    updated: CHECKED,
    agents: ["chatgpt-agent", "claude-cowork", "manus", "openclaw", "n8n", "egen-agent"],
    sources: [SRC_CHATGPT, SRC_CLAUDE],
    no: {
      title: "Hva er en AI-agent? Forklart enkelt på norsk",
      description:
        "En AI-agent gjør oppgaver for deg i stedet for bare å svare. Her er forskjellen på en AI-assistent og en AI-agent, ekte eksempler og hvordan du beholder kontrollen.",
      lead:
        "En AI-agent, også kalt KI-agent, er et AI-program som får et mål og selv utfører stegene for å nå det: den leser, klikker, fyller ut og sjekker, og kommer tilbake til deg når den trenger et ja.",
      sections: [
        {
          heading: "Kort fortalt",
          paragraphs: [
            "Du kjenner kanskje ChatGPT eller Claude som en chat: du spør, den svarer. En AI-agent går et steg lenger. Du sier hva du vil ha gjort, for eksempel «finn tre hotell i Bergen under 1500 kroner natten», og agenten åpner nettsider, sammenligner og legger frem et forslag.",
            "Det som gjør den til en agent, er at den kan bruke verktøy og ta flere steg på egen hånd. En god agent stopper likevel før noe som koster penger, sender noe i ditt navn eller ikke kan angres.",
          ],
        },
        {
          heading: "Forskjellen på en AI-assistent og en AI-agent",
          paragraphs: ["En enkel tommelfingerregel: en assistent gir deg et svar, en agent gir deg et resultat."],
          list: [
            "AI-assistent: svarer, skriver utkast, forklarer og foreslår. Du gjør selve jobben etterpå.",
            "AI-agent: åpner nettleseren, leser filer, fyller ut skjemaer eller kjører et verktøy, og leverer noe ferdig til godkjenning.",
            "Mange tjenester er begge deler. ChatGPT, Claude og Gemini er assistenter i vanlig chat, men har egne moduser der de jobber som agenter.",
          ],
        },
        {
          heading: "Hva en AI-agent kan gjøre i hverdagen",
          paragraphs: ["Dette er typiske oppgaver vi ser folk bruke AI-agenter til. Alle er hentet fra ekte eksempler i katalogen."],
          list: [
            "Planlegge en reise og finne ledige tider og bord.",
            "Sortere e-post og lage en kort oppsummering hver morgen.",
            "Holde oversikt over trening, vekt eller handlelister i en vanlig chat.",
            "Lage et regneark eller en graf av tall du har liggende.",
            "Bygge en enkel nettside eller et lite verktøy uten å kunne programmere.",
          ],
          examples: ["chatgpt-agent-reise", "gemini-agent-hverdag", "personlig-helse-og-trening-agent-med-openclaw"],
        },
        {
          heading: "AI-agenter du kan prøve",
          list: [
            "[ChatGPT Agent](/agenter/chatgpt-agent/): agentmodusen i ChatGPT, som bruker nettleser og verktøy for deg.",
            "[Claude Cowork](/agenter/claude-cowork/): jobber med filer og oppgaver på datamaskinen din i Claude-appen.",
            "[Gemini](/agenter/gemini/): Googles assistent, som henger sammen med Gmail og Kalender.",
            "[Manus](/agenter/manus/): en agent som planlegger og gjennomfører oppgaver i flere steg.",
            "[OpenClaw](/agenter/openclaw/) og [n8n](/agenter/n8n/): for deg som vil sette opp din egen agent.",
          ],
          after: [
            "Hvilke funksjoner som følger med gratisversjonene, endrer seg ofte. Sjekk leverandørens egen side før du betaler for noe.",
          ],
        },
        {
          heading: "Slik beholder du kontrollen",
          paragraphs: ["Vår regel på Agentverden er enkel: agenten skal alltid vente på ditt ja. I praksis betyr det:"],
          list: [
            "Ikke gi agenten kortnummer eller passord. Logg inn selv når den ber om det.",
            "Be den spørre før den sender, kjøper, sletter eller bestiller noe.",
            "Start med oppgaver der en feil er lett å rette opp, som et utkast eller en liste.",
            "Les over det den har gjort. AI-agenter kan ta feil, også når de virker sikre.",
            "Del ikke helseopplysninger, fødselsnummer eller annet sensitivt med mindre du vet hvor det lagres.",
          ],
        },
        {
          heading: "Kom i gang",
          paragraphs: [
            "Det enkleste første steget er å bruke en AI-assistent du allerede har, og gi den en liten oppgave med et tydelig mål. Les [guiden om ChatGPT på norsk](/guider/slik-bruker-du-chatgpt/) hvis du er helt ny, eller se [ekte eksempler på AI i hverdagen](/guider/ai-i-hverdagen/) for ideer.",
          ],
        },
      ],
      faq: [
        {
          q: "Er ChatGPT en AI-agent?",
          a: "I vanlig chat er ChatGPT en AI-assistent: den svarer og skriver. ChatGPT har også en agentmodus der den selv bruker nettleser og verktøy for å løse en oppgave. Da fungerer den som en AI-agent.",
        },
        {
          q: "Hva er forskjellen på en KI-assistent og en KI-agent?",
          a: "En KI-assistent svarer på det du spør om. En KI-agent får et mål og utfører flere steg selv, for eksempel å finne, sammenligne og fylle ut, før den kommer tilbake til deg.",
        },
        {
          q: "Hvor mye koster en AI-agent?",
          a: "Mange tjenester har en gratisversjon med begrenset bruk. Per 22. desember 2026 kostet ChatGPT Plus 249 kroner i måneden i Norge, og Claude Pro 20 dollar i måneden ved månedlig betaling. Prisene endrer seg, så sjekk leverandørens side.",
        },
        {
          q: "Er det trygt å bruke AI-agenter?",
          a: "Det kan være trygt hvis du beholder kontrollen: ikke gi fra deg passord eller kortnummer, be agenten spørre før den gjør noe som ikke kan angres, og les over resultatet.",
        },
      ],
    },
    en: {
      title: "What is an AI agent? A plain-English guide with real examples",
      seoTitle: "What is an AI agent? Assistant vs agent, explained",
      description:
        "An AI agent takes a goal and does the steps for you, while an AI assistant answers. The difference explained simply, with real everyday examples and safety rules.",
      lead:
        "An AI agent is software you give a goal rather than a question. It then works through the steps itself, using a browser, your files or other tools, and checks back with you before anything important.",
      sections: [
        {
          heading: "The short answer",
          paragraphs: [
            "Ask an AI assistant to help with a trip and you get suggestions. Ask an AI agent and it opens the booking sites, compares the options and comes back with a shortlist ready for you to approve.",
            "That is the whole idea: an agent can take actions, not just produce text. The best ones still pause before spending money, sending messages or doing anything that can't be undone.",
          ],
        },
        {
          heading: "AI assistant vs AI agent: a one-question test",
          paragraphs: ["Ask yourself: who does the work after the answer? If you do, you used an assistant. If the software did it, you used an agent."],
          list: [
            "Assistant: answers, drafts, explains, suggests. Examples: a normal chat in ChatGPT, Claude or Gemini.",
            "Agent: plans several steps, uses tools and hands you a finished result to approve.",
            "Many products are both. The same app can be an assistant in chat mode and an agent when you switch on its agent features.",
          ],
        },
        {
          heading: "What agents actually do for ordinary people",
          paragraphs: [
            "Most talk about agents is about big companies. Our catalogue collects what individuals do with them. A few patterns keep coming up:",
          ],
          list: [
            "Daily briefings: a short morning summary of email, calendar and news.",
            "Errands: finding a table, comparing prices, planning a trip.",
            "Personal tracking: logging workouts, meals or expenses in a chat app.",
            "Making things: a chart from a spreadsheet, a personal website from a CV, a small browser game.",
          ],
          examples: ["openclaw-hverdag", "manus-cv-nettside", "claude-code-visualisering"],
        },
        {
          heading: "Agents you can try today",
          list: [
            "[ChatGPT Agent](/agenter/chatgpt-agent/): the agent mode inside ChatGPT.",
            "[Claude Cowork](/agenter/claude-cowork/): works with files and tasks on your computer.",
            "[Manus](/agenter/manus/): plans and runs multi-step tasks.",
            "[OpenClaw](/agenter/openclaw/): an open-source personal assistant you run yourself.",
            "[n8n](/agenter/n8n/): build your own automations with AI steps in them.",
          ],
          after: ["What each free plan includes changes often, so check the provider's own pricing page before you pay."],
        },
        {
          heading: "Five rules for staying in control",
          list: [
            "Never hand over card numbers or passwords. Log in yourself when asked.",
            "Tell the agent to ask before it sends, buys, books or deletes anything.",
            "Start with low-stakes tasks, like a draft or a list.",
            "Check the result. Agents make mistakes and can sound confident while doing it.",
            "Keep sensitive data, such as health or ID numbers, out unless you know where it is stored.",
          ],
        },
        {
          heading: "Where to go next",
          paragraphs: [
            "Browse [real AI agent examples from everyday life](/guider/ai-i-hverdagen/), or read [Claude vs ChatGPT](/guider/claude-eller-chatgpt/) if you are choosing where to start.",
          ],
        },
      ],
      faq: [
        {
          q: "Is ChatGPT an AI agent?",
          a: "In a normal chat, ChatGPT is an AI assistant. It also has an agent mode where it uses a browser and tools to finish a task, and in that mode it works as an AI agent.",
        },
        {
          q: "Is Siri an AI agent?",
          a: "Classic voice assistants mostly answer questions and run single commands, which makes them assistants. An agent plans and carries out several steps towards a goal.",
        },
        {
          q: "What are the main types of AI agents?",
          a: "For everyday use, think of three kinds: agents built into apps you already use (like ChatGPT or Gemini), standalone agents that run tasks for you (like Manus), and agents you set up yourself (like OpenClaw or n8n).",
        },
        {
          q: "Are AI agents safe to use?",
          a: "They can be, if you stay in charge: keep passwords and card details to yourself, require approval before anything irreversible, and review what the agent did.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "claude-eller-chatgpt",
    published: CHECKED,
    updated: CHECKED,
    agents: ["claude", "chatgpt", "claude-code", "claude-cowork", "codex", "chatgpt-agent"],
    sources: [SRC_CHATGPT, SRC_CLAUDE],
    no: {
      title: "Claude eller ChatGPT? Slik velger du",
      seoTitle: "Claude eller ChatGPT? Sammenlignet på norsk",
      description:
        "Claude og ChatGPT sammenlignet på norsk: pris, gratisversjon, norsk språk og hva folk faktisk bruker dem til. Med en enkel test du kan gjøre selv.",
      lead:
        "Begge forstår og skriver godt norsk, og begge har en gratisversjon. Forskjellen ligger mest i hva som følger med, hva det koster og hva du skal bruke dem til.",
      sections: [
        {
          heading: "Kort svar",
          list: [
            "Vil du ha mest mulig gratis, med bilder, tale og en enkel start: begynn med ChatGPT.",
            "Jobber du mye med lange dokumenter, tekst og filer, eller vil du bygge små verktøy: prøv Claude.",
            "Usikker? Bruk begge gratis i en uke med de samme oppgavene. Det er den beste testen.",
          ],
        },
        {
          heading: "Pris og gratisversjon",
          paragraphs: ["Sjekket på leverandørenes egne sider 22. desember 2026:"],
          list: [
            "ChatGPT: Free (0 kr), Go (99 kr), Plus (249 kr) og Pro (fra 1 190 kr i måneden). Gratisversjonen har ubegrenset tekstchat, med begrensninger på bilder, tale, filopplasting og dyp research.",
            "Claude: Free (0 dollar), Pro (20 dollar i måneden ved månedlig betaling, 17 ved årlig), Max (100 dollar) og Ultra (200 dollar). Gratisversjonen har begrenset bruk hver femte time og hver uke, og inkluderer nettsøk, filer og minne.",
            "Claude Code, Anthropics kodeagent, følger ikke med gratisversjonen. ChatGPT Free har begrenset tilgang til Codex på datamaskinen.",
          ],
          after: ["Priser og innhold endrer seg ofte. Se kildene nederst før du bestemmer deg."],
        },
        {
          heading: "Norsk språk",
          paragraphs: [
            "Du kan skrive vanlig norsk til begge og få svar på norsk, uten å stille inn noe. Menyene er på engelsk i Claude. Be gjerne om «svar på bokmål» eller «svar på nynorsk» hvis du vil være sikker.",
          ],
        },
        {
          heading: "Hva folk bruker dem til",
          paragraphs: [
            "I katalogen vår brukes ChatGPT mye til hverdagsting som reiser, restaurantbord og spørsmål om alt mulig. Claude dukker oftere opp når folk lager noe: grafer, nettsider og små programmer, og til rutinearbeid med filer i Claude Cowork.",
          ],
          examples: ["chatgpt-hverdagsbruk", "chatgpt-restaurantbord", "claude-code-visualisering", "cowork-hva-folk-bruker"],
        },
        {
          heading: "Test dem selv på fem minutter",
          paragraphs: ["Lim inn den samme oppgaven i begge, og se hvilket svar du liker best. Et forslag:"],
          list: [
            "«Lag en ukemeny for en familie på fire med middager under 30 minutter, og en handleliste sortert etter avdeling i butikken.»",
            "«Forklar dette brevet fra banken med enkle ord, og si hva jeg må gjøre.» (Fjern kontonummer og personopplysninger først.)",
            "«Skriv en vennlig klage på en vare som ble levert ødelagt. Gjør den kort.»",
          ],
        },
        {
          heading: "Trenger du agentene?",
          paragraphs: [
            "Både ChatGPT og Claude har funksjoner der de gjør oppgaver for deg, ikke bare svarer. Les [hva en AI-agent er](/guider/hva-er-en-ai-agent/) og se eksemplene for [ChatGPT Agent](/agenter/chatgpt-agent/) og [Claude Cowork](/agenter/claude-cowork/).",
          ],
        },
      ],
      faq: [
        {
          q: "Er Claude bedre enn ChatGPT?",
          a: "Det kommer an på hva du bruker dem til. Begge er sterke på norsk tekst. ChatGPT har mer med i gratisversjonen, som bilder og tale, mens mange foretrekker Claude til lange dokumenter og til å lage verktøy.",
        },
        {
          q: "Kan Claude norsk?",
          a: "Ja. Du kan skrive norsk til Claude og få svar på norsk. Menyene i appen er på engelsk.",
        },
        {
          q: "Er Claude gratis?",
          a: "Claude har en gratisversjon med begrenset bruk. Per 22. desember 2026 kostet Pro 20 dollar i måneden ved månedlig betaling.",
        },
        {
          q: "Hva koster ChatGPT Plus?",
          a: "Per 22. desember 2026 kostet ChatGPT Plus 249 kroner i måneden i Norge. Det finnes også Go til 99 kroner og en gratisversjon.",
        },
      ],
    },
    en: {
      title: "Claude vs ChatGPT for everyday tasks",
      seoTitle: "Claude vs ChatGPT: which to use for everyday tasks",
      description:
        "Claude vs ChatGPT for normal people: free plans, paid plans, what each is good at, and a five-minute test you can run yourself before choosing.",
      lead:
        "Most comparisons are written for developers. This one is for everyday use: planning, writing, sorting out paperwork and getting small things done.",
      sections: [
        {
          heading: "The quick verdict",
          list: [
            "Want the most in a free plan, including images and voice? Start with ChatGPT.",
            "Work a lot with long documents and files, or want to build small tools? Try Claude.",
            "Can't decide? Give both the same three tasks for a week. Your own results beat any review.",
          ],
        },
        {
          heading: "Free and paid plans",
          paragraphs: ["Checked on the official pricing pages on 22 December 2026:"],
          list: [
            "ChatGPT has Free, Go, Plus and Pro tiers. Prices are shown in local currency and vary by country. The free plan includes unlimited text chat, with limits on images, voice, uploads and deep research.",
            "Claude has Free, Pro ($20 a month billed monthly, or $17 a month billed yearly), Max ($100) and Ultra ($200). The free plan has usage limits that reset every five hours and weekly, and includes web search, file creation and memory.",
            "Claude Code, Anthropic's coding agent, is not on the free plan. ChatGPT's free plan includes limited Codex access on desktop.",
          ],
          after: ["Plans change often. Check the sources at the bottom before you pay."],
        },
        {
          heading: "What people really use them for",
          paragraphs: [
            "In our catalogue, ChatGPT shows up for errands and questions: trips, restaurant tables, practical advice. Claude shows up when people make something, like charts, websites and small apps, and for routine file work in Claude Cowork.",
          ],
          examples: ["chatgpt-agent-reise", "chatgpt-hverdagsbruk", "restaurant-drift-med-claude-code", "cowork-hva-folk-bruker"],
        },
        {
          heading: "A five-minute test",
          paragraphs: ["Paste the same prompt into both and keep the answer you like better:"],
          list: [
            "\"Plan five weeknight dinners under 30 minutes for two adults and two kids, then give me one shopping list grouped by aisle.\"",
            "\"Explain this letter in plain words and tell me what I need to do next.\" (Remove account numbers and personal details first.)",
            "\"Turn these notes into a one-page summary with three action points.\"",
          ],
        },
        {
          heading: "When you want it to do the work",
          paragraphs: [
            "Both have agent features that act for you rather than just answer. Start with [what an AI agent is](/guider/hva-er-en-ai-agent/), then look at examples for [ChatGPT Agent](/agenter/chatgpt-agent/) and [Claude Cowork](/agenter/claude-cowork/).",
          ],
        },
      ],
      faq: [
        {
          q: "Is Claude better than ChatGPT?",
          a: "Neither wins everywhere. ChatGPT packs more into its free plan, such as images and voice. Many people prefer Claude for long documents and for building small tools.",
        },
        {
          q: "Is Claude free?",
          a: "Yes, Claude has a free plan with usage limits. As of 22 December 2026, Pro cost $20 a month billed monthly.",
        },
        {
          q: "Can Claude do everything ChatGPT can do?",
          a: "Not exactly. The products overlap a lot, but features differ by plan, for example image creation and voice on ChatGPT, or Claude Code on Claude's paid plans.",
        },
        {
          q: "Why do people switch from ChatGPT to Claude?",
          a: "Common reasons are writing style, working with long documents, and building tools with Claude Code. The easiest way to know if it suits you is to test both with your own tasks.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "slik-bruker-du-chatgpt",
    published: CHECKED,
    updated: CHECKED,
    agents: ["chatgpt", "chatgpt-agent"],
    sources: [SRC_CHATGPT],
    no: {
      title: "Slik bruker du ChatGPT på norsk, gratis",
      seoTitle: "Slik bruker du ChatGPT på norsk – gratis",
      description:
        "Kom i gang med ChatGPT på norsk: er den gratis, hva koster Plus, ti ting du kan spørre om i dag, og hva du ikke bør dele. Enkel guide for nybegynnere.",
      lead:
        "ChatGPT er gratis å bruke, forstår norsk og kan hjelpe deg med alt fra middagsplaner til vanskelige brev. Her er det du trenger for å komme i gang.",
      sections: [
        {
          heading: "Er ChatGPT gratis?",
          paragraphs: [
            "Ja. Gratisversjonen har ubegrenset tekstchat, men begrenset bruk av bilder, tale, filopplasting og dyp research. Per 22. desember 2026 fantes disse planene i Norge:",
          ],
          list: ["Free: 0 kr", "Go: 99 kr i måneden", "Plus: 249 kr i måneden", "Pro: fra 1 190 kr i måneden"],
          after: ["For de fleste er gratisversjonen nok til å finne ut om du har nytte av det."],
        },
        {
          heading: "Bruk den ekte ChatGPT",
          paragraphs: [
            "Søker du på «ChatGPT norsk», får du opp flere sider som ikke er laget av OpenAI. Bruk chatgpt.com eller appen ChatGPT fra OpenAI i App Store eller Google Play. Da vet du hvem som behandler det du skriver.",
          ],
        },
        {
          heading: "Kom i gang på fem minutter",
          list: [
            "Gå til chatgpt.com eller last ned appen.",
            "Lag en gratis konto med e-post, Google eller Apple.",
            "Skriv på vanlig norsk, akkurat som i en melding til en venn.",
            "Er svaret for langt eller for vagt, si det: «kortere», «enklere», «gi meg tre alternativer».",
          ],
        },
        {
          heading: "Ti ting du kan spørre om i dag",
          list: [
            "«Lag en ukemeny med fem enkle middager og en handleliste.»",
            "«Forklar dette brevet fra kommunen med enkle ord.»",
            "«Skriv en høflig klage på en forsinket pakke.»",
            "«Lag en treningsplan for en nybegynner, tre dager i uka.»",
            "«Hva bør jeg spørre om på visning av en leilighet?»",
            "«Gjør om disse notatene til en ryddig e-post.»",
            "«Foreslå fem aktiviteter for barn på regnværsdager, uten skjerm.»",
            "«Hjelp meg å skrive en jobbsøknad til denne stillingen.» (Lim inn annonsen.)",
            "«Lag en pakkeliste for en hyttetur i februar.»",
            "«Forklar hva en AI-agent er, som om jeg var 12 år.»",
          ],
        },
        {
          heading: "Skriv bedre spørsmål",
          paragraphs: ["Tre ting gjør svarene mye bedre:"],
          list: [
            "Si hvem det er til: «til en 80-åring», «til sjefen min», «til en tiåring».",
            "Gi bakgrunn: hva du har, hva du vil oppnå og hva som er viktig.",
            "Si hvordan du vil ha svaret: punktliste, tabell, maks fem setninger.",
          ],
        },
        {
          heading: "Dette bør du ikke dele",
          list: [
            "Fødselsnummer, bankkontonummer og passord.",
            "Helseopplysninger om deg selv eller andre, med mindre du har tenkt gjennom det.",
            "Ting fra jobben som er konfidensielt.",
          ],
          after: [
            "Sjekk også om du er komfortabel med innstillingene for minne og lagring av samtaler i kontoen din.",
          ],
        },
        {
          heading: "Når ChatGPT gjør jobben for deg",
          paragraphs: [
            "ChatGPT har også funksjoner der den utfører oppgaver, for eksempel å planlegge en reise eller finne et ledig bord. Se [eksempler med ChatGPT Agent](/agenter/chatgpt-agent/) og les [hva en AI-agent er](/guider/hva-er-en-ai-agent/).",
          ],
          examples: ["chatgpt-agent-reise", "chatgpt-restaurantbord"],
        },
      ],
      faq: [
        {
          q: "Er ChatGPT gratis?",
          a: "Ja, ChatGPT har en gratisversjon med ubegrenset tekstchat og begrenset bruk av bilder, tale og filer.",
        },
        {
          q: "Hva koster ChatGPT Plus?",
          a: "Per 22. desember 2026 kostet ChatGPT Plus 249 kroner i måneden i Norge. Go kostet 99 kroner og Pro fra 1 190 kroner.",
        },
        {
          q: "Kan ChatGPT snakke norsk?",
          a: "Ja. Du kan skrive og snakke norsk med ChatGPT og få svar på norsk.",
        },
        {
          q: "Kan noen se hva jeg skriver til ChatGPT?",
          a: "Samtalene lagres hos OpenAI etter innstillingene i kontoen din. Del derfor ikke passord, fødselsnummer eller annet sensitivt, og se gjennom innstillingene for minne og datadeling.",
        },
      ],
    },
    en: {
      title: "How to use ChatGPT for everyday tasks",
      seoTitle: "How to use ChatGPT for everyday tasks: a starter guide",
      description:
        "A practical starter guide to ChatGPT: what the free plan includes, how to write prompts that work, twelve everyday tasks to try, and what never to paste in.",
      lead:
        "You don't need to learn prompt engineering to get real value from ChatGPT. You need a few habits, a handful of good first tasks and a clear idea of what to keep private.",
      sections: [
        {
          heading: "Free or paid?",
          paragraphs: [
            "The free plan gives you unlimited text chat with limits on images, voice, file uploads and deep research. Paid tiers (Go, Plus and Pro) raise those limits and add features. Prices are shown in your local currency, so check the official pricing page for yours.",
            "Use chatgpt.com or the official ChatGPT app from OpenAI. Plenty of look-alike sites use the name.",
          ],
        },
        {
          heading: "The three-part prompt",
          paragraphs: ["Most weak answers come from vague requests. Give ChatGPT three things:"],
          list: [
            "Who it's for: \"for my landlord\", \"for a ten-year-old\", \"for a busy manager\".",
            "The situation: what you have, what you want and any limits (time, money, tone).",
            "The format: a checklist, a table, a short email, no more than 100 words.",
          ],
          after: ["Then keep talking. \"Shorter\", \"more formal\" and \"give me two other options\" are perfectly good follow-ups."],
        },
        {
          heading: "Twelve everyday tasks to try",
          list: [
            "Turn a messy voice note into a tidy to-do list.",
            "Plan a week of dinners and a shopping list grouped by aisle.",
            "Explain a confusing letter, bill or contract clause in plain words.",
            "Draft a polite complaint about a late or damaged delivery.",
            "Build a simple budget from a list of monthly costs.",
            "Prepare questions for a doctor's appointment or a parent-teacher meeting.",
            "Write a cover letter that matches a job ad you paste in.",
            "Make a packing list for a specific trip and weather.",
            "Compare two products from their spec sheets.",
            "Plan a kid's birthday party on a budget.",
            "Summarise a long article into five bullet points.",
            "Practise a difficult conversation by role-playing it.",
          ],
        },
        {
          heading: "What never to paste in",
          list: [
            "Passwords, card numbers, bank details and ID numbers.",
            "Medical details about yourself or others, unless you have thought it through.",
            "Confidential work documents.",
          ],
          after: ["It is also worth reviewing your memory and data settings in the app."],
        },
        {
          heading: "When you want ChatGPT to do the task",
          paragraphs: [
            "ChatGPT also has agent features that carry out tasks, such as researching a trip or finding a free table. See [ChatGPT Agent examples](/agenter/chatgpt-agent/) and our guide to [what an AI agent is](/guider/hva-er-en-ai-agent/).",
          ],
          examples: ["chatgpt-agent-reise", "chatgpt-hverdagsbruk"],
        },
      ],
      faq: [
        {
          q: "Is ChatGPT free to use?",
          a: "Yes. The free plan includes unlimited text chat, with limits on images, voice and file uploads.",
        },
        {
          q: "What can ChatGPT be used for in daily life?",
          a: "Common uses are planning meals and trips, explaining letters and bills, drafting emails and complaints, summarising long texts and preparing for appointments.",
        },
        {
          q: "How do I write a good ChatGPT prompt?",
          a: "Say who the answer is for, describe the situation and limits, and ask for a specific format. Then refine it with short follow-ups.",
        },
        {
          q: "Can someone see what I type into ChatGPT?",
          a: "Conversations are stored by OpenAI according to your account settings. Keep passwords, ID numbers and other sensitive data out, and check your memory and data controls.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ai-i-hverdagen",
    published: CHECKED,
    updated: CHECKED,
    agents: ["gemini", "openclaw", "n8n", "manus", "meta-muse", "grok-bot", "egen-agent"],
    sources: [],
    no: {
      title: "Hvordan bruke AI i hverdagen: ekte eksempler",
      seoTitle: "Hvordan bruke AI i hverdagen: ekte eksempler",
      description:
        "Hvordan folk faktisk bruker AI og AI-agenter i hverdagen: hjemme, med penger og papirer, på reise, i innboksen og når de lager noe selv. Ekte eksempler forklart på norsk.",
      lead:
        "De fleste lister over AI-verktøy handler om bedrifter. Dette er det vanlige folk faktisk bruker AI til, sortert etter hvor i livet det hjelper.",
      sections: [
        {
          heading: "Hjemme og i hverdagen",
          paragraphs: [
            "Det enkleste stedet å starte: ting du gjør hver uke uansett. Folk tar bilde av kjøleskapet og får forslag til middag, lar AI-en lage handlelister og fører treningslogg i en chat.",
          ],
          examples: ["gemini-husarbeid", "personlig-helse-og-trening-agent-med-openclaw"],
        },
        {
          heading: "Penger og papirarbeid",
          paragraphs: [
            "AI kan sortere kontoutskrifter, lage oversikter i regneark og forklare brev med enkle ord. Husk at dette er hjelp til å få oversikt, ikke rådgivning, og fjern kontonummer og personopplysninger før du deler noe.",
          ],
          examples: ["kategorisering-av-bankutskrifter-for-skatteforberedelse"],
        },
        {
          heading: "Reise og bestillinger",
          paragraphs: [
            "Her viser AI-agentene seg fra sin beste side: de kan sammenligne, finne ledige tider og lage en reiseplan. La dem gjøre forarbeidet, og gjør selve bestillingen og betalingen selv.",
          ],
          examples: ["chatgpt-agent-reise", "manus-japan-reise", "chatgpt-restaurantbord"],
        },
        {
          heading: "E-post, kalender og dagen din",
          paragraphs: [
            "Mange lar en agent lage en kort oppsummering av innboksen hver morgen, eller skrive utkast til svar som de godkjenner før noe sendes.",
          ],
          examples: ["gemini-agent-hverdag", "n8n-epost-godkjenning", "meta-ai-dagsbrief"],
        },
        {
          heading: "Lag noe selv, uten å kunne programmere",
          paragraphs: [
            "Med verktøy som Claude Code, Codex og Manus lager folk grafer, personlige nettsider og små spill ved å beskrive hva de vil ha.",
          ],
          examples: ["claude-code-visualisering", "manus-cv-nettside", "codex-nettleserspill"],
        },
        {
          heading: "Tre regler før du starter",
          list: [
            "Begynn smått, med noe der en feil ikke koster noe.",
            "Ikke gi fra deg passord eller kortnummer. Logg inn og betal selv.",
            "Les over resultatet. AI-en kan ta feil.",
          ],
          after: [
            "Ny med AI? Start med [guiden om ChatGPT på norsk](/guider/slik-bruker-du-chatgpt/) eller les [hva en AI-agent er](/guider/hva-er-en-ai-agent/). Vil du ha flere eksempler, finner du alle i [katalogen](/nytt/).",
          ],
        },
      ],
      faq: [
        {
          q: "Hvordan kan jeg bruke AI i hverdagen?",
          a: "Start med ting du gjør hver uke: middagsplaner og handlelister, forklaring av brev, utkast til e-post og planlegging av turer. Mange gratisversjoner holder for dette.",
        },
        {
          q: "Finnes det gratis AI?",
          a: "Ja. ChatGPT, Claude og Gemini har alle gratisversjoner med begrenset bruk.",
        },
        {
          q: "Hva er den beste AI-en å bruke?",
          a: "Det finnes ikke én beste. Prøv to av dem med de samme oppgavene og se hva som passer deg. Se også [Claude eller ChatGPT?](/guider/claude-eller-chatgpt/).",
        },
      ],
    },
    en: {
      title: "Real AI agent examples from everyday life",
      seoTitle: "AI agent examples: real everyday use cases",
      description:
        "Real AI agent examples from ordinary people, not enterprises: home and errands, money and paperwork, travel, inbox and calendar, and making things without code.",
      lead:
        "Search for AI agent examples and you mostly find invoice processing and IT ticket triage. Here is what individuals actually use agents for, grouped by the part of life they help with.",
      sections: [
        {
          heading: "Around the house",
          paragraphs: [
            "Snap the fridge and get dinner ideas, keep a running shopping list, log workouts and recovery in a chat app. Small, repeated jobs are where agents earn their keep first.",
          ],
          examples: ["gemini-husarbeid", "personlig-helse-og-trening-agent-med-openclaw"],
        },
        {
          heading: "Money and paperwork",
          paragraphs: [
            "Agents can sort bank statements into categories, build a spreadsheet overview and explain dense letters. Treat this as help getting organised, not financial advice, and strip out account numbers first.",
          ],
          examples: ["kategorisering-av-bankutskrifter-for-skatteforberedelse"],
        },
        {
          heading: "Travel and bookings",
          paragraphs: [
            "Comparing options and finding open slots is tedious, and agents are good at it. Let them do the legwork and keep the final booking and payment for yourself.",
          ],
          examples: ["chatgpt-agent-reise", "manus-japan-reise", "grok-bot-booking"],
        },
        {
          heading: "Inbox, calendar and your day",
          paragraphs: [
            "A popular setup is a short morning briefing, or an agent that drafts replies which you approve, often from your phone, before anything is sent.",
          ],
          examples: ["gemini-agent-hverdag", "n8n-epost-godkjenning", "n8n-personlig-assistent"],
        },
        {
          heading: "Making things without code",
          paragraphs: [
            "People describe what they want and get a chart, a personal website or a small game. Agentic AI examples like these are where \"vibe coding\" stops being a buzzword.",
          ],
          examples: ["claude-code-visualisering", "manus-cv-nettside", "codex-nettleserspill"],
        },
        {
          heading: "Build your own",
          paragraphs: [
            "If you want an agent that lives in Telegram or WhatsApp and knows your routines, tools like [OpenClaw](/agenter/openclaw/) and [n8n](/agenter/n8n/) let you set one up yourself.",
          ],
          examples: ["egen-agent-telegram", "openclaw-hverdag"],
          after: [
            "New to this? Read [what an AI agent is](/guider/hva-er-en-ai-agent/) first, or browse [all the latest examples](/nytt/).",
          ],
        },
      ],
      faq: [
        {
          q: "What is an example of an AI agent?",
          a: "A typical everyday example is an agent that plans a trip: it searches options, compares them and returns a shortlist for you to book. Others sort email, log workouts or build a small website from your CV.",
        },
        {
          q: "What can AI agents do for individuals?",
          a: "Common uses are daily briefings, errands and bookings, personal tracking, organising paperwork and making simple websites, charts or games without code.",
        },
        {
          q: "Are there free AI agents?",
          a: "Several assistants with agent features have free plans with limits, and open-source tools like OpenClaw can be run yourself. Paid plans usually raise the limits.",
        },
      ],
    },
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "hva-er-claude-cowork",
    published: CHECKED,
    updated: CHECKED,
    agents: ["claude-cowork", "claude", "claude-code"],
    sources: [SRC_COWORK_START, SRC_COWORK_DOCS, SRC_COWORK_MERGE, SRC_CLAUDE],
    no: {
      title: "Hva er Claude Cowork? Slik bruker du det",
      seoTitle: "Hva er Claude Cowork? Forklart på norsk",
      description:
        "Claude Cowork forklart på norsk: hva det er, hva det koster, hvordan du kommer i gang og hva folk faktisk bruker det til. Med råd om trygg bruk.",
      lead:
        "Claude Cowork er den delen av Claude som gjør oppgaver for deg i stedet for bare å svare. Du beskriver hva du vil ha, og Claude jobber seg gjennom stegene selv, og leverer ferdige filer.",
      sections: [
        {
          heading: "Kort forklart",
          paragraphs: [
            "Anthropic beskriver Cowork som den samme agent-teknologien som driver kodeverktøyet Claude Code, men laget for vanlig kontorarbeid og uten at du trenger et terminalvindu. I stedet for ett svar om gangen kan Claude ta på seg en oppgave med mange steg: søke på nettet, lese filene dine, regne og sette sammen resultatet.",
            "Det gjør Cowork til en [AI-agent](/guider/hva-er-en-ai-agent/): et verktøy som handler på dine vegne, ikke bare skriver tekst.",
          ],
        },
        {
          heading: "Hva du kan be Cowork om",
          list: [
            "Research som tar tid, for eksempel en sammenligning av verktøy for et lite team. Oppgaven fortsetter i skyen selv om du lukker PC-en.",
            "Ferdige filer: dokumenter, regneark med formler som virker og presentasjoner du kan åpne i PowerPoint.",
            "Gjennomgang av egne notater eller dokumenter, som å trekke ut hovedtemaer fra fem intervjuer med et sitat til hvert.",
            "Faste oppgaver på timeplan, for eksempel et sammendrag av nye meldinger hver morgen når et verktøy som Slack er koblet til.",
          ],
          after: ["Du kan også følge med på en oppgave fra mobilen, svare på spørsmål fra Claude og styre arbeidet underveis."],
        },
        {
          heading: "Claude Cowork eller Claude Code?",
          paragraphs: [
            "Begge bygger på den samme agent-teknologien fra Anthropic, men er laget for ulike jobber. Claude Code er for programmering og brukes gjerne fra terminalen, der den leser og endrer kode. Cowork er for vanlig kontorarbeid og krever ingen terminal: research, dokumenter, regneark, presentasjoner og faste rutineoppgaver.",
            "Skal du bygge eller endre et program, velg [Claude Code](/agenter/claude-code/). Skal du få gjort en oppgave med filer, nettsøk og apper du allerede bruker, er Cowork riktig sted å starte. Ingen av dem følger med gratisversjonen av Claude.",
          ],
        },
        {
          heading: "Hva folk faktisk bruker det til",
          paragraphs: [
            "Anthropic har gått gjennom 1,2 millioner Cowork-økter. Den største gruppen var rutinearbeid rundt selve jobben, som rapporter, sjekklister og regneark (33,4 prosent). Deretter fulgte utkast til tekst og presentasjoner (16,4 prosent) og research (6,4 prosent).",
          ],
          examples: ["cowork-hva-folk-bruker"],
        },
        {
          heading: "Pris og hvem som får det",
          paragraphs: ["Sjekket på Anthropics egne sider 22. desember 2026:"],
          list: [
            "Cowork følger bare med betalte planer: Pro, Max, Ultra, Team og Enterprise. Gratisversjonen av Claude har det ikke.",
            "Pro kostet 20 dollar i måneden ved månedlig betaling, eller 17 dollar i måneden ved årlig betaling. Max kostet fra 100 dollar og Ultra 200 dollar.",
            "Lengre oppgaver som søker, kjører kode eller lager filer bruker mer av kvoten din enn et vanlig spørsmål.",
          ],
          after: ["Priser og planer endrer seg ofte. Se kildene nederst før du bestemmer deg."],
        },
        {
          heading: "Slik kommer du i gang",
          list: [
            "Cowork finnes i Claude-appen for Mac og Windows (Linux i beta), på nett, i mobilappen og i sidepanelet i Chrome.",
            "Fra 16. september 2026 begynte Anthropic å slå sammen chat og Cowork til én Claude på Pro, Max og Ultra. Har du den nye versjonen, skriver du bare oppgaven i den vanlige meldingsboksen. Ellers velger du «Cowork» før du skriver.",
            "Oppgaver som trenger filer eller programmer på din egen maskin, krever at Claude-appen er åpen.",
          ],
        },
        {
          heading: "Bruk det trygt",
          paragraphs: [
            "Anthropic skriver selv at Cowork har egne risikoer fordi det handler på egen hånd og har tilgang til internett. Noen enkle råd:",
          ],
          list: [
            "Sjekk tillatelsesmodusen før du starter. I «Auto» jobber Claude uten å spørre ved hvert steg. I «Manual» spør den før den tar i bruk nye verktøy eller åpner nye nettsteder.",
            "Gi bare tilgang til de mappene og appene oppgaven trenger, og prøv deg frem med noe som ikke er viktig først.",
            "Les gjennom filene før du sender dem videre. Du kan slette en oppgave når som helst. Ifølge Anthropic forsvinner den fra lagringen deres innen 30 dager.",
          ],
        },
      ],
      faq: [
        {
          q: "Er Claude Cowork gratis?",
          a: "Nei. Per 22. desember 2026 krever Cowork en betalt Claude-plan. Den billigste er Pro til 20 dollar i måneden ved månedlig betaling.",
        },
        {
          q: "Hva er forskjellen på Claude Cowork og Claude Code?",
          a: "Begge bygger på den samme agent-teknologien. Claude Code er laget for programmering og brukes gjerne fra terminalen, mens Cowork er laget for vanlig kontorarbeid som research, dokumenter, regneark og presentasjoner.",
        },
        {
          q: "Kan Claude Cowork norsk?",
          a: "Du kan skrive oppgaven på norsk og be om svar og filer på norsk. Menyene i appen er på engelsk.",
        },
        {
          q: "Må PC-en være på mens Cowork jobber?",
          a: "Nei, ikke for oppgaver som kjører i skyen. Oppgaver som bruker filer eller programmer på din egen maskin krever at Claude-appen er åpen.",
        },
      ],
    },
    en: {
      title: "Claude Cowork use cases: what it is and what people do with it",
      seoTitle: "What is Claude Cowork? Use cases and Cowork vs Code",
      description:
        "What Claude Cowork is, which plans include it, how to start and what people actually use it for, based on Anthropic's data, with tips for safe use.",
      lead:
        "Claude Cowork is the part of Claude that does the work rather than just answering. You describe the result you want, Claude works through the steps and hands back finished files.",
      sections: [
        {
          heading: "The short version",
          paragraphs: [
            "Anthropic built Cowork on the same agent setup behind Claude Code, its coding tool, but pointed it at everyday knowledge work and removed the need for a terminal. Instead of replying one prompt at a time, Claude can take a multi-step job, search the web, read your files, run calculations and assemble the result.",
            "That makes it an [AI agent](/guider/hva-er-en-ai-agent/) in the plain sense of the word: software that acts for you, not just a chatbot.",
          ],
        },
        {
          heading: "Use cases you can try",
          list: [
            "Longer research, such as comparing project tools for a small team. The task keeps going in the cloud after you close your laptop.",
            "Finished files: documents, spreadsheets with working formulas and slide decks that open in PowerPoint.",
            "Working through your own material, for instance pulling the main themes out of five interview notes with a supporting quote for each.",
            "Recurring jobs on a schedule, like a summary of new team messages every weekday morning once Slack is connected.",
          ],
          after: ["Tasks also show up on your phone, so you can check progress, answer Claude's questions and steer the work while you are away."],
        },
        {
          heading: "Claude Cowork vs Claude Code",
          paragraphs: [
            "Both run on the same agent technology from Anthropic, but they are aimed at different work. Claude Code is for software: it is typically used from a terminal, where it reads and edits code. Cowork needs no terminal and is built for knowledge work such as research, documents, spreadsheets, presentations and recurring chores.",
            "If you are building or changing software, pick [Claude Code](/agenter/claude-code/). If you want a task done with files, web search and the apps you already use, start with Cowork. Neither is included in Claude's free tier.",
          ],
        },
        {
          heading: "What people actually use it for",
          paragraphs: [
            "Anthropic looked at 1.2 million Cowork sessions. The biggest share, 33.4 percent, was the routine work around a job: status reports, onboarding checklists, reconciling spreadsheets. Drafting content came next at 16.4 percent, followed by research at 6.4 percent.",
          ],
          examples: ["cowork-hva-folk-bruker"],
        },
        {
          heading: "Plans and pricing",
          paragraphs: ["Checked on Anthropic's own pages on 22 December 2026:"],
          list: [
            "Cowork comes with paid plans only: Pro, Max, Ultra, Team and Enterprise. Claude's free tier does not include it.",
            "Pro was 20 dollars a month billed monthly, or 17 dollars a month billed annually. Max started at 100 dollars and Ultra was 200 dollars.",
            "Long tasks that search, run code or build files use more of your plan's limits than a quick question.",
          ],
          after: ["Plans change often, so check the sources below before you sign up."],
        },
        {
          heading: "Getting started",
          list: [
            "Cowork runs in the Claude desktop app for Mac and Windows (Linux in beta), on the web, in the mobile apps and in the Chrome side panel.",
            "On 16 September 2026 Anthropic started merging chat and Cowork into a single Claude on Pro, Max and Ultra. With the new version you simply type the task in the normal message box; otherwise pick Cowork first.",
            "Anything that touches files or apps on your own computer needs the desktop app to stay open.",
          ],
        },
        {
          heading: "Using it safely",
          paragraphs: ["Anthropic itself notes that Cowork carries its own risks because it acts on its own and can reach the internet. A few habits help:"],
          list: [
            "Check the permission mode before you start. Auto keeps going without asking at each step; Manual asks before using new tools or opening new sites.",
            "Grant access only to the folders and apps the task needs, and try it on something unimportant first.",
            "Read the output before you pass it on. You can delete a task at any time, and Anthropic says it is removed from its storage within 30 days.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Claude Cowork free?",
          a: "No. As of 22 December 2026 Cowork needs a paid Claude plan. The cheapest is Pro at 20 dollars a month billed monthly.",
        },
        {
          q: "What is the difference between Claude Cowork and Claude Code?",
          a: "They share the same agent technology. Claude Code is aimed at programming and is often used from a terminal, while Cowork is aimed at everyday work such as research, documents, spreadsheets and presentations.",
        },
        {
          q: "Does my computer need to stay on while Cowork works?",
          a: "Not for tasks that run in the cloud. Tasks that use files or apps on your own machine need the Claude desktop app to be open.",
        },
        {
          q: "What are good first Claude Cowork use cases?",
          a: "Start with something low-risk that takes you an hour by hand: a research summary, turning notes into a report, or cleaning up a spreadsheet. Check the result before relying on it.",
        },
      ],
    },
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "agentisk-handel",
    published: CHECKED,
    updated: CHECKED,
    agents: ["chatgpt-agent", "chatgpt", "egen-agent", "grok-bot"],
    sources: [SRC_OAI_CHECKOUT, SRC_OAI_DISCOVERY, SRC_VIPPS_SHOP, SRC_VIPPS_DEV, SRC_NB_AGENTS],
    no: {
      title: "Agentisk handel: hva AI-agenter kan kjøpe for deg",
      seoTitle: "Agentisk handel forklart: hva AI-agenter kan kjøpe",
      description:
        "Hva er agentisk handel? En forklaring for vanlige forbrukere: hva AI-agenter faktisk klarer å finne og kjøpe i dag, ekte forsøk og hvordan du handler trygt.",
      lead:
        "Agentisk handel betyr at en AI-agent finner, sammenligner og i noen tilfeller kjøper varer for deg. Det meste du leser om temaet er skrevet for nettbutikker. Her er det samme forklart for deg som kunde.",
      sections: [
        {
          heading: "Kort forklart",
          paragraphs: [
            "I vanlig netthandel søker du, sammenligner og betaler selv. I agentisk handel gir du en [AI-agent](/guider/hva-er-en-ai-agent/) et mål, for eksempel «finn en gave under 300 kroner til en tiåring som liker fotball», og agenten gjør jobben med å lete og sammenligne. Noen ganger kan den også legge varen i handlekurven og betale, innenfor grenser du har satt.",
            "Det er særlig det siste steget, betalingen, som er nytt og som banker, betalingsselskaper og nettbutikker nå bygger løsninger for.",
          ],
        },
        {
          heading: "Hva som finnes i dag",
          paragraphs: ["Sjekket på kildene nederst 22. desember 2026:"],
          list: [
            "ChatGPT: I september 2025 lanserte OpenAI kjøp direkte i chatten i USA, først fra Etsy-selgere og én vare om gangen. I mars 2026 skrev OpenAI at den første versjonen ikke var fleksibel nok. Nå får butikkene bruke sin egen kasse, mens ChatGPT konsentrerer seg om å hjelpe deg å finne produktene.",
            "Vipps: Fra september 2026 er Vipps sin shoppe-assistent en fast del av appen. Den hjelper deg å finne og sammenligne produkter med data fra PriceRunner, men selve kjøpet skjer fortsatt i nettbutikken. Vipps har også utviklerdokumentasjon for betaling i chat og AI-assistenter, merket som under utvikling.",
            "Egne agenter og nettleseragenter: Verktøy som ChatGPT sin agentmodus kan bla i nettbutikker for deg. I praksis stopper de ofte ved kassen, som eksemplene under viser.",
          ],
        },
        {
          heading: "Ekte forsøk",
          paragraphs: [
            "Den største hindringen er den siste meteren. En AI-agent fikk 25 dollar på et virtuelt kort for å kjøpe en gave. Den fant varer og kom helt til kassen, men CAPTCHA-er og butikker som stenger ute automatiske nettlesere stoppet kjøpet. Agenter er derimot gode på det kjedelige forarbeidet, som å gå gjennom mange kupongsider og bare beholde de som er gyldige.",
          ],
          examples: ["ai-agent-gift-shopping-25-budget", "finn-gyldige-kuponger-automatisk", "chatgpt-agent-reise", "grok-bot-booking"],
        },
        {
          heading: "Slik handler du trygt med en AI-agent",
          list: [
            "La agenten finne og sammenligne, og betal selv. Det gir deg mest av gevinsten med minst risiko.",
            "Skal agenten betale, bruk et virtuelt kort eller en betalingsmåte med lav grense, og aldri hovedkortet ditt.",
            "Be om lenker til produktene og prisene den har funnet, så du kan sjekke selv.",
            "Se over handlekurven før du betaler: forhåndsavkryssede tillegg, dyrere frakt og abonnement som følger med.",
            "Ikke gi agenten passord, BankID eller kortnummer i chatten.",
          ],
          after: [
            "Norges Bank peker på det samme i et blogginnlegg fra oktober 2026: dagens betalingsløsninger er laget for mennesker som godkjenner hvert kjøp selv. Brukerne må kunne sette grenser for beløp, mottakere og kjøpsvilkår før agenter kan handle fritt.",
          ],
        },
      ],
      faq: [
        {
          q: "Hva er agentisk handel?",
          a: "Netthandel der en AI-agent gjør hele eller deler av jobben for deg: finner varer, sammenligner pris og kvalitet, og i noen tilfeller kjøper innenfor grenser du har satt.",
        },
        {
          q: "Kan ChatGPT kjøpe ting for meg?",
          a: "ChatGPT kan hjelpe deg å finne og sammenligne produkter. Per 22. desember 2026 skjer kjøpet som regel i butikkens egen kasse. Kjøp direkte i chatten ble lansert i USA i 2025, men OpenAI har siden lagt mer vekt på produktsøk.",
        },
        {
          q: "Kan jeg handle med KI i Vipps?",
          a: "Vipps har en shoppe-assistent i appen som hjelper deg å finne og sammenligne produkter. Kjøpet skjer fortsatt i nettbutikken.",
        },
        {
          q: "Er det trygt å la en AI-agent betale?",
          a: "Det kommer an på løsningen. Det tryggeste i dag er å la agenten finne og sammenligne, og betale selv. Skal agenten betale, bruk et kort med lav grense og sjekk handlekurven før kjøpet.",
        },
      ],
    },
    en: {
      title: "Agentic commerce: what AI shopping agents can buy today",
      description:
        "Agentic commerce for shoppers, not merchants: what AI shopping agents can find and buy today, real experiments, and how to let an agent shop safely.",
      lead:
        "Agentic commerce means an AI agent finds, compares and sometimes buys things for you. Most of what is written about it targets retailers. This guide looks at it from the shopper's side.",
      sections: [
        {
          heading: "The short version",
          paragraphs: [
            "Normally you search, compare and pay yourself. With agentic commerce you give an [AI agent](/guider/hva-er-en-ai-agent/) a goal, say “find a birthday present under 30 dollars for a ten-year-old who loves football”, and it does the hunting and comparing. In some setups it can also fill the cart and pay, within limits you set.",
            "That last step, the payment, is the genuinely new part, and it is where banks, card networks and shops are now building infrastructure.",
          ],
        },
        {
          heading: "What exists today",
          paragraphs: ["Checked against the sources below on 22 December 2026:"],
          list: [
            "ChatGPT: In September 2025 OpenAI launched Instant Checkout in the US, starting with single items from Etsy sellers. In March 2026 it said that first version was not flexible enough, let merchants use their own checkout, and shifted its focus to product discovery.",
            "Vipps (Norway): Since September 2026 its shopping assistant has been a permanent part of the app, using PriceRunner data to help people compare products, while the purchase itself still happens in the online store. Vipps also has developer docs for payments inside chats and AI assistants, marked as under development.",
            "Browser agents and home-built agents: Tools like ChatGPT's agent mode can browse shops for you. In practice they often get stuck at checkout, as the experiments below show.",
          ],
        },
        {
          heading: "Real experiments",
          paragraphs: [
            "The hard part is the last step. One agent got a 25-dollar virtual card and a gift to buy. It found products and reached checkout, then CAPTCHAs and shops that block automated browsers stopped it. Where agents shine is the tedious groundwork, like checking dozens of coupon pages and keeping only the valid ones.",
          ],
          examples: ["ai-agent-gift-shopping-25-budget", "finn-gyldige-kuponger-automatisk", "chatgpt-agent-reise", "grok-bot-booking"],
        },
        {
          heading: "How to shop safely with an AI agent",
          list: [
            "Let the agent research and compare, then pay yourself. That captures most of the benefit with the least risk.",
            "If the agent does pay, use a virtual card or a payment method with a low limit, never your main card.",
            "Ask for links to the products and prices it found, so you can check them.",
            "Review the cart before paying: pre-ticked add-ons, pricier shipping and subscriptions that sneak in.",
            "Never paste passwords, one-time codes or card numbers into the chat.",
          ],
          after: [
            "Norway's central bank made the same point in an October 2026 blog post: today's payment systems assume a person approves each purchase, and users need ways to cap amounts, recipients and terms before agents can buy freely.",
          ],
        },
      ],
      faq: [
        {
          q: "What is agentic commerce?",
          a: "Online shopping where an AI agent does some or all of the work: finding products, comparing price and quality, and in some cases buying within limits you set.",
        },
        {
          q: "Can ChatGPT buy things for me?",
          a: "ChatGPT can help you find and compare products. As of 22 December 2026 the purchase usually happens in the store's own checkout. In-chat buying launched in the US in 2025, but OpenAI has since shifted its focus to product discovery.",
        },
        {
          q: "What are some agentic commerce examples?",
          a: "An agent hunting for valid coupons across a site, an agent with a 25-dollar card trying to buy a gift, and agents comparing travel options and booking a table. The research works well; the payment step is still the weak point.",
        },
        {
          q: "Is it safe to let an AI shopping agent pay?",
          a: "It depends on the setup. The safest approach today is to let the agent shortlist and pay yourself. If it pays, cap the card and check the cart first.",
        },
      ],
    },
  },
];
