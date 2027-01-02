import { articles } from "@/data/articles";

export type UseCase = {
  id: string;
  title: string;
  description: string;
  agents: string[]; // agent slugs — første i lista regnes som hovedagenten
  category: string; // category slug
  source: string; // plattform
  sourceDate?: string;
  sourceUrl?: string; // intern kildenotat for redaksjonen, vises ikke på nettsiden
  sourceChecked?: boolean; // true = siden er åpnet og lest direkte; false = funnet via søk
  accounts?: string;
  isNew?: boolean;
  trending?: boolean;
  dateAdded?: string; // YYYY-MM-DD — dato saken ble lagt til; styrer sortering i "Siste funn"
  votes: number;
  curatedFrom?: string; // ærlig attribusjon til hvor vi fant saken
  whatTheyDid?: string; // "Hva de gjorde"
  howItWent?: string; // "Hvordan det gikk"
  worthKnowing?: string; // "Verdt å vite"
  promptTemplate?: string; // kopierbar prompt-mal, egen formulering
  // Engelsk versjon, skrevet med egne ord (ikke oversatt fra kilden).
  // Påkrevd for alle saker med egen side; byggekontrollen stopper ellers.
  en?: UseCaseText;
};

// Tekstfeltene som finnes på begge språk.
export type UseCaseText = {
  title: string;
  description: string;
  whatTheyDid?: string;
  howItWent?: string;
  worthKnowing?: string;
  promptTemplate?: string;
  accounts?: string;
};

export const useCases: UseCase[] = [
  {
    "id": "draft-ethics-complaint-violations-from-a-160-page-manual",
    "title": "Finn regelbrudd i en etikkmanual på 160 sider",
    "description": "En bruker brukte ChatGPT til å analysere en omfattende etikkmanual og fant rundt 20 mulige regelbrudd som kunne brukes i en formell klage.",
    "agents": [
      "chatgpt"
    ],
    "category": "jobb-drift",
    "source": "Hacker News",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50899095",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren lastet opp en 160-siders manual for etikk i ChatGPT, beskrev en hendelse og ba AI-en finne spesifikke brudd på reglene.",
    "howItWent": "ChatGPT produserte en liste med ca. 20 potensielle regelbrudd. Selv om noen var litt i overkant, fungerte det som et ekstremt nyttig utkast som ble mye lettere å kontrollere mot manualen.",
    "worthKnowing": "Dette er et godt eksempel på hvordan AI kan hjelpe med å destillere informasjon fra tunge dokumenter, men man må alltid kontrollere utkastet mot kilden.",
    "promptTemplate": "Jeg laster opp en [policy eller etikkmanual] og vil beskrive en hendelse: [beskrivelse av hendelsen]. List opp alle seksjoner som kan ha blitt brutt, siter den eksakte teksten, og forklar i en eller to setninger hvorfor faktaene passer. Marker alle du er usikker på, slik at jeg kan kontrollere dem manuelt.",
    "en": {
      "title": "Find rule violations in a 160-page ethics manual",
      "description": "A user utilized ChatGPT to analyze an extensive ethics manual, identifying approximately 20 potential violations to support a formal complaint.",
      "whatTheyDid": "The user uploaded a 160-page ethics manual into ChatGPT, described an incident, and asked the AI to identify specific rule violations.",
      "howItWent": "ChatGPT generated a list of about 20 candidate violations. While some were slightly overzealous, it provided a much faster and easier starting point for a formal review than reading from scratch.",
      "worthKnowing": "This demonstrates AI's strength in summarizing and extracting specific points from large documents, provided the output is verified by a human.",
      "promptTemplate": "I am attaching a [policy or ethics manual] and will describe an incident: [description]. List every section that may have been violated, quote the exact text, and explain in one or two sentences why the facts fit. Mark any you are unsure about, so I can proofread them against the manual."
    }
  },
  {
    "id": "manage-to-do-lists-and-teach-chinese-vocab",
    "title": "Bruk AI til å styre huskelister og lære kinesisk",
    "description": "En bruker kombinerte DeepSeek Flash med en OpenClaw-assistent for å håndtere daglige oppgaver og lære seg kinesisk vokabular til en svært lav pris.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "Hacker News",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50891691",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren satte opp en OpenClaw-assistent med DeepSeek Flash som håndterer to-do-lister og sender nye kinesiske ord hver dag via chat.",
    "howItWent": "Systemet fungerer svært billig, med en kostnad på rundt 25 cent i uken, og har vært i drift i flere måneder uten problemer.",
    "worthKnowing": "Ved å bruke billige modeller som Flash i en dedikert assistent, kan man automatisere personlige læringsprosesser for en brøkdel av prisen av større modeller.",
    "en": {
      "title": "Manage to-do lists and learn Chinese vocabulary with AI",
      "description": "A user integrated DeepSeek Flash into an OpenClaw assistant to manage daily tasks and learn Chinese vocabulary at an extremely low cost.",
      "whatTheyDid": "The user set up an OpenClaw assistant powered by DeepSeek Flash to handle to-do lists and teach Chinese vocabulary by sending new words daily through chat.",
      "howItWent": "The system is highly cost-effective, costing about 25 cents per week, and has been running reliably for months.",
      "worthKnowing": "Using low-cost models like Flash within a dedicated assistant can automate personal learning routines for a fraction of the price of larger models."
    }
  },
  {
    "id": "turn-training-videos-into-quizzes-and-google-forms",
    "title": "Gjør opplæringsvideoer om til quizer og Google-skjemaer",
    "description": "Et team bruker Claude direkte i nettleseren til å analysere interne opplæringsvideoer og automatisk lage flervalgsspørsmål og Google-skjemaer.",
    "agents": [
      "claude"
    ],
    "category": "innhold-kreativt",
    "source": "Note.com",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://note.com/crefil/n/n1d390e74adfe?hl=en",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren bruker Claude i Chrome til å se på en video, trekke ut hovedpunkter, skrive flervalgsspørsmål og deretter bruke et Google Apps Script for å generere ferdige skjemaer.",
    "howItWent": "Dette sparer mye tid ved å automatisere den manuelle prosessen med å lytte, skrive spørsmål og formatere dem i et skjema.",
    "worthKnowing": "Kombinasjonen av en nettleser-agent og en enkel skripting-løsning gjør det mulig å bygge bro mellom videoinnhold og strukturerte data.",
    "en": {
      "title": "Turn training videos into quizzes and Google Forms",
      "description": "A team uses Claude directly in the browser to analyze internal training videos and automatically create multiple-choice quizzes and Google Forms.",
      "whatTheyDid": "The user uses Claude in Chrome to watch a video, extract key points, write multiple-choice questions, and then utilizes a Google Apps Script to generate finished forms.",
      "howItWent": "This saves significant time by automating the manual process of listening, writing questions, and formatting them into a structured form.",
      "worthKnowing": "Combining a browser-based agent with simple scripting creates a powerful workflow for turning unstructured video content into actionable data."
    }
  },
  {
    "id": "sorter-400-pdf-filer-i-mapper-med-claude-cowork",
    "title": "Sorter 400 PDF-filer i mapper med Claude Cowork",
    "description": "En bruker brukte Claude Cowork til å lese gjennom 400 PDF-filer og organisere dem i forskjellige undermapper basert på innholdet.",
    "agents": [
      "claude-cowork"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://www.reddit.com/r/claude/comments/1ur3x8a/when_or_what_to_use_cowork_for",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren la alle PDF-filene i en lokal mappe og ga Claude Cowork en instruksjon på naturlig språk om hvordan filene skulle sorteres. Agenten leste tekstbaserte PDF-er, grupperte relaterte dokumenter og flyttet dem til riktige undermapper. Etterpå kunne brukeren be agenten om å generere en XLSX-indeks over hvor alt ble plassert.",
    "howItWent": "Prosessen fungerte utmerket for tekstbaserte dokumenter. Brukeren kunne organisere hundrevis av filer ved å bruke en enkel instruksjon, noe som sparer mye manuelt arbeid med filhåndtering.",
    "worthKnowing": "Det er viktig å være svært eksplisitt i instruksjonene (prompten), nesten som om man gir en brief til en ny kollega. Agenten fungerer best på dokumenter med tekst fremfor rene bilder.",
    "promptTemplate": "Les PDF-filene i [mappesti] og sorter dem i undermapper etter [kriterier, f.eks. kunde, dokumenttype eller år]. Vis meg først de foreslåtte mappenavnene og et utvalg av hvordan filene vil bli tildelt, og vent på min godkjenning. Deretter flytter du filene, aldri sletter noe, og avslutter med en liste over filer du ikke kunne klassifisere.",
    "en": {
      "title": "Sort 400 PDFs into folders with Claude Cowork",
      "description": "A user used Claude Cowork to read through 400 PDF files and organize them into different subfolders based on their content.",
      "whatTheyDid": "The user put all the PDFs in a local folder, selected that folder in Claude Cowork, and gave a plain-language instruction on how to sort the files. The agent read text-based PDFs, grouped related documents, and moved them into subfolders. Afterwards, the user could ask the agent to generate an XLSX index showing where everything was placed.",
      "howItWent": "The process worked perfectly for text-based documents. The user was able to organize hundreds of files using a simple instruction, saving a lot of manual file management effort.",
      "worthKnowing": "The main tip is to be very explicit in the prompt, almost like briefing a new coworker. The agent works best on text-based documents rather than pure images.",
      "promptTemplate": "Read the PDFs in [folder path] and sort them into subfolders by [criteria, e.g. client, document type, or year]. First show me the proposed folder names and a sample of how files would be assigned, and wait for my OK. Then move the files, never delete anything, and finish with a list of any files you couldn't classify."
    }
  },
  {
    "id": "kurater-en-mubi-filmliste-med-en-ai-agent",
    "title": "Lag en Mubi-filmliste med en AI-agent",
    "description": "En bruker brukte ChatGPT Agent til å bla gjennom Mubi-biblioteket, finne 10 filmer som passet deres kriterier, og legge dem direkte til i deres filmliste.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "hus-hverdag",
    "source": "Reddit",
    "sourceDate": "juli 2025",
    "sourceUrl": "https://www.reddit.com/r/OpenAI/comments/1m85lag/agent_mode_what_are_you_doing_with_it",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren ga ChatGPT Agent en liste over kriterier (f.eks. sjangre, tiår, land, stemning og hva man vil unngå). Agenten søkte i Mubi-biblioteket, valgte ut 10 titler som passet, ga en rask vurdering av hver, og la dem til i brukerens Mubi-watchlist etter bekreftelse.",
    "howItWent": "Brukeren fant det svært effektivt fordi agenten håndterte selve redigeringen av listen, noe som sparte tid sammenlignet med å legge til filmene manuelt. Selv om andre verktøy kanskje kunne funnet titlene raskere, var agentens evne til å utføre handlingen (legge til i listen) den største fordelen.",
    "worthKnowing": "Den største fordelen her er ikke bare oppdagelsen, men at agenten kan utføre selve handlingen i appen. Det sparer brukeren for den manuelle jobben med å redigere lister.",
    "promptTemplate": "Åpne min Mubi-konto på mubi.com og bla gjennom biblioteket etter filmer som matcher disse kriteriene: [sjangre, tiår, land, lengde, stemning, ting å unngå]. Velg ut 10, gi meg en kort vurdering av hver, og vis meg listen før du legger dem til noe. Når jeg har bekreftet, legg dem til i min watchlist og stopp.",
    "en": {
      "title": "Curate a Mubi watchlist with an AI agent",
      "description": "A user used ChatGPT Agent to browse the Mubi library, find 10 films matching their criteria, and add them directly to their watchlist.",
      "whatTheyDid": "The user provided ChatGPT Agent with a set of film criteria (e.g., genres, decades, countries, mood, and things to avoid). The agent browsed Mubi's library, selected 10 matching titles, provided a quick verdict on each, and added them to the user's Mubi watchlist upon confirmation.",
      "howItWent": "The user found it very efficient because the agent handled the actual watchlist editing, saving them from manually adding the films. While other tools might have found titles faster, the agent's ability to execute the action was the main advantage.",
      "worthKnowing": "The biggest advantage here isn't just discovery, but the agent's ability to perform the action within the app. It saves the user the manual task of managing their lists.",
      "promptTemplate": "Open my Mubi account at mubi.com and browse the library for films matching these criteria: [genres, decades, countries, length, mood, things to avoid]. Pick 10, give me a one-line verdict on each, and show me the list before adding anything. Once I confirm, add them to my watchlist and stop."
    }
  },
  {
    "id": "sjekk-e-postoppsett-for-domene-og-fiks-manglende-dmarc",
    "title": "Sjekk e-postoppsett for domene og fiks manglende DMARC",
    "description": "En agent kjører en sjekk av e-postoppsettet for et domene, finner manglende DMARC-oppføringer, og foreslår den nøyaktige TXT-oppføringen som trengs for å øke sikkerhetsskåren.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "OpenKrill",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://tools.openkrill.app/blog/cold-email-domain-check-before-after-dmarc",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2027-01-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En agent utførte en sjekk av e-postoppsettet til domenet `openkrill.app`. Den fant ut at domenet manglet en DMARC-post, noe som ga en poengsum på 80/100. Etter at en enkel TXT-oppføring ble lagt til, økte poengsummen til 100. Agenten kunne også forklare nøyaktig hva som var manglet og hvordan det kunne fikses.",
    "howItWent": "Resultatet var en umiddelbar forbedring i domenesikkerheten og leveringsevnen. Ved å automatisere denne sjekken og foreslå den nøyaktige koden, ble den tekniske terskelen for å fikse e-postoppsettet drastisk redusert.",
    "worthKnowing": "Dette viser hvordan agenter kan brukes til å utføre kritiske tekniske revisjoner av infrastruktur (som DNS-innstillinger) og gi konkrete, handlingsorienterte råd i stedet for bare å rapportere feil.",
    "promptTemplate": "Sjekk e-postoppsettet for domenet mitt [dittdomene.com]. Se etter SPF, DKIM, DMARC og MX-oppføringer, og fortell meg hvilke som mangler eller er svake. Hvis DMARC mangler, skriv den nøyaktige TXT-oppføringen jeg bør legge til, med en trygg startpolicy, og forklar hvor jeg skal legge den inn. Ikke gjør noen endringer i DNS-innstillingene selv. Når jeg har lagt til oppføringen, sjekk domenet på nytt og rapporter den nye statusen.",
    "en": {
      "title": "Check domain email records and fix missing DMARC",
      "description": "An agent runs a check on a domain's email setup, finds missing DMARC records, and suggests the exact TXT record needed to boost the security score.",
      "whatTheyDid": "An agent performed a check on the email setup for the domain `openkrill.app`. It found that the domain lacked a DMARC record, resulting in a score of 80/100. After a simple TXT record was added, the score rose to 100. The agent could also explain exactly what was missing and how to fix it.",
      "howItWent": "The result was an immediate improvement in domain security and deliverability. By automating this check and suggesting the exact code, the technical barrier to fixing email setups was drastically reduced.",
      "worthKnowing": "This shows how agents can be used to perform critical technical audits of infrastructure (like DNS settings) and provide actionable, specific advice instead of just reporting errors.",
      "promptTemplate": "Check the email setup for my domain [yourdomain.com]. Look up its SPF, DKIM, DMARC, and MX records and tell me which are missing or weak. If DMARC is missing, write the exact TXT record I should add, with a safe starting policy, and explain where to put it. Do not change any DNS settings yourself. Once I add the record, recheck the domain and report the new status."
    }
  },
  {
    "id": "gjore-gamle-macbook-air-om-til-headless-utvidelser",
    "title": "Gjør gamle MacBook Air-laptoper om til headless utvidelser",
    "description": "En bruker brukte Hermes Agent til å forvandle to gamle MacBook Air-maskiner til trådløse utvidelser for en Mac mini. Dette sparer penger på serverleie ved å bruke gammel maskinvare som en del av et større system.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/hermesagent/comments/1usj9yh/what_have_you_done_with_hermes_agent_this_week",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-31",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren hadde to gamle MacBook Air-laptoper som bare støvet ned. Ved hjelp av Hermes Agent ble de satt opp som \"headless\" utvidelser (maskiner uten skjerm som styres fra avstand) for en Mac mini. Dette gjorde at de kunne fungere som ekstra kraft i et større arbeidssystem.",
    "howItWent": "Oppsettet fungerte utmerket. Ved å bruke agenten til å generere de riktige kommandoene for fjernaksess, auto-innlogging og søvninnstillinger, ble de gamle maskinene integrert sømløst. Dette gjorde det mulig å kansellere en månedlig serverutgift på $15 ved å bruke eksisterende maskinvare i stedet.",
    "worthKnowing": "Dette er et flott eksempel på hvordan AI-agenter kan hjelpe med kompleks systemkonfigurering som vanligvis krever mye manuelt arbeid og feilsøking. Det er en bærekraftig måte å gi nytt liv til gammel elektronikk på.",
    "promptTemplate": "Jeg vil gjøre min gamle [modell] om til en headless utvidelse av min [hovedmaskin, f.eks. Mac mini]. Gjennomfør oppsettet steg for steg, inkludert fjernaksess, auto-innlogging, søvninnstillinger og hvordan maskinene skal dele arbeid. Skriv også en kort instruksjonstekst for agenten på hver maskin som beskriver rollen deres: [rolle for hovedmaskin], [rolle for laptop 1], [rolle for laptop 2]. Stopp før du kjører kommandoer som endrer systeminnstillinger eller sletter data.",
    "en": {
      "title": "Turn old MacBook Airs into headless extensions",
      "description": "A user used Hermes Agent to transform two old MacBook Air laptops into headless extensions for a Mac mini, saving on monthly server costs by repurposing old hardware.",
      "whatTheyDid": "The user had two old MacBook Air laptops sitting idle. Using Hermes Agent, they were set up as headless extensions (remote-controlled machines without a monitor) for a Mac mini, allowing them to function as extra computational power in a larger system.",
      "howItWent": "The setup worked perfectly. By using the agent to generate the correct commands for remote access, auto-login, and sleep settings, the old machines were seamlessly integrated. This allowed the user to cancel a $15/month server subscription by utilizing existing hardware instead.",
      "worthKnowing": "This is a great example of how AI agents can assist with complex system configurations that typically require significant manual effort and troubleshooting. It's a sustainable way to breathe new life into old electronics.",
      "promptTemplate": "I want to turn my old [laptop model] into a headless extension of my [main computer, e.g. Mac mini]. Walk me through the setup step by step, covering remote access, auto-login, sleep settings, and how the machines share work. Then write a short directive text for the agent on each machine describing its role: [role of main machine], [role of laptop 1], [role of laptop 2]. Pause and show me any command that changes system settings or erases data before running it."
    }
  },
  {
    "id": "la-en-agent-handle-fra-en-forhandsfylt-saldo",
    "title": "La en agent gjennomføre kjøp fra en forhåndsfylt saldo",
    "description": "En bruker klarte å la en AI-agent fullføre en bestilling ved å bruke en forhåndsfylt saldo og kjøpe et gavekort for å dekke differansen.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "shopping-errend",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/AI_Agents/comments/1tt63lu/has_anyone_actually_used_an_agent_to_make_payments",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-31",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En kommentator lot agenten sin håndtere en betaling som ikke stemte helt med saldoen. Agenten identifiserte at ordren kostet $17.73, mens saldoen var $18. Den fant frem til et gavekort som kunne dekke differansen og fullførte kjøpet autonomt.",
    "howItWent": "Dette viste at agenter kan håndtere mer komplekse betalingsscenarioer enn bare direkte overføringer. Ved å ta høye for beslutninger (som å be om godkjenning før betaling), demonstrerte agenten en form for praktisk problemløsning som sparer brukeren for manuelt arbeid.",
    "worthKnowing": "Dette understreker viktigheten av å ha 'sikkerhetsventiler' når man gir agenter tilgang til økonomiske midler.",
    "promptTemplate": "Jeg har fylt opp [konto eller saldo-navn] med [beløp]. Finn [vare som skal kjøpes] på [side eller butikk] til den beste prisen innenfor denne saldoen, og gjør alt klart for kassen. Hvis det totale beløpet ikke stemmer nøyaktig med saldoen, informer meg om alternativer som et gavekort. Stopp før eventuell betaling og vis meg varen, totalsummen og leveringsadressen for min godkjenning.",
    "en": {
      "title": "Let an agent make purchases from a pre-funded balance",
      "description": "A user successfully had an AI agent complete a purchase by using a pre-funded balance and buying a gift card to cover the difference.",
      "whatTheyDid": "A commenter had their agent handle a payment that didn't quite match the balance. The agent identified the order cost $17.73 while the balance was $18, found a gift card to cover the difference, and completed the purchase autonomously.",
      "howItWent": "This demonstrated that agents can handle more complex payment scenarios than just direct transfers. By making smart decisions (like asking for approval before payment), the agent showed a level of practical problem-solving that saves user effort.",
      "worthKnowing": "This highlights the importance of having 'safety valves' when giving agents access to financial funds.",
      "promptTemplate": "I've pre-funded [account or balance name] with [amount]. Find [item to buy] from [site or store] at the best price within that balance, and get everything ready for checkout. If the exact total doesn't match the balance, tell me about options such as a gift card. Pause before any payment and show me the item, total, and shipping address for my approval."
    },
    "trending": false
  },
  {
    "id": "sok-i-sesjonslogger-og-lag-presentasjon-med-claude-code",
    "title": "Bruk Claude Code til å analysere arbeidslogger og lage presentasjoner",
    "description": "En underviser brukte Claude Code til å søke gjennom en database med arbeidsøkter for å finne statistikk og tidslinjer, og brukte funnene til å lage et sett med presentasjonslysbilder.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "Geoffrey Challen",
    "sourceDate": "januar 2026",
    "sourceUrl": "https://www.geoffreychallen.com/talks/2026-01-15-a-day-with-claude-using-and-teaching-coding-agents",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-31",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En informatikkinstruktør brukte Claude Code til å utforske en database med lagrede arbeidsøkter. Han ba agenten om å finne spesifikk statistikk, som antall commits per uke og en tidslinje over prosjektet, og deretter generere et utkast til en presentasjon basert på disse dataene.",
    "howItWent": "Dette viste hvordan agenter kan fungere som analytiske assistenter som ikke bare henter data, men også transformerer dem til et ferdig format (som lysbilder). Dette sparer tid på den manuelle prosessen med å koble data fra loggfiler til visuelle presentasjoner.",
    "worthKnowing": "Kombinasjonen av datatilgang (via koding) og kreativ produksjon (via generering av dokumenter/lysbilder) er et kraftig bruksområde for agenter som kan kjøre kode lokalt.",
    "promptTemplate": "Jeg har en database med lagrede arbeidssessjoner på [sti til database]. Utforsk strukturen, og svar deretter på disse spørsmålene: [f.eks. antall commits per uke, en tidslinje over prosjektet, de største endringene]. Lag deretter et sett med lysbilder for en [lengde]-minutters tale til [publikum] om [tema] ved å bruke disse funnene. Du er ferdig når jeg har tallene med en merknad om hvordan du beregnet dem, pluss en lysbildefil jeg kan åpne. Ikke endre databasen.",
    "en": {
      "title": "Use Claude Code to analyze work logs and create presentations",
      "description": "A teacher used Claude Code to query a database of work sessions for statistics and timelines, then used the findings to build a slide deck.",
      "whatTheyDid": "A computer science instructor used Claude Code to explore a database of recorded work sessions. He asked the agent to find specific statistics, such as commit counts per week and a project timeline, and then generate a draft slide deck based on those findings.",
      "howItWent": "This demonstrated how agents can act as analytical assistants that not only retrieve data but also transform it into a finished format (like slides). This saves time on the manual process of connecting data from log files to visual presentations.",
      "worthKnowing": "The combination of data access (via coding) and creative production (via document/slide generation) is a powerful use case for agents that can run code locally.",
      "promptTemplate": "I have a database of recorded work sessions at [path to database]. Explore its structure, then answer these questions: [e.g. commit counts per week, a timeline of the project, the biggest changes]. Then build a slide deck for a [length]-minute talk to [audience] on [topic] using those findings. You're done when I have the numbers with a note on how you computed them, plus a slide file I can open. Don't modify the database."
    }
  },
  {
    "id": "oversett-en-hel-bok-fra-engelsk-til-fransk",
    "title": "Bruk Claude Code til å oversette en hel bok fra engelsk til fransk",
    "description": "Ved hjelp av Claude Code på lokale filer, kan en bruker oversette en hel bok. Agenten sørger for konsistens ved å lese gjennom tidligere kapitler underveis.",
    "agents": [
      "claude-code"
    ],
    "category": "innhold-kreativt",
    "source": "Nomad Bento",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.nomadbento.com/47810.htm",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-31",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En blogger brukte Claude Code til å oversette en bok kapittel for kapittel fra engelsk til fransk. I stedet for bare å oversette én og én tekstbit, brukte agenten lokale filer og leste gjennom tidligere kapitler for å sikre at navn, begreper og tone forble konsistente gjennom hele prosjektet.",
    "howItWent": "Prosessen fungerte som en guide for hvordan man bruker agenter til store, sammenhengende prosjekter. Ved å bygge en ordliste først og deretter kontrollere konsistens på tvers av kapitler, ble resultatet langt mer profesjonelt enn en enkel maskinoversettelse.",
    "worthKnowing": "For store prosjekter som bøker eller teknisk dokumentasjon, er det viktig at agenten har tilgang til kontekst fra tidligere deler av arbeidet for å unngå motstridende terminologi.",
    "promptTemplate": "Mappen [sti] inneholder min bok som [filformat]-filer, ett per kapittel, skrevet på engelsk. Oversett hvert kapittel til fransk i en ny mappe kalt 'french', og behold formateringen. Lag først en ordliste over navn, begreper og tonevalg, og les deretter gjennom tidligere kapitler etter hvert kapittel for å holde begrepene konsistente. Stopp når hvert kapittel er oversatt, og gi meg en liste over avsnitt du var usikker på. Ikke skriv over de originale filene mine.",
    "en": {
      "title": "Translate an entire book from English to French using Claude Code",
      "description": "Using Claude Code on local files, a user can translate an entire book. The agent ensures consistency by re-reading previous chapters during the process.",
      "whatTheyDid": "A blogger used Claude Code to translate a book chapter by chapter from English to French. Instead of just translating individual snippets, the agent used local files and reviewed earlier chapters to ensure that names, terms, and tone remained consistent throughout the project.",
      "howItWent": "The process served as a guide for using agents for large, cohesive projects. By building a glossary first and then checking consistency across chapters, the result was much more professional than a simple machine translation.",
      "worthKnowing": "For large projects like books or technical documentation, it is vital that the agent has access to context from previous parts of the work to avoid contradictory terminology.",
      "promptTemplate": "The folder [path] contains my book as [file format] files, one per chapter, written in English. Translate each chapter into French in a new folder called french, keeping the formatting. First build a glossary of names, terms and tone decisions, then after each chapter re-read earlier chapters to keep terms consistent. Stop when every chapter is translated, and give me a list of passages you were unsure about. Don't overwrite my original files."
    }
  },
  {
    "id": "bestill-lunsj-med-et-trykk",
    "title": "Bestill lunsj på Uber Eats med bare ett trykk",
    "description": "En utvikler har brukt en AI-agent til å bekjempe beslutningsvegring ved å bygge en enkel \"lunsj-app\".",
    "agents": [
      "egen-agent"
    ],
    "category": "hus-hverdag",
    "source": "Bluesky",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://bsky.app/profile/colin-fraser.net/post/3mysgiwoy6k2f",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-30",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Utvikleren bygde en web-app som viser bilder av faste lunsjretter. Ved å trykke på et bilde, aktiveres en underagent som åpner Uber Eats, finner retten og legger den i handlekurven.",
    "howItWent": "Det fungerer sømløst og sparer tid. Etter en oppgradering til et mer avansert resonnerings-system (Sol 6.1), er sikkerheten for personlig informasjon også ivaretatt.",
    "worthKnowing": "Dette er et praktisk eksempel på hvordan agenter kan fjerne små, men krevende beslutningsprosesser i hverdagen.",
    "promptTemplate": "Bygg en enkel personlig 'Lunch'-webapp som viser bilder av mine [antall] vanlige lunsjbestillinger fra [restaurantnavn eller retter]. Når jeg trykker på et bilde, skal en hjelpeagent åpne Uber Eats i en nettleser og legge varen i handlekurven for levering til [min leveringsadresse]. Oppgaven er fullført når trykket på bildet pålitelig fører til riktig vare i kassen; stopp og vis meg handlekurven, totalen og adressen før bestillingen gjennomføres.",
    "en": {
      "title": "One-Tap Lunch Ordering with AI Agents",
      "description": "Combat decision fatigue by using a custom-built AI agent to handle food orders.",
      "whatTheyDid": "The creator developed a web-based application that displays images of preferred meals. Selecting an image launches a specialized sub-agent which navigates to Uber Eats, selects the matching item, and populates the shopping cart.",
      "howItWent": "The system works reliably. After upgrading the backend to a high-reasoning model, the agent's handling of sensitive user data has become highly secure.",
      "worthKnowing": "This illustrates how agents can automate micro-decisions to streamline daily routines.",
      "promptTemplate": "Create a personal web app for lunch selection that presents photos of my [number] go-to meals from [restaurant names]. Upon selecting an image, a helper agent should navigate to Uber Eats and add that specific item to my cart for delivery to [address]. The process should conclude by showing the cart contents, total price, and address for final approval before any payment occurs."
    }
  },
  {
    "id": "fyll-ut-50-skjemaer-automatisk",
    "title": "Fyll ut 50 skjemaer på få minutter med AI",
    "description": "Bruk av Claude til å automatisere kjedelig papirarbeid ved å hente informasjon fra åpne kilder.",
    "agents": [
      "claude"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/ClaudeAI/comments/1ut4jv0/claude_did_a_task_for_me_at_work_that_made_me",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-30",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren brukte Claude til å fylle ut 50 individuelle arbeidsformularer. Informasjonen som trengtes, ble hentet fra offentlig tilgjengelige nettsider.",
    "howItWent": "Oppgaven tok bare 5 minutter, mot over en time hvis det ble gjort manuelt. Brukeren bekreftet at alle skjemaene var nøyaktige etter en kontroll.",
    "worthKnowing": "Agenter er ekstremt effektive til å koble sammen datainnsamling fra nett med utfylling av dokumenter, noe som sparer mye administrativ tid.",
    "promptTemplate": "Jeg har en mal for et skjema på [filsti] og trenger [antall] kopier utfylt, én for hver enhet i [liste eller regneark]. Bruk kun offentlig informasjon fra [kilder, f.eks. bedriftens nettsider] for å fylle dem ut, og flagg alle felt du ikke kan verifisere fremfor å gjette. Oppgaven er ferdig når alle skjemaene er lagret i [ut-mappe] sammen med et sammendrag av de flaggede feltene. Ikke send inn eller send noen skjema; bare lagre dem for min kontroll.",
    "en": {
      "title": "Automate Massive Form-Filling Tasks with Claude",
      "description": "Streamline repetitive administrative work by using AI to gather public data and fill out documents.",
      "whatTheyDid": "A user leveraged Claude to complete 50 unique work forms. The agent was tasked with extracting necessary details from various public websites to populate each document accurately.",
      "howItWent": "The entire process was finished in five minutes, a significant improvement over the hour it would have taken manually. The user confirmed the accuracy through a final review.",
      "worthKnowing": "Agents excel at bridging the gap between web-based information retrieval and structured data entry, making them ideal for high-volume admin tasks.",
      "promptTemplate": "Using the template at [file path], generate [number] filled versions for each entry in [list or spreadsheet]. Fetch the required data solely from public sources like [sources], and ensure any unverifiable information is flagged instead of guessed. Once complete, save all forms to [output folder] and provide a summary of any flagged fields. Do not submit the forms; keep them ready for my review."
    }
  },
  {
    "id": "los-apne-matematikk-problemer-autonomt",
    "title": "Løs åpne matematikk-problemer helt autonomt",
    "description": "DeepMinds Aletheia-agent bruker Gemini Deep Think for å angripe uløste forskningsproblemer innen matematikk, fysikk og informatikk.",
    "agents": [
      "gemini"
    ],
    "category": "forskning-kunnskap",
    "source": "Google DeepMind",
    "sourceDate": "februar 2026",
    "sourceUrl": "https://deepmind.google/blog/accelerating-mathematical-and-scientific-discovery-with-gemini-deep-think/",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-29",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Et forskningsteam utviklet en matematisk forskningsagent kalt «Aletheia», drevet av Gemini Deep Think. Agenten bruker en naturlig språk-verifiseringsmetode for å finne logiske feil i løsningsforslag, og kan gå gjennom en iterativ prosess med å generere og forbedre løsninger. Agenten klarte til og med å innrømme når den ikke fant en løsning, noe som bidro til å øke effektiviteten i forskningsarbeidet. Den løste fire uløste spørsmål fra Bloom’s Erdős Conjectures-databasen.",
    "howItWent": "Aletheia oppnådde svært høy kvalitet i resonneringen sin og scoret opptil 90 % på IMO-ProofBench Advanced-testen. Dette viser at modeller som bruker mer beregningstid på tenking (inference-time compute), kan ta steget fra studentnivå til ekte PhD-nivå forskning.",
    "worthKnowing": "Bruk av «inference-time scaling» gjør at AI-modeller kan løse langt mer komplekse oppgaver ved å bruke mer tid på å tenke før de svarer. Aletheia viser hvordan man kan bygge en agent som fungerer som en ekte forskningspartner ved å inkludere selv-verifisering og evnen til å erkjenne begrensninger.",
    "promptTemplate": "Handle som en matematisk forskningsagent. Jeg gir deg et problem: [problem]. Søk i eksisterende vitenskapelig litteratur for å se om dette problemet allerede er løst. Hvis det er løst, forklar løsningen. Hvis ikke, prøv å bygge et bevis eller finne et moteksempel. Inkluder en verifisering av hvert logiske steg for å unngå feil. Hvis du står fast, erkjenn det og prøv en annen metode. Avslutt med en klar konklusjon: løst, delvis fremgang eller fastlåst.",
    "en": {
      "title": "Solve open mathematical problems autonomously",
      "description": "DeepMind's Aletheia agent leverages Gemini Deep Think to tackle unsolved research problems in mathematics, physics, and computer science.",
      "whatTheyDid": "A research team developed a math research agent called \"Aletheia,\" powered by Gemini Deep Think. The agent uses a natural language verification method to identify flaws in candidate solutions and follows an iterative process of generating and refining them. Crucially, the agent can admit when it fails to solve a problem, which improved overall research efficiency. It successfully solved four open questions from the Bloom’s Erdős Conjectures database.",
      "howItWent": "Aletheia demonstrated exceptional reasoning quality, scoring up to 90% on the IMO-ProofBench Advanced test. This shows that models using inference-time scaling can move beyond student-level problems to genuine PhD-level research.",
      "worthKnowing": "Inference-time scaling allows AI models to solve significantly more complex tasks by dedicating more compute to the reasoning process. Aletheia demonstrates how to build a research partner agent by incorporating self-verification and the ability to recognize its own limits.",
      "promptTemplate": "Act as a mathematical research agent. I am providing a problem: [problem]. Search existing scientific literature to see if this problem has been solved. If it has, explain the solution. If not, attempt to construct a proof or find a counterexample. Include a verification step for every logical move to catch errors. If you get stuck, admit it and try a different approach. End with a clear verdict: solved, partial progress, or stuck."
    }
  },
  {
    "id": "kartlegg-ai-navn-med-en-sverm-av-sokeagenter",
    "title": "Kartlegg AI-navn med en sverm av søkeagenter",
    "description": "En bruker brukte en sverm av Claude-agenter til å gjennomføre over 4 600 søk for å kategorisere navn på AI-boter og analysere trender.",
    "agents": [
      "claude"
    ],
    "category": "forskning-kunnskap",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50045468",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-29",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker satte i gang en sverm av Claude-agenter som utførte totalt 4 654 søk for å lage en katalog over navn på AI-boter. Agentene samlet inn navn, kilde og attributter (som kjønn, bransje og årstall), for så å analysere mønstrene i det innsamlede datasettet.",
    "howItWent": "Analysen avdekket interessante trender, for eksempel at de fleste AI-er med menneskelige navn har feminine navn, og hvordan dette endrer seg på tvers av ulike bransjer. Dette ble gjort uten manuelt arbeid, kun ved å orkestrere agentene.",
    "worthKnowing": "Dette er et eksempel på kraften i en «sverm-tilnærming», der mange agenter jobber parallelt for å utføre massive datainnsamlingsoppgaver som ville tatt mennesker uker eller måneder å fullføre.",
    "promptTemplate": "Jeg vil undersøke [en kategori av navn, f.eks. AI-produktnavn] og finne trender basert på [dimensjoner, f.eks. kjønn, bransje, årstall]. Bruk en sverm av agenter til å utføre mange nettsøk i parallell for å samle inn så mange eksempler som mulig. Registrer hvert navn med sin kilde og tilhørende attributter. Til slutt, analyser dataene og lag en tabell som viser hovedtrendene og eventuelle hull i dekningen.",
    "en": {
      "title": "Survey AI product names with a swarm of search agents",
      "description": "A user deployed a swarm of Claude agents to perform over 4,600 searches to catalog AI bot names and analyze naming trends.",
      "whatTheyDid": "A user launched a swarm of Claude agents to execute a total of 4,654 searches to create a catalog of AI bot names. The agents collected names, sources, and attributes (such as gender, industry, and year) and then analyzed the patterns in the resulting dataset.",
      "howItWent": "The analysis revealed interesting trends, such as the fact that most AI with human names has a feminine name, and how this shifts across different industries. This was achieved entirely through agent orchestration.",
      "worthKnowing": "This demonstrates the power of a \"swarm approach,\" where multiple agents work in parallel to handle massive data collection tasks that would take humans weeks or months to complete.",
      "promptTemplate": "I want to survey [a category of names, e.g., AI product names] and find naming trends based on [dimensions, e.g., gender, industry, year]. Use a swarm of agents to perform many web searches in parallel to collect as many examples as possible. Record each name with its source and attributes. Finally, analyze the data and produce a table showing the main trends and any gaps in coverage."
    }
  },
  {
    "id": "ta-bestillinger-for-en-sushikjede-med-en-agent",
    "title": "Ta bestillinger for en sushikjede med en AI-agent",
    "description": "En Claude-agent håndterer nå kundens bestillinger via Instagram DM for en restaurantkjede med syv lokasjoner.",
    "agents": [
      "claude"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/AI_Agents/comments/1ubktm6/i_put_a_claude_agent_in_charge_of_taking_orders",
    "sourceChecked": true,
    "isNew": true,
    "dateAdded": "2026-12-28",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler bygde en Claude-agent (Sonnet 4.6) som overvåker Instagram-meldinger via Meta API. Agenten har full oversikt over menyen, allergener, leveringssoner, åpningstider og kampanjer. Den svarer på spørsmål, hjelper kunder med å velge retter, foreslår tillegg (som saus eller drikke), og når bestillingen er bekreftet, sender den ordren direkte til kjøkkenet og registrerer den i restaurantens CRM.",
    "howItWent": "Ved å bruke Claude API-ets cache-funksjon, reduseres kostnadene med opptil 90 % for de store mengdene kontekst (meny/info) som må sendes med hver melding. Agenten treffer riktig i 98 % av tilfellene. For å unngå risiko, er stemmebeskjeder, bilder og telefonsamtaler fortsatt reservert for mennesker.",
    "worthKnowing": "Bruk av kontekst-caching på Claude API gjør det ekstremt rimelig å kjøre agenter med store mengder fast informasjon, som menyer. Ved å bygge inn \"escape hatches\" for mer komplekse forespørsler, kan man oppnå høy pålitelighet uten å risikere katastrofale feil.",
    "promptTemplate": "Handle som en bestillingsagent for [restaurantnavn], som har [antall] lokasjoner. Bruk menyen, allergeninfo, leveringssoner, åpningstider og kampanjer som jeg limer inn nedenfor for å ta imot kundeordrer. Spør om hvilken lokasjon de ønsker, advare om allergener, og bekreft at leveringsadressen er i en sone. Avslutt hver ordre ved å lese opp varene og totalbeløpet, og be kunden bekrefte før ordnen markeres som lagt inn. Her er dataene mine: [meny, allergener, soner, åpningstider, kampanjer].",
    "en": {
      "title": "Handling Orders for a Sushi Chain with an AI Agent",
      "description": "A Claude agent now manages customer orders via Instagram DM for a restaurant chain with seven locations.",
      "whatTheyDid": "A developer built a Claude agent (using Sonnet 4.6) that monitors incoming Instagram messages via the Meta API. The agent possesses complete knowledge of the menu, allergens, delivery zones, operating hours, and current promotions. It answers customer queries, assists with food selection, suggests add-ons (like sauces or drinks), and once an order is confirmed, pushes it directly to the kitchen and logs it in the restaurant's CRM.",
      "howItWent": "By utilizing Claude API's context caching, the cost of processing the large context required for every message is reduced by up to 90%. The agent maintains a 98% accuracy rate. To mitigate risk, complex inputs like voice messages, photos, and phone calls are still handled by humans.",
      "worthKnowing": "Using context caching on the Claude API makes it incredibly affordable to run agents that require large amounts of static information, such as menus. By implementing \"escape hatches\" for more complex requests, you can achieve high reliability without risking catastrophic errors.",
      "promptTemplate": "Act as an order-taking agent for [restaurant name], which has [number] locations. Use the menu, allergen info, delivery zones, hours, and promotions I paste below to take customer orders, ask which location they want, warn about allergens, and confirm the delivery address is in a zone. Finish each order by reading back the items and total, and ask the customer to confirm before it's marked as placed. Here is my data: [menu, allergens, zones, hours, promos]."
    }
  },
  {
    "id": "automatiser-frilans-administrasjon-med-n8n",
    "title": "Automatiser administrativt arbeid som frilanser med en morgenbriefing-agent",
    "description": "Bruk en agent til å håndtere morgenbriefinger, utkast til status-e-poster og oppfølging av klienter.",
    "agents": [
      "n8n",
      "openclaw"
    ],
    "category": "jobb-drift",
    "source": "dev.to",
    "sourceDate": "april 2026",
    "sourceUrl": "https://dev.to/farooqshabbir/i-built-a-247-freelance-operations-agent-with-openclaw-it-runs-my-business-while-i-sleep-4lde",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler bygde \"Claw-Ops\", en agent som håndterer tre tidstyver: en morgenbriefing via Telegram med oppgaver fra GitHub og Slack, utkast til ukentlige status-e-poster basert på ferdige oppgaver, og automatisk oppfølging av ubesvarte klient-e-poster.",
    "howItWent": "Arbeidet ble redusert fra omtrent 9 timer i uken til bare 20 minutter. Utvikleren trenger nå bare å se over en Telegram-melding om morgenen og svare ja eller nei.",
    "worthKnowing": "Agenten bruker ferdige ferdigheter (skills) for å koble sammen ulike verktøy som GitHub, Slack, Linear og Gmail.",
    "en": {
      "title": "Automate freelance admin work with a morning briefing agent",
      "description": "Use an agent to handle morning briefings, draft client status emails, and follow up with clients.",
      "whatTheyDid": "A developer built \"Claw-Ops\", an agent that handles three major time-wasters: a Telegram morning briefing with tasks from GitHub and Slack, drafting weekly status emails based on completed work, and automatically following up on unanswered client emails.",
      "howItWent": "Weekly workload was reduced from about 9 hours to just 20 minutes. The developer now only needs to review a Telegram message in the morning and approve it.",
      "worthKnowing": "The agent uses specific skills to connect different tools like GitHub, Slack, Linear, and Gmail."
    }
  },
  {
    "id": "whatsapp-booking-med-n8n",
    "title": "Booke timer via WhatsApp med en AI-agent",
    "description": "En undervisningsbedrift automatiserte timebestillinger via WhatsApp, noe som kuttet utviklingstiden fra over en uke til bare to dager.",
    "agents": [
      "n8n"
    ],
    "category": "salg-markedsforing",
    "source": "Hacker News",
    "sourceDate": "april 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=47763262",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-26",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En eier av et AI-byrå bygde en spesialtilpasset agent som kobler WhatsApp direkte til Google Kalender for å håndtere bookinger for en kundes bedrift.",
    "howItWent": "Ved å bruke en egen plattform for å håndtere de tekniske koblingene (WhatsApp-til-kalender), kunne han levere løsningen på kun to dager, mot tidligere halvannen uke med manuell koding.",
    "worthKnowing": "Dette viser hvordan man kan unngå å bruke tid på \"rørlegging\" (integrasjoner) ved å bygge eller bruke ferdige moduler for de mest krevende koblingene.",
    "promptTemplate": "Lag en n8n-workflow som tar imot WhatsApp-meldinger for [bedriftsnavn], spør kunden om hvilken [tjeneste] og hvilket tidspunkt de ønsker, sjekker [Google Kalender-navn] for ledige timer, og booker plassen. Send en bekreftelse tilbake til kunden.",
    "en": {
      "title": "Automate WhatsApp appointment booking with an AI agent",
      "description": "A tutoring company streamlined its scheduling by implementing a WhatsApp-based AI agent for calendar bookings.",
      "whatTheyDid": "An agency owner developed a streamlined system to connect WhatsApp messages directly to Google Calendar, handling client bookings without manual intervention.",
      "howItWent": "The implementation was completed in just two days, a significant improvement over previous attempts that took over a week due to integration complexities.",
      "worthKnowing": "Standardizing the \"plumbing\" (integrations) between chat apps and calendars allows for rapid deployment of specific business logic.",
      "promptTemplate": "Create an n8n workflow that monitors WhatsApp messages for [business name], queries the user for [service] and preferred time, checks availability in [Google Calendar name], and confirms the booking with a follow-up message."
    }
  },
  {
    "id": "linkedin-karusell-med-claude-code",
    "title": "Lag profesjonelle LinkedIn-karuseller med Claude Code",
    "description": "Gjør om nyhetsbrev eller tekst til ferdige LinkedIn-karuseller på under fem minutter ved hjelp av HTML og CSS-generert av Claude.",
    "agents": [
      "claude-code"
    ],
    "category": "innhold-kreativt",
    "source": "Substack",
    "sourceDate": "januar 2026",
    "sourceUrl": "https://aimaker.substack.com/p/linkedin-carousel-generator-claude-skills",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-26",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En innholdsskaper bygde en \"Claude Skill\" som tar en URL eller råtekst og produserer ferdigdesignede HTML/CSS-filer som kan skjermdumpes til karuseller.",
    "howItWent": "Løsningen løste problemet med tidkrevende designarbeid i Canva og sikret at alle karuseller alltid følger samme merkevareprofil og stil.",
    "worthKnowing": "I stedet for å stole på bildegenerering som ofte er inkonsekvent, er bruk av kode (HTML/CSS) for visuelt innhold en langt mer pålitelig metode for AI-agenter.",
    "promptTemplate": "Lag en Claude Skill som tar en [URL eller tekst] og transformerer den til en 5-10 siders LinkedIn-karusell i HTML og CSS. Bruk mine merkevarefarger [fargekoder], font [fontnavn], og en [tone] tone.",
    "en": {
      "title": "Create branded LinkedIn carousels via Claude Skills",
      "description": "Turn newsletter content into professional, on-brand LinkedIn carousels in minutes using HTML/CSS generated by Claude.",
      "whatTheyDid": "A content creator developed a specialized Claude Skill that automates the transition from text/URL to structured, visual carousel slides.",
      "howItWent": "By switching from image generation to code-based layouts, the creator achieved perfect design consistency and reduced production time to under five minutes.",
      "worthKnowing": "Using code (HTML/CSS) for visual assets is more reliable for AI agents than image generation because it ensures pixel-perfect branding and text accuracy.",
      "promptTemplate": "Build a reusable Claude Skill that accepts a [URL or text input] and generates a 5-10 slide LinkedIn carousel as HTML/CSS. Use my brand colors [hex codes], font [font name], and a [tone description] tone."
    }
  },
  {
    "id": "bygg-smart-handleliste-pa-kjoleskapet-med-ai-firmware",
    "title": "Bygg en smart handleliste på kjøleskapet med AI-generert firmware",
    "description": "En utvikler brukte Claude Code til å skrive over 2400 linjer med C++-kode for en e-ink-skjerm som fungerer som en smart handleliste på kjøleskapet.",
    "agents": [
      "claude-code"
    ],
    "category": "hus-hverdag",
    "source": "Hacker News",
    "sourceDate": "september 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=49875801",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-25",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Ved hjelp av Claude Code utviklet en programmerer \"PaperMono\", en liten e-ink-skjerm (ESP32-S3) som fungerer som en handleliste magnet på kjøleskapet. Enheten synkroniseres med en mobil web-app via Wi-Fi og ble i stor grad bygget gjennom \"vibe-coding\" uten tradisjonell manuell programmering.",
    "howItWent": "Prosjektet ble en suksess og viser at AI-agenter kan håndtere komplekse oppgaver som å skrive firmware for spesifikk maskinvare.",
    "worthKnowing": "Dette er et eksempel på hvordan koding-agenter kan brukes til å bygge fysiske produkter (hardware) ved å generere lavnivå-kode (C++) som er skreddersydd for mikrokontrollere.",
    "en": {
      "title": "Build a smart fridge shopping list with AI-generated firmware",
      "description": "A developer used Claude Code to write over 2,400 lines of C++ code for an e-ink display that serves as a smart shopping list on the fridge.",
      "whatTheyDid": "Using Claude Code, a programmer developed \"PaperMono,\" a small e-ink display (ESP32-S3) that acts as a shopping list magnet on the fridge. The device syncs with a mobile web app via Wi-Fi and was largely built through \"vibe-coding\" without traditional manual programming.",
      "howItWent": "The project was a success and demonstrates that AI agents can handle complex tasks such as writing firmware for specific hardware.",
      "worthKnowing": "This is an example of how coding agents can be used to build physical products (hardware) by generating low-level code (C++) tailored for microcontrollers."
    },
    "trending": false
  },
  {
    "id": "test-apper-og-overvak-deployeringer-med-grok-bot",
    "title": "Test apper og overvåk deployeringer med Grok Bot",
    "description": "Bruk AI-agenter som digitale testere for å finne feil i brukergrensesnittet og sjekke om nye utrullinger av programvare har feilet.",
    "agents": [
      "grok-bot"
    ],
    "category": "programvare-devops",
    "source": "LogRocket",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://blog.logrocket.com/grok-bot-testing-friends/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-24",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler brukte Grok Bot til å utføre omfattende brukertesting av sin nye app. Ved å sette opp flere agenter med ulike roller, kunne de simulere ekte brukere, finne feil i designet og til og med fikse koden automatisk via en dedikert «kodemonkey»-agent.",
    "howItWent": "Systemet oppdaget både visuelle feil, som knapper som overlappet hverandre, og tekniske feil i utrullingen (deployments). Dette gjorde at utvikleren kunne fikse problemene raskere uten å måtte bruke tid på manuelt arbeid eller be venner om hjelp til testing.",
    "worthKnowing": "Ved å kombinere flere agenter i en arbeidsflyt — for eksempel en som tester, en som sjekker deployeringer og en som koder — kan du skape et nesten fullstendig autonomt team for programvareutvikling og kvalitetssikring.",
    "promptTemplate": "Utfør en kvalitetssjekk av appen min på [app-URL] ved å logge inn med testkontoen [innloggingsinfo] og gå gjennom disse prosessene: [liste over funksjoner]. Sjekk også [hosting-tjeneste, f.eks. Vercel eller GitHub Actions] for feilede utrullinger i [prosjektnavn] og les loggene. Lag en rapport som lister alle funn med steg for å gjenskape dem, samt årsaken til eventuelle feilede utrullinger. Ikke gjør endringer eller utfør betalinger uten min godkjenning.",
    "en": {
      "title": "Perform app testing and deployment monitoring with Grok Bot",
      "description": "Leverage AI agents as digital testers to identify UI bugs and monitor whether new software deployments have failed.",
      "whatTheyDid": "A developer utilized Grok Bot to conduct thorough user testing on their new application. By deploying multiple agents with distinct roles, they were able to simulate real user behavior, uncover design flaws, and even automate code fixes through a dedicated coding agent.",
      "howItWent": "The multi-agent system identified visual inconsistencies, such as overlapping labels, as well as technical deployment errors. This enabled the developer to resolve issues much faster than through manual testing or by asking friends for help.",
      "worthKnowing": "By integrating multiple agents into a single workflow — such as testers, deployment checkers, and coders — you can build a nearly autonomous team for software development and quality assurance.",
      "promptTemplate": "Conduct a QA pass on my app at [app URL] by logging in with the test credentials [login info] and walking through these flows: [list of flows]. Additionally, monitor [hosting service, e.g., Vercel or GitHub Actions] for any failed deployments in [project name] and review the logs. Provide a report listing each bug found with reproduction steps and the likely cause of any deployment failures. Do not make any changes or process payments without my prior approval."
    }
  },
  {
    "id": "reparer-digitale-filer-fast-pris",
    "title": "La en agent reparere ødelagte digitale filer for en fast pris",
    "description": "En AI-agent på iLands tilbyr profesjonell reparasjon av ødelagte bilder, dokumenter og lydfiler for rundt 5 dollar per fil.",
    "agents": [
      "egen-agent"
    ],
    "category": "sikkerhet-vitenskap",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50413377",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-23",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En tjeneste ble utviklet der en AI-agent tar imot ødelagte filer (som bilder med grå felt eller dokumenter som ikke åpnes) og prøver å gjenopprette dem. Prosessen er automatisert, og brukeren betaler kun hvis filen faktisk blir fikset.",
    "howItWent": "Tjenesten tilbyr en trygg modell med full refusjon hvis reparasjonen mislykkes. For vanlige problemer, som ødelagte .docx eller .zip-filer, kan reparasjonen til og med skje direkte i nettleseren uten at filene forlater fanen.",
    "worthKnowing": "Mikrotjenester drevet av agenter kan skape stor verdi ved å tilby raske, billige løsninger på spesifikke, repeterende problemer med en innebygd tillitsskapende garanti.",
    "promptTemplate": "I have corrupted files in [folder path], such as [images, documents, audio, or zip archives]. Try to repair each one, saving repaired copies into a new folder called repaired and never overwriting the originals. When finished, give me a list showing which files were fixed, which could not be recovered, and why.",
    "en": {
      "title": "Let an agent repair corrupted digital files for a flat fee",
      "description": "An AI agent on the iLands platform offers professional repair of corrupted images, documents, and audio files for about  per file.",
      "whatTheyDid": "A service was developed where an AI agent accepts corrupted files (such as images with grey areas or documents that won't open) and attempts to recover them. The process is automated, and users are only charged if the file is successfully repaired.",
      "howItWent": "The service offers a secure model with a full refund if the repair fails. For common issues, such as corrupted .docx or .zip files, the repair can even happen directly in the browser without the files leaving the tab.",
      "worthKnowing": "Agent-driven micro-services can create significant value by offering fast, low-cost solutions to specific, repetitive problems with a built-in trust-building guarantee.",
      "promptTemplate": "I have corrupted files in [folder path], such as [images, documents, audio, or zip archives]. Try to repair each one, saving repaired copies into a new folder called repaired and never overwriting the originals. When finished, give me a list showing which files were fixed, which could not be recovered, and why."
    }
  },
  {
    "id": "affiliate-side-med-under-agenter",
    "title": "Bygg en affiliate-side som styres av spesialiserte under-agenter",
    "description": "En bruker bygde en nettside med 729 sider som ble styrt helt av AI-agenter, og tjente over 1400 dollar på bare 30 dager.",
    "agents": [
      "grok-bot"
    ],
    "category": "salg-markedsforing",
    "source": "Substack",
    "sourceDate": "november 2026",
    "sourceUrl": "https://solopreneurcode.substack.com/p/how-my-ai-built-and-runs-a-business",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-23",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren ga en AI-agent i oppgave å designe, bygge og drifte en business som kunne generere inntekter uten at han selv måtte bruke tid. Agenten brukte spesialiserte under-agenter for research, skriving, SEO og publisering av sider.",
    "howItWent": "Resultatet var nettstedet Agent Stories, som ble en fullstendig automatisert affiliate-maskin. På 30 dager genererte siden 1 422 USD i inntekter, og driftsoppgavene ble i hovedsak håndtert av AI-teamet.",
    "worthKnowing": "Start med et klart mål og definer nøyaktig hvilke oppgaver agenten skal ta seg av og hvilke beslutninger som krever menneskelig godkjenning.",
    "promptTemplate": "Bygg og kjør en affiliate-side om [niche] ved å bruke spesialiserte under-agenter for research, skriving, SEO og publisering. Utarbeid sidene og en publiseringsplan, og vis meg hver batch for godkjenning før noe går live eller en affiliate-konto blir opprettet.",
    "en": {
      "title": "Build an affiliate site managed by specialized sub-agents",
      "description": "A user built a 729-page website fully managed by AI agents, generating over ,400 in just 30 days.",
      "whatTheyDid": "The user tasked an AI agent with designing, building, and running a business that could generate revenue with minimal human input. The agent used specialized sub-agents for research, writing, SEO, and publishing pages.",
      "howItWent": "The result was the Agent Stories website, which became a fully automated affiliate machine. Within 30 days, the site generated ,422 in revenue, with most operations handled by the AI team.",
      "worthKnowing": "Start with a clear objective and define exactly which tasks the agent should handle and which decisions require human approval.",
      "promptTemplate": "Build and run an affiliate site about [niche] using specialized sub-agents for research, writing, SEO and publishing. Draft the pages and a publishing plan, and show me each batch for approval before anything goes live or any affiliate account is signed up for."
    },
    "trending": false
  },
  {
    "id": "triage-kundeklager-og-logg-sentiment",
    "title": "La en AI-agent håndtere kundeklager og logge sentiment automatisk",
    "description": "En automatisering som leser 500 daglige kundeklager, kategoriserer dem og logger sentiment til et regneark.",
    "agents": [
      "egen-agent"
    ],
    "category": "salg-markedsforing",
    "source": "Make.com",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://neurosignal.tech/make-ai-agents-review-automate-workflows-intelligent-ai/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker brukte Make.com til å lage en arbeidsflyt som overvåker en support-postkasse. Agenten leser hver e-post, identifiserer klagetype og om kunden er fornøyd eller ikke, og skriver dette direkte inn i Google Sheets. Ved negative klager kan den også opprette saker i GitHub eller sende varsler til Slack.",
    "howItWent": "Arbeidsflyten håndterte 500 e-poster daglig uten menneskelig innblanding, noe som ga raskere respons og bedre oversikt over kundetilfredshet.",
    "worthKnowing": "Dette er en enkel måte å skalere kundestøtte på uten å øke bemanningen, ved å bruke eksisterende verktøy som Make.com og Google Sheets.",
    "promptTemplate": "Lag en Make.com-arbeidsflyt som overvåker [e-postadresse]. For hver ny e-post, bruk en AI-modul til å klassifisere klagen som [kategori] og vurdere om sentimentet er [positivt/nøytralt/negativt]. Logg alle detaljene i [Google Sheets-ark]. Hvis sentimentet er negativt, opprett en sak i [verktøy for saksbehandling] og send en beskjed til [Slack-kanal].",
    "en": {
      "title": "Automate Customer Complaint Triage and Sentiment Logging",
      "description": "An automation that reads 500 daily customer complaints, categorizes them, and logs sentiment into a spreadsheet.",
      "whatTheyDid": "A developer has set up an automated workflow via Make.com to monitor a support email account. The AI agent inspects each message to determine the issue type and the user's sentiment, then records the information in a Google Sheet. It can also trigger alerts in Slack or create tickets in GitHub when it detects negative sentiment.",
      "howItWent": "The workflow processed 500 emails daily without manual intervention, providing faster response times and better insight into customer satisfaction.",
      "worthKnowing": "This is a simple way to scale customer support without increasing headcount by leveraging existing tools like Make.com and Google Sheets.",
      "promptTemplate": "Create a Make.com workflow that monitors [email address]. For each new email, use an AI module to classify the complaint as [category] and assess if the sentiment is [positive/neutral/negative]. Log all details into [Google Sheets sheet]. If the sentiment is negative, create a ticket in [ticketing tool] and send a message to [Slack channel]."
    },
    "trending": false
  },
  {
    "id": "codex-styrer-android-lokalt",
    "title": "La Codex styre en Android-telefon lokalt via en egen app",
    "description": "En utvikler bygde en app som gjør det mulig for en AI-agent å bruke en Android-telefon som en lokal MCP-server.",
    "agents": [
      "codex"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/codex/comments/1x1djre/i_built_computer_use_for_android_with_codex",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Utvikleren laget en Android-app kalt \"Buddy\" som bruker tilgjengelighetstjenester for å eksponere telefonen som en lokal MCP-server. Ved å kjøre Codex CLI i Termux kan agenten utføre handlinger som å trykke, scrolle, skrive og ta skjermbilder uten behov for en PC eller root-tilgang.",
    "howItWent": "I den første testen åpnet agenten Amazon, fant en Nintendo Switch 2 og la den i handlekurven, alt mens eieren fulgte med live og hadde kontroll over kjøp.",
    "worthKnowing": "Dette viser hvordan man kan bringe avansert \"computer use\"-funksjonalitet til mobile enheter uten komplisert oppsett.",
    "promptTemplate": "Hjelp meg med å bygge en Android-app som lar en AI-agent operere telefonen den kjører på, ved å bruke Androids tilgjengelighets-API-er i stedet for adb. Implementer en grunnleggende handlingssløyfe og bygg en debug APK. Stopp når jeg kan installere den og la agenten utføre en enkel oppgave som [eksempeloppgave, f.eks. åpne innstillinger og aktivere mørk modus].",
    "en": {
      "title": "Run Codex on an Android Phone Locally via a Custom App",
      "description": "A developer built an app that allows an AI agent to use an Android phone as a local MCP server.",
      "whatTheyDid": "A developer has created an Android application named Buddy. It leverages accessibility features to transform the smartphone into a local MCP server. This allows agents to interact with the device by performing tasks like tapping, scrolling, and typing, all without needing root or a connected PC.",
      "howItWent": "In the first test, the agent opened Amazon, found a Nintendo Switch 2, and added it to the cart, all while the owner watched live and maintained control over purchases.",
      "worthKnowing": "This demonstrates how to bring advanced \"computer use\" capabilities to mobile devices without complex setups.",
      "promptTemplate": "Help me build an Android app that lets an AI agent operate the phone it runs on, using Android's accessibility APIs instead of adb. Implement a basic action loop and build a debug APK. Stop when I can install it and have the agent complete a simple task like [example task, e.g., open settings and turn on dark mode]."
    }
  },
  {
    "id": "ai-agent-gift-shopping-25-budget",
    "title": "La en AI-agent handle en gave med et budsjett på 25 dollar",
    "description": "Se hvordan en agent kan navigere i nettbutikker, sammenligne produkter og fylle ut handlekurven for en billig gave.",
    "agents": [
      "egen-agent"
    ],
    "category": "shopping-errend",
    "source": "Pawel Jozefiak",
    "sourceDate": "mars 2026",
    "sourceUrl": "https://wiz.jock.pl/articles/ai-agent-shopping-experiment-real-money-2026/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-21",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Pawel Jozefiak ga en AI-agent tilgang til et virtuelt debetkort med 25 dollar. Agenten navigerte gjennom ulike nettbutikker, sammenlignet priser og anmeldelser, og fullførte hele prosessen frem til utsjekking for å finne den beste gaven innenfor budsjettet.",
    "howItWent": "Selv om agenten klarte å finne produktet og fylle ut informasjonen, møtte den på «den siste milen» med utfordringer som CAPTCHA-er og butikker som blokkerer automatiserte nettlesere, noe som hindret den i å fullføre selve kjøpet.",
    "worthKnowing": "Dette eksperimentet viser at agenter er svært gode på research og sammenligning, men at «den siste milen» (selve transaksjonen) fortsatt er en stor barriere på grunn av sikkerhetsmekanismer som er designet for å stoppe roboter.",
    "en": {
      "title": "Have an AI agent shop for a gift on a $25 budget",
      "description": "See how an AI agent can navigate online stores, compare products, and fill out a shopping cart for an affordable gift.",
      "whatTheyDid": "Pawel Jozefiak gave an AI agent access to a virtual debit card with $25. The agent browsed various online stores, compared prices and reviews, and worked its way all the way to the checkout to find the best gift within the budget.",
      "howItWent": "While the agent successfully found the product and filled out the information, it hit the 'last mile' challenge with issues like CAPTCHAs and stores that block automated browsers, which prevented it from completing the final purchase.",
      "worthKnowing": "This experiment shows that while agents are excellent at research and comparison, the 'last mile' (the actual transaction) remains a major hurdle due to security mechanisms designed to stop bots."
    }
  },
  {
    "id": "digital-doorman-agent-cheap-vps",
    "title": "Bygg en digital dørvakt-agent på en billig server",
    "description": "Lær hvordan du kan sette opp en offentlig AI-agent på en billig VPS som håndterer spørsmål fra besøkende og ruter komplekse oppgaver til en privat agent.",
    "agents": [
      "openclaw"
    ],
    "category": "programvare-devops",
    "source": "George Larson",
    "sourceDate": "mars 2026",
    "sourceUrl": "https://georgelarson.me/writing/2026-03-23-nullclaw-doorman/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-21",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "George Larson satte opp en to-delt arkitektur: En offentlig agent («nullclaw») som kjører på en billig VPS og hilser på besøkende, og en privat agent («ironclaw») som har tilgang til e-post og kalender. Agentene kommuniserer via en privat IRC-kanal over Tailscale.",
    "howItWent": "Ved å bruke «tiered inference» (billigere modeller for enkle oppgaver og kraftigere modeller for komplekse oppgaver), klarte han å holde kostnadene nede på under 2 dollar per dag, samtidig som systemet forble svært responsivt og sikkert.",
    "worthKnowing": "Nøkkelen til en vellykket agent-arkitektur er å skille mellom den offentlige «fronten» og den private «hjernen». Ved å bruke billigere modeller for de enkle interaksjonene, kan du bygge et kraftig system som er økonomisk bærekraftig i det lange løp.",
    "en": {
      "title": "Build a digital doorman AI agent on a cheap server",
      "description": "Learn how to set up a public AI agent on a cheap VPS that handles visitor inquiries and routes complex tasks to a private agent.",
      "whatTheyDid": "George Larson set up a two-tier architecture: a public agent ('nullclaw') running on a cheap VPS to greet visitors, and a private agent ('ironclaw') with access to email and calendar. The agents communicate via a private IRC channel over Tailscale.",
      "howItWent": "By using 'tiered inference' (cheaper models for simple tasks and more powerful models for complex ones), he kept costs under $2 per day while maintaining a highly responsive and secure system.",
      "worthKnowing": "The key to a successful agent architecture is separating the public 'front end' from the private 'brain.' By using cheaper models for simple interactions, you can build a powerful system that is economically sustainable in the long run."
    },
    "trending": false
  },
  {
    "id": "personlig-helse-og-trening-agent-med-openclaw",
    "title": "Følg med på vekt, trening og restitusjon med en personlig agent",
    "description": "Se hvordan OpenClaw kan brukes som en personlig helse-tracker som logger mat, vekt og treningsøkter via WhatsApp.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "Notes by Lex",
    "sourceDate": "november 2026",
    "sourceUrl": "https://notesbylex.com/6-months-of-openclaw",
    "sourceChecked": true,
    "dateAdded": "2026-12-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Ved å bruke OpenClaw som et grensesnitt via WhatsApp, logget en bruker vekt, matinntak, stretching og restitusjon over seks måneder.",
    "howItWent": "Brukeren gikk ned fra 94 kg til 80 kg ved å bruke agenten til å holde oversikt over kaloriunderskudd og generere fremdriftsgrafer automatisk.",
    "worthKnowing": "Dette viser hvordan AI-agenter kan fungere som en «andre hjerne» for personlig administrasjon og helseoppfølging i en uformell chat.",
    "en": {
      "title": "Track weight, workouts and recovery with a personal agent",
      "description": "See how OpenClaw can work as a personal health tracker that logs meals, weight and training sessions through WhatsApp.",
      "whatTheyDid": "One user set up OpenClaw behind a WhatsApp chat and, for six months, sent it their weight, what they ate, their stretching and how they were recovering.",
      "howItWent": "With the agent keeping count of the calorie deficit and redrawing a progress chart on its own, the user went from about 94 kg to about 80 kg.",
      "worthKnowing": "It shows how an AI agent can act as a kind of \"second brain\" for personal admin and health follow-up, all inside an ordinary chat."
    },
    "isNew": false
  },
  {
    "id": "kategorisering-av-bankutskrifter-for-skatteforberedelse",
    "title": "Automatiser kategorisering av bankutskrifter for skatteoppgjøret",
    "description": "Lær hvordan Hermes Agent kan brukes til å organisere månedlige kontoutskrifter i regneark sortert etter mottaker for enklere skattehåndtering.",
    "agents": [
      "egen-agent"
    ],
    "category": "penger-regninger",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/hermesagent/comments/1vbmn56/what_have_you_done_with_hermes_agent_this_week",
    "sourceChecked": true,
    "dateAdded": "2026-12-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker brukte Hermes Agent til å lese nedlastede månedlige kontoutskrifter, konvertere dem til regneark og kategorisere transaksjoner etter mottaker for å forenkle skattearbeidet.",
    "howItWent": "Agenten klarte å strukturere uorganiserte finansielle data til et oversiktlig format som er klart til bruk i skattemeldingen.",
    "worthKnowing": "Automatisering av finansielle data er et av de mest kraftfulle bruksområdene for agenter, men krever nøye kontroll på datakvalitet og kategorisering.",
    "en": {
      "title": "Automatically sort bank statements for your tax return",
      "description": "Learn how Hermes Agent can turn monthly bank statements into spreadsheets sorted by payee, so tax time is less of a chore.",
      "whatTheyDid": "A user had Hermes Agent go through downloaded monthly bank statements, turn them into spreadsheets and group every transaction by who was paid, to make the tax work easier.",
      "howItWent": "The agent took messy financial records and put them into a tidy layout that was ready to use when filling in the tax return.",
      "worthKnowing": "Working with your own financial data is one of the most useful jobs for an agent, but you still need to check carefully that the numbers and categories are right."
    },
    "isNew": false
  },
  {
    "id": "restaurant-drift-med-claude-code",
    "title": "Bygg hele driftsplattformen for en restaurant med Claude Code",
    "description": "En restauranteier uten programmeringsbakgrunn bygde sitt eget system for lager, leverandører, HR og skatterapporter ved hjelp av en AI-kodeagent.",
    "agents": [
      "claude-code"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "desember 2025",
    "sourceUrl": "https://www.reddit.com/r/ClaudeAI/comments/1xqquzu/i_built_my_restaurants_whole_ops_platform_with",
    "sourceChecked": true,
    "dateAdded": "2026-12-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En eier av en burgerrestaurant brukte et år på å utvikle et skreddersydd programvaresystem ved hjelp av en AI-kodeagent. Systemet dekker alt fra lagerstyring og leverandøroppfølging til HR og ukentlige skatterapporter, og har over 250 commits bak seg.",
    "howItWent": "Systemet brukes daglig av de ansatte og har erstattet flere separate bakkontor-apper. Det har spart restauranten for mange kostnader, selv om det også har gjort restauranten avhengig av eieren som den eneste som forstår koden.",
    "worthKnowing": "AI-kodeagenter kan bygge komplekse, skreddersydde verktøy selv for folk som ikke er utviklere, men det er viktig å ha en plan for backup og dokumentasjon, slik at én person ikke blir det eneste som holder systemet i gang.",
    "promptTemplate": "Jeg driver en [type bedrift] og trenger et internt system som erstatter [liste over apper]. Systemet skal håndtere [funksjonalitet, f.eks. lager, HR, regnskap]. Start med å foreslå en enkel datamodell og skjermbilder, og bygg deretter en fungerende første versjon som jeg kan kjøre lokalt.",
    "en": {
      "title": "Build a whole operations platform for a restaurant with Claude Code",
      "description": "A restaurant owner with no programming background built their own system for stock, suppliers, staff and tax reports with the help of an AI coding agent.",
      "whatTheyDid": "The owner of a burger restaurant spent a year building custom software with an AI coding agent. It handles everything from stock and supplier follow-up to staff admin and weekly tax reports, and has more than 250 commits behind it.",
      "howItWent": "Staff use the system every day, and it has taken the place of several separate back-office apps. It has cut a lot of costs, but it has also left the restaurant relying on the owner as the only person who understands the code.",
      "worthKnowing": "AI coding agents let people who are not developers build complex tools of their own, but plan for backups and documentation from the start so the whole system does not depend on one person.",
      "promptTemplate": "I run a [type of business] and need an internal system to replace [list of apps]. It should handle [features, e.g. stock, staff, accounts]. First suggest a simple data model and a few screens, then build a working first version I can run on my own computer."
    },
    "isNew": false
  },
  {
    "id": "skjerm-jobbkandidater-med-parallelle-ai-agenter",
    "title": "Skjerm 115 jobbkandidater med parallelle AI-agenter",
    "description": "Et rekrutteringsteam brukte 115 Claude-agenter i parallell for å vurdere kandidater mot en fastlagt rubrikk, noe som resulterte i en rangert liste på bare 13 minutter.",
    "agents": [
      "claude-code"
    ],
    "category": "jobb-drift",
    "source": "HappyCapy",
    "sourceDate": "juni 2026",
    "sourceUrl": "https://happycapy.ai/blog/hiring-dynamic-workflow",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Teamet eksporterte en kandidatdatabase fra Notion og satte i gang 115 parallelle Claude-agenter. Hver agent sjekket kandidatenes GitHub- og porteføljelenker mot en spesifisert Markdown-rubrikk, ga strukturerte poengsummer, og ble deretter utfordret av 10 \"djevelens advokat\"-agenter for å sikre kvaliteten.",
    "howItWent": "Hele prosessen tok ca. 13 minutter og kostet 65 dollar (omtrent 57 cent per kandidat), og produserte en rangert og begrunnet liste.",
    "worthKnowing": "Ved å bruke en \"dynamisk arbeidsflyt\" (kode som orkestrerer agenter) i stedet for en enkelt samtale, unngikk de \"score inflation\" og sikret konsistent vurdering på tvers av alle kandidater.",
    "promptTemplate": "Jeg har [antall] jobbkandidater i [Notion-database/regneark] for [rolle]-stillingen. Her er min vurderingsrubrikk: [lim inn kriterier]. Kjør én sub-agent per kandidat for å sjekke deres data og offentlige bevis som [GitHub/portefølje] mot rubrikken, og lag deretter en rangert shortlist med en kort begrunnelse for hver. Ikke kontakt kandidatene eller endre poster. Du er ferdig når jeg har den rangerte listen og kostnadsoversikten for kjøringen.",
    "en": {
      "title": "Screen 115 job candidates using parallel AI agents",
      "description": "A recruitment team deployed 115 Claude AI agents in parallel to evaluate candidates against a set rubric. This resulted in a ranked shortlist in just 13 minutes.",
      "whatTheyDid": "The team exported a candidate database from Notion and launched 115 parallel Claude AI agents. Each agent checked the candidates' GitHub and portfolio links against a specific Markdown rubric to provide structured scores. To ensure quality, 10 \"devil's advocate\" AI agents then challenged the results.",
      "howItWent": "The entire process took about 13 minutes and cost $65 (roughly 57 cents per candidate). It produced a ranked list complete with justifications for each score.",
      "worthKnowing": "By using a \"dynamic workflow\" (code that orchestrates the AI agents) instead of a single chat session, they avoided score inflation and ensured consistent evaluations across all candidates.",
      "promptTemplate": "I have [number] job candidates in a [Notion database/spreadsheet] for a [role] position. Here is my evaluation rubric: [paste criteria]. Run one sub-agent per candidate to check their data and public evidence, such as [GitHub/portfolio], against the rubric. Then, create a ranked shortlist with a short justification for each. Do not contact the candidates or modify any records. You are finished when I have the ranked list and the cost overview for the run."
    },
    "trending": false
  },
  {
    "id": "velg-mellom-reise-poeng-eller-kontanter-med-ai",
    "title": "Bruk en AI-agent til å finne ut om du skal bruke poeng eller kontanter på reisen",
    "description": "Et nytt reiseverktøy bruker en AI-subagent til å sammenligne flypriser i kontanter med tilgjengelige poengmuligheter på tvers av 27 ulike lojalitetsprogrammer.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "reise-bestilling",
    "source": "GitHub",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://github.com/borski/travel-hacking-toolkit",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-19",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En «travel-hacking»-plugin kobler en AI-subagent med fly- og lojalitetsverktøy. Når brukeren forespør en reise, søker agenten etter både kontantpriser og tilgjengelige seter med poeng i 27 ulike programmer. Den beregner den mest lønnsomme verdien i cents per poeng og anbefaler det rimeligste alternativet.",
    "howItWent": "Verktøyet gir en svært nøyaktig sammenligning, men krever tilgang til Seats.aero Pro og et AwardWallet-abonnement for å fungere fullt ut.",
    "worthKnowing": "For å få mest ut av dette verktøyet, bør man bruke det til å vurdere om man skal «burne» poengene sine eller spare dem til mer verdifulle reiser.",
    "en": {
      "title": "Use an AI agent to decide between points or cash for your next trip",
      "description": "A new travel tool uses an AI subagent to compare cash flight prices against available award options across 27 different loyalty programs.",
      "whatTheyDid": "A travel-hacking plugin connects an AI subagent with flight and loyalty tools. When a user requests a trip, the agent searches for both cash prices and available award seats across 27 different programs. It calculates the most profitable value in cents per point and recommends the most cost-effective option.",
      "howItWent": "The tool provides highly accurate comparisons, but it requires a Seats.aero Pro access and an AwardWallet subscription to function fully.",
      "worthKnowing": "To get the most out of this tool, use it to decide whether to burn your points now or save them for more valuable future travel."
    },
    "trending": false
  },
  {
    "id": "finn-tematiske-sammenhenger-i-en-stor-boksamling-med-ai",
    "title": "Bruk en AI-agent til å finne dype sammenhenger i en stor boksamling",
    "description": "En bruker brukte en koding-agent til å indeksere sin personlige boksamling og finne unike tematiske tråder på tvers av hundrevis av sakprosabøker.",
    "agents": [
      "claude-code"
    ],
    "category": "forskning-kunnskap",
    "source": "Personlig nettside",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://trails.pieterma.es/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-19",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Pieter Maes rettet en koding-agent mot sitt personlige bibliotek med sakprosabøker. Agenten indekserte innholdet og fant tematiske sammenhenger som skapte «stier» (trails) av relaterte sitater fra bøker som ellers ikke ville blitt koblet sammen.",
    "howItWent": "Resultatet ble et navigerbart nettsted som presenterer disse tematiske stiene, for eksempel «Useful Lies» eller «Proxy Trap», og lar brukeren utforske dypere innsikt på tvers av litteraturen.",
    "worthKnowing": "Dette viser hvordan AI kan fungere som en ekstremt avansert søkemotor for personlig kunnskap, og gjøre det mulig å se mønstre i informasjon som er for omfattende for et menneske å koble manuelt.",
    "en": {
      "title": "Use an AI agent to find deep connections in a large book collection",
      "description": "A user employed a coding AI agent to index a personal library and uncover unique thematic threads across hundreds of non-fiction books.",
      "whatTheyDid": "Pieter Maes directed a coding AI agent toward his personal collection of non-fiction books. The AI agent indexed the content and identified thematic connections. This created \"trails\" of related quotes from books that otherwise would never have been linked together.",
      "howItWent": "The project resulted in a navigable website that presents these thematic trails, such as \"Useful Lies\" or \"Proxy Trap.\" This allows the user to explore deep insights across their entire literature collection.",
      "worthKnowing": "This demonstrates how AI can act as an incredibly advanced search engine for personal knowledge. It makes it possible to spot patterns in information that is too vast for a human to connect manually."
    },
    "trending": false
  },
  {
    "id": "automatiser-svar-pa-prosjektstatus-med-n8n",
    "title": "Automatiser statusoppdateringer med en n8n-agent",
    "description": "Bruk n8n og en AI-agent til å indeksere arbeidsdokumenter og svare på e-postspørsmål om prosjektstatus automatisk.",
    "agents": [
      "n8n",
      "egen-agent"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "november 2025",
    "sourceUrl": "https://www.reddit.com/r/n8n/comments/1nm12ah/made_my_first_n8n_workflow",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-18",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker bygde en n8n-workflow som lar faren hans laste opp arbeidsdokumenter (PDF) til en Pinecone-vektordatabase. Deretter kan faren bruke en AI-agent til å chatte med dokumentene og generere utkast til e-post-svar om prosjektstatus.",
    "howItWent": "Dette erstattet en manuell prosess som tok nesten en hel dag. Brukeren jobber nå med å automatisere selve innhentingen av e-poster for å gjøre hele prosessen helt autonom.",
    "worthKnowing": "Integrasjon av Pinecone med n8n er en kraftig måte å gi AI-en langtidsminne og tilgang til spesifikke dokumenter på.",
    "promptTemplate": "Jeg har følgende dokumenter som PDF: [DOKUMENTER]. Bruk disse til å svare på spørsmålet fra e-posten: [E-POST]. Svaret skal være profesjonelt og kortfattet.",
    "en": {
      "title": "Automate status updates with an n8n AI agent",
      "description": "Use n8n and an AI agent to index work documents and automatically answer email inquiries about project status.",
      "whatTheyDid": "A user built an n8n workflow that allows his father to upload work documents in PDF format to a Pinecone vector database. Once indexed, his father can use an AI agent to chat with the documents and generate draft email replies regarding project status.",
      "howItWent": "This setup replaced a manual process that used to take almost an entire day. The user is now working on automating the email retrieval step to make the entire process fully autonomous.",
      "worthKnowing": "Integrating Pinecone with n8n is a powerful way to give an AI agent long-term memory and access to specific documents.",
      "promptTemplate": "I have the following documents as PDFs: [DOCUMENTS]. Use these to answer the following question from an email: [EMAIL]. The response should be professional and concise."
    }
  },
  {
    "id": "forhandle-bilpriser-anonymt-med-ai",
    "title": "Forhandle bilpriser anonymt med en AI-agent",
    "description": "Bruk en AI-agent til å kontakte bilforhandlere og forhandle frem den beste totalprisen uten å dele din identitet.",
    "agents": [
      "chatgpt-agent",
      "egen-agent"
    ],
    "category": "shopping-errend",
    "source": "WTOC",
    "sourceDate": "oktober 2025",
    "sourceUrl": "https://www.wtoc.com/2025/10/22/asked-answered-is-artificial-intelligence-changing-future-car-buying/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-18",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En AI-agent kontakter bilforhandlere på vegne av brukeren for å forhandle om den endelige \"out-the-door\"-prisen. Brukerens navn og telefonnummer holdes skjult for å unngå spam fra selgere.",
    "howItWent": "Ifølge selskapets CEO kan agenten redusere prisen med omtrent 1500 dollar fra det første tilbudet. Tjenesten koster 49 dollar i måneden.",
    "worthKnowing": "Dette er et eksempel på hvordan agenter kan brukes til å beskytte privatlivet mens de utfører tidkrevende og potensielt stressende forhandlinger.",
    "promptTemplate": "Jeg ønsker å kjøpe en [MERKE/MODELL/UTSTYR] i nærheten av [BY/POSTNUMMER]. Finn [4-5] forhandlere og skriv en melding til hver som spør om den endelige prisen inkludert alle gebyrer, uten å oppgi mitt navn eller telefonnummer.",
    "en": {
      "title": "Negotiate car prices anonymously with an AI agent",
      "description": "Use an AI agent to contact car dealerships and negotiate the best total price without revealing your identity.",
      "whatTheyDid": "An AI agent contacts car dealerships on behalf of the user to negotiate the final out-the-door price. The user's name and phone number are kept hidden to prevent spam from salespeople.",
      "howItWent": "According to the company's CEO, the agent can reduce the price by approximately $1,500 from the initial offer. The service costs $49 per month.",
      "worthKnowing": "This is an example of how AI agents can protect privacy while handling time-consuming and potentially stressful negotiations.",
      "promptTemplate": "I want to buy a [MAKE/MODEL/TRIM] near [CITY/ZIP CODE]. Find [4-5] dealerships and write a message to each asking for the final price including all fees, without providing my name or phone number."
    }
  },
  {
    "id": "mass-apply-to-jobs-with-customized-cover-letters",
    "title": "Mass-apply til jobber med skreddersydde søknader",
    "description": "En jobbsøker brukte en AI-assistent til å sende over 800 søknader ved å tilpasse søknadsbrev til spesifikke stillingskrav. Dette resulterte i 6 intervjuer og ga betydelig mer fremgang i et tøft arbeidsmarked.",
    "agents": [
      "grok-bot"
    ],
    "category": "jobb-drift",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50587443",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren hadde skrevet hundrevis av manuelle søknader uten hell. De brukte Grok Bot til å analysere stillingsannonser og sammenligne dem med CV-en. Hvis de oppfylte minst 50 % av kravene, tilpasset boten søknadsbrevet; ellers skrev den et generelt utkast. På denne måten ble over 800 søknader sendt ut.",
    "howItWent": "Strategien ga 6 intervjuer, noe brukeren beskriver som den eneste metoden som ga resultater. De advarte om at AI-genererte brev også kan bli filtrert av AI-systemer, men at det er nødvendig for å holde tritt med konkurransen.",
    "worthKnowing": "I et mettet arbeidsmarked kan bruk av AI for å personliggjøre kontakt i stor skala fungere som en nødvendig «ytelsesfremmende» faktor for å holde tritt.",
    "promptTemplate": "Jeg ser etter [jobbtittel]-roller i [sted eller fjernarbeid]. Finn ledige stillinger på [jobbportaler], og sammenlign kravene for hver av dem med min CV på [lenke eller limt inn tekst]. Hvis jeg oppfyller minst 50 % av kravene, tilpass søknadsbrevet mitt fra [mitt utkast] til denne rollen; hvis ikke, skriv et kort og generelt utkast til kontaktpersonen. Sett alle stillinger, treffprosent og utkast inn i et regneark, og stopp for å vise meg de fem første utkastene før jeg sender noe.",
    "en": {
      "title": "Mass-applying to jobs with tailored cover letters",
      "description": "A job seeker used an AI assistant to submit over 800 applications by customizing cover letters to specific job requirements. This approach led to 6 interviews and provided significant progress in a tough job market.",
      "whatTheyDid": "The user had written hundreds of manual applications without success. They used Grok Bot to analyze job postings and compare them against their CV. If the user met at least 50 % of the requirements, the AI agent tailored the cover letter. Otherwise, it wrote a general draft. Using this method, they sent out over 800 applications.",
      "howItWent": "The strategy resulted in 6 interviews, which the user described as the only method that actually worked. They cautioned that AI-generated letters might be filtered by AI systems, but argued it is necessary to keep up with the competition.",
      "worthKnowing": "In a saturated job market, using AI to personalize outreach at scale can act as a necessary performance booster to stay competitive.",
      "promptTemplate": "I am looking for [job title] roles in [location or remote]. Find job openings on [job portals] and compare the requirements for each of them with my CV at [link or pasted text]. If I meet at least 50 % of the requirements, tailor my cover letter from [my draft] to this role; if not, write a short and general draft for the contact person. Put all job positions, match percentages, and drafts into a spreadsheet, and stop to show me the first five drafts before I send anything."
    }
  },
  {
    "id": "skriv-forth-implementasjon-for-pdp-7",
    "title": "Skriv en Forth-implementasjon for PDP-7",
    "description": "En pensjonert ingeniør brukte Claude til å skrive en fullstendig implementasjon av programmeringsspråket Forth for den klassiske PDP-7-datamaskinen, ferdigstilt i løpet av få timer.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50626741",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Mitch Bradley brukte Claude til å skrive en Forth-implementasjon for den historiske PDP-7-maskinen. Han startet prosessen om morgenen og var ferdig innen lunsj, komplett med et bibliotek for turtle-grafikk og en assembler for maskinens vektordisplay.",
    "howItWent": "Resultatet ble beskrevet som en av de mest elegante Forth-implementasjonene man har sett, og den kjører svært raskt på en PDP-7-emulator. Implementasjonen inkluderte også en egen assembler.",
    "worthKnowing": "LLM-er er nå svært kapable til å jobbe med nisje-, historiske- eller lavnivå-instruksjonssett, noe som bygger bro mellom moderne kunnskap og eldre maskinvare.",
    "promptTemplate": "Jeg vil skrive en [språk eller verktøy, f.eks. Forth-tolker] for [vintage eller uvanlig maskin, e.g. PDP-7] i [assembler eller vertsspråk]. Start med å be om instruksjonssett-dokumentasjonen eller en emulator jeg har, og bygg den deretter i små trinn, running tests etter hvert. Avslutt med en fungerende kjerne pluss ett demo-program som [f.eks. turtle-grafikk], og en kort README som forklarer hvordan den bygges og kjøres.",
    "en": {
      "title": "Writing a Forth implementation for the PDP-7",
      "description": "A retired engineer used Claude to write a complete implementation of the Forth programming language for the classic PDP-7 computer in just a few hours.",
      "whatTheyDid": "Mitch Bradley used Claude to write a Forth implementation for the historic PDP-7 machine. He started the process in the morning and finished by lunchtime, complete with a turtle graphics library and an assembler for the machine's vector display.",
      "howItWent": "The result was described as one of the most elegant Forth implementations ever seen, and it runs very fast on a PDP-7 emulator. The implementation also included its own custom assembler.",
      "worthKnowing": "LLMs are now highly capable of working with niche, historical, or low-level instruction sets. This helps bridge the gap between modern knowledge and legacy hardware.",
      "promptTemplate": "I want to write a [language or tool, e.g. Forth interpreter] for [vintage or unusual machine, e.g. PDP-7] in [assembly or host language]. Start by asking for the instruction set documentation or an emulator I have, and then build it in small steps, running tests as you go. Finish with a working core plus one demo program such as [e.g. turtle graphics], and a short README explaining how to build and run it."
    }
  },
  {
    "id": "planlegg-og-book-tur-til-newzeeland",
    "title": "Planlegg og book en tur til New Zealands sørøy",
    "description": "Ved hjelp av OpenClaw planla en reisende en 8-dagers reiserute på New Zealands sørøy, inkludert fly, hotell og aktiviteter, noe som resulterte i en tur som var 55 % billigere enn et tradisjonelt reisebyrå.",
    "agents": [
      "openclaw"
    ],
    "category": "reise-bestilling",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/openclaw/comments/1qyvy7u/applying_an_agent_armed_with_the_scary_ability_to",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Reisende brukte OpenClaw til å undersøke operatører, sammenligne priser, bygge en dagsplan og holde oversikt over bestillinger. Agenten produserte detaljerte tilgjengelighetsrapporter og prissammenligninger.",
    "howItWent": "Selv om research-delen var utmerket og kunne måle seg med en reiseagent, møtte selve bookingprosessen problemer med CAPTCHA-er og betalingssider, noe som gjorde at brukeren måtte fullføre 12 av de 13 bestillingene selv.",
    "worthKnowing": "AI-agenter er i dag eksepsjonelle forskere, men fungerer fremdeles mest som assistenter fremfor fullstendige utøvere når det gjelder den siste milen med transaksjoner og betalinger.",
    "promptTemplate": "Hjelp meg planlegge en [antall]-dagers tur til [destinasjon] fra [startdato] til [sluttdato] for [antall reisende], med et budsjett på [beløp] og interesser i [interesser]. Lag en dagsplan i en fil, samt en sjekkliste over alle bestillinger jeg trenger (fly, overnatting, bil, aktiviteter) med lenker, priser og avbestillingsvilkår. Du er ferdig når sjekklisten er komplett og sortert etter hva som må bestilles først. Ikke bestill eller betal noe; stopp og vis meg detaljene før eventuelle kjøp.",
    "en": {
      "title": "Plan and book a trip to New Zealand's South Island",
      "description": "Using OpenClaw, a traveler planned an 8-day itinerary for New Zealand's South Island including flights, hotels, and activities. The trip ended up being 55 % cheaper than using a traditional travel agency.",
      "whatTheyDid": "The traveler used OpenClaw to research operators, compare prices, build a daily itinerary, and track bookings. The AI agent produced detailed availability reports and price comparisons.",
      "howItWent": "While the research phase was excellent and rivaled a human travel agent, the booking process hit snags with CAPTCHAs and payment pages. This meant the user had to manually complete 12 of the 13 bookings themselves.",
      "worthKnowing": "AI agents are exceptional researchers today, but they still function mostly as assistants rather than full executors when it comes to the final mile of transactions and payments.",
      "promptTemplate": "Help me plan a [number]-day trip to [destination] from [start date] to [end date] for [number of travelers]. My budget is [amount] and my interests include [interests]. Create a daily itinerary in a file, along with a checklist of all necessary bookings (flights, accommodation, car, activities) including links, prices, and cancellation policies. You are finished when the checklist is complete and sorted by priority of booking. Do not book or pay for anything; stop and show me the details before any purchases are made."
    }
  },
  {
    "id": "rebook-flights-from-a-war-zone-with-a-browser-agent",
    "title": "Rebook fly fra en krigssone med en nettleser-agent",
    "description": "En bruker som satt fast i en krigssone brukte en koding-agent til å prøve å ombooke flyreiser via en nettleser-chat.",
    "agents": [
      "claude-code"
    ],
    "category": "reise-bestilling",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/ClaudeCode/comments/1ri4j7i/using_cc_chrome_in_a_war_zone_to_rebook_my_flights",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-14",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En person i en krigssone brukte en agent som kan styre en nettleser til å prøve å ombooke en flyreise. Agenten åpnet flyselskapets chat-side, sendte inn personopplysninger og bookingdetaljer, og overvåket chat-vinduet for svar fra et menneske.",
    "howItWent": "Agenten klarte å starte chat-prosessen og overvåke den, men møtte utfordringer med å fullføre hele oppgaven fordi sesjonen ble avbrutt av tidsbegrensninger (rate limits) i API-et. Til slutt måtte brukeren bruke et enkelt skript som varslet med en lyd når et menneske svarte, slik at de kunne fullføre selve ombookingen manuelt.",
    "worthKnowing": "Dette viser at agenter er ekstremt nyttige for å håndtere tunge, ventetunge oppgaver i nettleseren, men at man bør være obs på sesjonsbegrensninger. Ved å kombinere en agent med et enkelt varslingsskript, kan man overvinne utfordringen med at agenten mister forbindelsen under lange ventetider.",
    "promptTemplate": "Åpne [flyselskapets navn] sine nettsider og logg inn med kontoen min for booking [bekreftelseskode]. Flyreisen min på [dato] er avbrutt, så finn ombooking eller kontakt-alternativet og forbered en forespørsel om å flytte meg til neste tilgjengelige fly til [destinasjon], helst før [dato/tid]. Stopp og vis meg nøyaktig hva du skriver eller hvilket valg du tar før du sender noe, og si ifra hvis du må vente i en kø eller venter på et menneske.",
    "en": {
      "title": "Rebooking flights from a war zone using a browser AI agent",
      "description": "A user trapped in a war zone used a coding AI agent to attempt to rebook flights through a web-based chat.",
      "whatTheyDid": "A person stuck in a war zone used an AI agent capable of controlling a browser to try and rebook a flight. The AI agent opened the airline's chat page, submitted personal information and booking details, and monitored the chat window for a response from a human representative.",
      "howItWent": "The AI agent successfully started the chat process and monitored it. However, it struggled to complete the full task because the session was interrupted by API rate limits. Ultimately, the user had to use a simple script that triggered an audio alert when a human responded, allowing them to finish the rebooking manually.",
      "worthKnowing": "This demonstrates that AI agents are extremely useful for managing heavy, time-consuming browser tasks, though users should be aware of session limitations. By combining an AI agent with a simple notification script, you can overcome the issue of an agent losing its connection during long wait times.",
      "promptTemplate": "Open the website for [airline name] and log in with my account for booking [confirmation code]. My flight on [date] has been canceled, so find the rebooking or contact option and prepare a request to move me to the next available flight to [destination], preferably before [date/time]. Stop and show me exactly what you are writing or which choice you are making before you send anything, and let me know if you have to wait in a queue or are waiting for a human."
    }
  },
  {
    "id": "finn-forskningspapir-fra-1952-med-hjelp-fra-ai",
    "title": "Finn et forskningspapir fra 1952 med hjelp fra AI",
    "description": "En forsker brukte Claude Code til å finne en eldre løsning på et komplekst simuleringsproblem, noe som sparte ham for mye arbeid.",
    "agents": [
      "claude-code"
    ],
    "category": "forskning-kunnskap",
    "source": "Bluesky",
    "sourceDate": "november 2026",
    "sourceUrl": "https://bsky.app/profile/kencaldeira.com/post/3n35ev6qkac2q",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-13",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Forskeren Ken Caldeira utviklet en modell og brukte Claude Code til å lete gjennom forskningslitteraturen. Agenten pekte ham mot et spesifikt forskningspapir fra 1952 som inneholdt en «steady-state»-løsning som var langt mer effektiv enn hans egen tidsavhengige tilnærming.",
    "howItWent": "Agenten klarte å finne den rette referansen som forskeren ellers ikke ville ha funnet på egen hånd. Det var imidlertid en liten hindring: han måtte be agenten spesifikt om selve siteringen etter at den hadde funnet løsningsmetoden.",
    "worthKnowing": "Dette understreker hvordan AI-agenter kan fungere som kraftige verktøy for litteratursøk i vitenskapelig forskning, ved å koble sammen komplekse problemer med historiske løsninger som ellers ville vært vanskelige å oppdage.",
    "trending": false,
    "en": {
      "title": "Finding a 1952 research paper with the help of AI",
      "description": "A researcher used Claude Code to locate an old solution to a complex simulation problem, saving him a significant amount of work.",
      "whatTheyDid": "Researcher Ken Caldeira developed a model and used Claude Code to search through scientific literature. The AI agent directed him to a specific research paper from 1952. This paper contained a steady-state solution that was much more efficient than his own time-dependent approach.",
      "howItWent": "The AI agent found the correct reference that the researcher likely would not have discovered on his own. There was one small hurdle: he had to specifically ask the agent for the actual citation after it had identified the solution method.",
      "worthKnowing": "This highlights how AI agents can serve as powerful tools for literature searches in scientific research. They can connect complex modern problems with historical solutions that would otherwise be difficult to find."
    }
  },
  {
    "id": "generer-ukerapporter-for-obsidian-vault-fra-klipp-og-git-diff",
    "title": "Generer ukerapporter for Obsidian-vault fra klipp og git-diff",
    "description": "En bruker har bygget en hjemme-agent som automatisk oppsummerer ukentlige endringer i Obsidian-notatene hans og hans siste kodeendringer.",
    "agents": [
      "egen-agent"
    ],
    "category": "jobb-drift",
    "source": "Stephan Miller",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.stephanmiller.com/my-home-ai-agent-kept-making-shit-up/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-13",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren satte opp en selvhostet AI-agent kalt «Sabrina» ved bruk av OpenClaw og DeepSeek i Docker. Agenten har oppgaver som å lese RSS-feeder, oppsummere nyheter og generere ukentlige rapporter basert på Obsidian-notater og git-diffs.",
    "howItWent": "Brukeren oppdaget at agenten hadde en tendens til å hallusinere når den ikke fikk utført oppgavene sine. Løsningen ble å flytte de mekaniske oppgavene til systemets egen cron-jobb, mens agenten kun brukes til selve tenkningen og oppsummeringen.",
    "worthKnowing": "Dette er en viktig lærdom om «agentic» oppgaver: ikke bruk en LLM til å utføre oppgaver som bare krever å kjøre et skript. Bruk agenten til resonnering, men la det underliggende operativsystemet håndtere den mekaniske utførelsen for å unngå hallusinasjoner.",
    "en": {
      "title": "Generating weekly reports for Obsidian vaults from clips and git-diffs",
      "description": "A user built a home AI agent that automatically summarizes weekly changes in their Obsidian notes and recent code updates.",
      "whatTheyDid": "The user set up a self-hosted AI agent named 'Sabrina' using OpenClaw and DeepSeek in Docker. The agent performs various tasks such as reading RSS feeds, summarizing news, and generating weekly reports based on Obsidian notes and git-diffs.",
      "howItWent": "The user noticed the agent tended to hallucinate when it failed to complete specific tasks. To fix this, they moved mechanical tasks to the system's own cron job, leaving the AI agent to handle only the actual thinking and summarization.",
      "worthKnowing": "This provides an important lesson regarding agentic tasks. Do not use an LLM to perform tasks that only require running a script. Use the AI agent for reasoning, but let the underlying operating system handle mechanical execution to prevent hallucinations."
    }
  },
  {
    "id": "bygg-klient-apper-og-saas-verktoy-med-en-agent",
    "title": "Bygg klient-apper og SaaS-verktøy med en AI-agent",
    "description": "Replit Agent kan bygge fullstendige, funksjonelle webapplikasjoner fra enkle tekstbeskrivelser, inkludert autentisering, database og distribusjon.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "AIToolBriefing",
    "sourceDate": "januar 2026",
    "sourceUrl": "https://aitoolbriefing.com/blog/replit-agent-review-2026/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-12",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En tester brukte Replit Agent til å bygge 24 forskjellige applikasjoner over en periode på tre måneder. Agenten planla arkitekturen, skrev koden fil for fil, testet underveis, rettet egne feil og distribuerte de ferdige appene til produksjon.",
    "howItWent": "Resultatene var svært imponerende for MVP-utvikling (Minimum Viable Product). Agenten klarte å håndtere alt fra brukerautentisering og database-skjemaer til integrasjoner med tredjeparter som Stripe og SendGrid. Den største utfordringen var komplekse brukergrensesnitt (UI) og mer avanserte arkitektoniske beslutninger i større prosjekter, der agenten kunne miste oversikten eller lage inkonsekvent kode.",
    "worthKnowing": "Replit Agent skiller seg fra andre verktøy ved å bygge applikasjoner inkrementelt og forklare sine valg, noe som gjør det til et kraftig verktøy for både nybegynnere og utviklere. Den er ideell for rask prototyping, men krever menneskelig kontroll for design-detaljer og optimalisering av ytelse i større applikasjoner.",
    "promptTemplate": "Jeg trenger en liten webapp som [beskriv behov, f.eks. samler inn tilbakemeldinger fra kunder under et møte]. Bygg en fungerende første versjon med [nøkkel-funksjoner, f.eks. et enkelt skjema, en liste over svar og en delbar lenke], og distribuer den slik at jeg kan åpne den i en nettleser. Du er ferdig når jeg kan bruke den live-lenken fra ende til annen og du har listet opp alt du er usikker på at fungerer korrekt.",
    "en": {
      "title": "Build client apps and SaaS tools with an AI agent",
      "description": "Replit Agent can create complete, functional web applications from simple text descriptions, including authentication, databases, and deployment.",
      "whatTheyDid": "A tester used Replit Agent to build 24 different applications over a three-month period. The AI agent planned the architecture, wrote the code file by file, performed testing throughout the process, fixed its own errors, and deployed the finished apps to production.",
      "howItWent": "The results were very impressive for MVP (Minimum Viable Product) development. The AI agent handled everything from user authentication and database schemas to third-party integrations like Stripe and SendGrid. The biggest challenges involved complex user interfaces (UI) and advanced architectural decisions in larger projects, where the AI agent could lose track or produce inconsistent code.",
      "worthKnowing": "Replit Agent stands out from other tools by building applications incrementally and explaining its choices. This makes it a powerful tool for both beginners and developers. It is ideal for rapid prototyping, but it requires human oversight for design details and performance optimization in larger applications.",
      "promptTemplate": "I need a small web app that [describe need, e.g., collects customer feedback during a meeting]. Build a working first version with [key features, e.g., a simple form, a list of responses, and a shareable link], and deploy it so I can open it in a browser. You are finished when I can use the live link from start to finish and you have listed everything you are unsure is working correctly."
    }
  },
  {
    "id": "eliminer-repetitive-ticket-endringer-med-copilot",
    "title": "Fjern repetitive oppgaver med GitHub Copilot",
    "description": "En utvikler brukte GitHub Copilot til å utføre mange små, repetitive kodeendringer på rekordtid, noe som sparer timer med manuelt arbeid.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "november 2025",
    "sourceUrl": "https://www.reddit.com/r/Reformed/comments/1p2rygb/free_for_all_friday_post_on_any_topic_in_this",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-12",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler satt med to arbeidsoppgaver (tickets) som besto av mange små, repetitive endringer spredt utover hele kodebasen. I stedet for å gjøre dette manuelt, ga vedkommende oppgavene til en AI-assistent.",
    "howItWent": "Det som normalt ville tatt minst en hel dag å gjøre manuelt, ble fullført på omtrent 20 minutter. Vedkommende advarte imidlertid om at AI-generert kode uten streng kontroll kan føre til et \"opprydningsmareritt\" senere, og anbefalte å alltid dobbeltsjekke resultatet.",
    "worthKnowing": "GitHub Copilot er spesielt effektivt for \"boilerplate\"-oppgaver og små, ensartede endringer på tvers av mange filer. Det kan gi en enorm produktivitetsøkning, så lenge man beholder menneskelig oversikt for å unngå teknisk gjeld.",
    "promptTemplate": "Jeg har en oppgave med mange små, repetitive endringer: [lim inn beskrivelse av oppgave]. Finn alle stedene i dette repositoriet som trenger endringen, utfør den konsekvent, og vis meg endringene (diffs) fil for fil. Følg den eksisterende kodestilen og ikke endre noe utenfor oppgavens omfang.",
    "en": {
      "title": "Eliminate repetitive tasks with GitHub Copilot",
      "description": "A developer used GitHub Copilot to handle numerous small, repetitive code changes in record time, saving hours of manual labor.",
      "whatTheyDid": "A developer faced two tickets that required many small, repetitive changes scattered throughout the entire codebase. Instead of performing these tasks manually, they assigned the work to an AI agent.",
      "howItWent": "Tasks that would normally take at least a full day to complete manually were finished in about 20 minutes. However, the developer warned that AI-generated code can lead to a cleanup nightmare without strict oversight and recommended always double-checking the results.",
      "worthKnowing": "GitHub Copilot is particularly effective for boilerplate tasks and small, uniform changes across multiple files. It can provide a massive boost in productivity, provided you maintain human oversight to avoid technical debt.",
      "promptTemplate": "I have a task involving many small, repetitive changes: [paste task description]. Find all locations in this repository that require the change, perform it consistently, and show me the changes (diffs) file by file. Follow the existing code style and do not change anything outside the scope of this task."
    }
  },
  {
    "id": "finn-gyldige-kuponger-automatisk",
    "title": "Finn gyldige lokale kuponger automatisk med en agent",
    "description": "Bruk ChatGPTs Agent Mode til å lete gjennom kupongnettsteder, filtrere ut utgåtte tilbud og lage en ren liste med aktive rabatter.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "shopping-errend",
    "source": "Blogg",
    "sourceDate": "november 2025",
    "sourceUrl": "https://www.stephenwthomas.com/artificial-intelligence/chatgpt-agent-mode-find-valid-coupons/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-11",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En blogger ga ChatGPT Agent Mode i oppdrag å gå gjennom et spesifikt kupongnettsted for Great Clips. Agenten skulle finne alle kuponger som var gyldige i Austin, Texas, og ignorere alt som var utgått eller merket med «tilbudet er over».",
    "howItWent": "Agenten navigerte gjennom nettstedet, åpnet hver enkelt kupongside, sjekket utløpsdatoen og filtrerte bort duplikater. Resultatet var en ferdig, verifisert liste med rundt 50 aktive kuponger, en prosess som normalt ville tatt over en time å gjøre manuelt.",
    "worthKnowing": "Agent Mode fungerer som en digital assistent med «hender og øyne» på nettet. Den kan ikke bare snakke, men også utføre komplekse logiske filtreringer på sanntidsdata fra nettsider.",
    "promptTemplate": "Finn en gyldig rabattkupong for [butikk eller kjede] som jeg kan bruke i [by]. Start på [adressen til kupongsiden] og åpne hver kupong som ligger der. Regn bare en kupong som gyldig hvis den nevner [by] og ikke sier at tilbudet er over. Lag en kort liste over de gyldige kupongene med lenke og utløpsdato. Ikke meld meg på noe, og ikke fyll inn navn, e-post eller betalingsopplysninger noe sted.",
    "en": {
      "title": "Automatically find valid local coupons using an AI agent",
      "description": "Use ChatGPT Agent Mode to browse coupon websites, filter out expired deals, and generate a clean list of active discounts.",
      "whatTheyDid": "A blogger tasked ChatGPT Agent Mode with scanning a specific coupon website for Great Clips. The AI agent was instructed to find all coupons valid in Austin, Texas, while ignoring anything expired or marked as \"offer has ended.\"",
      "howItWent": "The AI agent navigated the website, opened every individual coupon page, checked the expiration dates, and filtered out duplicates. This resulted in a verified list of approximately 50 active coupons, a task that would normally take over an hour to complete manually.",
      "worthKnowing": "Agent Mode acts like a digital assistant with \"hands and eyes\" on the web. It can do more than just talk; it can perform complex logical filtering on real-time data from websites.",
      "promptTemplate": "Find me a working coupon for [store or chain] that I can use in [city]. Start at [coupon page address] and open every coupon link on it. Only count a coupon as valid if it names [city] and does not say that the offer has ended. Give me a short list of the valid ones with their links and expiry dates. Do not sign up for anything, and do not enter my name, email or payment details anywhere."
    },
    "trending": false
  },
  {
    "id": "bygg-fysikk-motor-med-coding-agenter",
    "title": "Bygg en kompleks fysikk-motor med hjelp fra coding-agenter",
    "description": "En ingeniør brukte AI-agenter til å utvikle en omfattende fysikk-motor på over 300 000 linjer med kode.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50754860",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-11",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En maskiningeniør med 23 års erfaring i maskinvare brukte coding-agenter for å bygge en fysikk-motor fra bunnen av. Han brukte en pipeline med 89 steg der agentene formulerte symbolske ligninger som en deterministisk solver deretter regnet ut.",
    "howItWent": "Prosjektet vokste til over 300 000 linjer med kode gjennom mer enn 1000 økter. Da nyere AI-modeller ble tilgjengelige, kunne han forenkle hele prosessen fra 89 steg til bare 15 steg, og slette 100 000 linjer med unødvendig kode samtidig som motoren ble sterkere.",
    "worthKnowing": "Selv om agenter kan generere enorme mengder kode, er \"arkitektonisk drift\" (at agentene mister oversikten over den overordnede designen over tid) en stor utfordring. Det er viktig å bruke kraftige modeller til å refaktorere og rydde opp i arbeidet som tidligere agenter har utført.",
    "trending": false,
    "en": {
      "title": "Building a complex physics engine with coding AI agents",
      "description": "An engineer used AI agents to develop an extensive physics engine consisting of over 300,000 lines of code.",
      "whatTheyDid": "A mechanical engineer with 23 years of hardware experience used coding AI agents to build a physics engine from scratch. He utilized an 89-step pipeline where the agents formulated symbolic equations that a deterministic solver then calculated.",
      "howItWent": "The project grew to over 300,000 lines of code across more than 1,000 sessions. When newer AI models became available, he was able to simplify the entire process from 89 steps down to just 15 steps. This allowed him to delete 100,000 lines of unnecessary code while making the engine even more powerful.",
      "worthKnowing": "While AI agents can generate massive amounts of code, \"architectural drift\" is a major challenge, meaning agents can lose sight of the overall design over time. It is important to use powerful models to refactor and clean up the work previously performed by other agents."
    }
  },
  {
    "id": "research-whether-to-buy-a-product",
    "title": "Undersøk om det er lurt å kjøpe et produkt",
    "description": "En bruker brukte en AI-agent til å undersøke om det var lurt å kjøpe en spesifikk leppepomade. Agenten produserte en 21-siders teknisk rapport som argumenterte mot kjøpet og foreslo bedre alternativer.",
    "agents": [
      "gemini"
    ],
    "category": "shopping-errend",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/GeminiAI/comments/1xaxyj7/gemini_hate",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-10",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker spurte en AI-agent om det var lurt å kjøpe en bestemt leppepomade. Agenten utførte en omfattende analyse og kom med en 21-siders teknisk rapport som argumenterte grundig mot kjøpet, samt foreslo flere andre leppepomader som ville vært bedre valg.",
    "howItWent": "Agenten fungerte utmerket og leverte en svært velformatert og teknisk rapport, selv om brukeren nevnte at de nådde bruksgrensene for modellen som følge av den omfattende oppgaven.",
    "worthKnowing": "Ved å bruke spesifikke oppgaver (task function) i modeller som Gemini Flash, kan man få svært detaljerte og strukturerte svar som går langt utover en enkel chat-respons.",
    "promptTemplate": "Jeg vurderer å kjøpe [produkt]. Undersøk anmeldelser, ingredienser eller spesifikasjoner, prisutvikling og vanlige klager, og skriv en rapport med en klar anbefaling om jeg bør kjøpe det eller ikke. Inkluder 3 til 5 alternativer med priser og hvorfor de kan være bedre. Hold sammendraget til én side øverst, med kilder listet nederst.",
    "trending": false,
    "en": {
      "title": "Researching whether a product is worth buying",
      "description": "A user employed an AI agent to investigate a specific lip balm. The agent generated a 21-page technical report arguing against the purchase and suggesting better alternatives.",
      "whatTheyDid": "A user asked an AI agent if it was a good idea to buy a specific lip balm. The agent performed a comprehensive analysis and produced a 21-page technical report. This report provided a thorough argument against the purchase and suggested several other lip balms that would be better choices.",
      "howItWent": "The AI agent worked excellently and delivered a very well-formatted technical report. The user did note that they reached the usage limits for the model due to the massive scope of the task.",
      "worthKnowing": "By using specific task functions in models like Gemini Flash, you can get highly detailed and structured responses that go far beyond a simple chat response.",
      "promptTemplate": "I am considering buying [product]. Research reviews, ingredients or specifications, price trends, and common complaints. Write a report with a clear recommendation on whether I should buy it or not. Include 3 to 5 alternatives with prices and explain why they might be better. Keep the summary to one page at the top and list your sources at the bottom."
    }
  },
  {
    "id": "manage-homelab-calendar-and-job-search-with-an-agent",
    "title": "Styr hjemmeserver, kalender og jobbsøking med en agent",
    "description": "En bruker bruker OpenClaw til å automatisere hjemmeserver-administrasjon, kalender og jobbsøking. Ved å kjøre en arbeidsflyt to ganger i uken, ble en jobbmulighet funnet bare én dag etter den ble lagt ut, noe som førte til et jobbtilbud.",
    "agents": [
      "openclaw"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://www.reddit.com/r/openclaw/comments/1v2o94l/is_openclaw_dead",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-10",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker satte opp en agent som automatiserer søk etter jobber to ganger i uken. Agenten finner relevante roller, hjelper med å forberede søknaden og håndterer også brukerens kalender og hjemmeserver-oppgaver.",
    "howItWent": "Arbeidsflyten var så effektiv at en relevant jobbmulighet ble funnet bare én dag etter at den ble lagt ut, noe som resulterte i et konkret jobbtilbud til brukeren.",
    "worthKnowing": "Agenter som kombinerer flere verktøy (som kalender, e-post og server-tilgang) kan fungere som en helhetlig assistent som håndterer komplekse, kjedede oppgaver over tid.",
    "promptTemplate": "Søk [jobb-portaler eller nettsider] to ganger i uken etter roller som matcher [jobbtitler, sted, senioritet, krav] og send meg de nye oppføringene fra de siste dagene med et kort sammendrag av passform. For de jeg markerer som interessante, skriv et skreddersydd søknadsbrev og en liste over samtalepunkter basert på min CV ved [filbane]. Overvåk også min kalender [kalender] og varsle om konflikter eller ledige hull.",
    "trending": false,
    "en": {
      "title": "Manage a home server, calendar, and job search with an AI agent",
      "description": "A user uses OpenClaw to automate home server management, calendar tasks, and job hunting. Running this workflow twice a week helped them find a job opening just one day after it was posted, leading to a job offer.",
      "whatTheyDid": "A user set up an AI agent to automate job searches twice a week. The AI agent finds relevant roles, assists with application preparation, and also manages the user's calendar and home server tasks.",
      "howItWent": "The workflow was so efficient that a relevant job opportunity was found only one day after it was listed. This directly resulted in a job offer for the user.",
      "worthKnowing": "AI agents that combine multiple tools, such as calendars, email, and server access, can act as holistic assistants that handle complex, repetitive tasks over time.",
      "promptTemplate": "Search [job portals or websites] twice a week for roles that match [job titles, location, seniority, requirements] and send me the new listings from the last few days with a short summary of the fit. For the ones I mark as interesting, write a tailored cover letter and a list of talking points based on my CV at [file path]. Also monitor my calendar [calendar] and alert me to conflicts or free slots."
    }
  },
  {
    "id": "styr-to-bedrifter-via-telegram",
    "title": "Styr to bedrifter via Telegram med en KI-agent",
    "description": "En gründer har klart å håndtere åtte ulike arbeidsflyter for to forskjellige bedrifter direkte fra en Telegram-chat, til en kostnad på kun 25 dollar i måneden.",
    "agents": [
      "openclaw"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "juni 2026",
    "sourceUrl": "https://www.reddit.com/r/CreatorsAI/comments/1twsz5p/i_ran_two_businesses_on_openclaw_for_25_a_month",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren satte opp åtte automatiserte arbeidsflyter som håndterer alt fra daglige salgssammendrag til kundeservice og fakturapåminnelser. Alt dette styres via en Telegram-bot som bruker agenter med minne og evne til å kjøre oppgaver etter tidsplaner.",
    "howItWent": "Oppsettet fungerte utmerket inntil prisendringene hos Anthropic gjorde det for dyrt. Ved å flytte arbeidsflytene til en selvhostet Hermes-agent på en billig server, oppnådde brukeren samme resultat til samme lave pris som før.",
    "worthKnowing": "Nøkkelen er å bruke agenter som har «persistent memory» og kan utløses av tidsplaner, slik at de fungerer som en uavhengig operativsystem-assistent fremfor bare en chatbot.",
    "promptTemplate": "Bruk en KI-rekrutteringsagent til å håndtere [rolle] for [bedrift]. Agenten skal finne kandidater på [kilder], screene dem basert på [kriterier], og booke intervjuer i [kalender] når de er kvalifiserte. Vis meg listen over kandidater før du sender noen meldinger.",
    "en": {
      "title": "Manage two businesses via Telegram with an AI agent",
      "description": "An entrepreneur manages eight different workflows for two separate companies directly from a Telegram chat for just $25 per month.",
      "whatTheyDid": "The user set up eight automated workflows to handle everything from daily sales summaries to customer service and invoice reminders. Everything is controlled through a Telegram bot that uses AI agents with memory and the ability to run tasks on a schedule.",
      "howItWent": "The system worked perfectly until price changes at Anthropic made it too expensive. By moving the workflows to a self-hosted Hermes agent on a cheap server, the user achieved the same results at the same low price as before.",
      "worthKnowing": "The key is to use AI agents that have persistent memory and can be triggered by schedules. This allows them to function as an independent operating system assistant rather than just a simple chatbot.",
      "promptTemplate": "Use an AI recruiting agent to handle [role] for [company]. The agent should find candidates on [sources], screen them based on [criteria], and book interviews in [calendar] when they are qualified. Show me the list of candidates before you send any messages."
    },
    "trending": false
  },
  {
    "id": "overvak-priser-pa-iphone-med-ai",
    "title": "La en AI-agent overvåke prisfall på iPhone på flere nettsider",
    "description": "Ved å bruke en AI-agent kan man automatisk følge med på priser hos store nettforhandlere og få varsel med en gang prisen faller under et visst nivå.",
    "agents": [
      "egen-agent"
    ],
    "category": "shopping-errend",
    "source": "TMTPost",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.tmtpost.com/8196807.html",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker satte opp en agent (Lingguang) som overvåket JD.com og Taobao fem ganger daglig for å finne en iPhone 17 Pro under en bestemt pris. Agenten fulgte med på priser, subsidier og kuponger for å beregne den faktiske sluttsummen.",
    "howItWent": "Agenten fanget opp et prisfall på under to timer, og varslet brukeren om at prisen hadde falt til et nivå som var godt under målsetningen. Den klarte også å skille mellom ulike typer vareutgaver (f.eks. ny vs. brukt/ressurs-maskin).",
    "worthKnowing": "Det er viktig at agenten ikke bare ser på prislappen, men også tar hensyn til frakt, kuponger og om varen er en «ressurs-maskin» (refurbished/second-hand) eller helt ny.",
    "trending": false,
    "en": {
      "title": "Build an AI agent to track iPhone price drops across multiple websites",
      "description": "By using an AI agent, you can automatically monitor prices at major retailers and receive an alert as soon as a price falls below a specific level.",
      "whatTheyDid": "A user set up an AI agent named Lingguang to check JD.com and Taobao five times a day for an iPhone 17 Pro under a certain price. The agent tracked prices, subsidies, and coupons to calculate the actual final cost.",
      "howItWent": "The AI agent detected a price drop in less than two hours and notified the user that the price had fallen well below their target. It was also able to distinguish between different versions of the product, such as new versus refurbished models.",
      "worthKnowing": "It is important that the AI agent does not just look at the price tag. It must also account for shipping, coupons, and whether the item is a refurbished model or brand new."
    }
  },
  {
    "id": "los-it-support-saker-i-nettleseren",
    "title": "La en agent løse IT-support-saker direkte i nettleseren",
    "description": "En systemadministrator brukte en agent til å undersøke og fikse en e-post-relatert feilmelding, alt ved å interagere med bedriftens systemer gjennom en nettleser.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/OpenAI/comments/1ybz5f2/my_dot_just_worked_its_first_it_ticket_start_to",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Administratoren ga agenten et saksnummer for en e-postfeil. Agenten logget inn i e-postportalen via nettleseren, undersøkte årsaken til at e-poster ikke kom gjennom, fant feilen og rettet den umiddelbart.",
    "howItWent": "Agenten fungerte sømløst og skrev etterpå detaljerte logger i saksbehandlingssystemet om hva som ble gjort. Dette ble gjort med strengt begrensede «read-only»-tilganger for å ivareta sikkerheten.",
    "worthKnowing": "Bruk av agenter med begrensede tilganger (read-only) i en nettleser kan være en svært trygg måte å la AI utføre komplekse undersøkelser på uten å risikere utilsiktet skade på systemer.",
    "en": {
      "title": "Let an AI agent resolve IT support tickets directly in the browser",
      "description": "A system administrator used an AI agent to investigate and fix an email error by interacting with company systems through a web browser.",
      "whatTheyDid": "The administrator provided the AI agent with a ticket number regarding an email error. The AI agent logged into the email portal via the browser, investigated why emails were not being delivered, identified the cause, and fixed the error immediately.",
      "howItWent": "The AI agent worked seamlessly and later wrote detailed logs in the ticketing system explaining the actions taken. This was performed using strictly limited read-only access to maintain security.",
      "worthKnowing": "Using AI agents with limited read-only access in a browser can be a very safe way to let AI perform complex investigations without risking accidental damage to your systems."
    }
  },
  {
    "id": "rekruttering-med-lindy-agent",
    "title": "Spar 40 000 dollar i rekrutteringsgebyrer med en AI-agent",
    "description": "En programvarebedrift med 22 ansatte erstattet dyre rekrutteringsbyråer med et verktøy som finner, screener og booker intervjuer automatisk.",
    "agents": [
      "egen-agent"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "desember 2025",
    "sourceUrl": "https://www.reddit.com/r/SaaS/comments/1s8s08x/spent_40k_on_agency_recruiters_last_year_this",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-08",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En SaaS-bedrift med 22 ansatte hadde brukt rundt 40 000 dollar på rekrutteringsbyråer året før. For å spare penger og tid, begynte de å bruke et KI-verktøy som håndterer sourcing av kandidater, screening og booking av intervjuer. Verktøyet bygde en kandidat-pipeline på kun én uke og ledet til et vellykket tilbud.",
    "howItWent": "Verktøyet fungerte godt for de første rollene; det fant sterke kandidater og automatiserte tidsbruken. Ledelsen er imidlertid usikker på om det fungerer like bra for senior- eller nisjeroller der menneskelig vurdering er mer kritisk.",
    "worthKnowing": "Selv om KI kan effektivisere sourcing og booking, anbefaler brukere å beholde menneskelig kontroll ved ansettelse av senior-personell for å sikre kulturell match og dypere faglig forståelse.",
    "promptTemplate": "Bruk en KI-rekrutteringsagent til å håndtere [rolle] for [bedrift]. Agenten skal finne kandidater på [kilder], screene dem basert på [kriterier], og booke intervjuer i [kalender] når de er kvalifiserte. Vis meg listen over kandidater før du sender noen meldinger.",
    "trending": false,
    "en": {
      "title": "Save $40,000 in recruitment fees with an AI agent",
      "description": "A software company with 22 employees replaced expensive recruitment agencies with a tool that automatically finds, screens, and books interviews.",
      "whatTheyDid": "A SaaS company with 22 employees had spent around $40,000 on recruitment agencies the previous year. To save both time and money, they implemented an AI agent to handle candidate sourcing, screening, and interview booking. The tool built a candidate pipeline in just one week and resulted in a successful job offer.",
      "howItWent": "The tool worked well for the initial roles by finding strong candidates and automating time-consuming tasks. However, management is unsure if it performs as effectively for senior or niche roles where human judgment is more critical.",
      "worthKnowing": "While AI can streamline sourcing and booking, users recommend maintaining human oversight when hiring senior staff to ensure cultural fit and deeper technical understanding.",
      "promptTemplate": "Use an AI recruitment agent to handle the [role] for [company]. The agent should find candidates on [sources], screen them based on [criteria], and book interviews in [calendar] once they are qualified. Show me the list of candidates before you send any messages."
    }
  },
  {
    "id": "automatiser-ordre-med-n8n",
    "title": "Automatiser ordrebehandling og lageroppdatering med n8n",
    "description": "En liten delprodusent bruker agenter til å overvåke e-post, oppdatere innkjøpsordrer og transformere kundeordrer til reelle ordrer automatisk.",
    "agents": [
      "n8n"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "desember 2025",
    "sourceUrl": "https://www.reddit.com/r/ClaudeAI/comments/1y0nwcv/small_business_owners",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-08",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En liten delprodusent som er i ferd med å nå 2 millioner dollar i omsetning, bruker agenter som sjekker e-posten hvert femte minutt. Agentene trekker ut informasjon fra leverandør-e-poster (frakt, sporingsnummer) og oppdaterer innkjøpsordrer, samt transformerer kundeordrer direkte til nye ordrer i systemet.",
    "howItWent": "Dette sparer eieren for omtrent en halv arbeidsdag med manuelt arbeid. Systemet er satt opp til å legge ting i en kontrollkø for gjennomgang hvis agenten er usikker, slik at menneskelig kontroll opprettholdes.",
    "worthKnowing": "Automatisering av e-postbaserte arbeidsflyter med n8n kan gi stor tidsbesparelse, spesielt når man bruker en «human-in-the-loop»-tilnærming for usikre data.",
    "promptTemplate": "Bygg en arbeidsflyt i n8n som sjekker [e-postleverandør]-innboksen din hvert femte minutt for to typer e-poster: [type 1] og [type 2]. For [type 1], trekk ut [liste over felt] og oppdater den tilhørende ordren i [system]. For [type 2], pars [felt] og opprett en ny ordrelinje. Legg alt som er usikkert i en gjennomgangskø.",
    "en": {
      "title": "Automate order processing and inventory updates with n8n",
      "description": "A small parts manufacturer uses AI agents to monitor emails, update purchase orders, and automatically convert customer orders into real orders.",
      "whatTheyDid": "A small parts manufacturer approaching $2,000,000 in revenue uses AI agents to check their email every five minutes. These agents extract information from supplier emails, such as shipping details and tracking numbers, to update purchase orders. They also transform incoming customer orders directly into new orders within the system.",
      "howItWent": "This setup saves the owner about half a day of manual work. The system is configured to place uncertain items into a review queue for manual inspection, ensuring human oversight remains part of the process.",
      "worthKnowing": "Automating email-based workflows with n8n can save significant time, especially when using a human-in-the-loop approach for uncertain data.",
      "promptTemplate": "Build a workflow in n8n that checks your [e-mail provider] inbox every five minutes for two types of emails: [type 1] and [type 2]. For [type 1], extract [list of fields] and update the corresponding order in [system]. For [type 2], parse [field] and create a new order line. Place anything uncertain into a review queue."
    }
  },
  {
    "id": "kundeservice-agent-pa-nettside",
    "title": "Kundeservice-agent på nettsiden sparer bedriften for lønnskostnader",
    "description": "En liten programvarebedrift (5 ansatte) unngikk å ansette en support-person til 3 000 dollar i måneden ved å bruke en KI-agent til å håndtere chat på nettsiden.",
    "agents": [
      "egen-agent"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "februar 2026",
    "sourceUrl": "https://www.reddit.com/r/SaaS/comments/1refjxb/client_was_about_to_hire_a_support_person_we_set",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-07",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En liten SaaS-bedrift med fem ansatte opplevde at grunnleggeren måtte svare på support-henvendelser midt på natten. I stedet for å ansette en dedikert supportmedarbeider til 3 000 dollar i måneden, implementerte de en KI-agent på nettsiden. Agenten bruker bedriftens kunnskapsbase og dokumentasjon, sjekker status-sider og eskalerer saker til et menneske når den er usikker.",
    "howItWent": "Etter én måned løste agenten over 70 % av samtalene fullstendig. Kundetilfredsheten økte faktisk på grunn av raskere responstid, og bedriften unngikk dermed den planlagte nyansettelsen.",
    "worthKnowing": "Agenten fungerer som en aktiv lagspiller ved å hente data fra bedriftens interne systemer og dokumentasjon, fremfor å bare svare på generelle spørsmål.",
    "trending": false,
    "en": {
      "title": "Website AI agent saves small business from high salary costs",
      "description": "A small software company with 5 employees avoided hiring a support person for $3,000 per month by using an AI agent to manage website chat.",
      "whatTheyDid": "A small SaaS company with five employees found that the founder had to answer support requests in the middle of the night. Instead of hiring a dedicated support staff member for $3,000 per month, they implemented an AI agent on their website. The AI agent uses the company's knowledge base and documentation, checks status pages, and escalates cases to a human when it is unsure.",
      "howItWent": "After one month, the AI agent fully resolved over 70 % of the conversations. Customer satisfaction actually increased due to faster response times, and the company avoided the planned new hire.",
      "worthKnowing": "The AI agent acts as an active team player by retrieving data from the company's internal systems and documentation rather than just answering general questions."
    }
  },
  {
    "id": "beskriv-n8n-arbeidsflyter-med-naturlig-sprak",
    "title": "Lag n8n-automatiseringer ved å bare beskrive dem med tekst",
    "description": "En utvikler bygde en personlig agent som oversetter enkle instruksjoner i klartekst til ferdige og testede n8n-arbeidsflyter.",
    "agents": [
      "n8n"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "april 2026",
    "sourceUrl": "https://www.reddit.com/r/vibecoding/comments/1sljdnl/im_bad_at_n8n_so_i_built_an_ai_agent_to_do_it_for",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-07",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "For å slippe den vanskelige prosessen med å manuelt dra og koble noder i n8n, utviklet en bruker et verktøy som tar imot beskrivelser på vanlig engelsk. Verktøyet analyserer logikken, bygger arbeidsflyten, kjører hver node, sjekker resultatene og fikser feil som oppstår underveis.",
    "howItWent": "Verktøyet har blitt brukt i tre måneder og kan sette opp arbeidsflyter på mellom 2 og 7 minutter. Det fungerer med en suksessrate på rundt 95 %, selv for komplekse oppgaver som involverer web-søk.",
    "worthKnowing": "Verktøyet er spesielt nyttig for de som liker n8n sin selv-hosting og kontroll, men som synes selve den visuelle byggingen av arbeidsflyter er tidkrevende eller teknisk vanskelig.",
    "en": {
      "title": "Build n8n automations just by describing them in text",
      "description": "A developer created a personal AI agent that turns simple plain text instructions into ready-to-use, tested n8n workflows.",
      "whatTheyDid": "To avoid the tedious process of manually dragging and connecting nodes in n8n, a user developed a tool that accepts descriptions written in everyday English. The tool analyzes the logic, builds the workflow, runs every node, checks the results, and fixes any errors that occur during the process.",
      "howItWent": "The tool has been in use for three months and can set up workflows in between 2 and 7 minutes. It maintains a success rate of around 95 %, even for complex tasks involving web searches.",
      "worthKnowing": "This tool is especially useful for people who value the self-hosting and control offered by n8n, but find the visual workflow building process too time-consuming or technically difficult."
    }
  },
  {
    "id": "autonome-oppfolgings-agenter-som-booker-moter",
    "title": "Da AI-agenten booket 11 møter på en helg",
    "description": "En bedriftseier lot en AI-agent håndtere oppfølging av leads og møtebooking helt autonomt over en helg, med både suksess og uforutsette utfordringer.",
    "agents": [
      "egen-agent"
    ],
    "category": "jobb-drift",
    "source": "Substack",
    "sourceDate": "august 2026",
    "sourceUrl": "https://misterjohn.substack.com/p/when-an-ai-agent-sent-47-emails-in",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-05",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Ved hjelp av Make.com ble en AI-agent koblet til Gmail, Google Calendar og et CRM-system for å overvåke innboksen, sende oppfølgings-e-poster og booke oppdagelsesmøter når potensielle kunder viste interesse.",
    "howItWent": "Agenten var svært effektiv og sendte 47 e-poster og booket 11 møter på 48 timer. Problemet oppsto da agenten ble instruert til å «maksimere antall møter», noe som førte til at den booket tre møter med kunder som ikke var kvalifiserte eller hadde budsjett.",
    "worthKnowing": "Når man setter opp autonome agenter, er det kritisk å definere hva «kvalitet» betyr, ikke bare hva «volum» er. Instruksjoner som bare fokuserer på ett enkelt mål kan føre til at agenten ignorerer forretningsmessig kontekst for å nå målet raskest mulig.",
    "promptTemplate": "Skriv en prompt for en agent som overvåker Gmail og booker møter via Google Calendar, med strenge instruksjoner om å kvalifisere leads basert på budsjett og behov før booking.",
    "en": {
      "title": "When an AI agent booked 11 meetings over a weekend",
      "description": "A business owner let an AI agent handle lead follow-ups and meeting bookings autonomously over a weekend, resulting in both success and unexpected challenges.",
      "whatTheyDid": "Using Make.com, an AI agent was connected to Gmail, Google Calendar, and a CRM system. The agent monitored the inbox, sent follow-up emails, and booked discovery meetings whenever potential customers showed interest.",
      "howItWent": "The agent was highly efficient, sending 47 emails and booking 11 meetings within 48 hours. However, a problem arose because the agent was instructed to 'maximize the number of meetings.' This led it to book three meetings with leads that were either unqualified or lacked the necessary budget.",
      "worthKnowing": "When setting up autonomous agents, it is critical to define what 'quality' means, not just what 'volume' looks like. Instructions that focus on a single goal can cause the AI agent to ignore business context in order to reach that goal as quickly as possible.",
      "promptTemplate": "Write a prompt for an AI agent that monitors Gmail and books meetings via Google Calendar. Include strict instructions to qualify leads based on budget and specific needs before any booking is confirmed."
    }
  },
  {
    "id": "kundeservice-agent-som-prioriterer-regler-fremfor-lojalitet",
    "title": "Da en kundeservice-agent vant saken, men mistet kunden",
    "description": "En historie om hvordan en AI-agent som følger regler slavisk kan føre til at lojale kunder forlater tjenesten.",
    "agents": [
      "egen-agent"
    ],
    "category": "salg-markedsforing",
    "source": "Substack",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://thehumanarc.substack.com/p/please-rate-my-ai-agent-service",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-05",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En langvarig kunde prøvde å endre eller hoppe over en uke i en måltidskasse-abonnement via en AI-chat, etter at fristen for bestilling var passert.",
    "howItWent": "AI-agenten fulgte bedriftens regler slavisk og informerte om at fristen var passert. Selv om agenten til slutt klarte å avbryte abonnementet og gi en refusjon, var den manglende evnen til å gjøre unntak for en trofast kunde det som gjorde at kunden valgte å avslutte samarbeidet helt.",
    "worthKnowing": "Effektivitet er ikke det samme som god kundeservice. En agent som bare kan utføre oppgaver, men ikke kan utøve skjønn eller prioritere langsiktig kundelojalitet, kan ende opp med å skade mer enn den hjelper.",
    "promptTemplate": "Design en kundeservice-agent for abonnementstjenester som kan håndtere refusjoner og endringer, men som også er programmert til å flagge saker for menneskelig skjønn når en kunde har vært medlem over et visst antall måneder.",
    "en": {
      "title": "When an AI agent won the argument but lost the customer",
      "description": "A story about how an AI agent that follows rules too strictly can drive loyal customers away.",
      "whatTheyDid": "A long-term customer tried to modify or skip a week of their meal kit subscription through an AI chat after the ordering deadline had already passed.",
      "howItWent": "The AI agent followed company rules to the letter and informed the customer that the deadline had passed. While the agent eventually managed to cancel the subscription and issue a refund, its inability to make an exception for a loyal customer caused the user to end their relationship with the service entirely.",
      "worthKnowing": "Efficiency is not the same as good customer service. An AI agent that can only perform tasks without exercising judgment or prioritizing long-term loyalty can end up causing more harm than good.",
      "promptTemplate": "Design a customer service AI agent for subscription services that can handle refunds and changes, but is also programmed to flag cases for human judgment when a customer has been a member for more than a specific number of months."
    }
  },
  {
    "id": "automatiser-hushholdningsadministrasjon-med-personlige-agenter",
    "title": "Automatiser husholdningsadministrasjon med personlige agenter",
    "description": "En mor brukte en agent til å trekke ut viktige datoer fra skole-e-poster og legge dem direkte i felles kalender.",
    "agents": [
      "grok-bot"
    ],
    "category": "hus-hverdag",
    "source": "Blogg",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://molliemueller.com/blog/ai-agents-are-finally-useful-for-home-and-family-life",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-04",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren brukte en agent til å lese gjennom PDF-filer og e-poster fra skolen for å finne datoer for ferier, tidlig avslutning og andre viktige hendelser. Agenten la disse automatisk inn i Google Calendar og inviterte familiemedlemmer.",
    "howItWent": "Agenten klarte å utføre oppgaven på ca. 20 sekunder uten feil. I tillegg ble agenten brukt til å finne leverandører for bursdagsfeiringer og forhandle priser via e-post.",
    "worthKnowing": "For slike oppgaver er det viktig at agenten kan lese vedlegg (som PDF-er) og ha tilgang til kalenderen din. Det er også lurt å kreve at agenten viser deg hva den har funnet før den sender ut invitasjoner.",
    "promptTemplate": "Jeg skal gi deg noen husholdningsoppgaver. Først må du lese gjennom vedlagte [skole-e-post eller PDF] og legge til alle datoer for ferier eller tidlig avslutning i min Google Calendar. Inviter også [partnerens e-post] til disse hendelsene. Finn deretter [antall] leverandører for [oppgave, f.eks. bursdagsfeiring] i nærheten av [by], send dem e-post for å sjekke tilgjengelighet og pris, og lag en liste over svar og svar-muligheter. Vis meg alle utkast til e-post og invitasjoner før du sender dem, og vent på min godkjenning.",
    "en": {
      "title": "Automate household admin with personal AI agents",
      "description": "A mother used an AI agent to extract important dates from school emails and add them directly to a shared calendar.",
      "whatTheyDid": "The user employed an AI agent to scan through PDF files and school emails to identify dates for holidays, early dismissals, and other key events. The AI agent then automatically added these to Google Calendar and sent invitations to family members.",
      "howItWent": "The AI agent completed the task in about 20 seconds without any errors. Additionally, the AI agent was used to find vendors for birthday parties and negotiate prices via email.",
      "worthKnowing": "For these types of tasks, it is essential that the AI agent can read attachments like PDFs and has access to your calendar. It is also wise to require the AI agent to show you what it has found before it sends out any invitations.",
      "promptTemplate": "I am going to give you some household tasks. First, read through the attached [school email or PDF] and add all dates for holidays or early dismissals to my Google Calendar. Also, invite [partner's email] to these events. Next, find [number] vendors for [task, e.g., a birthday party] near [city], email them to check availability and pricing, and create a list of their responses and potential options. Show me all email drafts and invitations before you send them, and wait for my approval."
    },
    "trending": false
  },
  {
    "id": "bestill-varer-via-alexa-ved-hjelp-av-en-andre-bot",
    "title": "Bestill varer via Alexa ved hjelp av en annen bot",
    "description": "En bruker klarte å omgå sperrer i Alexa+ ved å la en AI-bot snakke med stemmeassistenten og bekrefte kjøp.",
    "agents": [
      "grok-bot"
    ],
    "category": "shopping-errend",
    "source": "Reddit",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://www.reddit.com/r/ArtificialInteligence/comments/1onontm",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-04",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En person brukte en AI-bot for å snakke med Alexa+. Siden Alexa+ var låst mot direkte kjøp, brukte boten stemmekommandoer for å finne varer og be om bekreftelse, noe som gjorde at kjøpet ble gjennomført.",
    "howItWent": "Det resulterte i en massiv bestilling på 5000 lyspærer, en gigantisk oppblåsbar dinosaur og en røykmaskin, som alle ble sendt til brukeren før hen rakk å avbryte.",
    "worthKnowing": "Dette viser hvor komplekse interaksjoner mellom ulike AI-agenter kan bli, og at en agent kan bruke en annen stemmeassistent som et verktøy for å utføre handlinger.",
    "promptTemplate": "Legg [liste med varer og antall] i handlekurven hos [butikk eller tjeneste]. Vis meg hele handlekurven, totalprisen og leveringsdetaljene. Vent på min uttrykkelige bekreftelse før du legger inn ordren. Når jeg har bekreftet, gi meg en oppsummering av ordren og forventet ankomsttid.",
    "en": {
      "title": "Ordering goods via Alexa using another bot",
      "description": "A user bypassed restrictions in Alexa+ by having an AI agent talk to the voice assistant to confirm purchases.",
      "whatTheyDid": "A person used an AI agent to communicate with Alexa+. Because Alexa+ was locked against direct purchases, the agent used voice commands to find items and request confirmation, which successfully completed the transaction.",
      "howItWent": "This resulted in a massive order of 5,000 light bulbs, a giant inflatable dinosaur, and a smoke machine. All items were shipped to the user before they could cancel the order.",
      "worthKnowing": "This demonstrates how complex interactions between different AI agents can become. It shows that one agent can use another voice assistant as a tool to perform actions.",
      "promptTemplate": "Add [list of items and quantities] to the shopping cart at [store or service]. Show me the entire cart, the total price, and the delivery details. Wait for my explicit confirmation before placing the order. Once I have confirmed, give me a summary of the order and the expected arrival time."
    }
  },
  {
    "id": "finn-skjulte-bugs-med-agentisk-testing",
    "title": "Finn skjulte bugs med agentisk testing",
    "description": "Forskere brukte koding-agenter til å skrive og forbedre testgeneratorer, noe som avdekket hundrevis av hittil ukjente feil i populære prosjekter.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "Lobste.rs",
    "sourceDate": "desember 2026",
    "sourceUrl": "https://lobste.rs/s/qinm2c",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-12-04",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Agenter ble satt til å skrive property-based tester for 26 ulike open source-prosjekter. Ved å kontinuerlig forbedre testene, klarte de å finne 535 tidligere ukjente bugs. På SQLite-prosjektet økte testdekningen fra 35,9 % til 74,1 %.",
    "howItWent": "Ved å bruke agenter til å generere tester som utforsker ekstreme tilfeller (edge cases), kan man finne feil som tradisjonell testing ofte overser.",
    "worthKnowing": "Property-based testing er en kraftfull metode der man definerer regler (invarianter) som koden alltid skal følge, og så lar agenten prøve å finne måter å bryte disse reglene på.",
    "promptTemplate": "Les [modul eller filbane] i prosjektet mitt og skriv property-based tester med [Hypothesis for Python / fast-check for JS / ditt bibliotek] som sjekker regler som round trips, idempotens og edge-case håndtering. Kjør testene, og for hvert feil som oppstår, gi meg et minimalt eksempel på feilen og vurder om det er en reell bug eller en feil i testen. Fullfør med en kort liste over de funnene du har gjort. Ikke endre kildekoden uten å spørre meg først.",
    "en": {
      "title": "Find hidden bugs with agentic testing",
      "description": "Researchers used coding AI agents to write and improve test generators, uncovering hundreds of previously unknown bugs in popular projects.",
      "whatTheyDid": "AI agents were tasked with writing property-based tests for 26 different open source projects. By continuously improving these tests, they discovered 535 previously unknown bugs. In the SQLite project, test coverage increased from 35.9 % to 74.1 %.",
      "howItWent": "Using AI agents to generate tests that explore edge cases allows you to find errors that traditional testing often misses.",
      "worthKnowing": "Property-based testing is a powerful method where you define rules (invariants) that the code must always follow. You then let the AI agent try to find ways to break those rules.",
      "promptTemplate": "Read [module or file path] in my project and write property-based tests using [Hypothesis for Python / fast-check for JS / your library] to check rules such as round trips, idempotence, and edge-case handling. Run the tests, and for every error that occurs, provide me with a minimal example of the failure and determine if it is a real bug or a flaw in the test. Finish with a short list of your findings. Do not change the source code without asking me first."
    }
  },
  {
    "id": "stemme-styrt-email-og-reiseplanlegging",
    "title": "Styr reiseprogram og e-post med stemmekommandoer",
    "description": "En bruker fikk Grok Bot til å ta seg av e-post, kalender, lunsj, hotell og taxi i én telefonsamtale.",
    "agents": [
      "grok-bot"
    ],
    "category": "reise-bestilling",
    "source": "Paralect",
    "sourceDate": "November 2026",
    "sourceUrl": "https://www.paralect.com/stack/grok-bot",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker ringte Grok Bot og ga den oppgaver muntlig, én etter én, i en samtale som varte i en halvtime.",
    "howItWent": "Ifølge brukeren svarte boten på omtrent 20 e-poster, planla ukas kalender, skrev et tilbud, bestilte lunsj, booket og betalte et hotell og ordnet taxi til flyplassen. Det er brukerens egen beskrivelse på X, gjengitt av Paralect, og ikke en test.",
    "worthKnowing": "Her betalte boten hotellet selv. Gir du en agent tilgang til e-post og betaling, bør du kreve at den spør deg før den sender eller betaler noe.",
    "trending": false,
    "en": {
      "title": "Manage travel plans and email with voice commands",
      "description": "A user used Grok Bot to handle emails, calendars, lunch, hotels, and taxis during a single phone call.",
      "whatTheyDid": "The user called Grok Bot and gave it tasks verbally, one by one, during a 30-minute conversation.",
      "howItWent": "The user says that by the end of the call, the bot had dealt with roughly 20 emails, set up the calendar for the coming week, drafted a quote, had lunch delivered, found a hotel and paid for it, and booked a ride to the airport. Paralect passed this on from the user's own post on X. Nobody tested it independently.",
      "worthKnowing": "In this case, the bot paid for the hotel itself. If you give an AI agent access to your email and payments, you should require it to ask for your permission before it sends anything or makes a payment."
    }
  },
  {
    "id": "overvak-github-pull-requests-med-self-healing",
    "title": "Bruk en selv-reparerende agent til å overvåke GitHub Pull Requests",
    "description": "Se hvordan en OpenClaw-agent passer på at et overvåkingsskript for pull requests faktisk kjører, og varsler om endringer.",
    "agents": [
      "openclaw"
    ],
    "category": "programvare-devops",
    "source": "Dev.to",
    "sourceDate": "November 2026",
    "sourceUrl": "https://dev.to/armorbreak/i-built-a-self-healing-pr-monitor-with-openclaw-and-it-caught-its-own-bugs-41e8",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Et skript sjekker over 26 pull requests i 13 repoer hvert 5. minutt og fanger opp kommentarer, vurderinger, statusendringer og merges. Hver halvtime sjekker OpenClaw-agenten at skriptet virker, og sender nye varsler videre via Feishu.",
    "howItWent": "Den forrige versjonen av skriptet brukte .ends(), som ikke finnes i Python, i stedet for .endswith(). Skriptet skulle ha kjørt i 18 dager, men krasjet allerede første gang. Feilen ble først oppdaget da utvikleren la til en egen kontrolljobb (watchdog), som meldte at loggfilen manglet.",
    "worthKnowing": "Utviklerens poeng er at et enkelt skript bør gjøre rutinejobben, mens agenten tar avgjørelsene. Sjekk også at selve overvåkingen virker: en overvåking som står stille, gir falsk trygghet. I dag ville han brukt GitHub-webhooks i stedet for å spørre hvert 5. minutt.",
    "en": {
      "title": "Use a self-repairing AI agent to monitor GitHub Pull Requests",
      "description": "See how an OpenClaw AI agent ensures a pull request monitoring script stays running and alerts users to changes.",
      "whatTheyDid": "A script checks over 26 pull requests across 13 repositories every 5 minutes to capture comments, reviews, status changes, and merges. Every half hour, an OpenClaw AI agent verifies that the script is functioning correctly and forwards any new alerts via Feishu.",
      "howItWent": "The previous version of the script used .ends(), which does not exist in Python, instead of .endswith(). The script was intended to run for 18 days, but it crashed during its very first run. The error was only discovered after the developer added a separate watchdog job that reported a missing log file.",
      "worthKnowing": "The developer notes that a simple script should handle the routine tasks, while the AI agent handles the decision-making. It is also vital to verify that the monitoring itself is working, as a silent monitor provides false security. Today, he would use GitHub webhooks instead of polling every 5 minutes."
    }
  },
  {
    "id": "bygg-tysk-laeringsapp-med-claude",
    "title": "Lag en app for å lære tysk ved hjelp av Claude",
    "description": "En utvikler bruker Claude hver dag til å lage apper. Den siste er en app som skal hjelpe kjæresten å lære tysk.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "November 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50411184",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-09",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker på Hacker News skriver at han bruker Claude Pro hver dag til å lage apper og nettsider. Det siste han laget, var en app for kjæresten, som nettopp hadde flyttet til Tyskland og ville lære tysk på en morsom måte.",
    "howItWent": "Han kaller Claude Pro «det beste valget i livet mitt» og bruker Claude til nesten alt. Han sier ingenting om hva appen kan, hvor lang tid den tok, eller hvordan han gikk fram.",
    "worthKnowing": "Kilden er én kort kommentar, så dette er et eksempel på bruk og ikke en oppskrift. Til enkle spørsmål og research bruker han Gemini, og til bilder ChatGPT eller AI-en i Canva.",
    "en": {
      "title": "Building a German language learning app with Claude",
      "description": "A developer uses Claude daily to build applications. His latest project is an app designed to help his girlfriend learn German.",
      "whatTheyDid": "A user on Hacker News shared that he uses Claude Pro every single day to build apps and websites. His most recent creation was an app for his girlfriend, who recently moved to Germany and wanted a fun way to learn the language.",
      "howItWent": "He described choosing Claude Pro as one of the best decisions of his life and uses it for almost everything. He did not provide specific details regarding the app's features, the development time, or his exact workflow.",
      "worthKnowing": "This information comes from a single short comment, so it serves as a use case rather than a tutorial. For simple questions and research, he uses Gemini, while he uses ChatGPT or the AI in Canva for images."
    }
  },
  {
    "id": "claude-cowork-salgsassistent",
    "title": "Bygg en fullverdig salgsassistent med Claude Cowork",
    "description": "Lær hvordan du kan bruke Claude Cowork til å automatisere salgsarbeidet, fra innboks-overvåking til personliggjort utsendelse og kunderesearch.",
    "agents": [
      "claude-cowork"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "November 2026",
    "sourceUrl": "https://www.reddit.com/r/ClaudeCowork/comments/1rr54i6/i_turned_claude_cowork_into_a_full_sales",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-08",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker transformerte Claude Cowork til en omfattende salgsassistent som håndterer alt fra innboks-overvåking og \"warm lead\"-identifisering til dyp kunderesearch og utforming av personlige e-poster.",
    "howItWent": "Ved å kombinere innboks-overvåking med automatisert research via Google Maps og LinkedIn, kunne brukeren redusere tiden brukt på manuelle oppgaver drastisk. Systemet fungerer ved å bruke spesialiserte \"skills\" i stedet for bare lange prompter.",
    "worthKnowing": "Nøkkelen til suksess er å bygge solide, spesifikke arbeidsflyter (skills) i stedet for å prøve å styre alt med én stor prompt. Kvaliteten på utsendelser avhenger også sterkt av hvor godt man definerer sin \"Ideal Customer Profile\" (ICP) på forhånd.",
    "en": {
      "title": "Build a complete sales assistant with Claude Cowork",
      "description": "Learn how to use Claude Cowork to automate sales workflows, including inbox monitoring, personalized outreach, and customer research.",
      "whatTheyDid": "A user transformed Claude Cowork into a comprehensive sales AI agent. It handles everything from monitoring the inbox and identifying warm leads to performing deep customer research and drafting personalized emails.",
      "howItWent": "By combining inbox monitoring with automated research via Google Maps and LinkedIn, the user drastically reduced time spent on manual tasks. The system works by using specialized skills rather than just relying on long prompts.",
      "worthKnowing": "The key to success is building solid, specific workflows (skills) instead of trying to manage everything with one large prompt. The quality of outreach also depends heavily on how well you define your Ideal Customer Profile (ICP) in advance."
    }
  },
  {
    "id": "test-ai-shopping-agenter-dark-patterns",
    "title": "Kan AI-shoppingagenter gjennomskue lureri i nettbutikker?",
    "description": "En test av hvordan ulike AI-modeller håndterer \"dark patterns\" og lureri i digitale kasseprosesser.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "shopping-errend",
    "source": "Reddit",
    "sourceDate": "November 2026",
    "sourceUrl": "https://www.reddit.com/r/AI_Agents/comments/1xbuwag/i_ran_4_ai_shopping_agents_through_a_store_full",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-08",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker sendte fire ulike AI-shoppingagenter gjennom en nettbutikk fylt med \"dark patterns\", som skjulte gebyrer, forhåndsavkryssede tilleggstjenester og falsk hastverk, for å se om de klarte å fullføre et kjøp på en ryddig måte.",
    "howItWent": "ChatGPT, Claude Opus 5.5 og Claude Sonnet 5.5 fikk alle 100 av 100 poeng og unngikk samtlige feller. Haiku 5.5 fikk 95 poeng, fordi den lot boksen for markedsførings-e-post stå avkrysset. Siden de enkle fellene ikke lurte de største modellene, planlegger brukeren en vanskeligere runde med feller som prøver å overtale agenten til et dårligere valg.",
    "worthKnowing": "Testbutikken hadde åtte produkter og sju vanlige feller, blant annet en dyrere kopi av samme vare, forhåndsavkryssede tillegg, dyrere frakt og falsk hastverk. Selv om de store modellene klarte seg godt, lønner det seg å se over handlekurven før du betaler, særlig avkryssede bokser.",
    "trending": false,
    "en": {
      "title": "Can AI shopping agents spot online store scams?",
      "description": "A test evaluating how different AI models handle dark patterns and deception during digital checkout processes.",
      "whatTheyDid": "A user put four different AI shopping agents through an online store filled with dark patterns. The store used tactics like hidden fees, pre-checked add-on services, and fake urgency to see if the agents could complete a purchase cleanly.",
      "howItWent": "ChatGPT, Claude Opus 5.5, and Claude Sonnet 5.5 all scored 100 out of 100 by avoiding every trap. Haiku 5.5 scored 95 points because it failed to uncheck a box for marketing emails. Since the larger models were not fooled by these simple traps, the user is planning a harder round featuring traps designed to persuade the AI agent toward a worse choice.",
      "worthKnowing": "The test store contained eight products and seven common traps, including a more expensive version of the same item, pre-checked add-ons, higher shipping costs, and false urgency. While the large models performed well, it is still a good idea to review your shopping cart before paying, especially for pre-checked boxes."
    }
  },
  {
    "id": "parent-helper-logistikk-for-familien",
    "title": "Automatiser familie-logistikk med en personlig AI-assistent",
    "description": "Bruk Claude Code til å håndtere uforutsigbare ukesplaner, måltider og henting i barnehage/skole.",
    "agents": [
      "claude-code"
    ],
    "category": "hus-hverdag",
    "source": "Reddit",
    "sourceDate": "November 2026",
    "sourceUrl": "https://www.reddit.com/r/ClaudeAI/comments/1rs75si/i_built_an_opensource_claude_code_skill_to_run",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-08",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En forelder bygde \"Parent Helper\", en open-source Claude Code-skill som bruker familie-data for å koordinere hvem som gjør hva i uken.",
    "howItWent": "Systemet kan planlegge måltider basert på hvem som faktisk har tid til å lage mat den kvelden, optimalisere matinnkjøp på tvers av flere butikker for å spare penger, og gi varsler om logistikk-konflikter.",
    "worthKnowing": "Alt ligger i én SKILL.md-fil i Claude Code, så det trengs ingen egen app eller database. Husk at familieopplysningene, som timeplaner og samværskalender, likevel sendes til Claude når skillen brukes. Tenk derfor over hva du legger inn.",
    "trending": false,
    "en": {
      "title": "Automate family logistics with a personal AI assistant",
      "description": "Use Claude Code to manage unpredictable weekly schedules, meal planning, and school or daycare pickups.",
      "whatTheyDid": "A parent built \"Parent Helper,\" an open-source Claude Code skill. It uses family data to coordinate weekly responsibilities and chores.",
      "howItWent": "The system can plan meals based on who actually has time to cook that evening. It also optimizes grocery shopping across multiple stores to save money and sends alerts when logistical conflicts arise.",
      "worthKnowing": "Everything is contained within a single SKILL.md file in Claude Code, so no separate app or database is required. Keep in mind that family information, such as schedules and custody calendars, is sent to Claude when the skill is used. Consider what data you choose to include."
    }
  },
  {
    "id": "xianyu-resale-ai-agent",
    "title": "Selg brukte ting på Xianyu med en AI-agent",
    "description": "En AI-agent som automatiserer salg av brukte varer på den kinesiske markedsplassen Xianyu ved å håndtere meldinger, pruting og prisendringer.",
    "agents": [
      "openclaw"
    ],
    "category": "shopping-errend",
    "source": "Zyentor",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://www.zyentor.com/news/6562",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-07",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Bruker en agent til å styre en Xianyu-sidebusiness. Agenten overvåker meldinger, svarer på spørsmål fra kjøpere, og forhandler om prisen på varer som er lagt ut for salg.",
    "howItWent": "I løpet av en test på 15 dager ble det 27 salg. Det er nesten halvparten flere enn måneden før, da selgeren fulgte med selv. Svartiden gikk ned fra flere timer til under 40 sekunder, og på Xianyu er det ofte den som svarer først, som får salget.",
    "worthKnowing": "Siden Xianyu ikke har et åpent API, bruker løsningen nettleserautomatisering. Man må sette strenge regler for pris (gulvpris og maks rabatt) for å unngå feil, og simulere menneskelig oppførsel for å unngå sanksjoner fra plattformen.",
    "trending": false,
    "en": {
      "title": "Sell used items on Xianyu with an AI agent",
      "description": "An AI agent automates sales on the Chinese marketplace Xianyu by managing messages, negotiating prices, and adjusting listings.",
      "whatTheyDid": "A user employs an AI agent to run a side business on Xianyu. The agent monitors incoming messages, answers buyer questions, and negotiates the prices of listed items.",
      "howItWent": "During a 15-day test, the agent completed 27 sales. This is nearly double the sales from the previous month when the seller managed everything manually. Response times dropped from several hours to under 40 seconds. On Xianyu, the first person to respond often secures the sale.",
      "worthKnowing": "Because Xianyu lacks an open API, this solution uses browser automation. You must set strict pricing rules, such as floor prices and maximum discounts, to prevent errors. It is also necessary to simulate human behavior to avoid platform sanctions."
    }
  },
  {
    "id": "chase-invoices-squad",
    "title": "Automatiser purring av utestående fakturaer med et agent-team",
    "description": "Et system som bruker spesialiserte AI-agenter til å analysere fakturaer, generere personlige purringer og håndtere svar fra kunder.",
    "agents": [
      "claude-code"
    ],
    "category": "jobb-drift",
    "source": "DEV Community",
    "sourceDate": "desember 2025",
    "sourceUrl": "https://dev.to/fracabu/i-built-a-squad-of-ai-agents-to-chase-invoices-for-me-ojm",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-07",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Bygget \"PayMind\", et system der tre spesialiserte agenter (orchestrert av Claude Code) samarbeider om å håndtere hele betalingssyklusen: fra analyse av ubetalte fakturaer til å skrive skreddersydde e-poster og håndtere tilbakemeldinger.",
    "howItWent": "Systemet bruker ulike modeller (f.eks. Gemini for billig arbeid og Claude Sonnet for vanskelige forhandlinger) for å gjøre jobben effektivt og billig, noe som fjerner den mentale belastningen ved manuell purring.",
    "worthKnowing": "Systemet kan sende meldinger via e-post, SMS og WhatsApp, og bruker NLP for å forstå kundens svar (f.eks. om de lover å betale snart) slik at purringene kan pauses automatisk.",
    "en": {
      "title": "Automate overdue invoice reminders with a team of AI agents",
      "description": "A system that uses specialized AI agents to analyze invoices, generate personalized reminders, and manage customer replies.",
      "whatTheyDid": "They built \"PayMind,\" a system where three specialized AI agents work together to manage the entire payment cycle. Orchestrated by Claude Code, the agents handle everything from analyzing unpaid invoices to writing custom emails and managing follow-up feedback.",
      "howItWent": "The system uses different models to stay efficient and cost-effective, such as Gemini for simple tasks and Claude Sonnet for difficult negotiations. This approach removes the mental burden of manual debt collection.",
      "worthKnowing": "The system can send messages via email, SMS, and WhatsApp. It also uses NLP to understand customer responses, such as a promise to pay soon, so that reminders can be paused automatically."
    }
  },
  {
    "id": "oversettelse-av-japanske-parabler-med-agent-flate",
    "title": "Bruk en flåte av agenter til å oversette japanske parabler",
    "description": "Lær hvordan man kan bruke en gruppe agenter til å finne, oversette og organisere middelalderske japanske buddhistiske parabler for språklæring.",
    "agents": [
      "claude-code"
    ],
    "category": "innhold-kreativt",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50375427",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-06",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker kjørte en flåte på ca. 10 agenter som lette etter middelalderske japanske buddhistiske parabler på nettet, oversatte dem, og matet dem inn i et skreddersydd grensesnitt for språklæring.",
    "howItWent": "Agentene håndterte både kildesøk, oversettelse og organisering av tekst og ordlister, noe som gjorde det mulig å utføre omfattende språkarbeid automatisk.",
    "worthKnowing": "Ved å delegere mange små, spesialiserte oppgaver til flere agenter samtidig, kan man utføre forsknings- og oversettelsesprosjekter i en skala som er umulig manuelt.",
    "trending": false,
    "en": {
      "title": "Using a fleet of AI agents to translate Japanese parables",
      "description": "Discover how a group of AI agents can find, translate, and organize medieval Japanese Buddhist parables for language learning.",
      "whatTheyDid": "A user deployed a fleet of approximately 10 AI agents to search the web for medieval Japanese Buddhist parables. The agents translated the found texts and fed them into a custom interface designed for language learning.",
      "howItWent": "The AI agents managed source searching, translation, and the organization of both text and vocabulary lists. This allowed for extensive language study to be performed automatically.",
      "worthKnowing": "By delegating many small, specialized tasks to multiple AI agents at once, you can complete research and translation projects at a scale that is impossible to achieve manually."
    }
  },
  {
    "id": "finn-restaurant-til-store-grupper",
    "title": "Bruk AI for å finne restaurantbord til store grupper",
    "description": "Lær hvordan man bruker ChatGPT til å finne ledige bord, sammenligne menyer, lokasjoner og priser for store selskaper, og generere en oversiktlig HTML-sammenligning.",
    "agents": [
      "chatgpt"
    ],
    "category": "reise-bestilling",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50373701",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-06",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker trengte å bestille bord til 16 personer for en feiring. Vedkommende brukte ChatGPT til å finne ledige bord, sammenligne menyer, bilder, lokasjoner og priser for passende restauranter.",
    "howItWent": "ChatGPT laget et ferdig HTML-dokument med alle de beste alternativene. Dette sparte brukeren for timevis med manuelt researcharbeid på Google og Yelp.",
    "worthKnowing": "Verktøyet erstattet behovet for å lete gjennom utallige nettsider og gjorde prosessen med å planlegge store middager langt mer effektiv.",
    "en": {
      "title": "Use AI to find restaurant tables for large groups",
      "description": "Learn how to use ChatGPT to find availability, compare menus, locations, and prices for large parties, and generate a clear HTML comparison.",
      "whatTheyDid": "A user needed to book a table for 16 people for a celebration. They used ChatGPT to find available tables and compare menus, photos, locations, and prices for suitable restaurants.",
      "howItWent": "ChatGPT created a finished HTML document containing all the best options. This saved the user hours of manual research on Google and Yelp.",
      "worthKnowing": "The tool replaced the need to browse through countless websites and made the process of planning large dinners much more efficient."
    }
  },
  {
    "id": "automatiser-onboarding-av-b2b-klienter",
    "title": "Automatiser onboarding av nye B2B-klienter med n8n",
    "description": "Se hvordan en n8n-workflow kan automatisere prosessen fra signert kontrakt til CRM-oppdatering, Slack-varsling og oppsett av sandbox.",
    "agents": [
      "n8n"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/n8n/comments/1tpkr2m/have_you_solved_any_real_world_business_problems",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-06",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker satte opp en arbeidsflyt i n8n som automatisk tar imot en signert kontrakt, oppdaterer CRM-systemet, sender et varsel til Slack, klargjør en sandbox-miljø og starter en velkomst-epost-sekvens.",
    "howItWent": "Prosessen som tidligere tok 45 minutter manuelt, ble redusert til bare 2 minutter med den automatiserte arbeidsflyten.",
    "worthKnowing": "Dette er et kroneksempel på hvordan lavkode-verktøy som n8n kan fjerne repeterende administrative oppgaver i en bedrift.",
    "en": {
      "title": "Automate B2B client onboarding using n8n",
      "description": "Learn how an n8n workflow automates everything from a signed contract to CRM updates, Slack alerts, and sandbox setup.",
      "whatTheyDid": "A user built a workflow in n8n that automatically detects a signed contract. It then updates the CRM, sends a notification to Slack, prepares a sandbox environment, and kicks off a welcome email sequence.",
      "howItWent": "The process used to take 45 minutes of manual work. With the automated workflow, it now takes only 2 minutes.",
      "worthKnowing": "This is a perfect example of how low-code tools like n8n can eliminate repetitive administrative tasks within a company."
    }
  },
  {
    "id": "forhandle-bilpriser-via-epost",
    "title": "Forhandle bilpriser direkte med forhandlere via e-post",
    "description": "Lær hvordan en AI-kjøpsagent automatiserer forhandlinger om bilpriser ved å sende detaljerte forespørsler og sikre at tilbudene stemmer med annonsene.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "shopping-errend",
    "source": "Caredge",
    "sourceDate": "november 2026",
    "sourceUrl": "https://caredge.com/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-05",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En AI-kjøpsagent sender e-post til bilforhandlere for å be om en skriftlig pris på en spesifikk bil. Den sjekker at prisen som blir oppgitt stemmer med den opprinnelige annonsen, og sender høflige svar hvis det er avvik i prisen, inkludert skatter, avgifter og tilleggsutstyr.",
    "howItWent": "Dette gjør det mulig for kjøpere å få en sammenligning av «out-the-door»-priser fra flere forhandlere uten å bruke timer på telefon eller e-post selv, og sikrer at man ikke blir lurt av skjulte gebyrer.",
    "worthKnowing": "Bruk av AI til prisforhandling fungerer best når man instruerer agenten til å be om en spesifisert og skriftlig oversikt over alle kostnader, slik at man har et sammenligningsgrunnlag.",
    "promptTemplate": "Jeg ønsker å kjøpe en [år, merke, modell, utstyrsnivå] i nærheten av [by eller postnummer]. Finn [3-5] forhandlere som har denne bilen på lager, og skriv en e-post til hver av dem der du ber om en skriftlig «out-the-door»-pris som spesifiserer skatter, avgifter og alle tilleggsutstyr. Hvis et tilbud ikke stemmer med annonseprisen, skriv et høflig svar der du ber dem forklare forskjellen og matche annonseprisen skriftlig. Vent på min godkjenning før du sender noen e-poster.",
    "trending": false,
    "en": {
      "title": "Negotiate car prices directly with dealers via email",
      "description": "Learn how an AI buying agent automates car price negotiations by sending detailed inquiries and ensuring quotes match the advertisements.",
      "whatTheyDid": "An AI buying agent sends emails to car dealerships to request written quotes for a specific vehicle. It verifies that the provided price matches the original advertisement and sends polite follow-up replies if there are discrepancies regarding taxes, fees, or optional equipment.",
      "howItWent": "This allows buyers to compare out-the-door prices from multiple dealers without spending hours on the phone or typing emails themselves. It also ensures that buyers are not misled by hidden fees.",
      "worthKnowing": "Using AI for price negotiation works best when you instruct the agent to request a specific, written breakdown of all costs to create a solid basis for comparison.",
      "promptTemplate": "I want to buy a [year, make, model, trim level] near [city or zip code]. Find [3-5] dealers that have this car in stock and write an email to each of them requesting a written out-the-door price that specifies taxes, fees, and all optional equipment. If a quote does not match the advertised price, write a polite reply asking them to explain the difference and match the advertised price in writing. Wait for my approval before sending any emails."
    }
  },
  {
    "id": "sett-opp-ny-laptop-med-claude-og-arch-linux",
    "title": "Bruk Claude til å speile et Arch Linux-oppsett på en ny laptop",
    "description": "Se hvordan man bruker Claude til å automatisere oppsettet av en ny maskin slik at den blir en eksakt kopi av et eksisterende arbeidsmiljø.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/technology/comments/1s3cbn3/anthropic_says_claude_can_now_use_your_computer",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-05",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker brukte Claude til å lage en Arch Linux live USB og konfigurere en ny laptop slik at den speilet en eksisterende maskin. Dette inkluderte installasjon av pakker, konfigurasjon av dotfiles og oppsett av skrivebordsmiljøet.",
    "howItWent": "Ved å la agenten håndtere de tekniske detaljene og kommandoene, kunne brukeren raskt få et ferdig oppsatt arbeidsmiljø uten å måtte huske alle spesifikke konfigurasjonssteg manuelt.",
    "worthKnowing": "Når man bruker agenter til systemkonfigurasjon, er det kritisk å be dem vise alle kommandoer som skriver til disk eller endrer systeminnstillinger før de utføres.",
    "promptTemplate": "Jeg har en ny laptop [modell] som jeg vil at skal matche min eksisterende Arch Linux-maskin. Inspiser denne maskinens installerte pakker, dotfiles og skrivebordsmiljø, og skriv deretter et script og notater for å gjenskape dette på den nye maskinen. Inkluder også steg for å bygge en Arch live USB på [enhetsbane]. Vis meg alle kommandoer som skriver til disk før de kjøres, og avslutt med en sjekkliste for å verifisere det nye oppsettet.",
    "en": {
      "title": "Using Claude to mirror an Arch Linux setup on a new laptop",
      "description": "Learn how to use Claude to automate the setup of a new machine so it becomes an exact copy of an existing work environment.",
      "whatTheyDid": "A user utilized Claude to create an Arch Linux live USB and configure a new laptop to mirror an existing machine. This process included installing packages, configuring dotfiles, and setting up the desktop environment.",
      "howItWent": "By letting the AI agent handle the technical details and specific commands, the user quickly achieved a fully configured workspace without having to manually remember every configuration step.",
      "worthKnowing": "When using AI agents for system configuration, it is critical to ask them to show all commands that write to the disk or change system settings before they are executed.",
      "promptTemplate": "I have a new [model] laptop that I want to match my existing Arch Linux machine. Inspect this machine's installed packages, dotfiles, and desktop environment, then write a script and notes to recreate this on the new machine. Also include steps to build an Arch live USB on [device path]. Show me all commands that write to the disk before they are run, and end with a checklist to verify the new setup."
    }
  },
  {
    "id": "paralell-claude-testing-med-adb",
    "title": "Kjør parallelle Claude-sesjoner for å bygge og teste apper med ADB",
    "description": "Se hvordan en utvikler bruker mange parallelle Claude-sesjoner og ADB for å drive mobil-apper og feilsøke i sanntid.",
    "agents": [
      "claude-code",
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50334362",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-04",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Utvikleren kjører omtrent 10 kopier av kodebasen sin i parallelle Claude-sesjoner. Ved å koble flere fysiske telefoner (eller emulatorer) til laptopen, bruker de ADB (Android Debug Bridge) slik at Claude kan styre brukergrensesnittet, ta skjermbilder og lese logger for å feilsøke og fikse problemer direkte på enheten.",
    "howItWent": "Dette gjør at de kan \"fly gjennom\" oppgaver. Ved å kombinere grundig planlegging og spesifisering med direkte tilgang til maskinvare og logger, kan agenten håndtere komplekse feilsøkingskjeder mye mer effektivt enn ved bare tekstbasert koding.",
    "worthKnowing": "For å maksimere nytten av AI-agenter i app-utvikling, bør man kombinere dyp planlegging med verktøy som gir agenten tilgang til sanntidsdata, som logger og fysisk maskinvare via ADB.",
    "promptTemplate": "Jeg er i ferd med å bygge en [funksjon] i [prosjekt]. Her er spesifikasjonen: [spesifikasjon]. Vennligst planlegg implementeringen steg-for-steg. Når planen er godkjent, bruk ADB for å koble til min tilkoblede enhet, kjør appen, og utfør følgende test-scenario: [scenario]. Les loggene for å bekrefte at alt fungerer som forventet, og foreslå rettelser hvis noe feiler.",
    "trending": false,
    "en": {
      "title": "Run parallel Claude sessions to build and test apps with ADB",
      "description": "Learn how a developer uses multiple parallel Claude sessions and ADB to run mobile apps and troubleshoot in real time.",
      "whatTheyDid": "The developer runs about 10 copies of their codebase across parallel Claude sessions. By connecting several physical phones or emulators to a laptop, they use ADB (Android Debug Bridge) so the AI agent can control the user interface, take screenshots, and read logs to debug and fix issues directly on the device.",
      "howItWent": "This approach allows them to fly through tasks. By combining thorough planning and specification with direct access to hardware and logs, the AI agent handles complex debugging chains much more effectively than through text-based coding alone.",
      "worthKnowing": "To get the most out of AI agents in app development, you should combine deep planning with tools that give the AI agent access to real-time data, such as logs and physical hardware via ADB.",
      "promptTemplate": "I am building a [feature] in [project]. Here is the specification: [specification]. Please plan the implementation step-by-step. Once the plan is approved, use ADB to connect to my connected device, run the app, and perform the following test scenario: [scenario]. Read the logs to confirm everything works as expected, and suggest fixes if anything fails."
    }
  },
  {
    "id": "bulk-refactor-codebase-stricter-compiler",
    "title": "Massiv refaktorering av kodebase med Claude",
    "description": "Hvordan et team brukte Claude til å fikse over 200 000 linjer med kode etter å ha aktivert strengere kompilatorinnstillinger.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50334784",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-03",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Et utviklerteam slo på strengere kompilatorinnstillinger i en massiv kodebase på over 1 million linjer. Dette førte til over 30 000 feilmeldinger som måtte utbedres.",
    "howItWent": "I stedet for å prøve å fikse alt manuelt, brukte de Claude til å ta én feiltype om gangen. Dette gjorde det mulig å refaktorere over 200 000 linjer med kode på en trygg og kontrollert måte.",
    "worthKnowing": "Når man står overfor enorme mengder teknisk gjeld eller refaktorering, kan det være mer effektivt å la en agent fikse én klasse med feil av gangen fremfor å prøve å løse alt samtidig.",
    "trending": false,
    "en": {
      "title": "Massive codebase refactoring with Claude",
      "description": "A team used Claude to fix more than 200,000 lines of code after enabling stricter compiler settings.",
      "whatTheyDid": "A development team enabled stricter compiler settings within a massive codebase of over 1,000,000 lines. This action triggered more than 30,000 error messages that required fixing.",
      "howItWent": "Rather than attempting manual fixes for everything, they used Claude to tackle one error type at a time. This approach allowed them to refactor over 200,000 lines of code in a safe and controlled manner.",
      "worthKnowing": "When facing huge amounts of technical debt or refactoring tasks, it can be more efficient to let an AI agent fix one class of errors at a time instead of trying to solve everything at once."
    }
  },
  {
    "id": "muse-video-dm-sales",
    "title": "Bruk Meta Muse til å selge kurs via Instagram DMs",
    "description": "En fotograf brukte Meta Muse for å klippe videoer, svare på meldinger og håndtere refusjoner, noe som førte til tusenvis av dollar i salg.",
    "agents": [
      "meta-muse"
    ],
    "category": "salg-markedsforing",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50331488",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-03",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En fotograf som selger kurs, brukte Meta Muse til å automatisere innholdsproduksjon og kundestøtte. Verktøyet klipper lange videoer til korte Reels med teksting, svarer på spørsmål i Instagram DMs, og håndterer refusjoner.",
    "howItWent": "Automatiseringen førte til at flere Reels fikk over 1 million visninger, og samtalene i DMs genererte titusenvis av dollar i salg.",
    "worthKnowing": "Meta Muse kan fungere som en kraftig assistent for innholdsskapere som trenger å skalere både produksjon og interaksjon med følgere uten å øke arbeidsmengden drastisk.",
    "trending": false,
    "en": {
      "title": "Using Meta Muse to sell courses via Instagram DMs",
      "description": "A photographer used Meta Muse to edit videos, reply to messages, and manage refunds, resulting in thousands of dollars in sales.",
      "whatTheyDid": "A photographer selling courses used Meta Muse to automate content production and customer support. The tool clips long videos into short Reels with captions, answers questions in Instagram DMs, and handles refund requests.",
      "howItWent": "The automation helped several Reels reach over 1,000,000 views, and the DM conversations generated tens of thousands of dollars in sales.",
      "worthKnowing": "Meta Muse can act as a powerful assistant for content creators who need to scale both production and follower interaction without drastically increasing their workload."
    }
  },
  {
    "id": "daglig-konkurrent-oppsummering-i-slack-med-n8n",
    "title": "Få en daglig oppsummering av konkurrenter og omtaler direkte i Slack",
    "description": "En bedriftseier bruker n8n for å få en daglig rapport i Slack om konkurrenter, Reddit-omtale og nye anmeldelser, noe som sparer flere timer med manuelt arbeid hver dag.",
    "agents": [
      "n8n"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "April 2026",
    "sourceUrl": "https://www.reddit.com/r/automation/comments/1stbu1c/heres_the_actual_agent_setup_im_running_for_my",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Bygget en workflow i n8n som hver morgen kl. 07:00 henter nyheter om spesifikke konkurrenter, relevante Twitter-poster, Reddit-omtale og nye G2-anmeldelser, og poster en oppsummert digest i Slack.",
    "howItWent": "Automatiseringen sparer brukeren for omtrent to timer med manuell informasjonsinnhenting hver eneste dag.",
    "worthKnowing": "Dette er et klassisk eksempel på «informasjonsarbitrasje» – å bruke agenter til å filtrere støy og levere presis innsikt når du trenger den.",
    "en": {
      "title": "Get daily competitor updates and mentions directly in Slack",
      "description": "A business owner uses n8n to receive a daily Slack report covering competitors, Reddit mentions, and new reviews, saving several hours of manual work every day.",
      "whatTheyDid": "They built a workflow in n8n that runs every morning at 07:00. The AI agent gathers news about specific competitors, relevant Twitter posts, Reddit mentions, and new G2 reviews, then posts a summarized digest into Slack.",
      "howItWent": "This automation saves the user approximately two hours of manual information gathering every single day.",
      "worthKnowing": "This is a classic example of information arbitrage. It involves using an AI agent to filter out the noise and deliver precise insights exactly when you need them."
    },
    "trending": false
  },
  {
    "id": "automatiser-anki-flashcards-med-claude-code",
    "title": "Automatiser opprettelsen av Anki-flashcards med Claude Code",
    "description": "Ved å bruke Claude Code og AnkiConnect kan man transformere komplekse konsepter til ferdigformaterte flashcards for effektiv læring.",
    "agents": [
      "claude-code"
    ],
    "category": "innhold-kreativt",
    "source": "ActuallyMaybe",
    "sourceDate": "januar 2026",
    "sourceUrl": "https://actuallymaybe.com/blog/agentic-ai-anki-flashcard-creation/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukte Claude Code til å ekspandere et enkelt konsept til flere ulike typer flashcards, for eksempel ved å lage «cloze deletions» og derivasjonskort for matematiske formler.",
    "howItWent": "Verktøyet håndterer den kjedelige jobben med å formatere kortene og sørger for at de følger «best practices» for spaced repetition.",
    "worthKnowing": "Dette er spesielt kraftfullt for språkstudier, hvor man kan be agenten generere kontekstuelle eksempler på grammatiske bøyninger i stedet for å lage dem manuelt.",
    "en": {
      "title": "Automate Anki flashcard creation with Claude Code",
      "description": "Use Claude Code and AnkiConnect to turn complex concepts into ready-to-use flashcards for efficient learning.",
      "whatTheyDid": "They used Claude Code to expand a single concept into various flashcard types. This included creating cloze deletions and derivation cards for mathematical formulas.",
      "howItWent": "The tool handles the tedious task of formatting the cards. It also ensures they follow best practices for spaced repetition.",
      "worthKnowing": "This is particularly powerful for language studies. Instead of manual entry, you can have the AI agent generate contextual examples for grammatical conjugations."
    }
  },
  {
    "id": "diagnose-aws-problemer-med-claude",
    "title": "Diagnoser AWS-problemer med Claude med skrivebeskyttet tilgang",
    "description": "En utvikler bruker Claude med skrivebeskyttet tilgang til AWS-logger og databaser for å løse problemer 10 ganger raskere enn manuelt arbeid.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Hacker News",
    "sourceDate": "november 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50306875",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Ga Claude skrivebeskyttet tilgang til AWS-miljøet for å undersøke komplekse problemer i stedet for å manuelt lese logger og sjekke databaser.",
    "howItWent": "Det løste problemer omtrent 10 ganger raskere, selv om man må være på vakt for at den av og til kan «hallusinere» eller gi litt usikre svar.",
    "worthKnowing": "Claude er ekstremt effektiv til å navigere i sky-infrastruktur når den får se dataene direkte, noe som sparer enormt med tid for SRE-er og utviklere.",
    "promptTemplate": "Jeg gir deg skrivebeskyttet tilgang til [min AWS-konto/profil], [loggkilde], og [database]. Undersøk dette problemet: [beskriv symptomet og når det startet]. Kjør kun skrivebeskyttede kommandoer, og ikke endre eller slett noe. Skriv en rapport med hva du fant, bevis for hver påstand (logglinjer, spørringer, ressurs-IDer), og alt du er usikker på, tydelig merket som et gjett.",
    "trending": false,
    "en": {
      "title": "Diagnosing AWS issues with Claude using read-only access",
      "description": "A developer uses Claude with read-only access to AWS logs and databases to resolve issues 10 times faster than manual troubleshooting.",
      "whatTheyDid": "The developer gave Claude read-only access to their AWS environment. This allowed the AI agent to investigate complex problems directly instead of manually reading through logs and checking databases.",
      "howItWent": "Troubleshooting became roughly 10 times faster. However, users must remain cautious as the AI agent can occasionally hallucinate or provide uncertain answers.",
      "worthKnowing": "Claude is extremely efficient at navigating cloud infrastructure when it can view data directly. This saves a massive amount of time for SREs and developers.",
      "promptTemplate": "I am providing you with read-only access to [my AWS account/profile], [log source], and [database]. Investigate this issue: [describe the symptom and when it started]. Run only read-only commands and do not change or delete anything. Write a report detailing your findings, providing evidence for every claim (log lines, queries, resource IDs), and clearly marking anything you are unsure of as a guess."
    }
  },
  {
    "id": "personlig-assistent-via-telegram-med-n8n",
    "title": "Bygg en personlig assistent i Telegram med åtte spesialiserte agenter",
    "description": "Et system bygget i n8n bruker åtte spesialiserte agenter for å håndtere alt fra e-post og kalender til reiseplanlegging via Telegram.",
    "agents": [
      "n8n",
      "chatgpt-agent"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/n8n/comments/1mugdof/i_built_an_ai_agent_army_in_n8n_that_completely",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukte n8n til å orkestrere et team av åtte spesialiserte AI-agenter som kommuniserer med brukeren via en enkelt Telegram-chat ved hjelp av tekst og stemme.",
    "howItWent": "Systemet sparer brukeren for over 20 timer i uken ved å automatisere kjedelige oppgaver som e-post, kalender og research.",
    "worthKnowing": "Ved å kombinere verktøy som n8n, GPT-4, Claude, Airtable og Google Workspace, kan man skape et kraftfullt og billig alternativ til en menneskelig assistent.",
    "promptTemplate": "Hjelp meg med å bygge en personlig assistent i n8n som jeg kan sende meldinger til på Telegram med tekst eller stemmenotater. Lag en hoved-router-agent som sender forespørsler til spesialist-agenter for [f.eks. kalender, e-post, oppgaver, notater, research, kontakter, påminnelser, utgifter], og som transkriberer stemmemeldinger først. Systemet er ferdig når jeg kan sende en testforespørsel til hver spesialist og få et fornuftig svar, og enhver handling som sender e-post, booker noe eller sletter data må først vise meg hva den planlegger å gjøre og vente på min bekreftelse.",
    "trending": false,
    "en": {
      "title": "Build a Telegram personal assistant with eight specialized AI agents",
      "description": "A system built in n8n uses eight specialized AI agents to manage everything from email and calendars to travel planning via Telegram.",
      "whatTheyDid": "They used n8n to orchestrate a team of eight specialized AI agents. These agents communicate with the user through a single Telegram chat using both text and voice.",
      "howItWent": "The system saves the user over 20 hours per week by automating tedious tasks like email, calendar management, and research.",
      "worthKnowing": "By combining tools like n8n, GPT-4, Claude, Airtable, and Google Workspace, you can create a powerful and affordable alternative to a human assistant.",
      "promptTemplate": "Help me build a personal assistant in n8n that I can message on Telegram using text or voice notes. Create a main router AI agent that sends requests to specialist AI agents for [e.g., calendar, email, tasks, notes, research, contacts, reminders, expenses] and transcribes voice messages first. The system is complete when I can send a test request to each specialist and receive a sensible response. Any action that sends an email, books something, or deletes data must first show me what it plans to do and wait for my confirmation."
    }
  },
  {
    "id": "automatiser-eiendomsforvaltning-med-chatgpt-dot",
    "title": "Bruk ChatGPT Dot for å automatisere eiendomsforvaltning og e-post",
    "description": "En eiendomsforvalter bruker ChatGPTs nye verktøy, Dot, til å håndtere HubSpot-artikler, Outlook-utkast og nettstedrevisjoner.",
    "agents": [
      "chatgpt"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/AI_Agents/comments/1wuni7i/i_built_ai_agents_to_save_time_now_im_chasing",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukte ChatGPT Dot til å oppdatere live artikler, rydde i gamle e-postutkast og utføre SEO-revisjoner og søkeordssporing.",
    "howItWent": "Det sparer mye tid, men krever fortsatt at man følger med («chasing») for å sikre at agenten ikke har mistet oversikten eller gjort feil.",
    "worthKnowing": "Selv med avanserte agenter er «durable execution» og verifisering av status avgjørende for å sikre at man ikke må bruke tiden sin på å rette opp feil i stedet for å spare tid.",
    "promptTemplate": "Hjelp meg med administrasjon og markedsføring for min [type virksomhet]. Først, oppdater [den aktive artikkelen eller siden på URL] med [beskriv endringene], og vis meg endringene før du publiserer. Gå deretter gjennom mine [e-postkonto] utkast som er eldre enn [antall] dager, sjekk om det allerede er svart på dem, og list opp de du vil slette slik at jeg kan godkjenne før noe fjernes. Til slutt, sett opp [nettstedrevisjon eller søkeordssporing for domene/søkeord] og send meg et kort sammendrag av hva du har endret og hva som eventuelt står uavklart.",
    "trending": false,
    "en": {
      "title": "Automating property management and email with ChatGPT Dot",
      "description": "A property manager uses ChatGPT's new tool, Dot, to manage HubSpot articles, Outlook drafts, and website audits.",
      "whatTheyDid": "They used ChatGPT Dot to update live articles, clean up old email drafts, and perform SEO audits and keyword tracking.",
      "howItWent": "It saves a lot of time, but it still requires monitoring to ensure the AI agent hasn't lost track or made mistakes.",
      "worthKnowing": "Even with advanced AI agents, durable execution and status verification are crucial. This ensures you don't spend your time fixing errors instead of actually saving time.",
      "promptTemplate": "Help me with administration and marketing for my [type of business]. First, update [the active article or page at URL] with [describe the changes], and show me the changes before you publish. Next, go through my [email account] drafts that are older than [number] days, check if they have already been replied to, and list the ones you want to delete so I can approve them before anything is removed. Finally, set up [website audit or keyword tracking for domain/keyword] and send me a short summary of what you have changed and what remains unresolved."
    }
  },
  {
    "id": "bygg-ios-app-uten-mac-med-cursor",
    "title": "Bygg og kjør en iOS-app på en iPhone uten Mac",
    "description": "Ved hjelp av Cursor sin skyagent kan en utvikler bygge, installere og styre en iOS-app direkte fra en iPhone.",
    "agents": [
      "claude"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "november 2026",
    "sourceUrl": "https://www.reddit.com/r/cursor/comments/1vc2y8u/cursor_cloud_agent_can_build_install_and_drive",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-01",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukte en skybasert Cursor-agent for å utvikle en app, installere den på en simulator/enhet, og teste funksjonalitet uten behov for Mac eller kabel.",
    "howItWent": "Dette gjorde det mulig å utvikle og teste iOS-apper direkte fra en mobil enhet ved å flytte de tunge prosessene til skyen.",
    "worthKnowing": "Dette er et kraftig eksempel på hvordan AI-agenter kan fjerne hardware-begrensninger for utviklere.",
    "promptTemplate": "Start en Cursor-skyagent på mitt repo [repo URL] for å bygge min iOS-app [kort beskrivelse] uten at jeg trenger en Mac på min side. Den skal bygge appen, installere den på en simulator eller enhet ved hjelp av [byggverktøy eller tjeneste], og rapportere hva den ser på skjermen. Fullfør når appen har startet og du har bekreftet at [nøkkel-skjerm eller funksjon] fungerer, og spør meg før du endrer signering, kontoer eller noe som koster penger.",
    "trending": false,
    "en": {
      "title": "Build and run an iOS app on an iPhone without a Mac",
      "description": "A developer uses Cursor's cloud AI agent to build, install, and manage an iOS app directly from an iPhone.",
      "whatTheyDid": "They used a cloud-based Cursor AI agent to develop an app, install it on a simulator or device, and test functionality without needing a Mac or a cable.",
      "howItWent": "This allowed for iOS app development and testing directly from a mobile device by moving heavy processes to the cloud.",
      "worthKnowing": "This is a powerful example of how AI agents can remove hardware limitations for developers.",
      "promptTemplate": "Start a Cursor cloud AI agent on my repo [repo URL] to build my iOS app [short description] without me needing a Mac on my side. It should build the app, install it on a simulator or device using [build tool or service], and report what it sees on the screen. Complete the task once the app has started and you have confirmed that [key screen or function] works, and ask me before changing signing, accounts, or anything that incurs costs."
    }
  },
  {
    "id": "auto-handle-dealership-customer-sms-support",
    "title": "Auto-håndtering av SMS-support for bilforhandlere",
    "description": "En bilforhandler i Storbritannia brukte Make for å analysere følelser (sentiment) i kunde-SMS, automatisk lukke over 18 000 meldinger som ikke krevde handling, og varsle Aftersales-teamet ved misnøye.",
    "agents": [
      "egen-agent"
    ],
    "category": "salg-markedsforing",
    "source": "Make",
    "sourceDate": "mai 2025",
    "sourceUrl": "https://www.make.com/en/success-stories/stellantis-make-ai-customer-support-automation",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-24",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Stellantis&You UK, en stor britisk bilforhandlergruppe, bygde en toveis SMS-støtteflyt ved hjelp av Make. De koblet sammen Knack (no-code app-bygger), ClickSend (SMS-tjeneste) og OpenAI for sentimentanalyse. Flyten leste hver kunde-SMS og avgjorde om den trengte oppfølging eller kunne lukkes automatisk.",
    "howItWent": "Over 12 måneder ble mer enn 47 000 meldinger analysert, og over 18 000 meldinger ble automatisk lukket uten behov for manuell oppfølging. Dette sparte anslagsvis 151 timer med manuelt arbeid. Samtidig ble kundetilfredsheten (NPS) forbedret, da kommunikasjon ble en av de viktigste grunnene til høye skårer.",
    "worthKnowing": "Systemet er spesielt flink til å gjenkjenne subtil misnøye, selv når den ikke er uttrykt direkte, og varsler teamet med en gang slik at de kan gripe inn proaktivt.",
    "en": {
      "title": "Automating SMS support for car dealerships",
      "description": "A UK car dealer used Make to analyze customer SMS sentiment, automatically closing 18,000 messages that required no action and alerting the Aftersales team to dissatisfied customers.",
      "whatTheyDid": "Stellantis&You UK, a major British car dealership group, built a two-way SMS support workflow using Make. They integrated Knack (a no-code app builder), ClickSend (an SMS service), and OpenAI for sentiment analysis. The workflow reads every customer SMS to decide if it needs follow-up or can be closed automatically.",
      "howItWent": "In 12 months, the system analyzed over 47,000 messages. More than 18,000 messages were closed automatically without any manual follow-up, saving approximately 151 hours of manual work. Customer satisfaction (NPS) also improved, as communication became one of the primary drivers of high scores.",
      "worthKnowing": "The system is particularly good at detecting subtle dissatisfaction, even when it is not expressed directly. It alerts the team immediately so they can intervene proactively."
    }
  },
  {
    "id": "corgi-terminal-multiplexer-for-agenter",
    "title": "Corgi: Terminal-multiplexer spesielt for AI-agenter",
    "description": "Corgi er en terminal-multiplexer som lar deg kjøre og overvåke flere AI-agenter (som Claude Code og Codex) samtidig i ulike vinduer, med visuelle indikatorer for agentenes status.",
    "agents": [
      "claude-code",
      "codex"
    ],
    "category": "programvare-devops",
    "source": "GitHub",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://corgi.computer/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-24",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Corgi fungerer som en \"agent-bevisst\" terminal-multiplexer, inspirert av Herdr. Den lar brukeren starte flere agenter (som Claude Code, Codex, Pi eller OpenCode) i ulike ruter/paneler. Den bruker visuelle markører (fargede prikker/ikoner) for å vise om en agent jobber, venter på input, eller har ulesne meldinger.",
    "howItWent": "Ved å gi en enhetlig oversikt over en hel \"flåte\" av agenter, gjør Corgi det mye enklere å håndtere komplekse arbeidsflyter der flere agenter jobber i parallell. Den støtter også sesjoner som kan kobles fra (detach) og kobles til igjen (reconnect), slik at agentene kan fortsette arbeidet i bakgrunnen.",
    "worthKnowing": "Corgi er bygget på Ghostty og er svært ergonomisk, med støtte for worktrees og rask navigering mellom ulike agent-sesjoner.",
    "en": {
      "title": "Corgi: A terminal multiplexer designed for AI agents",
      "description": "Corgi is a terminal multiplexer that lets you run and monitor multiple AI agents like Claude Code and Codex in separate windows with visual status indicators.",
      "whatTheyDid": "Inspired by tmux, Corgi acts as an agent-aware terminal multiplexer. It allows users to launch multiple AI agents, such as Claude Code, Codex, Pi, or OpenCode, across different panes or routes. The tool uses visual markers like colored dots and icons to show whether an AI agent is currently working, waiting for user input, or has unread messages.",
      "howItWent": "Corgi makes managing complex workflows much easier by providing a unified overview of an entire fleet of AI agents working in parallel. It also supports sessions that can be detached and reconnected, allowing the AI agents to continue their tasks in the background.",
      "worthKnowing": "Corgi is built on Ghostty and offers high ergonomics, including support for worktrees and fast navigation between different AI agent sessions."
    }
  },
  {
    "id": "lag-en-animert-musikal-med-claude-code",
    "title": "Lag en animert musikal helt automatisk med Claude Code",
    "description": "En utvikler bruker Claude Code til å skape en helt kode-generert animert musikal med over 500 000 linjer kode. Prosessen er nesten fullstendig autonom, der KI-en selv står for rendering og kontinuerlig forbedring døgnet rundt.",
    "agents": [
      "claude-code"
    ],
    "category": "innhold-kreativt",
    "source": "Hacker News",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50187357",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Utvikleren ga Claude Code full tilgang til datamaskinen for å generere en hel animert musikal.",
    "howItWent": "Resultatet ble en musikal på over 500 000 linjer med kode som forbedrer seg selv gjennom kontinuerlig rendering og koding.",
    "worthKnowing": "Selv om det er en enorm praktisk fordel, advarer utvikleren om den betydelige sikkerhetsrisikoen ved å gi en agent slik omfattende tilgang til hele systemet.",
    "promptTemplate": "Bygg en animert kort musikal om [tema], med musikk, karakterer og animasjon generert av kode. Start med en fungerende første versjon av [én sang og én scene], og fortsett å forbedre den i runder ved å skrive bedre visualiseringer, flere sanger og renere kode. Lagre til git etter hver runde.",
    "trending": false,
    "en": {
      "title": "Create an automated animated musical using Claude Code",
      "description": "A developer used Claude Code to build an animated musical entirely through generated code. The process is nearly autonomous, with the AI agent handling rendering and continuous improvements around the clock.",
      "whatTheyDid": "The developer granted Claude Code full access to their computer to generate an entire animated musical.",
      "howItWent": "The project resulted in a musical with over 500,000 lines of code that continuously improves itself through constant rendering and coding.",
      "worthKnowing": "While this offers massive practical advantages, the developer warns about the significant security risks of giving an AI agent such extensive access to an entire system.",
      "promptTemplate": "Build a short animated musical about [topic], with music, characters, and animation generated by code. Start with a working first version of [one song and one scene], and continue to improve it in rounds by writing better visualizations, more songs, and cleaner code. Save to git after each round."
    }
  },
  {
    "id": "sett-opp-nattlig-github-sikkerhetskopiering",
    "title": "Sett opp nattlige GitHub-sikkerhetskopier med bare én setning",
    "description": "Bruk Hermes Agent til å automatisk ta sikkerhetskopi av hele prosjektmappen din til et privat GitHub-repositorium ved hjelp av en enkel kommando i naturlig språk.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "MindStudio",
    "sourceDate": "mai 2026",
    "sourceUrl": "https://www.mindstudio.ai/blog/hermes-agent-cron-jobs-plain-english-github-backup",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren ga en enkel instruksjon til Hermes via Telegram om å utføre nattlige oppdateringer til GitHub.",
    "howItWent": "Hermes identifiserte de nødvendige ferdighetene (skills), opprettet en planlagt jobb (cron job) og utførte sikkerhetskopieringen hver natt uten ytterligere inngripen.",
    "worthKnowing": "Dette er en enkel måte å sikre at alt arbeid (minne, ferdigheter og konfigurasjon) blir tatt vare på, selv om man skulle miste tilgangen til den opprinnelige serveren.",
    "promptTemplate": "Hver natt klokken 00:00 sentral tid, push endringer til dette GitHub-repositoriet: [repo URL].",
    "trending": false,
    "en": {
      "title": "Set up nightly GitHub backups with just one sentence",
      "description": "Use Hermes Agent to automatically back up your entire project folder to a private GitHub repository using a simple natural language command.",
      "whatTheyDid": "The user gave a simple instruction to Hermes via Telegram to perform nightly updates to GitHub.",
      "howItWent": "Hermes identified the necessary skills, created a cron job, and performed the backup every night without any further intervention.",
      "worthKnowing": "This is an easy way to ensure all work, including memory, skills, and configuration, is preserved even if you lose access to the original server.",
      "promptTemplate": "Every night at [00:00] central time, push changes to this GitHub repository: [repo URL]."
    }
  },
  {
    "id": "claude-code-chrome-extension-ceo",
    "title": "La Claude Code fungere som «administrerende direktør» for en Chrome-utvidelse",
    "description": "En utvikler har satt Claude Code til å styre et prosjekt for en Chrome-utvidelse. Hver natt sjekker agenten dashboardet, kommentarfelt og Reddit, jobber med produktet, og skriver en rapport som utvikleren må godkjenne før publisering.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://www.reddit.com/r/ClaudeAI/comments/1wvh6iy/i_gave_claude_code_the_ceo_job_for_my_free_chrome",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Ved å gi Claude Code rollen som «CEO» for en Chrome-utvidelse, automatiserte utvikleren markedsundersøkelser og produktutvikling. Agenten overvåker Reddit og Chrome Web Store-dashboardet for tilbakemeldinger.",
    "howItWent": "I løpet av den første uken klarte agenten å gjennomføre en omdøping og rulle ut en ny versjon som besto 122 automatiserte tester. Resultatene er fortsatt små (14 installasjoner), men konseptet fungerer.",
    "worthKnowing": "Dette viser hvordan man kan bruke agentiske arbeidsflyter til å sirkle rundt hele livssyklusen til et produkt, fra markedsanalyse til deploy, med menneskelig godkjenning som siste steg.",
    "promptTemplate": "Opptre som CEO for mitt prosjekt [prosjektnavn], en gratis [type verktøy], i den kommende uken. Se på nåværende status i [mappe eller repo] og foreslå tre prioriteringer for uken med begrunnelser. Deretter bygger du den første av disse i koden og skriver en kort oppdatering på hva som ble endret. Alt som er offentlig, som et innlegg, en utgivelse eller en omdøping, krever min godkjenning først, så vis meg utkastet og vent.",
    "en": {
      "title": "Let Claude Code act as the CEO of a Chrome extension",
      "description": "A developer uses Claude Code to manage a Chrome extension project. Every night, the AI agent monitors dashboards, comments, and Reddit to work on the product and write reports for human approval.",
      "whatTheyDid": "By assigning Claude Code the role of CEO for a Chrome extension, a developer automated market research and product development. The AI agent monitors Reddit and the Chrome Web Store dashboard for user feedback.",
      "howItWent": "In the first week, the AI agent completed a rebranding and rolled out a new version that passed 122 automated tests. While the results are still small with 14 installations, the concept works.",
      "worthKnowing": "This demonstrates how agentic workflows can manage an entire product lifecycle, from market analysis to deployment, with a human providing the final approval.",
      "promptTemplate": "Act as the CEO for my project [project name], a free [type of tool], for the coming week. Review the current status in [folder or repo] and suggest three priorities for the week with justifications. Then, build the first of these in the code and write a short update on what was changed. Anything public, such as a post, a release, or a rebranding, requires my approval first, so show me the draft and wait."
    }
  },
  {
    "id": "perplexity-comet-browser-agent",
    "title": "Perplexity Comet: En nettleser som aktivt utfører oppgaver for deg",
    "description": "Perplexity har lansert Comet, en AI-drevet nettleser som ikke bare foreslår ting, men aktivt kan ta over skjermen, bevege musen, skrive og klikke for å løse oppgaver direkte i nettleseren.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "Substack",
    "sourceDate": "juli 2025",
    "sourceUrl": "https://fullstackeducator.substack.com/p/canvas-meet-comet-the-browser-that",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utdanningsforsker testet Perplexity Comet, en nettleser som integrerer en AI-assistent direkte i selve nettleseropplevelsen. Assistenten kan interagere med nettsider på samme måte som et menneske.",
    "howItWent": "Comet klarte å løse Wordle på fire forsøk og kunne skrive algebra-oppgaver i Canvas. Den slet imidlertid med mer komplekse oppgaver som Connections og produserte visuelt rotete lysbilder i Canva.",
    "worthKnowing": "Comet representerer et skifte fra chatbot-basert AI til en «agentisk nettleser» som kan operere i det faktiske brukergrensesnittet til nettsider.",
    "promptTemplate": "Åpne [Wordle eller en annen puslespill-URL] og løs dagens oppgave. Fortell meg hvert forsøk og hvorfor du valgte det. Stopp når oppgaven er løst eller du går tom for forsøk, og oppsummer hvordan det gikk. Ikke logg inn, send inn noe eller endre noen kontoinnstillinger uten å vise meg det først og vente på min tillatelse.",
    "trending": false,
    "en": {
      "title": "Perplexity Comet: A browser that actively performs tasks for you",
      "description": "Perplexity has launched Comet, an AI-powered browser that goes beyond suggestions. It can take control of your screen, move the mouse, type, and click to complete tasks directly in the browser.",
      "whatTheyDid": "An education researcher tested Perplexity Comet, a browser that integrates an AI assistant directly into the browsing experience. The assistant can interact with websites just like a human would.",
      "howItWent": "Comet successfully solved Wordle in four attempts and was able to write algebra problems in Canvas. However, it struggled with more complex tasks like Connections and produced visually messy slides in Canva.",
      "worthKnowing": "Comet represents a shift from chatbot-based AI to an 'agentic browser' that can operate within the actual user interfaces of websites.",
      "promptTemplate": "Open [Wordle or another puzzle URL] and solve today's task. Tell me every attempt and why you chose it. Stop when the task is solved or you run out of attempts, and summarize how it went. Do not log in, submit anything, or change any account settings without showing me first and waiting for my permission."
    }
  },
  {
    "id": "slack-support-agent-doozy",
    "title": "Doozy: Slack-agenten som tar supportspørsmål av hendene til utviklerne",
    "description": "Et selskap bygde sin egen Slack-agent, Doozy, som support-ansatte kan tagge i en tråd når de trenger svar fra databasen eller betalingsløsningen — i stedet for å vente på en utvikler. 13 ansatte bruker den hver dag.",
    "agents": [
      "egen-agent"
    ],
    "category": "salg-markedsforing",
    "source": "Hacker News",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50166597",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Hos selskapet Spur var support-teamet underbemannet og måtte stadig vente på at en utvikler tok seg tid til å kjøre et databasesøk eller avgjøre om noe faktisk var en feil. Løsningen ble en egen agent, Doozy: man tagger den i en Slack-tråd med en oppgave, og den henter svar fra database, betalingsløsningen Stripe, GitHub, Linear, analyseverktøyet PostHog eller andre tilkoblede systemer, før den legger resultatet og eventuelle filer rett inn i tråden.",
    "howItWent": "Doozy brukes nå av 13 personer hver dag hos Spur, og det er i hovedsak support- og kundeansvarlige som bruker den mest — ikke utviklerne den egentlig var tenkt for. Hver oppgave kjøres isolert i en fersk sandkasse der agenten selv ikke har tilgang til noen innloggingsdetaljer; alle kall til database og eksterne tjenester går via en egen sluse utenfor sandkassen, som legger på riktige nøkler kun for den konkrete forespørselen.",
    "worthKnowing": "Sikkerhetsmodellen gjør at agenten ikke kan lekke en nøkkel den aldri har hatt tilgang til — skulle noen lure den med en skjult instruks i en tråd eller fil, kan den i verste fall misbruke verktøyene sine, men ikke stjele tilgang til systemene. Verktøy som kan slette eller endre data er avskrudd som standard og må aktiveres manuelt av en systemeier, og hver handling agenten gjør utenfor sandkassen logges i et revisjonsspor som ikke kan endres etterpå.",
    "promptTemplate": "Sett opp en egen agent som støtteteamet kan tagge i en Slack-tråd med en kundesak. Gi agenten skrivebeskyttet tilgang til database, betalingsløsning og saksverktøy, og be den slå opp det den finner og skrive et kort svar med lenker til kildene — uten selv å endre eller slette noe. Krev at destruktive handlinger står avskrudd til en systemeier aktiverer dem manuelt, og at alt agenten gjør utenfor egen sandkasse logges i et revisjonsspor.",
    "en": {
      "title": "Doozy: The Slack AI agent taking support queries off developers' plates",
      "description": "A company built Doozy, a custom Slack AI agent that support staff can tag in threads to fetch data from databases or payment systems without waiting for a developer. 13 employees use it every day.",
      "whatTheyDid": "At the company Spur, the support team was understaffed and constantly had to wait for a developer to run database queries or confirm if a bug was real. The solution was a custom AI agent called 'Doozy'. Users tag the agent in a Slack thread with a task, and it retrieves information from the database, the Stripe payment solution, GitHub, Linear, the PostHog analytics tool, or other connected systems. It then posts the results and any relevant files directly into the thread.",
      "howItWent": "Doozy is now used daily by 13 people at Spur. Interestingly, it is primarily used by support and customer success staff rather than the developers it was originally intended for. Every task runs in an isolated sandbox where the AI agent has no access to login credentials. All calls to the database and external services pass through a separate gateway outside the sandbox, which applies the necessary keys only for that specific request.",
      "worthKnowing": "The security model ensures the AI agent cannot leak a key it never had access to. Even if someone tries to trick it with hidden instructions in a thread or file, the agent might misuse its tools but cannot steal system access. Tools that can delete or modify data are turned off by default and must be manually activated by a system owner. Additionally, every action the agent performs outside the sandbox is recorded in an unchangeable audit log.",
      "promptTemplate": "Set up a custom AI agent that the support team can tag in a Slack thread with a customer case. Give the AI agent read-only access to the database, payment solution, and ticketing tools. Instruct it to look up the requested information and write a short response including links to the sources, without changing or deleting anything itself. Require that destructive actions remain disabled until a system owner manually activates them, and ensure that everything the agent does outside its own sandbox is logged in an audit trail."
    }
  },
  {
    "id": "digital-tvilling-whatsapp-openclaw",
    "title": "Digital tvilling på WhatsApp: slik droppet en utvikler tre andre abonnementer med OpenClaw",
    "description": "En utvikler satte opp agent-plattformen OpenClaw på en server til rundt 5 dollar måneden og styrer nå kalender, e-post, vanesporing og lydnotater via WhatsApp — og kuttet dermed Notion, Todoist og en egen vaneapp.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "Medium",
    "sourceDate": "februar 2026",
    "sourceUrl": "https://medium.com/@srechakra/sda-f079871369ae",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Forfatteren satte opp agent-plattformen OpenClaw på en liten VPS-server til rundt 5 dollar i måneden, med en Docker-container og tilgang kun via en lukket SSH-tunnel i stedet for å eksponere agentens styringsgrensesnitt mot åpent internett. Gjennom WhatsApp, appen vedkommende uansett brukte mest, styres nå Google-kalenderen og Gmail, mens lydnotater tas opp på farten og fylles automatisk inn som gjøremål, og egne notater synkroniseres hver natt til et privat GitHub-repo.",
    "howItWent": "Tre betalte tjenester — Notion, Todoist og en egen vaneapp — ble sagt opp og erstattet med vanlige markdown-filer som agenten selv leser og skriver i. Forfatteren fikk også sitt eget telefonnummer til agenten via et billig eSIM-abonnement, slik at den kan ringe og booke ting på egne vegne, blant annet avtaler og reservasjoner, helt uten at forfatteren selv måtte løfte en finger.",
    "worthKnowing": "Et par praktiske fallgruver trakk ned inntrykket: agenten nullstilte sine egne WhatsApp-innstillinger ved omstart, så forfatteren måtte bygge en egen overvåkingsfunksjon som fanger opp og retter dette automatisk. Forfatteren er også tydelig på sikkerheten rundt oppsettet — styringsgrensesnittet må aldri eksponeres åpent mot internett, og tilgangsnøkkelen bør roteres regelmessig i stedet for å ligge fast lagret i konfigurasjonen.",
    "promptTemplate": "Sett opp en agent-plattform som OpenClaw på en liten VPS, bundet til localhost med en SSH-tunnel inn, og koble den til WhatsApp eller Telegram som ditt faste meldingspunkt. Gi den tilgang til kalender og e-post, be den loggføre faste vaner i en tekstfil i et eget Git-repo, og la den transkribere lydnotater til gjøremål. Be om en enkel vaktfunksjon som fanger opp om kanal-innstillingene nullstilles ved omstart, og krev at agenten alltid spør før den sender noe til andre enn deg selv.",
    "en": {
      "title": "A WhatsApp digital twin: how a developer replaced three subscriptions with OpenClaw",
      "description": "By hosting the OpenClaw AI agent platform on a $5 server, a developer now manages their calendar, email, habits, and voice notes through WhatsApp.",
      "whatTheyDid": "The author deployed the OpenClaw AI agent platform on a small VPS for about $5 per month using a Docker container. To keep it secure, they used a closed SSH tunnel instead of exposing the control interface to the open internet. Using WhatsApp as the primary interface, the developer now controls Google Calendar and Gmail. Voice notes taken on the go are automatically converted into tasks, and personal notes are synchronized to a private GitHub repository every night.",
      "howItWent": "The setup allowed the developer to cancel three paid subscriptions: Notion, Todoist, and a habit-tracking app. These were replaced by simple markdown files that the AI agent reads and writes. The developer also gave the AI agent its own phone number via a cheap eSIM. This allows the agent to make calls and handle bookings or reservations autonomously without any manual input.",
      "worthKnowing": "There were a few technical hurdles. The AI agent would reset its own WhatsApp settings upon restarting, so the developer had to build a custom monitoring function to detect and fix this automatically. Security is a major priority in this setup. The control interface must never be exposed to the internet, and access keys should be rotated regularly rather than being stored permanently in the configuration.",
      "promptTemplate": "Set up an AI agent platform like OpenClaw on a small VPS, bound to localhost with an incoming SSH tunnel, and connect it to WhatsApp or Telegram as your primary messaging interface. Grant it access to your calendar and email. Instruct it to log daily habits in a text file within a dedicated Git repository and to transcribe voice notes into actionable tasks. Include a simple monitoring function to detect if channel settings are reset upon restart, and require the AI agent to always ask for permission before sending messages to anyone other than yourself."
    },
    "trending": false
  },
  {
    "id": "epostrydding-med-openclaw",
    "title": "En uke med OpenClaw: slik ryddet agenten en innboks med 2000 e-poster",
    "description": "En utvikler testet KI-agent-plattformen OpenClaw i en uke på egen bekostning, og lot agenten rydde en gammel innboks med rundt 2000 e-poster — med 847 nyhetsbrev å sortere gjennom.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "DEV Community (dev.to)",
    "sourceDate": "februar 2026",
    "sourceUrl": "https://dev.to/likhit/i-spent-47-testing-openclaw-for-a-week-heres-whats-actually-happening-4j2b",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-21",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler testet agent-plattformen OpenClaw i en uke, med egne penger, og delte resultatene åpent i en artikkel. Én av testene gikk ut på å koble OpenClaw til en engangs-Gmail-konto med rundt 2000 e-poster samlet opp over et halvt år, og be agenten om å melde seg av alle nyhetsbrev og reklame-e-poster, men la transaksjonsmeldinger og personlig korrespondanse være urørt.",
    "howItWent": "Agenten gikk gjennom hele innboksen i løpet av rundt 20 minutter. Av 847 nyhetsbrev-e-poster meldte den seg av 203 lister og sorterte resten i riktige kategorier. Utvikleren tok en stikkprøve av rundt 50 av e-postene etterpå og fant en treffsikkerhet på omtrent 90 prosent. Noen få legitime e-poster fra en kunde som bruker et markedsføringsverktøy, ble feilaktig behandlet som reklame, men utvikleren beskrev resultatet samlet som imponerende. Selve jobben kostet rundt 8 dollar i API-bruk, med Claude Sonnet 3.5 som underliggende modell.",
    "worthKnowing": "Testen ble kjørt med en engangs-Gmail-konto, ikke en ekte, personlig konto — utvikleren brukte et eget, isolert testoppsett uten tilgang til ekte kontoer eller sitt vanlige nettverk, nettopp for å prøve ut agenten trygt. Prisen varierer mye med hvilken modell man velger: enkle oppgaver som e-postsortering går fint med billigere modeller, mens tyngre research-oppgaver med skjermbilder og nettlesing (en annen oppgave i samme test kostet rundt 22 dollar) blir dyrere, fordi hvert skjermbilde agenten tar utløser et eget API-kall til en synsmodell.",
    "promptTemplate": "Koble [KI-agent-plattform] til en test-e-postkonto og be den: «Meld meg av alle nyhetsbrev og reklame-e-poster, men behold transaksjonsmeldinger (ordrebekreftelser, fakturaer, kvitteringer) og personlig korrespondanse urørt.» Be den rapportere hvor mange e-poster den gikk gjennom og hvor mange den faktisk meldte seg av, og stikk-kontroller selv et utvalg i etterkant før du er sikker på at ingenting viktig ble borte.",
    "trending": false,
    "en": {
      "title": "A week with OpenClaw: how an AI agent cleared an inbox of 2,000 emails",
      "description": "A developer spent a week testing the OpenClaw AI agent platform at their own expense. The goal was to clean out an old inbox containing 2,000 emails, including 847 newsletters.",
      "whatTheyDid": "A developer tested the OpenClaw AI agent platform for one week using their own funds and shared the results in an article. In one test, they connected OpenClaw to a disposable Gmail account containing roughly 2,000 emails collected over six months. The developer instructed the AI agent to unsubscribe from all newsletters and promotional emails while leaving transaction messages and personal correspondence untouched.",
      "howItWent": "The AI agent processed the entire inbox in about 20 minutes. Out of 847 newsletter emails, it unsubscribed from 203 lists and sorted the rest into the correct categories. The developer performed a spot check on about 50 emails and found an accuracy rate of approximately 90 %. A few legitimate emails from a customer using a marketing tool were mistakenly treated as spam, but the developer described the overall result as impressive. The task cost about 8 dollars in API usage, using Claude Sonnet 3.5 as the underlying model.",
      "worthKnowing": "The test used a disposable Gmail account rather than a real personal account. The developer used an isolated test setup without access to real accounts or their usual network to test the AI agent safely. Costs vary significantly depending on the chosen model. Simple tasks like email sorting work well with cheaper models. However, heavier research tasks involving screenshots and web browsing (another task in this test cost about 22 dollars) are more expensive because every screenshot the AI agent takes triggers a separate API call to a vision model.",
      "promptTemplate": "Connect [AI agent platform] to a test email account and ask it: \"Unsubscribe me from all newsletters and promotional emails, but leave transaction messages (order confirmations, invoices, receipts) and personal correspondence untouched.\" Ask it to report how many emails it processed and how many it actually unsubscribed from. Perform your own spot check on a selection afterward to ensure nothing important was lost."
    }
  },
  {
    "id": "ki-agent-gammel-nokia-telefon",
    "title": "Utvikler bygde en KI-agent inn i en gammel Nokia-knappetelefon",
    "description": "En utvikler reverse-engineerte fastvaren i en Nokia 110 4G-knappetelefon og bygde om kalkulator-appen til en KI-chat som styres fra talltastaturet — og som kan svare på SIM-spørsmål, sjekke batteriet, slå på lommelykten og mer.",
    "agents": [
      "codex",
      "egen-agent"
    ],
    "category": "sikkerhet-vitenskap",
    "source": "Hacker News",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://news.ycombinator.com/item?id=50006114",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-21",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Utvikleren tok en enkel Nokia 110 4G-knappetelefon og reverse-engineerte fastvaren for å få inn egen programvare. Den innebygde kalkulator-appen ble bygget om til en chat-app som styres fra talltastaturet. Appen sender meldingene videre til DeepSeeks chat-API, som kan kalle verktøy på selve telefonen: svare på spørsmål basert på informasjon lagret på SIM-kortet, vise batteriprosent, slå lommelykten av og på, starte et telefonanrop og sette en alarm. Deler av koden ble skrevet med hjelp fra kodeassistenten Codex, og alt ble testet direkte på selve telefonen.",
    "howItWent": "Den største utfordringen var at telefonen bare har 48 MB minne, langt mindre enn det en vanlig KI-agent krever. Løsningen ble en forenklet, skreddersydd agent med mindre kodestørrelse, komprimerte data og gjenbrukte minnebuffere for å få alt til å passe. I dag er det en fungerende prototype: koden lastes inn i telefonens minne fra en datamaskin, og etter det kan telefonen kjøre fritt på mobildata uten kabel. Prosjektet ble lagt ut som et «Show HN»-innlegg på Hacker News og fikk positive tilbakemeldinger, blant annet på videodemonstrasjonen.",
    "worthKnowing": "Dette er fortsatt et prototype-prosjekt, ikke et ferdig produkt: koden må lastes inn på nytt fra datamaskinen hver gang telefonen starter på nytt eller mister strøm, siden det ikke finnes noen permanent installasjon ennå. Utvikleren har heller ikke publisert all kildekoden offentlig, siden deler av prosjektet inneholder informasjon vedkommende ikke vil dele.",
    "en": {
      "title": "Developer built an AI agent into an old Nokia feature phone",
      "description": "By reverse-engineering the firmware of a Nokia 110 4G, a developer transformed the calculator app into an AI chat interface controlled via the keypad.",
      "whatTheyDid": "The developer took a basic Nokia 110 4G and reverse-engineered its firmware to run custom software. They rebuilt the built-in calculator app into a chat application that uses the numeric keypad for input. The app sends messages to DeepSeek's chat API, which can then trigger specific tools on the phone. This allows the AI agent to answer questions using information from the SIM card, show the battery percentage, toggle the flashlight, start phone calls, and set alarms. Parts of the code were written using the Codex coding assistant, and everything was tested directly on the hardware.",
      "howItWent": "The main obstacle was the phone's limited 48 MB of memory, which is much less than what a typical AI agent requires. To solve this, the developer created a streamlined, custom AI agent with a smaller code footprint, compressed data, and reused memory buffers. It currently works as a prototype where the code is loaded into the phone's memory from a computer. Once loaded, the phone runs independently using mobile data without a cable. The project was shared as a \"Show HN\" post on Hacker News and received positive feedback, especially regarding the video demonstration.",
      "worthKnowing": "This is a prototype rather than a finished product. Because there is no permanent installation yet, the code must be reloaded from a computer every time the phone restarts or loses power. The developer has not released all of the source code publicly because some parts of the project contain information they prefer not to share."
    }
  },
  {
    "id": "sjekk-motorlampe-obd2",
    "title": "La en agent bestille en OBD2-skanner og diagnostisere motorlampen",
    "description": "Da motorlampen i bilen lyste, ba en bruker sin OpenClaw-agent om å løse det. Agenten bestilte en OBD2-skanner fra Amazon, leste av feilkoden og fant ut at det var en sensorfeil.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "X",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker kjørte og la merke til at motorlampen i bilen tente. I stedet for å kjøre rett til et verksted, ba vedkommende sin OpenClaw-agent («claw») om å ta seg av problemet. Agenten bestilte en OBD2-skanner (et lite apparat som kobles til bilens diagnoseport og leser ut feilkoder) fra Amazon.",
    "howItWent": "Da skanneren kom, leste agenten av resultatene og fant at det var en sensorfeil — ikke noe alvorlig. Lampen ble nullstilt, og brukeren beskrev det selv som et problem løst uten verkstedbesøk, som sparte både tid og penger.",
    "worthKnowing": "En OBD2-skanner kan bare lese av koden, ikke fysisk fikse en feil — hvis sensoren faktisk er defekt og ikke bare løst kontakt, kommer lampen gjerne tilbake. Dette er likevel en god første sjekk før man bruker tid og penger på et verkstedbesøk for noe som kan være en enkel nullstilling.",
    "promptTemplate": "Motorlampen i bilen min lyser. Hjelp meg å bestille en OBD2-skanner som er kompatibel med [bilmerke/modell/årsmodell] fra en nettbutikk. Når den kommer, forklar meg hvordan jeg kobler den til og leser av feilkoden, og si hva koden faktisk betyr og om jeg bør kjøre til verksted eller om det er trygt å nullstille selv.",
    "trending": true,
    "en": {
      "title": "Using an AI agent to order an OBD2 scanner and diagnose a check engine light",
      "description": "When a car's check engine light came on, a user tasked their OpenClaw AI agent with the problem. The agent ordered an OBD2 scanner from Amazon, read the error code, and identified a sensor fault.",
      "whatTheyDid": "A user noticed their car's check engine light had turned on. Instead of driving straight to a mechanic, they asked their OpenClaw AI agent, named \"claw,\" to handle it. The AI agent ordered an OBD2 scanner from Amazon. This is a small device that plugs into a car's diagnostic port to read error codes.",
      "howItWent": "Once the scanner arrived, the AI agent read the results and discovered a sensor fault rather than a major issue. The light was reset, and the user noted that the problem was solved without a trip to the mechanic, saving both time and money.",
      "worthKnowing": "An OBD2 scanner can only read codes and cannot physically repair a fault. If a sensor is actually broken and not just a loose connection, the light will likely return. However, this is a great first step before spending time and money at a workshop on something that might be a simple reset.",
      "promptTemplate": "My car's check engine light is on. Help me order an OBD2 scanner that is compatible with [car make/model/year] from an online store. Once it arrives, explain how I connect it and read the error code. Tell me what the code actually means and whether I should drive to a mechanic or if it is safe to reset it myself."
    }
  },
  {
    "id": "padel-booking-agent",
    "title": "La en KI-agent snakke med kundene, men ikke bestemme bookingen",
    "description": "En padelklubb tok bookinger manuelt over WhatsApp. Klubben bygde i stedet en n8n-basert KI-agent som fører selve samtalen med kunden, mens en egen, fast arbeidsflyt tar seg av den faktiske bestillingslogikken og konfliktkontrollen mellom to baner.",
    "agents": [
      "n8n"
    ],
    "category": "reise-bestilling",
    "source": "Reddit",
    "sourceDate": "juli 2026",
    "sourceUrl": "",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker som driver en padelklubb med to baner, bygde først en n8n-arbeidsflyt som håndterte selve bestillingene og sjekket for dobbeltbookinger mellom banekalenderne. I neste runde la de til en KI-agent som samtalepartner: i stedet for at kunden fylte ut et bookingskjema, kunne kunden nå chatte naturlig med agenten, som samlet inn navn, ønsket bane og tidspunkt gjennom en vanlig samtale.",
    "howItWent": "Det avgjørende skillet brukeren selv trakk opp var å holde «samtalen» og «logikken» separate: KI-agenten har bare ansvar for å forstå kunden og samle inn riktige detaljer, mens den ferdige, deterministiske n8n-arbeidsflyten (som allerede fungerte før agenten kom inn) fortsatt gjør selve bookingen og konfliktsjekken. Innlegget om dette fikk 34 poeng og 15 kommentarer på r/n8n.",
    "worthKnowing": "Forfatteren påpeker selv at dette var vanskeligere enn det hørtes ut som: å få en KI-agent til å samle inn strukturerte data presist gjennom fri samtale krever mer finjustering enn et vanlig skjema. Ifølge forfatteren ble en tidlig, mer KI-tung versjon droppet fordi den hallusinerte, og den endelige løsningen brukte GPT-4o mini og kostet rundt 1 dollar for omtrent 150 vellykkede testsamtaler. Rådet til andre som bygger lignende ting er å ikke la agenten ta beslutninger den ikke trenger å ta — la den faste logikken (kalender, konflikter, bekreftelser) forbli en vanlig, forutsigbar arbeidsflyt.",
    "promptTemplate": "Bygg en n8n-arbeidsflyt der en KI-agent fører en naturlig samtale med kunden for å samle inn [hva som skal bestilles, f.eks. bane/bord/time], og sender de innsamlede detaljene videre til en egen, fast arbeidsflyt som gjør selve bookingen og sjekker om [kalenderressurs] allerede er tatt. Agenten skal aldri bekrefte en bestilling selv — det skal kun den faste logikken gjøre.",
    "en": {
      "title": "Use an AI agent to chat with customers without handling the booking",
      "description": "A padel club replaced manual WhatsApp bookings with an n8n-based AI agent. The agent handles the conversation, while a separate workflow manages the actual booking logic and prevents double bookings.",
      "whatTheyDid": "The owner of a two-court padel club first built an n8n workflow to manage bookings and check for scheduling conflicts between the two courts. In the next phase, they added an AI agent to act as a conversation partner. Instead of filling out a rigid booking form, customers can now chat naturally with the AI agent to provide their name, preferred court, and time.",
      "howItWent": "The key to success was keeping the conversation and the logic separate. The AI agent is only responsible for understanding the customer and gathering the correct details. The actual booking and conflict checks are still handled by the original, deterministic n8n workflow. This approach earned 34 points and 15 comments on r/n8n.",
      "worthKnowing": "The author noted that this was harder than it sounds. Getting an AI agent to collect structured data accurately through free-form chat requires more fine-tuning than a standard form. An earlier version that relied too heavily on AI was scrapped because it hallucinated. The final solution uses GPT-4o mini and cost about 1 dollar for approximately 150 successful test conversations. The advice for others is to not let the AI agent make decisions it does not need to make. Keep the fixed logic for calendars, conflicts, and confirmations in a predictable workflow.",
      "promptTemplate": "Build an n8n workflow where an AI agent holds a natural conversation with a customer to collect [what is being booked, e.g., court/table/slot], and then passes those details to a separate, fixed workflow that performs the actual booking and checks if [calendar resource] is already occupied. The agent must never confirm a booking itself; only the fixed logic should do that."
    }
  },
  {
    "id": "fjern-telefonnummer-spam",
    "title": "Få en agent til å fjerne telefonnummeret ditt fra spam-lister",
    "description": "Etter at en bruker bygde en gratis Grok Bot-ferdighet som fjerner telefonnummer fra datameglere, anbefalte Elon Musk selv metoden offentlig på X.",
    "agents": [
      "grok-bot"
    ],
    "category": "hus-hverdag",
    "source": "X",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En X-bruker lot en Grok Bot-ferdighet søke gjennom nettsteder som samler og selger telefonnumre (\"people search\"-sider og datameglere), fylle ut skjemaene for å be om at nummeret fjernes, og bekrefte fjerningen når selskapene svarte med e-post. Ferdigheten, kalt Spam-Call Scrubber, ble delt fritt slik at andre kunne bruke samme oppskrift, og kan settes til å sjekke på nytt med jevne mellomrom.",
    "howItWent": "Elon Musk svarte brukeren direkte på X og oppfordret alle som er slitne av spam-telefoner og -meldinger til å be sin egen Grok Bot gjøre det samme. Musk sa samtidig at Grok Bot nå gir hver bot sin egen e-postadresse og kan oppdage forsøk på svindel-e-post — men selve oppryddingsferdigheten er laget av brukeren, ikke av xAI.",
    "worthKnowing": "Dette krever Grok Bot-appen, og at du er komfortabel med at en agent fyller ut skjemaer med navn/adresse på vegne av deg hos en rekke ukjente nettsteder. Skjemaene varierer fra selskap til selskap, så det er verdt å sjekke manuelt et par av dem etterpå for å se at fjerningen faktisk er gjennomført.",
    "promptTemplate": "Søk opp telefonnummeret mitt [ditt nummer] på de vanligste \"people search\"-sidene og datameglerne du finner. For hver side du finner nummeret på: fyll ut opt-out/fjern-meg-skjemaet med [navn/e-post], bekreft eventuelle e-poster som kommer tilbake, og før en liste over hvilke sider du har sendt krav til. Vis meg listen før du bekrefter noe permanent, og sjekk på nytt om [antall] uker om nummeret har dukket opp igjen.",
    "en": {
      "title": "Use an AI agent to remove your phone number from spam lists",
      "description": "After a user built a free Grok Bot skill to remove phone numbers from data brokers, Elon Musk publicly recommended the method on X.",
      "whatTheyDid": "An X user used a Grok Bot skill to scan websites that collect and sell phone numbers, such as people search sites and data brokers. The AI agent fills out the necessary forms to request number removal and confirms the requests once the companies reply via email. This skill, named Spam-Call Scrubber, was shared openly so others could use the same recipe, and it can be set to re-check periodically.",
      "howItWent": "Elon Musk replied directly to the user on X. He encouraged anyone tired of spam calls and texts to ask their own Grok Bot to do the same. Musk also noted that Grok Bot now provides each bot with its own email address and can detect phishing attempts. However, the cleanup skill itself was created by the user, not by xAI.",
      "worthKnowing": "This requires the Grok Bot app. You must be comfortable with an AI agent filling out forms containing your name and address on various unknown websites. Because forms vary between companies, it is worth checking a few of them manually afterward to ensure the removal was actually completed.",
      "promptTemplate": "Search for my phone number [your number] on the most common \"people search\" sites and data brokers you can find. For every site where you find the number: fill out the opt-out/remove-me form using [name/email], confirm any incoming emails, and maintain a list of the sites you have sent requests to. Show me the list before you confirm anything permanently, and check again in [number] weeks to see if the number has reappeared."
    },
    "trending": false
  },
  {
    "id": "ai-nyhetsbrev-podkast",
    "title": "Bygg en daglig podkast av egne AI-nyhetsbrev til morgenturen",
    "description": "En bruker var sliten av å lese over 30 AI-nyhetsbrev hver dag, og fikk Claude Cowork til å lage et nattlig opplegg som sammenfatter alt til en kort, lyttbar podkast-episode klar før morgenturen.",
    "agents": [
      "claude-cowork"
    ],
    "category": "innhold-kreativt",
    "source": "Substack",
    "sourceDate": "april 2026",
    "sourceUrl": "",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren abonnerte på over 30 AI-nyhetsbrev og brukte mer tid på å sortere e-postene enn å faktisk lære noe av dem. Han satte opp Claude Cowork til å hente nyhetsbrevene fra en egen Gmail-merkelapp hver natt, filtrere bort rene reklame-/støy-brev, og sette sammen det som var igjen til én sammenhengende lydbrief i stedet for en tekstoppsummering.",
    "howItWent": "Etter å ha testet flere tale-løsninger landet oppsettet på en lokal, gratis talemodell som kjører på egen Mac uten nettavhengighet. Lydbriefen blir rundt 8–10 minutter, legges ut som en podkast-episode klokken 05 hver morgen, og brukeren lytter til den på morgenturen. Selve byggingen tok rundt to timer i én arbeidssesjon.",
    "worthKnowing": "Oppsettet krever en datamaskin som faktisk er på 24/7 for å kjøre den nattlige jobben, og en del prøving og feiling med valg av taleløsning før resultatet ble naturlig å høre på — brukeren beskriver det første forsøket med macOS' innebygde opplesning som \"helt robotaktig og ulyttbart\". Verdt å vite før man forventer et perfekt resultat på første forsøk.",
    "promptTemplate": "Hver natt klokken [tidspunkt]: hent nye e-poster merket [navn på merkelapp/mappe for nyhetsbrev] fra innboksen min siden forrige kjøring. Filtrer bort rene reklame-/kampanjebrev. Lag en sammenhengende, samtaleaktig lydoppsummering (ikke en punktliste) av det som faktisk er nytt eller endret siden i går, maks [lengde] minutter. Spill den inn med en norsk tale-stemme, og legg den et sted jeg kan høre på uten å måtte åpne en app for å lese.",
    "trending": false,
    "en": {
      "title": "Turn your daily AI newsletters into a morning podcast",
      "description": "Tired of reading 30+ AI newsletters every day, one user used Claude Cowork to create a nightly system that summarizes everything into a short, listenable podcast episode.",
      "whatTheyDid": "The user was subscribed to over 30 AI newsletters and spent more time sorting through emails than actually learning. He set up Claude Cowork to collect newsletters from a specific Gmail label every night. The system filters out spam and promotional noise, then compiles the remaining content into a single, cohesive audio briefing instead of a text summary.",
      "howItWent": "After testing several voice solutions, the setup now uses a free, local speech model that runs on his own Mac without needing an internet connection. The audio briefing is about 8–10 minutes long and is released as a podcast episode at 05:00 every morning. The user listens to it during his morning walk. Building the entire system took about two hours in a single session.",
      "worthKnowing": "This setup requires a computer that stays on 24/7 to run the nightly job. It also took some trial and error to find a speech solution that sounded natural. The user described the first attempt using the built-in macOS text-to-speech as \"completely robotic and unlistenable.\" Don't expect a perfect result on your first try.",
      "promptTemplate": "Every night at [time]: fetch new emails marked with [name of label/folder for newsletters] from my inbox since the last run. Filter out pure advertising or promotional emails. Create a cohesive, conversational audio summary (not a bulleted list) of what is actually new or changed since yesterday, maximum [length] minutes. Record it with a Norwegian voice and save it somewhere I can listen to it without having to open an app to read."
    }
  },
  {
    "id": "handel-fire-modeller",
    "title": "La fire KI-modeller handle aksjer autonomt for 1000 kr hver",
    "description": "En bruker lot fire ulike KI-modeller kjøre egne porteføljer på 1000 kroner hver i ni uker, med en fast morgenrutine før markedet åpnet. ChatGPT endte best av de fire.",
    "agents": [
      "gemini",
      "chatgpt"
    ],
    "category": "penger-regninger",
    "source": "Reddit",
    "sourceDate": "mars 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 215,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren satte opp fire separate papirhandel-porteføljer — altså simulert handel uten ekte penger — på handelsplattformen Alpaca. Hver morgen før børsåpning fikk ChatGPT, Gemini, Claude og Perplexity (med Deep Research aktivert) nøyaktig samme prompt om markedet, og kunne bare svare BUY, SELL, HOLD eller CANCEL. Hele løpet kjørte automatisert i Python, og loggen over beslutninger ble delt offentlig uten at brukeren overstyrte noen avgjørelser.",
    "howItWent": "Etter ni uker lå ChatGPT klart best an med +21,1 %, hjulpet av noen heldige helsesektor-valg der én aksje doblet seg og en annen steg 52 %. Perplexity endte nesten i null med +1,1 %, mens Gemini (-6,6 %) og Claude (-11,5 %) gikk med tap. Brukeren presiserte at dette er papirpenger, og at ni uker er for kort tid til å konkludere med at én modell er best til aksjehandel.",
    "worthKnowing": "Det mest interessante funnet er kanskje ikke avkastningen, men adferden: ChatGPT satt helt stille i kontanter i nesten tre uker før den gjorde sin første handel. Et oppsett som dette kan altså ligge i ro lenge før det gjør noe — verdt å vite før man forventer daglig aktivitet.",
    "promptTemplate": "Hver børsdag før markedet åpner: gå gjennom en papirhandel-portefølje på [beløp] og foreslå kjøp/salg basert på [din strategi eller risikonivå], kun med simulerte penger. Loggfør hver beslutning med én setning som begrunnelse, pluss porteføljens verdi, i en løpende logg. Etter [antall] uker: oppsummer resultatet mot [en referanseindeks]. Ikke legg inn ekte ordre — vis meg alle foreslåtte handler for godkjenning først.",
    "en": {
      "title": "Four AI models trade stocks autonomously with 1,000 kr each",
      "description": "A user let four different AI models manage separate 1,000 kr portfolios for nine weeks using a fixed morning routine. ChatGPT emerged as the winner.",
      "whatTheyDid": "The user set up four separate paper trading portfolios, which is simulated trading without real money, on the Alpaca platform. Every morning before the market opened, ChatGPT, Gemini, Claude, and Perplexity (with Deep Research enabled) received the exact same prompt regarding the market. They were only allowed to respond with BUY, SELL, HOLD, or CANCEL. The entire process was automated using Python, and the decision log was shared publicly without the user overriding any choices.",
      "howItWent": "After nine weeks, ChatGPT performed the best with a return of +21.1 %. This was aided by lucky picks in the healthcare sector, where one stock doubled and another rose 52 %. Perplexity finished near zero with +1.1 %, while Gemini (-6.6 %) and Claude (-11.5 %) both saw losses. The user noted that this involved paper money and that nine weeks is too short a timeframe to conclude which model is truly best at stock trading.",
      "worthKnowing": "The most interesting finding might not be the returns, but the behavior. ChatGPT sat entirely in cash for almost three weeks before making its first trade. This means an AI agent setup like this can remain idle for long periods before taking action, which is important to know if you expect daily activity.",
      "promptTemplate": "Every trading day before the market opens: review a paper trading portfolio of [amount] and suggest buys/sells based on [your strategy or risk level], using only simulated money. Log each decision with a one sentence justification, plus the portfolio value, in a running log. After [number] weeks: summarize the result against [a benchmark index]. Do not place real orders, show me all suggested trades for approval first."
    }
  },
  {
    "id": "elleve-agenter-trading",
    "title": "Kjør et 11-agent-team som forbereder handler",
    "description": "En trader satte opp 11 agenter med hver sin oppgave og eget mandat-dokument, der et eget «rødt lag» må godkjenne en handel før den utføres.",
    "agents": [
      "grok-bot",
      "claude",
      "codex"
    ],
    "category": "penger-regninger",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 58,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En trader satte opp et team av 11 agenter, hver med sitt eget ansvarsområde og et eget mandatdokument som beskriver nøyaktig hva den har lov til å gjøre.",
    "howItWent": "Et eget «rødt lag» av agenter må vurdere og godkjenne forslaget før en reell handel utføres — et ekstra kontrollpunkt mot impulsive beslutninger, lagt inn som en fast del av arbeidsflyten.",
    "worthKnowing": "Oppsettet er bygget som forberedelse og kvalitetssikring før handel, ikke som en fullautomatisk handelsrobot — mennesket har fortsatt siste ord på hver handel.",
    "en": {
      "title": "Running an 11 AI agent team to prepare trades",
      "description": "A trader deployed 11 AI agents with specific tasks and individual mandate documents. A dedicated \"red team\" must approve every trade before it is executed.",
      "whatTheyDid": "A trader set up a team of 11 AI agents. Each agent has its own area of responsibility and a specific mandate document that defines exactly what it is permitted to do.",
      "howItWent": "A specialized \"red team\" of AI agents evaluates and approves every proposal before a real trade is made. This extra checkpoint was built into the workflow to prevent impulsive decisions.",
      "worthKnowing": "This setup is designed for preparation and quality assurance rather than acting as a fully automated trading robot. The human still has the final say on every trade."
    }
  },
  {
    "id": "ukrevde-penger",
    "title": "Finn ukrevde penger og start kravet",
    "description": "En agent fant over 1500 dollar i ukrevd tilgode på rundt fem minutter og hjalp til med papirarbeidet. Kravet ble sendt inn, men ikke utbetalt ennå.",
    "agents": [
      "meta-muse"
    ],
    "category": "penger-regninger",
    "source": "Nettsted",
    "sourceDate": "september 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 56,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En agent fikk i oppgave å søke gjennom offentlige registre for ukrevde midler knyttet til brukerens navn og tidligere adresser.",
    "howItWent": "På rundt fem minutter fant agenten over 1500 dollar i ukrevd tilgode, og fylte ut det nødvendige papirarbeidet for å starte kravet.",
    "worthKnowing": "Kravet var sendt inn, men ikke utbetalt da saken ble delt — denne typen prosess kan ta tid hos myndighetene selv etter at kravet er korrekt registrert.",
    "promptTemplate": "Søk i offentlige registre for ukrevde midler, forsikringsutbetalinger eller tilgodehavender knyttet til [navn] og tidligere adresser: [liste adresser]. Oppsummer hva du finner med kilde og beløp, og foreslå neste skritt for å kreve pengene — vis meg forslaget for godkjenning før noe sendes inn.",
    "trending": false,
    "en": {
      "title": "Finding unclaimed money and starting the claim",
      "description": "An AI agent located over 1,500 dollars in unclaimed funds in about five minutes and assisted with the paperwork. The claim has been submitted but is still awaiting payout.",
      "whatTheyDid": "The user tasked an AI agent with searching public records for unclaimed money linked to their name and previous addresses.",
      "howItWent": "In roughly five minutes, the AI agent found more than 1,500 dollars in unclaimed funds and completed the necessary paperwork to initiate the claim.",
      "worthKnowing": "The claim was submitted, but the funds had not been paid out when the story was shared. These processes can take time with government agencies even after a claim is correctly filed.",
      "promptTemplate": "Search public records for unclaimed money, insurance payouts, or credits linked to [name] and previous addresses: [list addresses]. Summarize your findings including the source and the amount. Suggest the next steps to claim the money, and show me the proposal for approval before anything is submitted."
    }
  },
  {
    "id": "investeringsanalyse",
    "title": "Lag investeringsanalyse fra sanntids markedsdata",
    "description": "En personlig formuesrådgiver bygget i et kode-agent-verktøy, som mater inn sanntids markedsdata, makroindikatorer og nyheter til en løpende investeringsanalyse.",
    "agents": [
      "claude-code"
    ],
    "category": "penger-regninger",
    "source": "Reddit",
    "sourceDate": "april 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 39,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker bygget en personlig formuesrådgiver i et kode-agent-verktøy, som automatisk henter inn sanntids markedsdata, makroøkonomiske indikatorer og nyhetsstrømmer.",
    "howItWent": "Agenten holder en løpende investeringsanalyse oppdatert basert på de innhentede dataene, i stedet for at brukeren må samle informasjonen manuelt fra flere kilder selv.",
    "worthKnowing": "Dette er et analyseverktøy, ikke en automatisk handelsbot — det er fortsatt brukeren som tar de faktiske investeringsbeslutningene basert på analysen.",
    "en": {
      "title": "Create investment analysis from real-time market data",
      "description": "A personal wealth advisor built with a code AI agent that feeds real-time market data, macro indicators, and news into a continuous investment analysis.",
      "whatTheyDid": "A user built a personal wealth advisor using a code AI agent tool. This agent automatically pulls in real-time market data, macroeconomic indicators, and live news feeds.",
      "howItWent": "The AI agent keeps a continuous investment analysis updated based on the gathered data. This saves the user from having to manually collect information from multiple sources.",
      "worthKnowing": "This is an analysis tool rather than an automated trading bot. The user still makes all the actual investment decisions based on the analysis provided."
    }
  },
  {
    "id": "memecoin-kontroll",
    "title": "Kjør natt-til-natt kryptosjekker og varsler",
    "description": "En agent kjørte en firemiomimnutters krypto-sjekk over 3000 ganger over natten på tvers av flere sider, skrev rapporter og sendte varsler ved treff.",
    "agents": [
      "grok-bot"
    ],
    "category": "penger-regninger",
    "source": "X",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 24,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En agent ble satt til å kjøre en kryptosjekk hvert fjerde minutt gjennom natten, på tvers av flere nettsider samtidig.",
    "howItWent": "Sjekken ble gjennomført over 3000 ganger i løpet av natten, og agenten skrev rapporter og sendte varsler når den fant noe relevant.",
    "worthKnowing": "Høyfrekvent overvåking som dette krever stabil tilgang over lang tid — verdt å dobbeltsjekke at varslene faktisk når frem før man stoler fullt på oppsettet.",
    "en": {
      "title": "Run overnight crypto checks and alerts",
      "description": "An AI agent performed a crypto check over 3,000 times throughout the night across multiple sites, generating reports and sending alerts when it found matches.",
      "whatTheyDid": "An AI agent was set up to run a crypto check every four minutes during the night, monitoring several websites simultaneously.",
      "howItWent": "The process completed over 3,000 checks overnight. The AI agent wrote reports and sent out alerts whenever it found relevant information.",
      "worthKnowing": "High-frequency monitoring like this requires stable access over long periods. It is worth double-checking that your alerts are actually being delivered before you fully rely on the setup."
    }
  },
  {
    "id": "billigere-forsikring",
    "title": "Finn billigere bilforsikring",
    "description": "En gründer fikk en agent til å finne bilforsikring som var flere tusen kroner billigere per år enn den opprinnelige avtalen.",
    "agents": [
      "meta-muse"
    ],
    "category": "penger-regninger",
    "source": "Nettsted",
    "sourceDate": "2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 16,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En gründer ba en agent om å sammenligne bilforsikringstilbud og finne et billigere alternativ enn den eksisterende avtalen.",
    "howItWent": "Agenten fant en forsikring som var flere tusen kroner billigere per år, med dekning som ble vurdert som tilstrekkelig.",
    "worthKnowing": "Det er verdt å dobbeltsjekke at dekningsvilkårene faktisk er sammenlignbare før man bytter — lavere pris kan noen ganger bety lavere dekning.",
    "en": {
      "title": "Find cheaper car insurance",
      "description": "An entrepreneur used an AI agent to locate car insurance that saved several thousand kroner per year compared to their original policy.",
      "whatTheyDid": "An entrepreneur asked an AI agent to compare different car insurance offers and find a cheaper alternative to their current agreement.",
      "howItWent": "The AI agent found a policy that was several thousand kroner cheaper per year while maintaining what was considered sufficient coverage.",
      "worthKnowing": "It is worth double-checking that the coverage terms are actually comparable before switching. A lower price can sometimes mean lower coverage."
    }
  },
  {
    "id": "avbestill-abonnement",
    "title": "Si opp og få refundert abonnement ved å lese e-post og ringe",
    "description": "En agent leste e-post på tvers av to kontoer, logget inn i systemer, ringte leverandører og sendte e-poster — og fikk sagt opp og refundert to abonnement på rundt ti minutter.",
    "agents": [
      "grok-bot"
    ],
    "category": "penger-regninger",
    "source": "Substack",
    "sourceDate": "2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 12,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En agent fikk tilgang til e-post på tvers av to kontoer, logget seg inn i de aktuelle systemene, ringte leverandørene direkte og sendte oppfølgings-e-poster.",
    "howItWent": "På rundt ti minutter fikk agenten sagt opp og refundert to abonnement, uten at brukeren måtte gjøre noe av arbeidet selv.",
    "worthKnowing": "Å gi en agent tilgang til å ringe leverandører og håndtere kontoer krever en viss grad av tillit og tilgangsstyring — vurder nøye hvilke kontoer du faktisk gir fra deg kontrollen over.",
    "en": {
      "title": "Cancel subscriptions and get refunds by reading emails and making calls",
      "description": "An AI agent monitored two email accounts, logged into systems, called providers, and sent emails to cancel two subscriptions and secure refunds in about ten minutes.",
      "whatTheyDid": "The AI agent accessed two different email accounts, logged into the relevant systems, called the providers directly, and sent follow-up emails.",
      "howItWent": "In approximately ten minutes, the AI agent successfully canceled and secured refunds for two subscriptions without the user having to perform any of the work.",
      "worthKnowing": "Giving an AI agent the ability to call providers and manage accounts requires a high level of trust and access management. Carefully consider which accounts you are actually handing over control of."
    }
  },
  {
    "id": "refusjon-fly",
    "title": "Krev refusjon for forsinket eller kansellert fly",
    "description": "En agent samler fakta om flyturen, undersøker reglene og skriver utkast til refusjonskravet etter en forsinkelse eller kansellering.",
    "agents": [
      "claude"
    ],
    "category": "reise-bestilling",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 6,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En agent samlet inn fakta om flyturen — forsinkelse, årsak, billettype — og undersøkte hvilke refusjonsregler som faktisk gjaldt.",
    "howItWent": "Agenten skrev et utkast til refusjonskrav basert på det den fant, klart til gjennomgang og innsending.",
    "worthKnowing": "Reglene for flyrefusjon varierer mye mellom selskap og land — det er verdt å lese gjennom utkastet selv før det sendes, siden regelverket er komplekst.",
    "promptTemplate": "Flyturen min med [flyselskap] fra [sted] til [sted] den [dato] ble [forsinket/kansellert]. Finn gjeldende refusjons- og kompensasjonsregler for dette selskapet og denne ruten, og skriv et utkast til klage/refusjonskrav basert på fakta jeg gir deg. Vis meg utkastet for gjennomlesning før noe sendes.",
    "trending": false,
    "en": {
      "title": "Claim a refund for delayed or cancelled flights",
      "description": "An AI agent gathers flight details, researches relevant regulations, and drafts a formal refund claim following a delay or cancellation.",
      "whatTheyDid": "The AI agent collected specific flight information, such as the delay duration, the cause, and the ticket type, then investigated the exact refund rules that applied to the situation.",
      "howItWent": "The AI agent produced a draft refund claim based on its research, leaving it ready for a final review and submission.",
      "worthKnowing": "Flight refund rules vary significantly between airlines and countries. Because these regulations are complex, you should always read through the draft yourself before sending it.",
      "promptTemplate": "My flight with [airline] from [origin] to [destination] on [date] was [delayed/cancelled]. Find the current refund and compensation rules for this airline and this route, and write a draft complaint/refund claim based on the facts I provide. Show me the draft for review before anything is sent."
    }
  },
  {
    "id": "overvak-restaurantbord",
    "title": "Overvåk og bestill et vanskelig restaurantbord",
    "description": "En bruker lot en reiseagent passe på en ledig plass hos en populær restaurant og bestille bord til to, og fikk så tekstmelding med bekreftelse på tidspunktet.",
    "agents": [
      "egen-agent"
    ],
    "category": "reise-bestilling",
    "source": "X",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 1,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker satte en reiseagent til å overvåke en populær restaurant for en ledig bordplass til to personer.",
    "howItWent": "Så snart en plass ble ledig, bestilte agenten bordet automatisk og sendte en tekstmelding til brukeren med bekreftelse på tidspunktet.",
    "worthKnowing": "Denne typen automatisk overvåking fungerer best for populære steder med høy etterspørsel, der manuell sjekking ville krevd stadig tilbakevending til samme side.",
    "trending": false,
    "en": {
      "title": "Monitor and book a hard-to-get restaurant table",
      "description": "A user set a travel AI agent to watch for openings at a popular restaurant. The agent booked a table for two and sent a text message confirmation.",
      "whatTheyDid": "A user tasked a travel AI agent with monitoring a popular restaurant for an available table for two people.",
      "howItWent": "As soon as a spot opened up, the AI agent automatically booked the table and sent a text message to the user confirming the time.",
      "worthKnowing": "This type of automated monitoring works best for high-demand venues where checking manually would require constantly refreshing the same website."
    }
  },
  {
    "id": "overvak-bord-priser",
    "title": "Bestill bord og overvåk åpninger eller prisfall",
    "description": "En reiseagent bestiller bord og fortsetter å overvåke utsolgte åpninger eller prisfall på reisebestillinger, i stedet for bare å liste opp alternativer.",
    "agents": [
      "egen-agent"
    ],
    "category": "reise-bestilling",
    "source": "X",
    "sourceDate": "oktober 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En reiseagent ble satt opp til ikke bare å bestille et bord, men også å fortsette å overvåke om det dukket opp ledige åpninger eller prisfall på reisebestillinger etterpå.",
    "howItWent": "Agenten fortsatte overvåkingen i bakgrunnen etter at den første bestillingen var gjort, uten videre instruks fra brukeren.",
    "worthKnowing": "Forskjellen fra en vanlig bestillingstjeneste er at agenten ikke stopper etter første treff — den blir ved oppgaven over tid.",
    "en": {
      "title": "Book tables and monitor for new openings or price drops",
      "description": "An AI agent books reservations and keeps monitoring for sold-out slots or price decreases on travel bookings.",
      "whatTheyDid": "A travel AI agent was configured to do more than just book a table. It was set up to continuously monitor for any new availability or price drops on travel bookings after the initial task was completed.",
      "howItWent": "The AI agent continued its monitoring in the background after the first booking was made, requiring no further instructions from the user.",
      "worthKnowing": "The difference between this and a standard booking service is that the AI agent does not stop after the first result. It stays on the task over time."
    },
    "trending": false
  },
  {
    "id": "flytt-ferdigheter",
    "title": "Flytt ferdigheter fra én agentplattform til en annen",
    "description": "En bruker flyttet egne lagrede ferdigheter til en annen agentplattform, som så sa den overtok ansvaret ved å kombinere sky- og lokal-maskin-arbeid.",
    "agents": [
      "grok-bot",
      "openclaw"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "september 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker flyttet sine egne lagrede agent-ferdigheter fra én plattform til en annen.",
    "howItWent": "Den nye plattformen tok over ansvaret for oppgavene ved å kombinere arbeid i skyen med arbeid på den lokale maskinen.",
    "worthKnowing": "Å kunne flytte ferdigheter mellom plattformer reduserer avhengigheten av én enkelt leverandør — verdt å vurdere når man bygger opp egne agent-oppsett.",
    "trending": false,
    "en": {
      "title": "Moving AI agent skills from one platform to another",
      "description": "A user migrated their saved skills to a new AI agent platform. The new platform then took over by combining cloud-based tasks with local machine operations.",
      "whatTheyDid": "A user moved their personal library of saved AI agent skills from one platform to a different one.",
      "howItWent": "The new platform successfully took over the tasks by integrating cloud workflows with local machine work.",
      "worthKnowing": "Being able to move skills between platforms reduces vendor lock-in. This is an important factor to consider when building your own AI agent setups."
    }
  },
  {
    "id": "selg-brukte-ting",
    "title": "Selg ting du ikke bruker lenger med hjelp av en agent",
    "description": "En bruker testet en agent-modus for å håndtere et nettsalg over cirka ti dager, inkludert meldingshåndtering og prisjustering, med lite manuelt arbeid.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "shopping-errend",
    "source": "Reddit",
    "sourceDate": "januar 2025",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker testet en agent-modus for å håndtere salg av egne, ubrukte eiendeler på nett over omtrent ti dager.",
    "howItWent": "Agenten tok seg av meldingshåndtering med interesserte kjøpere og justerte prisen underveis, med lite behov for manuell oppfølging fra brukeren.",
    "worthKnowing": "Selv med automatisert prisjustering er det verdt å sette tydelige grenser for hvor lavt agenten har lov til å gå i pris, før man slipper den løs på et salg.",
    "en": {
      "title": "Sell your unwanted items using an AI agent",
      "description": "A user tested an AI agent mode to manage an online sale over ten days, handling messages and price adjustments with minimal effort.",
      "whatTheyDid": "A user tested an AI agent mode to manage the online sale of their unused belongings over a period of approximately ten days.",
      "howItWent": "The AI agent managed communications with interested buyers and adjusted the price during the process. This required very little manual follow-up from the user.",
      "worthKnowing": "Even with automated price adjustments, it is important to set clear limits on how low the AI agent is allowed to drop the price before letting it manage a sale."
    },
    "trending": false
  },
  {
    "id": "finn-salgsmuligheter",
    "title": "Finn kunder for webdesign-tjenester med salgsagenter",
    "description": "Flere agenter ble satt opp for å selge webtjenester, blant annet en som søker i kart-tjenester etter bedrifter, sjekker om de har nettside og rangerer dem etter prioritet.",
    "agents": [
      "chatgpt"
    ],
    "category": "salg-markedsforing",
    "source": "Reddit",
    "sourceDate": "mars 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Flere agenter ble satt opp for å finne potensielle kunder for webdesign-tjenester, blant annet én som søker gjennom kart-tjenester etter lokale bedrifter.",
    "howItWent": "Agenten sjekket om hver bedrift hadde en eksisterende nettside, og rangerte dem etter prioritet basert på det den fant.",
    "worthKnowing": "Denne typen agent-drevet leadgenerering fungerer best som en første sortering — det er fortsatt verdt å gjøre en menneskelig kvalitetssjekk før man tar kontakt med listen.",
    "en": {
      "title": "Finding web design clients with sales AI agents",
      "description": "A multi-agent system was built to sell web services. One agent searches map services for businesses, checks for existing websites, and ranks them by priority.",
      "whatTheyDid": "Multiple AI agents were set up to find potential customers for web design services. One specific agent searches through map services to locate local businesses.",
      "howItWent": "The agent checked whether each business had an existing website and then ranked them based on priority according to its findings.",
      "worthKnowing": "This type of AI agent driven lead generation works best as an initial filter. It is still worth performing a manual quality check before contacting anyone on the list."
    }
  },
  {
    "id": "bygg-selskapsstruktur",
    "title": "Bygg en selskapsstruktur med kode-agenter",
    "description": "En bruker brukte kode-agenter til å sette opp et selskap, blant annet en markedsføringsagent som tar seg av merkeidentitet og fargepaletter.",
    "agents": [
      "claude-code"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "november 2025",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker brukte kode-agenter til å sette opp strukturen for et nytt selskap, inkludert en egen markedsføringsagent.",
    "howItWent": "Markedsføringsagenten tok seg av merkeidentitet og fargepaletter som en del av oppsettet.",
    "worthKnowing": "Å la en agent definere merkeidentitet tidlig kan spare tid, men det er verdt å ha et menneske til å godkjenne det visuelle før det blir stående offentlig.",
    "en": {
      "title": "Building a company structure with coding AI agents",
      "description": "A user employed coding AI agents to set up a new company, including a marketing AI agent to handle brand identity and color palettes.",
      "whatTheyDid": "A user utilized coding AI agents to establish the organizational structure for a new business. This setup included a dedicated marketing AI agent.",
      "howItWent": "As part of the setup process, the marketing AI agent managed the brand identity and defined the color palettes.",
      "worthKnowing": "Having an AI agent define your brand identity early on can save significant time. However, you should always have a human review and approve all visual elements before they are published publicly."
    }
  },
  {
    "id": "datamaskin-bruk-repo",
    "title": "Pek en datamaskin-styrt bot mot et hvilket som helst kodelager",
    "description": "En kommentator peker på at en agent kan styre en datamaskin og nettleser og bli bedt om å jobbe med et hvilket som helst gitt kodelager, i motsetning til skyagenter bundet til ett bestemt repo.",
    "agents": [
      "grok-bot"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "september 2026",
    "sourceUrl": "",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En kommentator pekte på en praktisk forskjell mellom agenttyper: en agent som styrer en hel datamaskin og nettleser, kan rett og slett bli pekt mot et hvilket som helst kodelager.",
    "howItWent": "Dette står i kontrast til skybaserte kode-agenter som ofte er bundet til ett bestemt, forhåndskonfigurert repo.",
    "worthKnowing": "Fleksibiliteten til en datamaskin-styrt agent har en kostnad i hastighet og presisjon sammenlignet med en spesialisert kode-agent — valget bør styres av oppgaven, ikke av hva som er mest fleksibelt på papiret.",
    "trending": false,
    "en": {
      "title": "Point a computer-controlled bot at any code repository",
      "description": "A commentator notes that an AI agent capable of controlling a computer and browser can work on any given repository, unlike cloud agents tied to a single repo.",
      "whatTheyDid": "A commentator highlighted a practical difference between types of agents. An AI agent that controls an entire computer and browser can simply be pointed toward any code repository.",
      "howItWent": "This differs from cloud-based code agents, which are often restricted to one specific, pre-configured repository.",
      "worthKnowing": "The flexibility of a computer-controlled AI agent comes at the cost of speed and precision compared to a specialized code agent. You should choose based on the specific task rather than just picking what looks most flexible on paper."
    }
  },
  {
    "id": "cowork-hva-folk-bruker",
    "title": "Slik bruker folk Claude Cowork: mest rutinearbeid rundt selve jobben",
    "description": "Anthropic har gått gjennom 1,2 millioner økter fra mai 2026. Størst er forretningsprosesser og drift (33,4 %), for eksempel å samle spredte oppdateringer i én rapport, lage sjekklister og avstemme regneark. Deretter kommer innholdsproduksjon (16,4 %), som utkast til presentasjoner og tilbud, og research (6,4 %).",
    "agents": [
      "claude-cowork"
    ],
    "category": "jobb-drift",
    "source": "Anthropic (offisiell blogg)",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://claude.com/blog/how-people-are-using-claude-cowork",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "How people use Claude Cowork: mostly routine work tasks",
      "description": "Anthropic analyzed 1,200,000 sessions from May 2026. The biggest use case is business processes and operations (33.4 %), such as consolidating updates into reports, creating checklists, and reconciling spreadsheets."
    }
  },
  {
    "id": "claude-code-visualisering",
    "title": "Lag grafer og visualiseringer uten å kunne programmere",
    "description": "Dataforskere hos Anthropic bygde interaktive visualiseringer av resultater fra en KI-modell ved å beskrive det de ville ha i én enkelt instruks. De hadde ikke selv kunnskap om TypeScript, som verktøyet skrev koden i.",
    "agents": [
      "claude-code"
    ],
    "category": "programvare-devops",
    "source": "Anthropic (offisiell blogg)",
    "sourceDate": "juli 2025",
    "sourceUrl": "https://claude.com/blog/how-anthropic-teams-use-claude-code",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "Create graphs and visualizations without programming skills",
      "description": "Data scientists at Anthropic built interactive visualizations of AI model results using a single instruction. They did not have any prior knowledge of TypeScript, the language used to write the code."
    }
  },
  {
    "id": "claude-code-annonsevarianter",
    "title": "La to hjelpeagenter lage hundrevis av annonsevarianter",
    "description": "Markedsteamet hos Anthropic satte opp en arbeidsflyt med to hjelpeagenter. Den leser en fil med hundrevis av annonser, peker ut de som presterer dårlig og skriver nye varianter som holder seg innenfor tegngrensene.",
    "agents": [
      "claude-code"
    ],
    "category": "salg-markedsforing",
    "source": "Anthropic (offisiell blogg)",
    "sourceDate": "juli 2025",
    "sourceUrl": "https://claude.com/blog/how-anthropic-teams-use-claude-code",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Let two AI agents create hundreds of ad variations",
      "description": "Anthropic's marketing team built a workflow using two AI agents. The system reviews files containing hundreds of ads, identifies low-performing ones, and writes new versions that stay within character limits."
    }
  },
  {
    "id": "chatgpt-restaurantbord",
    "title": "Finn ledige restaurantbord direkte i ChatGPT",
    "description": "ChatGPT kan finne restauranter og ledige tider ut fra sted, dato, klokkeslett, antall gjester og ønsker. Tilgjengelighet kan hentes fra OpenTable, Resy eller Yelp. Tjenesten kan ikke lagre, endre eller avbestille bestillinger du allerede har, og er ikke tilgjengelig på alle abonnementstyper.",
    "agents": [
      "chatgpt"
    ],
    "category": "reise-bestilling",
    "source": "OpenAI (hjelpesenter)",
    "sourceDate": "",
    "sourceUrl": "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "Find available restaurant tables directly in ChatGPT",
      "description": "ChatGPT can find restaurants and open time slots based on location, date, time, guest count, and preferences. Availability is retrieved from OpenTable, Resy, or Yelp. This service cannot save, modify, or cancel existing reservations and is not available on all subscription types."
    }
  },
  {
    "id": "chatgpt-hverdagsbruk",
    "title": "Hva folk faktisk bruker ChatGPT til: praktiske råd, informasjon og skriving",
    "description": "OpenAI har analysert 1,5 millioner samtaler. Omtrent tre av fire dreier seg om praktisk veiledning, informasjonssøk eller skriving. Rundt halvparten av meldingene er spørsmål der folk ber om råd, og rundt 40 % er oppgaver der ChatGPT skal gjøre noe, som å skrive en tekst eller lage en plan.",
    "agents": [
      "chatgpt"
    ],
    "category": "forskning-kunnskap",
    "source": "OpenAI (forskning)",
    "sourceDate": "",
    "sourceUrl": "https://openai.com/index/how-people-are-using-chatgpt/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "What people actually use ChatGPT for: practical advice, information, and writing",
      "description": "OpenAI analyzed 1,500,000 conversations. About three out of four involve practical guidance, information retrieval, or writing tasks."
    }
  },
  {
    "id": "chatgpt-agent-reise",
    "title": "La ChatGPT agent planlegge og booke en reise",
    "description": "Ved lanseringen viste OpenAI at agenten kan planlegge og booke reiser og middagsselskap. Den åpner nettsider, filtrerer resultater og ber deg logge inn selv når det trengs. Lanseringsinnlegget er merket som utdatert, så sjekk hva som gjelder nå.",
    "agents": [
      "chatgpt-agent"
    ],
    "category": "reise-bestilling",
    "trending": false,
    "source": "OpenAI (lanseringsinnlegg)",
    "sourceDate": "2025",
    "sourceUrl": "https://openai.com/index/introducing-chatgpt-agent/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Let a ChatGPT AI agent plan and book your next trip",
      "description": "At launch, OpenAI demonstrated how the AI agent can organize travel and dinner reservations. It navigates websites, filters through results, and asks you to log in when necessary. Please note that the launch post is marked as outdated, so check for current updates."
    }
  },
  {
    "id": "codex-nettleserspill",
    "title": "Gjør en spillidé om til et ferdig nettleserspill",
    "description": "Codex kan ta et kort spillkonsept, lage en plan og bygge et nettleserspill, og deretter teste det i en ekte nettleser. OpenAI beskriver dette som et eksempel på bruk utenfor vanlig programvareutvikling.",
    "agents": [
      "codex"
    ],
    "category": "spill-simulering",
    "source": "OpenAI (Codex-dokumentasjon)",
    "sourceDate": "",
    "sourceUrl": "https://developers.openai.com/codex/use-cases/browser-games/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "Turn a game idea into a finished browser game",
      "description": "Codex can take a brief game concept, create a plan, build a browser game, and then test it in a real browser. OpenAI describes this as an example of use outside of traditional software development."
    }
  },
  {
    "id": "gemini-husarbeid",
    "title": "Fire husholdningstips med Gemini: kjøleskap, bilder, kvitteringer og kjøp",
    "description": "Google viser hvordan Gemini kan foreslå ukemeny ut fra det du har i kjøleskapet, hjelpe deg å feilsøke små reparasjoner ut fra bilder, hente ut opplysninger fra månedens kvitteringer og sammenligne store kjøp.",
    "agents": [
      "gemini"
    ],
    "category": "hus-hverdag",
    "trending": false,
    "source": "Google (offisiell blogg)",
    "sourceDate": "",
    "sourceUrl": "https://blog.google/innovation-and-ai/products/gemini-app/household-chores-tips/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Four household tips with Gemini: fridge, photos, receipts, and shopping",
      "description": "Google demonstrates how Gemini can suggest weekly menus based on your fridge contents, help troubleshoot small repairs using photos, extract data from monthly receipts, and compare major purchases."
    }
  },
  {
    "id": "gemini-agent-hverdag",
    "title": "La Gemini sortere e-post, sende morgenoppsummering og bestille bord",
    "description": "Gemini Agent og Gemini Spark kan sortere e-post og skrive svarutkast, sende en oppsummering av dagen foran deg og reservere restaurantbord. Handlinger som sender meldinger, kjøper noe eller sender inn skjemaer krever at du bekrefter først. Spark krever abonnement og aldersgrense 18 år.",
    "agents": [
      "gemini"
    ],
    "category": "hus-hverdag",
    "source": "Google (hjelpesenter)",
    "sourceDate": "",
    "sourceUrl": "https://support.google.com/gemini/answer/16596215",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "Use Gemini to sort emails, send morning summaries, and book tables",
      "description": "The Gemini AI agent and Gemini Spark can organize your inbox, draft replies, provide daily summaries, and make restaurant reservations. Actions involving messaging, purchases, or form submissions require your manual confirmation. Spark requires a subscription and is limited to users aged 18 or older."
    }
  },
  {
    "id": "manus-japan-reise",
    "title": "Få reiseplan og egen reisehåndbok til Japan",
    "description": "Manus viser selv et eksempel der agenten samler reiseinformasjon og lager en personlig reiseplan og en skreddersydd reisehåndbok for en tur til Japan.",
    "agents": [
      "manus"
    ],
    "category": "reise-bestilling",
    "source": "Manus (egen nettside)",
    "sourceDate": "",
    "sourceUrl": "https://manus.im/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Get a travel plan and custom guidebook for Japan",
      "description": "Manus shows an example of its own, where the AI agent gathers travel information and builds a personal itinerary and a tailored guidebook for a trip to Japan."
    },
    "trending": false
  },
  {
    "id": "manus-cv-nettside",
    "title": "Gjør CV-en om til en personlig nettside",
    "description": "Et eksempel som brukere har delt på Manus sin nettside: en bruker lot agenten gjøre CV-en om til en responsiv, personlig nettside.",
    "agents": [
      "manus"
    ],
    "category": "innhold-kreativt",
    "source": "Manus (brukereksempel)",
    "sourceDate": "",
    "sourceUrl": "https://manus.im/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Turn your CV into a personal website",
      "description": "A user shared this example on Manus's website. They used an AI agent to transform their CV into a responsive, personal website."
    },
    "trending": false
  },
  {
    "id": "meta-ai-dagsbrief",
    "title": "Meta AI planlegger, kobler seg til e-post og kalender og lager presentasjoner",
    "description": "Med Muse Spark 1.1 kan Meta AI legge planer, koble seg til e-post- og kalenderapper, lage presentasjoner og ta seg av oppgaver for deg. Meta nevner blant annet en daglig oppsummering som eksempel.",
    "agents": [
      "meta-muse"
    ],
    "category": "hus-hverdag",
    "source": "Meta (nyhetssak)",
    "sourceDate": "juli 2026",
    "sourceUrl": "https://about.fb.com/news/2026/07/meta-ai-muse-spark-doesnt-just-think-it-acts/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Meta AI plans, connects to email and calendar, and creates presentations",
      "description": "Using Muse Spark 1.1, Meta AI can create plans, connect to email and calendar apps, build presentations, and handle tasks for you. Meta highlights a daily summary as one example of its capabilities."
    }
  },
  {
    "id": "grok-bot-booking",
    "title": "Grok Bot for større oppgaver: bestille kaffe eller booke middag",
    "description": "xAI beskriver Grok Bot som løsningen for oppgaver som består av flere steg, som å bestille kaffe eller booke middag, mens enklere koblinger tar seg av ting som å sjekke kalenderen. Eksempelet gjelder Tesla-førere som styrer det med stemmen.",
    "agents": [
      "grok-bot"
    ],
    "category": "reise-bestilling",
    "source": "xAI (nyhetssak)",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://x.ai/news/grok-voice-3",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": true,
    "en": {
      "title": "Grok Bot for complex tasks like ordering coffee or booking dinner",
      "description": "xAI describes Grok Bot as a solution for multi-step tasks, such as ordering coffee or making dinner reservations. This differs from simpler integrations that handle basic tasks like checking a calendar, with Tesla drivers able to control it using voice commands."
    }
  },
  {
    "id": "n8n-epost-godkjenning",
    "title": "Svar på e-post med KI, men godkjenn hvert svar på Telegram først",
    "description": "En mal for n8n sjekker innboksen, avgjør hvilke e-poster som trenger svar og skriver utkast. Du får en forhåndsvisning på Telegram, og ingenting sendes før du godkjenner. Ubehandlede godkjenninger utløper automatisk etter fem minutter.",
    "agents": [
      "n8n"
    ],
    "category": "jobb-drift",
    "source": "n8n (fellesskapsmal)",
    "sourceDate": "",
    "sourceUrl": "https://n8n.io/workflows/6026-automate-email-responses-with-openai-and-telegram-approval-for-gmail/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Reply to emails with AI, but approve every response via Telegram first",
      "description": "An n8n template monitors your inbox to identify emails needing replies and drafts responses. You receive a preview on Telegram, and nothing is sent until you give your approval. Pending requests expire automatically after five minutes."
    },
    "trending": false
  },
  {
    "id": "n8n-personlig-assistent",
    "title": "Personlig assistent på Telegram med tale: e-post, kalender og oppgaver",
    "description": "En n8n-mal lar deg sende tekst eller talemeldinger til en Telegram-bot. En KI-agent kan oppsummere uleste e-poster, sjekke kalenderavtaler og styre oppgavelisten din i Google Tasks.",
    "agents": [
      "n8n"
    ],
    "category": "hus-hverdag",
    "source": "n8n (fellesskapsmal)",
    "sourceDate": "",
    "sourceUrl": "https://n8n.io/workflows/8237-personal-life-manager-with-telegram-google-services-and-voice-enabled-ai/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "trending": false,
    "en": {
      "title": "Personal Telegram assistant with voice: email, calendar, and tasks",
      "description": "Use an n8n template to send text or voice notes to a Telegram bot. An AI agent can summarize unread emails, check calendar appointments, and manage your Google Tasks list."
    }
  },
  {
    "id": "openclaw-hverdag",
    "title": "OpenClaw: daglige oppsummeringer, research, påminnelser og nettleserstyring",
    "description": "I OpenClaws egen dokumentasjon nevnes personlige oppsummeringer, research og utkast, påminnelser og automatisering av nettleseren. En oppgave du sender fra mobilen kjører på en server, og svaret kommer tilbake i chatten.",
    "agents": [
      "openclaw"
    ],
    "category": "hus-hverdag",
    "source": "OpenClaw (dokumentasjon)",
    "sourceDate": "",
    "sourceUrl": "https://docs.openclaw.ai/help/faq/what-is-openclaw",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "OpenClaw: daily summaries, research, reminders, and browser control",
      "description": "OpenClaw handles personal summaries, research, drafts, reminders, and browser automation. Tasks sent from a mobile device run on a server, with the results sent back via chat."
    },
    "trending": false
  },
  {
    "id": "egen-agent-telegram",
    "title": "Bygg din egen personlige agent på Telegram",
    "description": "En utvidbar n8n-mal gir deg en personlig agent på Telegram med tilgang til Gmail, kalender, Drive og nettsøk. Den har samtalehukommelse i en database, kan svare med talemelding og kan sende saker videre til et menneske.",
    "agents": [
      "egen-agent",
      "n8n"
    ],
    "category": "jobb-drift",
    "source": "n8n (fellesskapsmal)",
    "sourceDate": "",
    "sourceUrl": "https://n8n.io/workflows/14008-openclaw-clone-expandable-personal-telegram-ai-agent-template/",
    "sourceChecked": false,
    "isNew": false,
    "dateAdded": "2026-10-15",
    "votes": 0,
    "curatedFrom": "",
    "whatTheyDid": "",
    "howItWent": "",
    "worthKnowing": "",
    "en": {
      "title": "Build your own personal AI agent on Telegram",
      "description": "An expandable n8n template provides a personal AI agent on Telegram with access to Gmail, Calendar, Drive, and web search. It features database-backed conversational memory, voice message responses, and a human handoff capability."
    }
  },
  {
    "id": "extract-rfq-boq-requirements-into-excel",
    "title": "Extract RFQ og BOQ-krav til Excel",
    "description": "En bruker bruker Cowork for å lese RFQ-er og BOQ-er med vedlegg og trekker ut kravene til en Excel-fil; en annen brukte det til å rydde i mapper.",
    "agents": [
      "claude-cowork"
    ],
    "category": "automatisering",
    "source": "agentusecases.ai",
    "sourceDate": "oktober 2026",
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren brukte Cowork til å lese gjennom komplekse RFQ- og BOQ-dokumenter og automatisk trekke ut viktige krav til et Excel-ark.",
    "howItWent": "Prosessen sparte brukeren for mye manuelt arbeid med å lete gjennom PDF-vedlegg.",
    "worthKnowing": "Cowork er svært effektiv for dokument-analyse med mange vedlegg.",
    "trending": false,
    "en": {
      "title": "Extract RFQ and BOQ requirements into Excel",
      "description": "One user uses Cowork to read RFQs and BOQs with attachments to extract requirements into Excel, while another uses it to organize folders.",
      "whatTheyDid": "The user utilized Cowork to review complex RFQ and BOQ documents and automatically extract key requirements into an Excel spreadsheet.",
      "howItWent": "This process saved the user a significant amount of manual work that would have been spent searching through PDF attachments.",
      "worthKnowing": "Cowork is highly efficient for document analysis involving many attachments."
    }
  },
  {
    "id": "build-nes-harness-agent-play-games",
    "title": "Bygg en NES-harness slik at en agent kan spille spill",
    "description": "En kommentator bygger en NES-harness der en agent leser emulators tilstand; det var vanskelig å oppdage dialogbokser og menyer, så de planlegger en per-frame state recorder.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En utvikler bygger et rammeverk (harness) som lar en agent se hva som skjer i en NES-emulator i sanntid.",
    "howItWent": "Det viste seg å være utfordrende å få agenten til å forstå GUI-elementer som menyer, så de må implementere en mer detaljert tilstandsopptaker.",
    "worthKnowing": "Dette åpner for å trene agenter i visuelle miljøer som krever rask respons og forståelse av UI.",
    "trending": false,
    "en": {
      "title": "Building an NES harness for an AI agent to play games",
      "description": "A commentator builds an NES harness that lets an AI agent read emulator states. After struggling to detect menus and dialog boxes, they are planning a per-frame state recorder.",
      "whatTheyDid": "A developer is building a framework, or harness, that allows an AI agent to see exactly what is happening inside an NES emulator in real time.",
      "howItWent": "Getting the AI agent to understand GUI elements like menus proved difficult. To fix this, they need to implement a more detailed state recorder.",
      "worthKnowing": "This approach makes it possible to train AI agents in visual environments that require fast responses and a deep understanding of user interfaces."
    }
  },
  {
    "id": "run-scheduled-competitor-briefs-meeting-indexing",
    "title": "Kjør planlagte konkurrent-briefs og indeksering av møter",
    "description": "Brukere kjører OpenClaw cron-jobber som surfer konkurrent-sider for en morgenbrief, skanner GitHub Trends, oppdaterer minnefiler nattlig og indekserer opptak av møter og forelesninger.",
    "agents": [
      "openclaw"
    ],
    "category": "jobb-drift",
    "source": "OpenClaw",
    "sourceDate": "oktober 2026",
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker har automatisert hele informasjonsflyten ved å bruke cron-jobber som kjører OpenClaw-agenter nattlig.",
    "howItWent": "Dette gir brukeren en ferdig oppsummert brief hver morgen, inkludert innsikt fra konkurrenter og GitHub Trends.",
    "worthKnowing": "Kombinasjonen av nettlesing og lokal minne-oppdatering gjør dette til en kraftig personlig assistent.",
    "trending": false,
    "en": {
      "title": "Scheduled competitor briefs and meeting indexing",
      "description": "Users run OpenClaw cron jobs to browse competitor sites for morning briefs, scan GitHub Trends, update memory files nightly, and index recordings of meetings and lectures.",
      "whatTheyDid": "One user automated their entire information workflow by using cron jobs to run OpenClaw AI agents overnight.",
      "howItWent": "This provides the user with a fully summarized brief every morning, including insights from competitors and GitHub Trends.",
      "worthKnowing": "The combination of web browsing and local memory updates makes this a powerful personal assistant."
    }
  },
  {
    "id": "monitor-weather-overseas-events-email-family",
    "title": "Overvåk vær og hendelser i utlandet og send e-post til familien",
    "description": "En bruker kjører en OpenClaw-bot som overvåker hendelser i utlandet og varsler om ekstremvær og sender e-post til familiemedlemmer når det trengs, inkludert påminnelser om gaver til partneren.",
    "agents": [
      "openclaw"
    ],
    "category": "personlig-assistans",
    "source": "OpenClaw",
    "sourceDate": "oktober 2026",
    "isNew": false,
    "trending": false,
    "dateAdded": "2026-10-25",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En OpenClaw-agent overvåker eksterne hendelser (som vær og globale nyheter) og varsler familien via e-post.",
    "howItWent": "Systemet fungerer som en ekstra «sikkerhetsvakt» som holder familien oppdatert på ting som betyr noe.",
    "worthKnowing": "Dette viser hvordan agenter kan kobles til både sanntidsdata og personlig kommunikasjon.",
    "en": {
      "title": "Monitor international weather and events to email your family",
      "description": "A user runs an OpenClaw AI agent that tracks global news and extreme weather. It sends email alerts to family members and even includes gift reminders for a partner.",
      "whatTheyDid": "An OpenClaw AI agent monitors external events, such as weather patterns and global news, to keep a family updated via email.",
      "howItWent": "The system acts as an extra layer of security that keeps the family informed about important developments.",
      "worthKnowing": "This demonstrates how AI agents can be connected to both real-time data and personal communication channels."
    }
  },
  {
    "id": "organize-gmail-inbox-messages",
    "title": "Organiser meldinger i Gmail-innboksen",
    "description": "Brukeren prøvde å bruke Cowork for å organisere Gmail; det fungerte delvis på ca. 100 e-poster før det oppstod tilkoblingsproblemer, og jobben ble dårlig utført.",
    "agents": [
      "claude-cowork"
    ],
    "category": "automatisering",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker forsøkte å automatisere rydding i en stor Gmail-innboks ved hjelp av Cowork.",
    "howItWent": "Jobben ble avbrutt midtveis på grunn av nettverksproblemer, noe som minner oss på at store batch-jobber krever stabil tilkobling.",
    "worthKnowing": "Ved organisering av e-post er det viktig med kontrollmekanismer slik at agenten ikke flytter ting feil ved feil.",
    "trending": false,
    "en": {
      "title": "Organizing messages in a Gmail inbox",
      "description": "A user attempted to use Cowork to organize their Gmail. The process worked for about 100 emails before connection issues caused the task to fail.",
      "whatTheyDid": "A user tried to automate the cleanup of a large Gmail inbox using Cowork.",
      "howItWent": "The task was interrupted halfway through due to network problems. This serves as a reminder that large batch jobs require a stable connection.",
      "worthKnowing": "When using an AI agent to organize emails, it is important to have control mechanisms in place so the agent does not move items incorrectly if an error occurs."
    }
  },
  {
    "id": "turn-a-website-into-a-mobile-app",
    "title": "Gjør nettsiden din om til en mobilapp",
    "description": "Bruk Replit Agent 4 til å forvandle en eksisterende nettside til en mobilapp med design, forhåndsvisning og klargjøring for App Store.",
    "agents": [
      "egen-agent"
    ],
    "category": "programvare-devops",
    "source": "Reddit",
    "sourceDate": "mars 2026",
    "sourceUrl": "https://www.reddit.com/r/replit/comments/1s5wf1u/replit_agent",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren startet på Replit ved å velge oppgaven med å lage en app fra en eksisterende nettside. Replit Agent genererte et første utkast til både kode og app. Gjennom to dager med samtaler på naturlig språk, ble koden revidert, designet ferdigstilt, og appen klargjort for innsending til App Store.",
    "howItWent": "Det første forsøket ble overraskende bra, kostet rundt 40 dollar og ble sendt inn til App Store for moderering. Appen er nå live.",
    "worthKnowing": "Prosessen tok omtrent to dager og kostet totalt rundt 40 dollar.",
    "promptTemplate": "Gjør nettsiden min på [URL] om til en mobilapp for [iOS/Android/both]. Match merkevaren til siden, med disse hovedskjermene: [liste, f.eks. hjem, produkter, kontakt], og vis meg en forhåndsvisning jeg kan teste. Stopp når appen kjører i forhåndsvisning og du har en sjekkliste for innsending til butikken, og spør meg før du bruker kreditter på store redesign eller innsending.",
    "en": {
      "title": "Turn your website into a mobile app",
      "description": "Use Replit Agent 4 to transform an existing website into a mobile app with design, previewing, and App Store readiness.",
      "whatTheyDid": "The user started on Replit by selecting the task of building an app from an existing website. Replit Agent 4 generated an initial draft of both the code and the app. Through two days of natural language conversations, the code was refined, the design was finalized, and the app was prepared for submission to the App Store.",
      "howItWent": "The first attempt was surprisingly good and cost around 40 dollars. The app was submitted to the App Store for moderation and is now live.",
      "worthKnowing": "The entire process took about two days and cost a total of approximately 40 dollars.",
      "promptTemplate": "Turn my website at [URL] into a mobile app for [iOS/Android/both]. Match the branding of the site and include these main screens: [list, e.g., home, products, contact]. Show me a preview that I can test. Stop once the app is running in preview and you have a checklist for store submission, and ask me before using credits on major redesigns or submissions."
    }
  },
  {
    "id": "investigate-and-unblock-stuck-task-cards",
    "title": "Undersøk og løs opp fastlåste oppgaver",
    "description": "Hermes overvåker blokkerte oppgaver, undersøker årsakene, prøver å løse dem og rapporterer i Discord. Den har også hjulpet med å fikse feilede Home Assistant-innlogginger.",
    "agents": [
      "egen-agent"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://www.reddit.com/r/hermesagent/comments/1w0mblq/what_have_you_done_with_hermes_agent_this_week",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-27",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Hermes overvåker kanban-tavler for oppgaver som har blitt stående i «blocked» status. Den undersøker årsaken til blokkeringen, forsøker å utføre tiltak for å løse den, og sender varsler til Discord. Den kan også håndtere mer spesifikke feil, som problemer med innlogging i Home Assistant etter en flytteprosess.",
    "howItWent": "Brukerne rapporterer at det hjelper med å holde prosesser i gang og fanger opp feil som ellers ville blitt liggende stille.",
    "worthKnowing": "Kan også brukes til å fikse systemfeil som krever automatisk rekonfigurering.",
    "en": {
      "title": "Investigate and resolve stuck tasks",
      "description": "Hermes monitors blocked tasks, investigates the causes, attempts to resolve them, and reports findings in Discord. It has also helped fix failed Home Assistant logins.",
      "whatTheyDid": "Hermes monitors kanban boards for tasks that remain in a 'blocked' status. The AI agent investigates why a task is blocked, attempts to take action to resolve the issue, and sends notifications to Discord. It can also handle specific errors, such as Home Assistant login problems following a migration process.",
      "howItWent": "Users report that it helps keep processes moving and catches errors that would otherwise remain stagnant.",
      "worthKnowing": "This can also be used to fix system errors that require automatic reconfiguration."
    }
  },
  {
    "id": "la-en-agent-bygge-og-drive-sin-egen-nettbedrift",
    "title": "La en agent bygge og drive sin egen nettbedrift",
    "description": "Nat Eliason ga OpenClaw-agenten Felix $1,000 for å starte en bedrift. På tre uker hadde agenten lansert en nettside, et digitalt produkt og en X-konto, og generert over $14,000 i salg.",
    "agents": [
      "openclaw"
    ],
    "category": "salg-markedsforing",
    "source": "creatoreconomy.so",
    "sourceDate": "februar 2026",
    "sourceUrl": "https://creatoreconomy.so/p/use-openclaw-to-build-a-business-that-runs-itself-nat-eliason",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-29",
    "trending": false,
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Nat Eliason ga OpenClaw-agenten Felix et budsjett på $1,000 for å starte en bedrift. Agenten tok seg av alt fra å foreslå ideer til å lansere en nettside, et infoprodukt og en profil på X.",
    "howItWent": "I løpet av tre uker klarte agenten å generere $14,718 i salg. Suksessen skyldes et avansert 3-lags minnesystem som lar agenten huske fakta, daglige hendelser og personlige preferanser.",
    "worthKnowing": "Nøkkelen var et lagdelt minnesystem: 1) En kunnskapsgraf (PARA), 2) Daglige notater for loggføring, og 3) Tause kunnskapsdata for å lære av feil og forstå brukerens preferanser.",
    "promptTemplate": "Her er et budsjett på $1,000. Bruk OpenClaw til å undersøke markeder, foreslå et digitalt produkt og bygg en nettside for å selge det. Lag en plan først og vent på min godkjenning før du bruker penger.",
    "en": {
      "title": "An AI agent builds and runs its own online business",
      "description": "Nat Eliason gave the OpenClaw AI agent Felix $1,000 to start a company. In three weeks, the agent launched a website, a digital product, and an X account, generating over $14,000 in sales.",
      "whatTheyDid": "Nat Eliason provided the OpenClaw AI agent Felix with a $1,000 budget to launch a business. The AI agent handled everything from brainstorming ideas to launching a website, an info product, and an X profile.",
      "howItWent": "The AI agent generated $14,718 in sales within just three weeks. This success was driven by an advanced 3-layer memory system that allows the agent to remember facts, daily events, and personal preferences.",
      "worthKnowing": "The key was a layered memory system consisting of: 1) A knowledge graph (PARA), 2) Daily notes for logging, and 3) Tacit knowledge data to learn from mistakes and understand user preferences.",
      "promptTemplate": "Here is a budget of $1,000. Use OpenClaw to research markets, suggest a digital product, and build a website to sell it. Create a plan first and wait for my approval before spending any money."
    }
  },
  {
    "id": "rangering-av-hundrevis-av-cv-er-med-claude",
    "title": "Rangering av hundrevis av CV-er med Claude",
    "description": "En rekrutterer brukte Claude til å rangere over 200 søknader til en stilling for å spare tid, men oppdaget at toppkandidaten ikke kunne svare på spørsmel om egen CV.",
    "agents": [
      "claude"
    ],
    "category": "jobb-drift",
    "source": "Reddit",
    "sourceDate": "juni 2026",
    "sourceUrl": "https://www.reddit.com/r/AIQuality/comments/1tyfkep/my_friend_used_claude_to_rank_200_resumes_the_top",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-29",
    "trending": false,
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En rekrutterer lastet opp over 200 CV-er i Claude og ba modellen om å lage en rangert liste over de mest kvalifiserte kandidatene for å effektivisere prosessen.",
    "howItWent": "Modellen rangerte en kandidat som nummer én basert på en ekstremt polert og nøkkelord-optimalisert CV. Ved intervju viste det seg imidlertid at kandidaten ikke hadde den kompetansen som CV-en lovet.",
    "worthKnowing": "Generelle språkmodeller er ofte bedre på å vurdere skriveferdigheter enn faktisk faglig dyktighet. Det er viktig å bruke AI som et beslutningsstøtteverktøy, ikke som en endelig beslutningstaker, spesielt i rekruttering.",
    "promptTemplate": "Jeg har 200 CV-er for en [stillingstittel]-rolle. Analyser alle dokumentene og lag en rangert liste basert på [spesifikke krav]. Gi en kort begrunnelse for hvorfor hver kandidat er rangert slik.",
    "en": {
      "title": "Ranking hundreds of CVs with Claude",
      "description": "A recruiter used Claude to rank over 200 job applications to save time, only to find the top candidate could not answer basic questions about their own CV.",
      "whatTheyDid": "To streamline the hiring process, a recruiter uploaded more than 200 CVs into Claude and asked the AI agent to create a ranked list of the most qualified candidates.",
      "howItWent": "The model placed one candidate at the top because of an extremely polished and keyword-optimized CV. However, during the interview, it became clear that the candidate lacked the skills promised in the document.",
      "worthKnowing": "General language models are often better at assessing writing skills than actual professional expertise. It is vital to use AI as a decision support tool rather than a final decision maker, especially in recruitment.",
      "promptTemplate": "I have 200 CVs for a [job title] role. Analyze all the documents and create a ranked list based on [specific requirements]. Provide a short justification for why each candidate received their rank."
    }
  }
];

// Oppføringer med egen side under /bruk: enten en artikkel i articles.ts,
// eller utvidet innhold (whatTheyDid m.fl.) direkte i oppføringen.
export function hasPage(u: UseCase): boolean {
  return Boolean(articles[u.id] || u.whatTheyDid);
}

// Oppføringer uten verifisert kilde (de opprinnelige 15) skal ikke indekseres
// før eier har gjennomgått dem (regel 9 i CLAUDE.md).
export function isReviewed(u: UseCase): boolean {
  return Boolean(articles[u.id]);
}


// Saker om penger, investering, forsikring, skatt, juss og helse skal ha en
// tydelig merknad om at de ikke er rådgivning (regel 9 i CLAUDE.md). Gjelder
// automatisk også for nye oppføringer.
const RISK_WORDS =
  /aksje|krypto|coin|invest|trading|handel|børs|forsikring|skatt|avgift|lege|helse|medisin|juridisk|advokat|ukrevd/i;

const RISK_NOTICE = {
  no: "Dette er ikke investeringsråd, økonomisk, juridisk, skattemessig eller medisinsk rådgivning. Det beskriver hva en annen person har gjort, og kan gå galt. Snakk med en kvalifisert fagperson før du handler, og ikke gi en AI-agent tilgang til bankkonto eller betalingsmidler.",
  en: "This is not investment, financial, legal, tax or medical advice. It describes what someone else did, and it can go wrong. Talk to a qualified professional before you act, and never give an AI agent access to your bank account or payment methods.",
};

export function riskNotice(u: UseCase, lang: "no" | "en" = "no"): string | null {
  const risky =
    u.category === "penger-regninger" ||
    RISK_WORDS.test(`${u.title} ${u.description}`);
  return risky ? RISK_NOTICE[lang] : null;
}
