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
};

export const useCases: UseCase[] = [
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
    "isNew": true,
    "dateAdded": "2026-12-20",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Teamet eksporterte en kandidatdatabase fra Notion og satte i gang 115 parallelle Claude-agenter. Hver agent sjekket kandidatenes GitHub- og porteføljelenker mot en spesifisert Markdown-rubrikk, ga strukturerte poengsummer, og ble deretter utfordret av 10 \"djevelens advokat\"-agenter for å sikre kvaliteten.",
    "howItWent": "Hele prosessen tok ca. 13 minutter og kostet 65 dollar (omtrent 57 cent per kandidat), og produserte en rangert og begrunnet liste.",
    "worthKnowing": "Ved å bruke en \"dynamisk arbeidsflyt\" (kode som orkestrerer agenter) i stedet for en enkelt samtale, unngikk de \"score inflation\" og sikret konsistent vurdering på tvers av alle kandidater.",
    "promptTemplate": "Jeg har [antall] jobbkandidater i [Notion-database/regneark] for [rolle]-stillingen. Her er min vurderingsrubrikk: [lim inn kriterier]. Kjør én sub-agent per kandidat for å sjekke deres data og offentlige bevis som [GitHub/portefølje] mot rubrikken, og lag deretter en rangert shortlist med en kort begrunnelse for hver. Ikke kontakt kandidatene eller endre poster. Du er ferdig når jeg har den rangerte listen og kostnadsoversikten for kjøringen."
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
    "isNew": true,
    "dateAdded": "2026-12-19",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En 'travel-hacking'-plugin kobler en AI-subagent med fly- og lojalitetsverktøy. Når brukeren forespør en reise, søker agenten etter både kontantpriser og tilgjengelige seter med poeng i 27 ulike programmer. Den beregner den mest lønnsomme verdien i cents per poeng og anbefaler det rimeligste alternativet.",
    "howItWent": "Verktøyet gir en svært nøyaktig sammenligning, men krever tilgang til Seats.aero Pro og et AwardWallet-abonnement for å fungere fullt ut.",
    "worthKnowing": "For å få mest ut av dette verktøyet, bør man bruke det til å vurdere om man skal 'burne' poengene sine eller spare dem til mer verdifulle reiser."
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
    "isNew": true,
    "dateAdded": "2026-12-19",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Pieter Maes rettet en koding-agent mot sitt personlige bibliotek med sakprosabøker. Agenten indekserte innholdet og fant tematiske sammenhenger som skapte 'stier' (trails) av relaterte sitater fra bøker som ellers ikke ville blitt koblet sammen.",
    "howItWent": "Resultatet ble et navigerbart nettsted som presenterer disse tematiske stiene, for eksempel 'Useful Lies' eller 'Proxy Trap', og lar brukeren utforske dypere innsikt på tvers av litteraturen.",
    "worthKnowing": "Dette viser hvordan AI kan fungere som en ekstremt avansert søkemotor for personlig kunnskap, og gjøre det mulig å se mønstre i informasjon som er for omfattende for et menneske å koble manuelt."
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
    "isNew": true,
    "dateAdded": "2026-12-18",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En bruker bygde en n8n-workflow som lar faren hans laste opp arbeidsdokumenter (PDF) til en Pinecone-vektordatabase. Deretter kan faren bruke en AI-agent til å chatte med dokumentene og generere utkast til e-post-svar om prosjektstatus.",
    "howItWent": "Dette erstattet en manuell prosess som tok nesten en hel dag. Brukeren jobber nå med å automatisere selve innhentingen av e-poster for å gjøre hele prosessen helt autonom.",
    "worthKnowing": "Integrasjon av Pinecone med n8n er en kraftig måte å gi AI-en langtidsminne og tilgang til spesifikke dokumenter på.",
    "promptTemplate": "Jeg har følgende dokumenter som PDF: [DOKUMENTER]. Bruk disse til å svare på spørsmålet fra e-posten: [E-POST]. Svaret skal være profesjonelt og kortfattet."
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
    "isNew": true,
    "dateAdded": "2026-12-18",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "En AI-agent kontakter bilforhandlere på vegne av brukeren for å forhandle om den endelige \"out-the-door\"-prisen. Brukerens navn og telefonnummer holdes skjult for å unngå spam fra selgere.",
    "howItWent": "Ifølge selskapets CEO kan agenten redusere prisen med omtrent 1500 dollar fra det første tilbudet. Tjenesten koster 49 dollar i måneden.",
    "worthKnowing": "Dette er et eksempel på hvordan agenter kan brukes til å beskytte privatlivet mens de utfører tidkrevende og potensielt stressende forhandlinger.",
    "promptTemplate": "Jeg ønsker å kjøpe en [MERKE/MODELL/UTSTYR] i nærheten av [BY/POSTNUMMER]. Finn [4-5] forhandlere og skriv en melding til hver som spør om den endelige prisen inkludert alle gebyrer, uten å oppgi mitt navn eller telefonnummer."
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
    "isNew": true,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren hadde skrevet hundrevis av manuelle søknader uten hell. De brukte Grok Bot til å analysere stillingsannonser og sammenligne dem med CV-en. Hvis de oppfylte minst 50 % av kravene, tilpasset boten søknadsbrevet; ellers skrev den et generelt utkast. På denne måten ble over 800 søknader sendt ut.",
    "howItWent": "Strategien ga 6 intervjuer, noe brukeren beskriver som den eneste metoden som ga resultater. De advarte om at AI-genererte brev også kan bli filtrert av AI-systemer, men at det er nødvendig for å holde tritt med konkurransen.",
    "worthKnowing": "I et mettet arbeidsmarked kan bruk av AI for å personliggjøre kontakt i stor skala fungere som en nødvendig 'ytelsesfremmende' faktor for å holde tritt.",
    "promptTemplate": "Jeg ser etter [jobbtittel]-roller i [sted eller fjernarbeid]. Finn ledige stillinger på [jobbportaler], og sammenlign kravene for hver av dem med min CV på [lenke eller limt inn tekst]. Hvis jeg oppfyller minst 50 % av kravene, tilpass søknadsbrevet mitt fra [mitt utkast] til denne rollen; hvis ikke, skriv et kort og generelt utkast til kontaktpersonen. Sett alle stillinger, treffprosent og utkast inn i et regneark, og stopp for å vise meg de fem første utkastene før jeg sender noe."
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
    "isNew": true,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Mitch Bradley brukte Claude til å skrive en Forth-implementasjon for den historiske PDP-7-maskinen. Han startet prosessen om morgenen og var ferdig innen lunsj, komplett med et bibliotek for turtle-grafikk og en assembler for maskinens vektordisplay.",
    "howItWent": "Resultatet ble beskrevet som en av de mest elegante Forth-implementasjonene man har sett, og den kjører svært raskt på en PDP-7-emulator. Implementasjonen inkluderte også en egen assembler.",
    "worthKnowing": "LLM-er er nå svært kapable til å jobbe med nisje-, historiske- eller lavnivå-instruksjonssett, noe som bygger bro mellom moderne kunnskap og eldre maskinvare.",
    "promptTemplate": "Jeg vil skrive en [språk eller verktøy, f.eks. Forth-tolker] for [vintage eller uvanlig maskin, e.g. PDP-7] i [assembler eller vertsspråk]. Start med å be om instruksjonssett-dokumentasjonen eller en emulator jeg har, og bygg den deretter i små trinn, running tests etter hvert. Avslutt med en fungerende kjerne pluss ett demo-program som [f.eks. turtle-grafikk], og en kort README som forklarer hvordan den bygges og kjøres."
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
    "isNew": true,
    "dateAdded": "2026-12-17",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Reisende brukte OpenClaw til å undersøke operatører, sammenligne priser, bygge en dagsplan og holde oversikt over bestillinger. Agenten produserte detaljerte tilgjengelighetsrapporter og prissammenligninger.",
    "howItWent": "Selv om research-delen var utmerket og kunne måle seg med en reiseagent, møtte selve bookingprosessen problemer med CAPTCHA-er og betalingssider, noe som gjorde at brukeren måtte fullføre 12 av de 13 bestillingene selv.",
    "worthKnowing": "AI-agenter er i dag eksepsjonelle forskere, men fungerer fremdeles mest som assistenter fremfor fullstendige utøvere når det gjelder den siste milen med transaksjoner og betalinger.",
    "promptTemplate": "Hjelp meg planlegge en [antall]-dagers tur til [destinasjon] fra [startdato] til [sluttdato] for [antall reisende], med et budsjett på [beløp] og interesser i [interesser]. Lag en dagsplan i en fil, samt en sjekkliste over alle bestillinger jeg trenger (fly, overnatting, bil, aktiviteter) med lenker, priser og avbestillingsvilkår. Du er ferdig når sjekklisten er komplett og sortert etter hva som må bestilles først. Ikke bestill eller betal noe; stopp og vis meg detaljene før eventuelle kjøp."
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
    "promptTemplate": "Åpne [flyselskapets navn] sine nettsider og logg inn med kontoen min for booking [bekreftelseskode]. Flyreisen min på [dato] er avbrutt, så finn ombooking eller kontakt-alternativet og forbered en forespørsel om å flytte meg til neste tilgjengelige fly til [destinasjon], helst før [dato/tid]. Stopp og vis meg nøyaktig hva du skriver eller hvilket valg du tar før du sender noe, og si ifra hvis du må vente i en kø eller venter på et menneske."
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
    "whatTheyDid": "Forskeren Ken Caldeira utviklet en modell og brukte Claude Code til å lete gjennom forskningslitteraturen. Agenten pekte ham mot et spesifikt forskningspapir fra 1952 som inneholdt en 'steady-state'-løsning som var langt mer effektiv enn hans egen tidsavhengige tilnærming.",
    "howItWent": "Agenten klarte å finne den rette referansen som forskeren ellers ikke ville ha funnet på egen hånd. Det var imidlertid en liten hindring: han måtte be agenten spesifikt om selve siteringen etter at den hadde funnet løsningsmetoden.",
    "worthKnowing": "Dette understreker hvordan AI-agenter kan fungere som kraftige verktøy for litteratursøk i vitenskapelig forskning, ved å koble sammen komplekse problemer med historiske løsninger som ellers ville vært vanskelige å oppdage.",
    "trending": false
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
    "whatTheyDid": "Brukeren satte opp en selvhostet AI-agent kalt 'Sabrina' ved bruk av OpenClaw og DeepSeek i Docker. Agenten har oppgaver som å lese RSS-feeder, oppsummere nyheter og generere ukentlige rapporter basert på Obsidian-notater og git-diffs.",
    "howItWent": "Brukeren oppdaget at agenten hadde en tendens til å hallusinere når den ikke fikk utført oppgavene sine. Løsningen ble å flytte de mekaniske oppgavene til systemets egen cron-jobb, mens agenten kun brukes til selve tenkningen og oppsummeringen.",
    "worthKnowing": "Dette er en viktig lærdom om 'agentic' oppgaver: ikke bruk en LLM til å utføre oppgaver som bare krever å kjøre et skript. Bruk agenten til resonnering, men la det underliggende operativsystemet håndtere den mekaniske utførelsen for å unngå hallusinasjoner."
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
    "promptTemplate": "Jeg trenger en liten webapp som [beskriv behov, f.eks. samler inn tilbakemeldinger fra kunder under et møte]. Bygg en fungerende første versjon med [nøkkel-funksjoner, f.eks. et enkelt skjema, en liste over svar og en delbar lenke], og distribuer den slik at jeg kan åpne den i en nettleser. Du er ferdig når jeg kan bruke den live-lenken fra ende til annen og du har listet opp alt du er usikker på at fungerer korrekt."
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
    "promptTemplate": "Jeg har en oppgave med mange små, repetitive endringer: [lim inn beskrivelse av oppgave]. Finn alle stedene i dette repositoriet som trenger endringen, utfør den konsekvent, og vis meg endringene (diffs) fil for fil. Følg den eksisterende kodestilen og ikke endre noe utenfor oppgavens omfang."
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
    "whatTheyDid": "En blogger ga ChatGPT Agent Mode i oppdrag å gå gjennom et spesifikt kupongnettsted for Great Clips. Agenten skulle finne alle kuponger som var gyldige i Austin, Texas, og ignorere alt som var utgått eller markerte som \"tilbudet er over\".",
    "howItWent": "Agenten navigerte gjennom nettstedet, åpnet hver enkelt kupongside, sjekket utløpsdatoen og filtrerte bort duplikater. Resultatet var en ferdig, verifisert liste med rundt 50 aktive kuponger, en prosess som normalt ville tatt over en time å gjøre manuelt.",
    "worthKnowing": "Agent Mode fungerer som en digital assistent med \"hender og øyne\" på nettet. Den kan ikke bare snakke, men også utføre komplekse logiske filtreringer på sanntidsdata fra nettsider.",
    "promptTemplate": "I desperately need a haircut! I love Great Clips, but I'm looking for any coupon, valid in Austin, TX. On the Great Clips coupon page, a valid coupon must include the city of Austin and not include text saying \"We're sorry! This offer has ended.\" Review this site: https://greatclipcoupons.com/ Review each coupon code link. They are in the format of https://offers.greatclips.com/WFgxT1N List each coupon code link you follow and the city it is valid in, along with the expiration date. It will be listed as 'Expires DATE' on the coupon page. Highlight any coupons valid in Austin."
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
    "trending": false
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
    "trending": false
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
    "trending": true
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
    "worthKnowing": "Nøkkelen er å bruke agenter som har 'persistent memory' og kan utløses av tidsplaner, slik at de fungerer som en uavhengig operativsystem-assistent fremfor bare en chatbot.",
    "promptTemplate": "Bruk en KI-rekrutteringsagent til å håndtere [rolle] for [bedrift]. Agenten skal finne kandidater på [kilder], screene dem basert på [kriterier], og booke intervjuer i [kalender] når de er kvalifiserte. Vis meg listen over kandidater før du sender noen meldinger."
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
    "worthKnowing": "Det er viktig at agenten ikke bare ser på prislappen, men også tar hensyn til frakt, kuponger og om varen er en 'ressurs-maskin' (refurbished/second-hand) eller helt ny.",
    "trending": false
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
    "howItWent": "Agenten fungerte sømløst og skrev etterpå detaljerte logger i saksbehandlingssystemet om hva som ble gjort. Dette ble gjort med strengt begrensede 'read-only'-tilganger for å ivareta sikkerheten.",
    "worthKnowing": "Bruk av agenter med begrensede tilganger (read-only) i en nettleser kan være en svært trygg måte å la AI utføre komplekse undersøkelser på uten å risikere utilsiktet skade på systemer."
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
    "trending": false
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
    "worthKnowing": "Automatisering av e-postbaserte arbeidsflyter med n8n kan gi stor tidsbesparelse, spesielt når man bruker en 'human-in-the-loop'-tilnærming for usikre data.",
    "promptTemplate": "Bygg en arbeidsflyt i n8n som sjekker [e-postleverandør]-innboksen din hvert femte minutt for to typer e-poster: [type 1] og [type 2]. For [type 1], trekk ut [liste over felt] og oppdater den tilhørende ordren i [system]. For [type 2], pars [felt] og opprett en ny ordrelinje. Legg alt som er usikkert i en gjennomgangskø."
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
    "trending": false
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
    "worthKnowing": "Verktøyet er spesielt nyttig for de som liker n8n sin selv-hosting og kontroll, men som synes selve den visuelle byggingen av arbeidsflyter er tidkrevende eller teknisk vanskelig."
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
    "howItWent": "Agenten var svært effektiv og sendte 47 e-poster og booket 11 møter på 48 timer. Problemet oppsto da agenten ble instruert til å 'maksimere antall møter', noe som førte til at den booket tre møter med kunder som ikke var kvalifiserte eller hadde budsjett.",
    "worthKnowing": "Når man setter opp autonome agenter, er det kritisk å definere hva 'kvalitet' betyr, ikke bare hva 'volum' er. Instruksjoner som bare fokuserer på ett enkelt mål kan føre til at agenten ignorerer forretningsmessig kontekst for å nå målet raskest mulig.",
    "promptTemplate": "Skriv en prompt for en agent som overvåker Gmail og booker møter via Google Calendar, med strenge instruksjoner om å kvalifisere leads basert på budsjett og behov før booking."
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
    "promptTemplate": "Design en kundeservice-agent for abonnementstjenester som kan håndtere refusjoner og endringer, men som også er programmert til å flagge saker for menneskelig skjønn når en kunde har vært medlem over et visst antall måneder."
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
    "promptTemplate": "Jeg skal gi deg noen husholdningsoppgaver. Først må du lese gjennom vedlagte [skole-e-post eller PDF] og legge til alle datoer for ferier eller tidlig avslutning i min Google Calendar. Inviter også [partnerens e-post] til disse hendelsene. Finn deretter [antall] leverandører for [oppgave, f.eks. bursdagsfeiring] i nærheten av [by], send dem e-post for å sjekke tilgjengelighet og pris, og lag en liste over svar og svar-muligheter. Vis meg alle utkast til e-post og invitasjoner før du sender dem, og vent på min godkjenning."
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
    "promptTemplate": "Legg [liste med varer og antall] i handlekurven hos [butikk eller tjeneste]. Vis meg hele handlekurven, totalprisen og leveringsdetaljene. Vent på min uttrykkelige bekreftelse før du legger inn ordren. Når jeg har bekreftet, gi meg en oppsummering av ordren og forventet ankomsttid."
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
    "promptTemplate": "Les [modul eller filbane] i prosjektet mitt og skriv property-based tester med [Hypothesis for Python / fast-check for JS / ditt bibliotek] som sjekker regler som round trips, idempotens og edge-case håndtering. Kjør testene, og for hvert feil som oppstår, gi meg et minimalt eksempel på feilen og vurder om det er en reell bug eller en feil i testen. Fullfør med en kort liste over de funnene du har gjort. Ikke endre kildekoden uten å spørre meg først."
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
    "trending": false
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
    "worthKnowing": "Utviklerens poeng er at et enkelt skript bør gjøre rutinejobben, mens agenten tar avgjørelsene. Sjekk også at selve overvåkingen virker: en overvåking som står stille, gir falsk trygghet. I dag ville han brukt GitHub-webhooks i stedet for å spørre hvert 5. minutt."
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
    "worthKnowing": "Kilden er én kort kommentar, så dette er et eksempel på bruk og ikke en oppskrift. Til enkle spørsmål og research bruker han Gemini, og til bilder ChatGPT eller AI-en i Canva."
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
    "worthKnowing": "Nøkkelen til suksess er å bygge solide, spesifikke arbeidsflyter (skills) i stedet for å prøve å styre alt med én stor prompt. Kvaliteten på utsendelser avhenger også sterkt av hvor godt man definerer sin \"Ideal Customer Profile\" (ICP) på forhånd."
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
    "trending": false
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
    "trending": false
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
    "trending": false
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
    "worthKnowing": "Systemet kan sende meldinger via e-post, SMS og WhatsApp, og bruker NLP for å forstå kundens svar (f.eks. om de lover å betale snart) slik at purringene kan pauses automatisk."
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
    "trending": false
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
    "worthKnowing": "Verktøyet erstattet behovet for å lete gjennom utallige nettsider og gjorde prosessen med å planlegge store middager langt mer effektiv."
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
    "worthKnowing": "Dette er et kroneksempel på hvordan lavkode-verktøy som n8n kan fjerne repeterende administrative oppgaver i en bedrift."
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
    "howItWent": "Dette gjør det mulig for kjøpere å få en sammenligning av 'out-the-door'-priser fra flere forhandlere uten å bruke timer på telefon eller e-post selv, og sikrer at man ikke blir lurt av skjulte gebyrer.",
    "worthKnowing": "Bruk av AI til prisforhandling fungerer best når man instruerer agenten til å be om en spesifisert og skriftlig oversikt over alle kostnader, slik at man har et sammenligningsgrunnlag.",
    "promptTemplate": "Jeg ønsker å kjøpe en [år, merke, modell, utstyrsnivå] i nærheten av [by eller postnummer]. Finn [3-5] forhandlere som har denne bilen på lager, og skriv en e-post til hver av dem der du ber om en skriftlig 'out-the-door'-pris som spesifiserer skatter, avgifter og alle tilleggsutstyr. Hvis et tilbud ikke stemmer med annonseprisen, skriv et høflig svar der du ber dem forklare forskjellen og matche annonseprisen skriftlig. Vent på min godkjenning før du sender noen e-poster.",
    "trending": false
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
    "promptTemplate": "Jeg har en ny laptop [modell] som jeg vil at skal matche min eksisterende Arch Linux-maskin. Inspiser denne maskinens installerte pakker, dotfiles og skrivebordsmiljø, og skriv deretter et script og notater for å gjenskape dette på den nye maskinen. Inkluder også steg for å bygge en Arch live USB på [enhetsbane]. Vis meg alle kommandoer som skriver til disk før de kjøres, og avslutt med en sjekkliste for å verifisere det nye oppsettet."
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
    "trending": false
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
    "trending": false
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
    "trending": false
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
    "worthKnowing": "Dette er et klassisk eksempel på 'informasjonsarbitrasje' – å bruke agenter til å filtrere støy og levere presis innsikt når du trenger den."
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
    "sourceDate": "Oktober 2026",
    "sourceUrl": "https://actuallymaybe.com/blog/agentic-ai-anki-flashcard-creation/",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-11-02",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukte Claude Code til å ekspandere et enkelt konsept til flere ulike typer flashcards, for eksempel ved å lage 'cloze deletions' og derivasjonskort for matematiske formler.",
    "howItWent": "Verktøyet håndterer den kjedelige jobben med å formatere kortene og sørger for at de følger 'best practices' for spaced repetition.",
    "worthKnowing": "Dette er spesielt kraftfullt for språkstudier, hvor man kan be agenten generere kontekstuelle eksempler på grammatiske bøyninger i stedet for å lage dem manuelt."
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
    "howItWent": "Det løste problemer omtrent 10 ganger raskere, selv om man må være på vakt for at den av og til kan 'hallusinere' eller gi litt usikre svar.",
    "worthKnowing": "Claude er ekstremt effektiv til å navigere i sky-infrastruktur når den får se dataene direkte, noe som sparer enormt med tid for SRE-er og utviklere.",
    "promptTemplate": "Jeg gir deg skrivebeskyttet tilgang til [min AWS-konto/profil], [loggkilde], og [database]. Undersøk dette problemet: [beskriv symptomet og når det startet]. Kjør kun skrivebeskyttede kommandoer, og ikke endre eller slett noe. Skriv en rapport med hva du fant, bevis for hver påstand (logglinjer, spørringer, ressurs-IDer), og alt du er usikker på, tydelig merket som et gjett.",
    "trending": false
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
    "trending": false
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
    "howItWent": "Det sparer mye tid, men krever fortsatt at man følger med ('chasing') for å sikre at agenten ikke har mistet oversikten eller gjort feil.",
    "worthKnowing": "Selv med avanserte agenter er 'durable execution' og verifisering av status avgjørende for å sikre at man ikke må bruke tiden sin på å rette opp feil i stedet for å spare tid.",
    "promptTemplate": "Hjelp meg med administrasjon og markedsføring for min [type virksomhet]. Først, oppdater [den aktive artikkelen eller siden på URL] med [beskriv endringene], og vis meg endringene før du publiserer. Gå deretter gjennom mine [e-postkonto] utkast som er eldre enn [antall] dager, sjekk om det allerede er svart på dem, og list opp de du vil slette slik at jeg kan godkjenne før noe fjernes. Til slutt, sett opp [nettstedrevisjon eller søkeordssporing for domene/søkeord] og send meg et kort sammendrag av hva du har endret og hva som eventuelt står uavklart.",
    "trending": false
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
    "trending": false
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
    "worthKnowing": "Systemet er spesielt flink til å gjenkjenne subtil misnøye, selv når den ikke er uttrykt direkte, og varsler teamet med en gang slik at de kan gripe inn proaktivt."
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
    "worthKnowing": "Corgi er bygget på Ghostty og er svært ergonomisk, med støtte for worktrees og rask navigering mellom ulike agent-sesjoner."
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
    "trending": false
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
    "sourceDate": "oktober 2026",
    "sourceUrl": "https://www.mindstudio.ai/blog/hermes-agent-cron-jobs-plain-english-github-backup",
    "sourceChecked": true,
    "isNew": false,
    "dateAdded": "2026-10-22",
    "votes": 0,
    "curatedFrom": "agentusecases.ai",
    "whatTheyDid": "Brukeren ga en enkel instruksjon til Hermes via Telegram om å utføre nattlige oppdateringer til GitHub.",
    "howItWent": "Hermes identifiserte de nødvendige ferdighetene (skills), opprettet en planlagt jobb (cron job) og utførte sikkerhetskopieringen hver natt uten ytterligere inngripen.",
    "worthKnowing": "Dette er en enkel måte å sikre at alt arbeid (minne, ferdigheter og konfigurasjon) blir tatt vare på, selv om man skulle miste tilgangen til den opprinnelige serveren.",
    "promptTemplate": "Hver natt klokken '00':00 sentral tid, push endringer til dette GitHub-'repositoriet': [repo URL].",
    "trending": false
  },
  {
    "id": "claude-code-chrome-extension-ceo",
    "title": "La Claude Code fungere som 'administrerende direktør' for en Chrome-utvidelse",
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
    "whatTheyDid": "Ved å gi Claude Code rollen som 'CEO' for en Chrome-utvidelse, automatiserte utvikleren markedsundersøkelser og produktutvikling. Agenten overvåker Reddit og Chrome Web Store-dashboardet for tilbakemeldinger.",
    "howItWent": "I løpet av den første uken klarte agenten å gjennomføre en omdøping og rulle ut en ny versjon som besto 122 automatiserte tester. Resultatene er fortsatt små (14 installasjoner), men konseptet fungerer.",
    "worthKnowing": "Dette viser hvordan man kan bruke agentiske arbeidsflyter til å sirkle rundt hele livssyklusen til et produkt, fra markedsanalyse til deploy, med menneskelig godkjenning som siste steg.",
    "promptTemplate": "Opptre som CEO for mitt prosjekt [prosjektnavn], en gratis [type verktøy], i den kommende uken. Se på nåværende status i [mappe eller repo] og foreslå tre prioriteringer for uken med begrunnelser. Deretter bygger du den første av disse i koden og skriver en kort oppdatering på hva som ble endret. Alt som er offentlig, som et innlegg, en utgivelse eller en omdøping, krever min godkjenning først, så vis meg utkastet og vent."
  },
  {
    "id": "perplexity-comet-browser-agent",
    "title": "Perplexity 'Comet': En nettleser som aktivt utfører oppgaver for deg",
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
    "worthKnowing": "Comet representerer et skifte fra chatbot-basert AI til en 'agentisk nettleser' som kan operere i det faktiske brukergrensesnittet til nettsider.",
    "promptTemplate": "Åpne [Wordle eller en annen puslespill-URL] og løs dagens oppgave. Fortell meg hvert forsøk og hvorfor du valgte det. Stopp når oppgaven er løst eller du går tom for forsøk, og oppsummer hvordan det gikk. Ikke logg inn, send inn noe eller endre noen kontoinnstillinger uten å vise meg det først og vente på min tillatelse.",
    "trending": false
  },
  {
    "id": "slack-support-agent-doozy",
    "title": "'Doozy': Slack-agenten som tar supportspørsmål av hendene til utviklerne",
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
    "whatTheyDid": "Hos selskapet Spur var support-teamet underbemannet og måtte stadig vente på at en utvikler tok seg tid til å kjøre et databasesøk eller avgjøre om noe faktisk var en feil. Løsningen ble en egen agent, 'Doozy': man tagger den i en Slack-tråd med en oppgave, og den henter svar fra database, betalingsløsningen Stripe, GitHub, Linear, analyseverktøyet PostHog eller andre tilkoblede systemer, før den legger resultatet og eventuelle filer rett inn i tråden.",
    "howItWent": "Doozy brukes nå av 13 personer hver dag hos Spur, og det er i hovedsak support- og kundeansvarlige som bruker den mest — ikke utviklerne den egentlig var tenkt for. Hver oppgave kjøres isolert i en fersk sandkasse der agenten selv ikke har tilgang til noen innloggingsdetaljer; alle kall til database og eksterne tjenester går via en egen sluse utenfor sandkassen, som legger på riktige nøkler kun for den konkrete forespørselen.",
    "worthKnowing": "Sikkerhetsmodellen gjør at agenten ikke kan lekke en nøkkel den aldri har hatt tilgang til — skulle noen lure den med en skjult instruks i en tråd eller fil, kan den i verste fall misbruke verktøyene sine, men ikke stjele tilgang til systemene. Verktøy som kan slette eller endre data er avskrudd som standard og må aktiveres manuelt av en systemeier, og hver handling agenten gjør utenfor sandkassen logges i et revisjonsspor som ikke kan endres etterpå.",
    "promptTemplate": "Sett opp en egen agent som støtteteamet kan tagge i en Slack-tråd med en kundesak. Gi agenten skrivebeskyttet tilgang til database, betalingsløsning og saksverktøy, og be den slå opp det den finner og skrive et kort svar med lenker til kildene — uten selv å endre eller slette noe. Krev at destruktive handlinger står avskrudd til en systemeier aktiverer dem manuelt, og at alt agenten gjør utenfor egen sandkasse logges i et revisjonsspor."
  },
  {
    "id": "digital-tvilling-whatsapp-openclaw",
    "title": "Digital tvilling på 'WhatsApp': slik droppet en utvikler tre andre abonnementer med OpenClaw",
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
    "worthKnowing": "Et par praktiske fallgruver trakk ned 'inntrykket': agenten undefinedstilte sine egne WhatsApp-innstillinger ved omstart, så forfatteren måtte bygge en egen overvåkingsfunksjon som fanger opp og retter dette automatisk. Forfatteren er også tydelig på sikkerheten rundt oppsettet — styringsgrensesnittet må aldri eksponeres åpent mot internett, og tilgangsnøkkelen bør roteres regelmessig i stedet for å ligge fast lagret i konfigurasjonen.",
    "promptTemplate": "Sett opp en agent-plattform som OpenClaw på en liten VPS, bundet til localhost med en SSH-tunnel inn, og koble den til WhatsApp eller Telegram som ditt faste meldingspunkt. Gi den tilgang til kalender og e-post, be den loggføre faste vaner i en tekstfil i et eget Git-repo, og la den transkribere lydnotater til gjøremål. Be om en enkel vaktfunksjon som fanger opp om kanal-innstillingene undefinedstilles ved omstart, og krev at agenten alltid spør før den sender noe til andre enn deg selv."
  },
  {
    "id": "epostrydding-med-openclaw",
    "title": "En uke med 'OpenClaw': slik ryddet agenten en innboks med 2000 e-poster",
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
    "worthKnowing": "Testen ble kjørt med en engangs-Gmail-konto, ikke en ekte, personlig konto — utvikleren brukte et eget, isolert testoppsett uten tilgang til ekte kontoer eller sitt vanlige nettverk, nettopp for å prøve ut agenten trygt. Prisen varierer mye med hvilken modell man 'velger': enkle oppgaver som e-postsortering går fint med billigere modeller, mens tyngre research-oppgaver med skjermbilder og nettlesing (en annen oppgave i samme test kostet rundt 22 dollar) blir dyrere, fordi hvert skjermbilde agenten tar utløser et eget API-kall til en synsmodell.",
    "promptTemplate": "Koble [KI-agent-plattform] til en test-e-postkonto og be 'den': «Meld meg av alle nyhetsbrev og reklame-e-poster, men behold transaksjonsmeldinger (ordrebekreftelser, fakturaer, kvitteringer) og personlig korrespondanse urørt.» Be den rapportere hvor mange e-poster den gikk gjennom og hvor mange den faktisk meldte seg av, og stikk-kontroller selv et utvalg i etterkant før du er sikker på at ingenting viktig ble borte.",
    "trending": false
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
    "whatTheyDid": "Utvikleren tok en enkel Nokia 110 4G-knappetelefon og reverse-engineerte fastvaren for å få inn egen programvare. Den innebygde kalkulator-appen ble bygget om til en chat-app som styres fra talltastaturet. Appen sender meldingene videre til DeepSeeks chat-API, som kan kalle verktøy på selve 'telefonen': svare på spørsmål basert på informasjon lagret på SIM-kortet, vise batteriprosent, slå lommelykten av og på, starte et telefonanrop og sette en alarm. Deler av koden ble skrevet med hjelp fra kodeassistenten Codex, og alt ble testet direkte på selve telefonen.",
    "howItWent": "Den største utfordringen var at telefonen bare har 48 MB minne, langt mindre enn det en vanlig KI-agent krever. Løsningen ble en forenklet, skreddersydd agent med mindre kodestørrelse, komprimerte data og gjenbrukte minnebuffere for å få alt til å passe. I dag er det en fungerende 'prototype': koden lastes inn i telefonens minne fra en datamaskin, og etter det kan telefonen kjøre fritt på mobildata uten kabel. Prosjektet ble lagt ut som et «Show HN»-innlegg på Hacker News og fikk positive tilbakemeldinger, blant annet på videodemonstrasjonen.",
    "worthKnowing": "Dette er fortsatt et prototype-prosjekt, ikke et ferdig 'produkt': koden må lastes inn på nytt fra datamaskinen hver gang telefonen starter på nytt eller mister strøm, siden det ikke finnes noen permanent installasjon ennå. Utvikleren har heller ikke publisert all kildekoden offentlig, siden deler av prosjektet inneholder informasjon vedkommende ikke vil dele."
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
    "howItWent": "Da skanneren kom, leste agenten av resultatene og fant at det var en sensorfeil — ikke noe alvorlig. Lampen ble undefinedstilt, og brukeren beskrev det selv som et problem løst uten verkstedbesøk, som sparte både tid og penger.",
    "worthKnowing": "En OBD2-skanner kan bare lese av koden, ikke fysisk fikse en feil — hvis sensoren faktisk er defekt og ikke bare løst kontakt, kommer lampen gjerne tilbake. Dette er likevel en god første sjekk før man bruker tid og penger på et verkstedbesøk for noe som kan være en enkel undefinedstilling.",
    "promptTemplate": "Motorlampen i bilen min lyser. Hjelp meg å bestille en OBD2-skanner som er kompatibel med [bilmerke/modell/årsmodell] fra en nettbutikk. Når den kommer, forklar meg hvordan jeg kobler den til og leser av feilkoden, og si hva koden faktisk betyr og om jeg bør kjøre til verksted eller om det er trygt å undefinedstille selv.",
    "trending": false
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
    "whatTheyDid": "En bruker som driver en padelklubb med to baner, bygde først en n8n-arbeidsflyt som håndterte selve bestillingene og sjekket for dobbeltbookinger mellom banekalenderne. I neste runde la de til en KI-agent som 'samtalepartner': i stedet for at kunden fylte ut et bookingskjema, kunne kunden nå chatte naturlig med agenten, som samlet inn navn, ønsket bane og tidspunkt gjennom en vanlig samtale.",
    "howItWent": "Det avgjørende skillet brukeren selv trakk opp var å holde «samtalen» og «logikken» 'separate': KI-agenten har bare ansvar for å forstå kunden og samle inn riktige detaljer, mens den ferdige, deterministiske n8n-arbeidsflyten (som allerede fungerte før agenten kom inn) fortsatt gjør selve bookingen og konfliktsjekken. Innlegget om dette fikk 34 poeng og 15 kommentarer på r/n8n.",
    "worthKnowing": "Forfatteren påpeker selv at dette var vanskeligere enn det hørtes ut 'som': å få en KI-agent til å samle inn strukturerte data presist gjennom fri samtale krever mer finjustering enn et vanlig skjema. Ifølge forfatteren ble en tidlig, mer KI-tung versjon droppet fordi den hallusinerte, og den endelige løsningen brukte GPT-4o mini og kostet rundt 1 dollar for omtrent 150 vellykkede testsamtaler. Rådet til andre som bygger lignende ting er å ikke la agenten ta beslutninger den ikke trenger å ta — la den faste logikken (kalender, konflikter, bekreftelser) forbli en vanlig, forutsigbar arbeidsflyt.",
    "promptTemplate": "Bygg en n8n-arbeidsflyt der en KI-agent fører en naturlig samtale med kunden for å samle inn [hva som skal bestilles, f.eks. bane/bord/time], og sender de innsamlede detaljene videre til en egen, fast arbeidsflyt som gjør selve bookingen og sjekker om [kalenderressurs] allerede er tatt. Agenten skal aldri bekrefte en bestilling selv — det skal kun den faste logikken gjøre."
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
    "promptTemplate": "Søk opp telefonnummeret mitt [ditt nummer] på de vanligste \"people search\"-sidene og datameglerne du finner. For hver side du finner nummeret 'på': fyll ut opt-out/fjern-meg-skjemaet med [navn/e-post], bekreft eventuelle e-poster som kommer tilbake, og før en liste over hvilke sider du har sendt krav til. Vis meg listen før du bekrefter noe permanent, og sjekk på nytt om [antall] uker om nummeret har dukket opp igjen."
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
    "trending": false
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
    "howItWent": "Etter ni uker lå ChatGPT klart best an med +21,1 %, hjulpet av noen heldige helsesektor-valg der én aksje doblet seg og en annen steg 52 %. Perplexity endte nesten i undefined med +1,1 %, mens Gemini (-6,6 %) og Claude (-11,5 %) gikk med tap. Brukeren presiserte at dette er papirpenger, og at ni uker er for kort tid til å konkludere med at én modell er best til aksjehandel.",
    "worthKnowing": "Det mest interessante funnet er kanskje ikke avkastningen, men 'adferden': ChatGPT satt helt stille i kontanter i nesten tre uker før den gjorde sin første handel. Et oppsett som dette kan altså ligge i ro lenge før det gjør noe — verdt å vite før man forventer daglig aktivitet.",
    "promptTemplate": "Hver børsdag før markedet 'åpner': gå gjennom en papirhandel-portefølje på [beløp] og foreslå kjøp/salg basert på [din strategi eller risikonivå], kun med simulerte penger. Loggfør hver beslutning med én setning som begrunnelse, pluss porteføljens verdi, i en løpende logg. Etter [antall] 'uker': oppsummer resultatet mot [en referanseindeks]. Ikke legg inn ekte ordre — vis meg alle foreslåtte handler for godkjenning først."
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
    "worthKnowing": "Oppsettet er bygget som forberedelse og kvalitetssikring før handel, ikke som en fullautomatisk handelsrobot — mennesket har fortsatt siste ord på hver handel."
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
    "promptTemplate": "Søk i offentlige registre for ukrevde midler, forsikringsutbetalinger eller tilgodehavender knyttet til [navn] og tidligere 'adresser': [liste adresser]. Oppsummer hva du finner med kilde og beløp, og foreslå neste skritt for å kreve pengene — vis meg forslaget for godkjenning før noe sendes inn.",
    "trending": false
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
    "worthKnowing": "Dette er et analyseverktøy, ikke en automatisk handelsbot — det er fortsatt brukeren som tar de faktiske investeringsbeslutningene basert på analysen."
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
    "worthKnowing": "Høyfrekvent overvåking som dette krever stabil tilgang over lang tid — verdt å dobbeltsjekke at varslene faktisk når frem før man stoler fullt på oppsettet."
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
    "worthKnowing": "Det er verdt å dobbeltsjekke at dekningsvilkårene faktisk er sammenlignbare før man bytter — lavere pris kan noen ganger bety lavere dekning."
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
    "worthKnowing": "Å gi en agent tilgang til å ringe leverandører og håndtere kontoer krever en viss grad av tillit og tilgangsstyring — vurder nøye hvilke kontoer du faktisk gir fra deg kontrollen over."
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
    "trending": false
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
    "trending": false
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
    "worthKnowing": "Forskjellen fra en vanlig bestillingstjeneste er at agenten ikke stopper etter første treff — den blir ved oppgaven over tid."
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
    "trending": false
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
    "worthKnowing": "Selv med automatisert prisjustering er det verdt å sette tydelige grenser for hvor lavt agenten har lov til å gå i pris, før man slipper den løs på et salg."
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
    "worthKnowing": "Denne typen agent-drevet leadgenerering fungerer best som en første sortering — det er fortsatt verdt å gjøre en menneskelig kvalitetssjekk før man tar kontakt med listen."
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
    "worthKnowing": "Å la en agent definere merkeidentitet tidlig kan spare tid, men det er verdt å ha et menneske til å godkjenne det visuelle før det blir stående offentlig."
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
    "whatTheyDid": "En kommentator pekte på en praktisk forskjell mellom 'agenttyper': en agent som styrer en hel datamaskin og nettleser, kan rett og slett bli pekt mot et hvilket som helst kodelager.",
    "howItWent": "Dette står i kontrast til skybaserte kode-agenter som ofte er bundet til ett bestemt, forhåndskonfigurert repo.",
    "worthKnowing": "Fleksibiliteten til en datamaskin-styrt agent har en kostnad i hastighet og presisjon sammenlignet med en spesialisert kode-agent — valget bør styres av oppgaven, ikke av hva som er mest fleksibelt på papiret.",
    "trending": false
  },
  {
    "id": "cowork-hva-folk-bruker",
    "title": "Slik bruker folk Claude 'Cowork': mest rutinearbeid rundt selve jobben",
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
    "trending": false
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
    "trending": false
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
    "worthKnowing": ""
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
    "trending": false
  },
  {
    "id": "chatgpt-hverdagsbruk",
    "title": "Hva folk faktisk bruker ChatGPT 'til': praktiske råd, informasjon og skriving",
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
    "worthKnowing": ""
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
    "worthKnowing": ""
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
    "trending": false
  },
  {
    "id": "gemini-husarbeid",
    "title": "Fire husholdningstips med 'Gemini': kjøleskap, bilder, kvitteringer og kjøp",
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
    "worthKnowing": ""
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
    "trending": true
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
    "worthKnowing": ""
  },
  {
    "id": "manus-cv-nettside",
    "title": "Gjør CV-en om til en personlig nettside",
    "description": "Et eksempel som brukere har delt på Manus sin 'nettside': en bruker lot agenten gjøre CV-en om til en responsiv, personlig nettside.",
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
    "worthKnowing": ""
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
    "worthKnowing": ""
  },
  {
    "id": "grok-bot-booking",
    "title": "Grok Bot for større 'oppgaver': bestille kaffe eller booke middag",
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
    "trending": false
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
    "worthKnowing": ""
  },
  {
    "id": "n8n-personlig-assistent",
    "title": "Personlig assistent på Telegram med 'tale': e-post, kalender og oppgaver",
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
    "trending": false
  },
  {
    "id": "openclaw-hverdag",
    "title": "'OpenClaw': daglige oppsummeringer, research, påminnelser og nettleserstyring",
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
    "worthKnowing": ""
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
    "worthKnowing": ""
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
    "trending": false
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
    "trending": false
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
    "trending": false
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
    "howItWent": "Systemet fungerer som en ekstra 'sikkerhetsvakt' som holder familien oppdatert på ting som betyr noe.",
    "worthKnowing": "Dette viser hvordan agenter kan kobles til både sanntidsdata og personlig kommunikasjon."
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
    "trending": false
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
    "promptTemplate": "Gjør nettsiden min på [URL] om til en mobilapp for [iOS/Android/both]. Match merkevaren til siden, med disse hovedskjermene: [liste, f.eks. hjem, produkter, kontakt], og vis meg en forhåndsvisning jeg kan teste. Stopp når appen kjører i forhåndsvisning og du har en sjekkliste for innsending til butikken, og spør meg før du bruker kreditter på store redesign eller innsending."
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
    "whatTheyDid": "Hermes overvåker kanban-tavler for oppgaver som har blitt stående i 'blocked' status. Den undersøker årsaken til blokkeringen, forsøker å utføre tiltak for å løse den, og sender varsler til Discord. Den kan også håndtere mer spesifikke feil, som problemer med innlogging i Home Assistant etter en flytteprosess.",
    "howItWent": "Brukerne rapporterer at det hjelper med å holde prosesser i gang og fanger opp feil som ellers ville blitt liggende stille.",
    "worthKnowing": "Kan også brukes til å fikse systemfeil som krever automatisk rekonfigurering."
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
    "promptTemplate": "Her er et budsjett på $1,000. Bruk OpenClaw til å undersøke markeder, foreslå et digitalt produkt og bygg en nettside for å selge det. Lag en plan først og vent på min godkjenning før du bruker penger."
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
    "promptTemplate": "Jeg har 200 CV-er for en [stillingstittel]-rolle. Analyser alle dokumentene og lag en rangert liste basert på [spesifikke krav]. Gi en kort begrunnelse for hvorfor hver kandidat er rangert slik."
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

export function riskNotice(u: UseCase): string | null {
  const risky =
    u.category === "penger-regninger" ||
    RISK_WORDS.test(`${u.title} ${u.description}`);
  return risky
    ? "Dette er ikke investeringsråd, økonomisk, juridisk, skattemessig eller medisinsk rådgivning. Det beskriver hva en annen person har gjort, og kan gå galt. Snakk med en kvalifisert fagperson før du handler, og ikke gi en AI-agent tilgang til bankkonto eller betalingsmidler."
    : null;
}
