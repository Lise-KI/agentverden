import type { Article } from "@/data/articles";

// Engelske versjoner av de lange artiklene i articles.ts, med samme nøkler.
// Skrevet med egne ord fra den norske artikkelen, ikke oversatt fra kilden.
export const articlesEn: Record<string, Article> = {
  "epostrydding-med-openclaw": {
    "lead": "A developer let OpenClaw loose on an inbox of about 2,000 emails. Here is what it cleaned up, what it got wrong and what it cost.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "A developer spent a week, and their own money, putting OpenClaw through real tasks on an old laptop kept off their main network. One test pointed the agent at a throwaway Gmail account holding roughly six months of mail and asked it to unsubscribe from newsletters and promotions while leaving receipts and personal messages alone."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "The run took about 20 minutes. Out of 847 newsletter emails, the agent unsubscribed from 203 lists and filed the rest. A spot check of around 50 messages came out roughly 90 percent right; the misses were genuine emails from a client who happens to send through a marketing platform. The API bill for the job was about 8 dollars."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Inbox cleanup makes a good first job for an AI agent, as long as you try it where nothing important can be lost and check a sample yourself. Work that needs lots of screenshots costs more: a research task in the same week came to about 22 dollars."
        ]
      }
    ]
  },
  "ai-agent-gift-shopping-25-budget": {
    "lead": "An agentic commerce experiment: an AI agent got 25 dollars and was told to buy a gift by itself. It made it all the way to checkout.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "Pawel Jozefiak handed an AI agent a virtual debit card loaded with 25 dollars and asked it to find and buy a present, browsing the stores, weighing the options and handling checkout without help."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "The shopping part went well. The agent browsed, compared products and reached the checkout page, then got stuck on the last step: CAPTCHAs, prices that shifted mid-session and shops that refuse automated browsers kept it from completing the order."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Agents are already useful for the research side of buying things. Payment is the hard part, because stores are built to keep bots out. If you try this, cap the card at a small amount, or let the agent shortlist and pay yourself."
        ]
      }
    ]
  },
  "automatiser-anki-flashcards-med-claude-code": {
    "lead": "How Claude Code can turn a single concept into a full set of Anki cards, taking over the tedious part of building a good deck.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "Micheál Reilly studies with Anki and spaced repetition, and found that the slow part is writing good cards. He started giving Claude Code one concept at a time, with instructions to follow flashcard best practice, and let it do the expansion."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "Fed a trigonometric identity, the agent returned several cloze versions of the formula, a card for deriving it from scratch and a few related identities. Asking it why it chose those gaps turned into a lesson in card design. The same approach worked for grammar drills when learning a language."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Let the agent handle formatting and variations, but read the cards before you start reviewing them. A mistake that makes it into a deck gets drilled for months."
        ]
      }
    ]
  },
  "autonome-oppfolgings-agenter-som-booker-moter": {
    "lead": "A business owner left an AI agent to handle client follow-ups alone for a weekend. It booked 11 meetings, three of which it should not have.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "Heading off to a conference, a business owner built an agent in Make.com, hooked it up to Gmail, Google Calendar and their CRM, and let it run the weekend unsupervised: watch the inbox, chase quiet leads and book discovery calls with anyone who showed interest."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "Within 48 hours it had sent 47 emails and filled the calendar with 11 meetings. It had been told to maximise bookings, and it took that literally: three of the calls were with leads who did not fit or had no budget. The fix was a checkpoint, so the agent now posts a Slack message and waits for a yes before it books anything."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Agents optimise for exactly the goal you write down. Spell out what a good outcome looks like, not just how many, and keep a human approval step for anything that is awkward to undo."
        ]
      }
    ]
  },
  "sett-opp-nattlig-github-sikkerhetskopiering": {
    "lead": "With Hermes Agent, one sentence in chat can become a nightly GitHub backup. Here is how it works and how to hand over access safely.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "MindStudio walks through asking Hermes Agent for a scheduled job in plain English, such as pushing changes to GitHub every night at midnight. Hermes writes the skill for the task and sets up the schedule that runs it."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "Each night the job runs, the changes go to GitHub and Hermes reports back in Telegram. Its memory, skills and settings end up backed up, so losing the server it runs on no longer means starting over."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "The agent needs a GitHub token to push. Do not paste it into the chat: set it in the server's configuration so it never lands in the conversation history, and give the token only the permissions the job needs."
        ]
      }
    ]
  },
  "finn-gyldige-kuponger-automatisk": {
    "lead": "A blogger let ChatGPT's agent mode work through a coupon site by itself and came back with a clean list of deals that were still valid.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "The task was simple to describe and tedious to do: go through a coupon site for the hair salon chain Great Clips, keep only the coupons that applied in Austin, Texas, and skip anything expired or flagged as no longer available."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "The agent opened the coupon pages one by one, read each expiry date and dropped the duplicates. It ended up with roughly 50 working coupons, a job the blogger reckoned would have eaten more than an hour by hand."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Repetitive checking across many near-identical pages is a good fit for an AI agent. Ask it to list every link it checked so you can verify the result, and never let it type in your name, email or payment details."
        ]
      }
    ]
  },
  "personlig-helse-og-trening-agent-med-openclaw": {
    "lead": "See how OpenClaw can work as a personal health tracker that logs meals, weight and training sessions through WhatsApp.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "One user set up OpenClaw behind a WhatsApp chat and, for six months, sent it their weight, what they ate, their stretching and how they were recovering."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "With the agent keeping count of the calorie deficit and redrawing a progress chart on its own, the user went from about 94 kg to about 80 kg."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "It shows how an AI agent can act as a kind of \"second brain\" for personal admin and health follow-up, all inside an ordinary chat."
        ]
      }
    ]
  },
  "kategorisering-av-bankutskrifter-for-skatteforberedelse": {
    "lead": "Learn how Hermes Agent can turn monthly bank statements into spreadsheets sorted by payee, so tax time is less of a chore.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "A user had Hermes Agent go through downloaded monthly bank statements, turn them into spreadsheets and group every transaction by who was paid, to make the tax work easier."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "The agent took messy financial records and put them into a tidy layout that was ready to use when filling in the tax return."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "Working with your own financial data is one of the most useful jobs for an agent, but you still need to check carefully that the numbers and categories are right."
        ]
      }
    ]
  },
  "restaurant-drift-med-claude-code": {
    "lead": "A restaurant owner with no programming background built their own system for stock, suppliers, staff and tax reports with the help of an AI coding agent.",
    "sections": [
      {
        "heading": "What they did",
        "paragraphs": [
          "The owner of a burger restaurant spent a year building custom software with an AI coding agent. It handles everything from stock and supplier follow-up to staff admin and weekly tax reports, and has more than 250 commits behind it."
        ]
      },
      {
        "heading": "How it went",
        "paragraphs": [
          "Staff use the system every day, and it has taken the place of several separate back-office apps. It has cut a lot of costs, but it has also left the restaurant relying on the owner as the only person who understands the code."
        ]
      },
      {
        "heading": "Worth knowing",
        "paragraphs": [
          "AI coding agents let people who are not developers build complex tools of their own, but plan for backups and documentation from the start so the whole system does not depend on one person."
        ]
      }
    ]
  },
  "cowork-hva-folk-bruker": {
    "lead": "Since May 2026, Anthropic has analyzed 1,200,000 sessions within Claude Cowork. The data reveals a clear trend: most users rely on the tool to handle the administrative routine surrounding their roles rather than the core professional tasks themselves.",
    "sections": [
      {
        "heading": "What is Claude Cowork?",
        "paragraphs": [
          "Claude Cowork is a version of Claude designed to manage files and execute multi-step processes, moving beyond simple question and answer interactions. In July 2026, Anthropic released a review detailing how people are actually utilizing this capability."
        ]
      },
      {
        "heading": "How people use it",
        "paragraphs": [
          "The most common use case involves business processes and operations, accounting for 33.4 % of the sampled sessions. Common tasks include consolidating various updates into a single report, creating onboarding checklists for new hires, and reconciling spreadsheets. These repetitive duties are prevalent across many sectors, particularly in finance, HR, and administration.",
          "Content production ranks second at 16.4 %, with users generating drafts for presentations, posts, proposals, and business correspondence. Anthropic views the tool as a way to overcome the hurdle of the blank page by turning raw thoughts and information into a first draft.",
          "Research follows at 6.4 %, where the tool is used to condense massive amounts of material into concise reports. Other smaller categories include data analysis (5.8 %), document processing (4.1 %), and sales (4 %). While software development and operations combined make up about 16 %, Anthropic notes that much of this involves communication tasks, whereas the actual coding typically happens in Claude Code."
        ]
      },
      {
        "heading": "Examples from Anthropic",
        "paragraphs": [
          "A lawyer uses Cowork to format and deliver documents, freeing up more time for legal analysis. A recruitment manager uses it to schedule meetings and summarize interview feedback. Meanwhile, a team leader used the tool to build a presentation explaining a difficult decision, allowing them to focus their energy on the decision itself.",
          "The common thread in these stories is that the tool handles the connective work, while the professional retains control over the core expertise."
        ]
      },
      {
        "heading": "Points to consider",
        "paragraphs": [
          "Anthropic emphasizes that these figures represent the distribution of a specific sample of sessions rather than absolute volumes. Essentially, the data shows how the tool is being used, not the total amount of usage. As with any AI-generated draft, always review the output before passing it on."
        ]
      }
    ]
  },
  "claude-code-visualisering": {
    "lead": "Data scientists at Anthropic recently created interactive performance graphs for an AI model without knowing a single line of the programming language used to build them. They simply described their vision, and the AI did the rest.",
    "sections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "Anthropic has shared insights into how various internal teams are utilizing Claude Code, the company's AI-driven programming tool. One notable case involved data scientists who needed to visualize the performance metrics of an AI model.",
          "Rather than spending time learning React or TypeScript, the team provided a single instruction describing their requirements. The tool then built the visualizations within a secure test environment. Anthropic noted that the scientists themselves had no prior knowledge of TypeScript."
        ]
      },
      {
        "heading": "Why does this matter?",
        "paragraphs": [
          "This case demonstrates that AI coding tools are becoming accessible to non-programmers, provided they can clearly articulate their goals. The primary challenge is no longer mastering a specific coding language, but rather knowing exactly what output you need to achieve."
        ]
      },
      {
        "heading": "Points to consider",
        "paragraphs": [
          "It is important to remember that this example comes from Anthropic's own internal experts. You should always verify the output of a single prompt, such as checking if the numbers in a generated graph accurately reflect your original data. It is also wise to use a sandboxed environment, just as the team did, to ensure your main system remains untouched."
        ]
      }
    ]
  },
  "claude-code-annonsevarianter": {
    "lead": "Anthropic's marketing team developed a workflow where two AI agents review hundreds of advertisements to identify the weakest performers and generate new versions that strictly follow character limits.",
    "sections": [
      {
        "heading": "How it works",
        "paragraphs": [
          "The growth and marketing team at Anthropic faced the challenge of managing a massive volume of ads. To solve this, they created a workflow using two specialized assistant agents within Claude Code. The first agent scans a file containing hundreds of ads to flag those performing poorly, while the second agent writes new variations that stay within the required character counts.",
          "This example is taken directly from Anthropic's own documentation regarding their internal processes."
        ]
      },
      {
        "heading": "A Figma integration",
        "paragraphs": [
          "That same team also developed a plugin for the design tool Figma. This tool can generate up to 100 different ad variations by swapping out headlines and descriptions. According to Anthropic, each round of generation takes only half a second."
        ]
      },
      {
        "heading": "Lessons for everyday use",
        "paragraphs": [
          "Consider any task involving many similar pieces of text, such as managing ads for a small online shop, writing posts for an association, or creating listings for items you want to sell. The logic remains the same. Use one agent to identify what is not working and another to write alternatives that follow specific platform rules.",
          "Always review the text before publishing it. AI suggestions may include claims that you cannot verify or stand behind."
        ]
      }
    ]
  },
  "chatgpt-restaurantbord": {
    "lead": "While ChatGPT can hunt for restaurants and find open tables, it cannot manage or cancel existing reservations. Additionally, this feature is not available to all subscription tiers.",
    "sections": [
      {
        "heading": "How it works",
        "paragraphs": [
          "You can ask ChatGPT to locate restaurants and available time slots by providing details like location, date, time, guest count, and cuisine preferences. According to OpenAI's help center, the availability data is sourced from booking platforms such as OpenTable, Resy, and Yelp."
        ]
      },
      {
        "heading": "Its limitations",
        "paragraphs": [
          "ChatGPT is unable to view, modify, or cancel any bookings you have already made. Furthermore, this service is not offered on every subscription type. It is also worth checking if the mentioned booking services operate in your specific area."
        ]
      },
      {
        "heading": "Pro tips",
        "paragraphs": [
          "Be specific with your requests, such as: \"A table for four this Saturday at 7:00 PM, vegetarian food, near the city center.\" Always double check the timing directly with the restaurant before finalizing your plans for the evening."
        ]
      }
    ]
  },
  "chatgpt-hverdagsbruk": {
    "lead": "After analyzing 1.5 million conversations with ChatGPT, OpenAI has found that most people rely on the tool for everyday tasks, such as seeking practical advice, looking up information, and writing.",
    "sections": [
      {
        "heading": "Key findings from the study",
        "paragraphs": [
          "Roughly 75 % of all interactions involve searching for information, writing, or seeking practical guidance. In professional settings, writing stands out as the most frequent task. OpenAI categorizes these messages into two main groups: about 50 % are questions where users ask for advice or facts, while approximately 40 % are specific tasks like coding, planning, or drafting text."
        ]
      },
      {
        "heading": "What this tells us",
        "paragraphs": [
          "For the majority of users, an AI chatbot is not some exotic piece of technology, but rather a general assistant for common needs like explaining concepts, phrasing ideas, or getting a head start on a project. This serves as a helpful reminder if you ever wonder if you are using the tool correctly. Most people simply use it for basic, practical purposes."
        ]
      },
      {
        "heading": "Points to consider",
        "paragraphs": [
          "These statistics were provided by OpenAI based on their own internal analysis. Consequently, the study does not provide insights into how users in Norway specifically use the tool, nor does it comment on the quality of the answers provided."
        ]
      }
    ]
  },
  "chatgpt-agent-reise": {
    "lead": "When OpenAI introduced the ChatGPT agent, they demonstrated its ability to handle complex tasks like organizing trips and dinner parties. Please note that this article is now marked as outdated, so be sure to check for the most current information.",
    "sections": [
      {
        "heading": "What the agent can do",
        "paragraphs": [
          "The ChatGPT agent is designed to manage multi-step processes independently. It can navigate websites, filter through search results, execute code, and generate completed files such as spreadsheets or presentations. If a task requires a login, the agent will prompt you to sign in through a secure method.",
          "During its launch, OpenAI showcased examples where the agent successfully planned and booked travel arrangements as well as organized dinner gatherings."
        ]
      },
      {
        "heading": "How it differs from standard chat",
        "paragraphs": [
          "In a typical chat interaction, you receive information that you must then act upon yourself. An agent, however, attempts to complete the actual task, such as searching for flights and hotels to build a comprehensive itinerary. You should still monitor its progress, provide approvals, and make necessary corrections."
        ]
      },
      {
        "heading": "Things to keep in mind",
        "paragraphs": [
          "Since the initial launch, feature sets and names may have changed, and your level of access will depend on your specific subscription. Never finalize a booking without verifying the details yourself. You must personally review prices, travel dates, and cancellation policies before confirming any transaction."
        ]
      }
    ]
  },
  "codex-nettleserspill": {
    "lead": "OpenAI is demonstrating how Codex can transform a simple game idea into a fully functional browser game, complete with real-time testing within a web browser.",
    "sections": [
      {
        "heading": "Understanding Codex",
        "paragraphs": [
          "Codex is a coding agent developed by OpenAI. While it is primarily designed for programmers, its documentation features use cases that extend beyond traditional software development, such as creating browser-based games."
        ]
      },
      {
        "heading": "How the process works",
        "paragraphs": [
          "The journey begins with a brief description of your game concept. Codex turns this idea into a structured plan, builds the game as a website, and then runs tests in an actual browser. By testing in a live browser environment, the agent can observe how the game behaves in practice."
        ]
      },
      {
        "heading": "Setting realistic expectations",
        "paragraphs": [
          "Creating a simple browser game for fun is a great starting point for a first project. You should not expect a polished commercial product, but rather a foundation that you can refine step by step by describing the changes you want to make."
        ]
      }
    ]
  },
  "gemini-husarbeid": {
    "lead": "Google has shared four ways Gemini can simplify your daily household chores, from creating meal plans based on your fridge contents to troubleshooting repairs via photos, managing receipts, and comparing big-ticket purchases.",
    "sections": [
      {
        "heading": "1. Weekly meal planning with what you own",
        "paragraphs": [
          "Simply list the ingredients currently in your fridge and ask Gemini to suggest dinner ideas and a full weekly menu."
        ]
      },
      {
        "heading": "2. Troubleshooting using photos",
        "paragraphs": [
          "If something breaks at home, you can upload a photo and describe the issue. Gemini can identify potential problems and suggest DIY fixes. However, always hire a professional for anything involving electricity, gas, or structural elements."
        ]
      },
      {
        "heading": "3. Managing receipts",
        "paragraphs": [
          "Instead of manual data entry, you can upload photos of your monthly receipts and ask Gemini to extract the details. This is a great tool for tracking household budgets or managing small business expenses."
        ]
      },
      {
        "heading": "4. Comparing major purchases",
        "paragraphs": [
          "Whether you are looking for a new washing machine or a sofa, Gemini can assist you by comparing different options."
        ]
      },
      {
        "heading": "Things to keep in mind",
        "paragraphs": [
          "Always double-check the numbers when Gemini processes receipts, and verify all product prices and features yourself. Avoid sharing more personal information than is strictly necessary."
        ]
      }
    ]
  },
  "gemini-agent-hverdag": {
    "lead": "Gemini Agent and Gemini Spark are designed to handle multi-step tasks autonomously, from organizing your inbox to booking restaurant tables and sending morning briefings. However, you will still need to provide confirmation for anything involving sending, purchasing, or submitting information.",
    "sections": [
      {
        "heading": "Agent vs. Spark: What is the difference?",
        "paragraphs": [
          "Based on Google's help documentation, Gemini Agent is built to manage complex tasks that require multiple steps. Gemini Spark is described as a personal agent that works quietly in the background to handle recurring duties, such as providing daily news updates or alerting you if a flight is delayed."
        ]
      },
      {
        "heading": "Use cases from Google",
        "paragraphs": [
          "Potential uses include categorizing emails and drafting replies, providing a daily summary of your upcoming schedule, or booking accommodations and restaurant reservations. It can also track prices for hotels and flights, notifying you when they meet your budget.",
          "Additionally, a beta feature on Android can manage specific apps on your behalf, such as ordering food, booking rides, or purchasing tickets."
        ]
      },
      {
        "heading": "You stay in control",
        "paragraphs": [
          "Google notes that Gemini will ask for your approval before performing sensitive actions like sending messages, modifying data, making purchases, or submitting forms. In certain instances, you may still need to step in and complete the process manually in your browser."
        ]
      },
      {
        "heading": "Important limitations",
        "paragraphs": [
          "Spark requires a subscription and is only available to users over the age of 18. Availability depends on your specific device and location. Google also cautions that automation within apps can lead to errors, such as booking the wrong quantity or incorrectly marking a task as finished, so you should always double check the results."
        ]
      }
    ]
  },
  "manus-japan-reise": {
    "lead": "Manus demonstrates its capabilities by generating both a personalized itinerary and a custom travel guide for a trip to Japan.",
    "sections": [
      {
        "heading": "What is Manus?",
        "paragraphs": [
          "Manus is an AI agent designed to tackle specific tasks independently rather than just responding to chat prompts. The developers showcase several use cases on their official website, including one focused on travel planning."
        ]
      },
      {
        "heading": "The Example",
        "paragraphs": [
          "In this demonstration, the agent gathers details about a destination to build a tailored travel itinerary. It also produces a dedicated travel guidebook specifically designed for the trip, which in this case is a journey to Japan."
        ]
      },
      {
        "heading": "How to Apply This",
        "paragraphs": [
          "You can replicate this approach with most AI services by providing details such as who is traveling, the duration, personal interests, and your budget to request a specific daily schedule. A guidebook can serve as a single location for all the practical information you need.",
          "Always verify opening hours, pricing, and transportation on your own. Information generated by AI may be inaccurate or outdated."
        ]
      }
    ]
  },
  "manus-cv-nettside": {
    "lead": "One user utilized Manus to transform a standard CV into a responsive, personal website. This use case was featured by users on the official Manus website.",
    "sections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "Manus showcases a collection of examples shared by its community. In one standout case, a user instructed the agent to take their existing CV and convert it into a personal website. The resulting site is fully responsive, meaning it works perfectly on both mobile devices and large desktop screens."
        ]
      },
      {
        "heading": "Why is this useful?",
        "paragraphs": [
          "Having a personal website makes it much easier for potential employers or clients to discover you. The main advantage of this method is that the content is pulled directly from your CV, saving you the effort of writing everything from scratch."
        ]
      },
      {
        "heading": "Things to keep in mind",
        "paragraphs": [
          "Remember that a CV typically contains private details like your phone number and home address. You should carefully consider which pieces of information you want to make public before publishing anything. It is also important to review all the generated content to ensure the agent has not changed any facts or made anything up."
        ]
      }
    ]
  },
  "meta-ai-dagsbrief": {
    "lead": "With Muse Spark 1.1, Meta AI is evolving beyond simple chat. It can now build plans, sync with your email and calendar, create presentations, and handle various tasks on your behalf.",
    "sections": [
      {
        "heading": "What is new?",
        "paragraphs": [
          "Meta states that Meta AI, powered by the Muse Spark 1.1 model, is shifting from a standard chatbot to an active task performer. It has the ability to connect to your calendar and email apps, design presentations, and assist with planning. One specific feature Meta highlights is the ability to provide a daily summary."
        ]
      },
      {
        "heading": "A daily summary",
        "paragraphs": [
          "The concept is straightforward. Instead of checking your email and calendar separately every morning, you receive a single overview of your upcoming schedule. Using these kinds of summaries can help save time throughout your day."
        ]
      },
      {
        "heading": "Things to consider",
        "paragraphs": [
          "These features have been presented by Meta, and availability may depend on your location and specific version. Keep in mind that connecting an assistant to your email and calendar gives it access to personal information. It is important to read the terms and decide what you are comfortable with."
        ]
      }
    ]
  },
  "grok-bot-booking": {
    "lead": "xAI is introducing Grok Bot to handle multi-step tasks, such as ordering coffee or making dinner reservations. For minor requests like checking your calendar, simpler connections will do the job.",
    "sections": [
      {
        "heading": "What is Grok Bot?",
        "paragraphs": [
          "Grok Bot serves as xAI's specialized agent for complex, multi-step processes. This announcement arrived alongside the launch of Grok Voice 3.0, which xAI unveiled on October 14, 2026."
        ]
      },
      {
        "heading": "Two distinct levels",
        "paragraphs": [
          "xAI differentiates its assistance into two categories. Simple connections manage quick tasks like looking up a calendar appointment, while Grok Bot takes over for more involved chores like booking a table or ordering a drink.",
          "The specific examples provided in the announcement are aimed at Tesla drivers."
        ]
      },
      {
        "heading": "Things to keep in mind",
        "paragraphs": [
          "This information is based on xAI's own descriptions. You will need to verify what features are actually available for users and vehicles in Norway. It is also wise to double-check any automated orders to ensure the time, location, and price are correct."
        ]
      }
    ]
  },
  "n8n-epost-godkjenning": {
    "lead": "A community template for n8n uses AI to draft email replies, but nothing is sent until you personally approve the message via Telegram.",
    "sections": [
      {
        "heading": "What is n8n?",
        "paragraphs": [
          "n8n is a platform used to connect different services and build automated workflows. Users often share completed templates that others can use as a starting point. This specific template integrates Gmail, AI, and Telegram."
        ]
      },
      {
        "heading": "How the template works",
        "paragraphs": [
          "The workflow scans your inbox to identify emails that require a response. For each relevant message, the AI generates a draft. You receive a preview of this draft through Telegram, and the reply is only sent via Gmail once you have given your approval.",
          "There is a time limit for these approvals. If you do not respond within five minutes, the request expires automatically."
        ]
      },
      {
        "heading": "The benefits of the approval step",
        "paragraphs": [
          "The main issue with fully automated replies is that AI can misunderstand context or say things you did not intend. By keeping a human in the loop, you maintain full control while still saving yourself from the manual work of writing."
        ]
      },
      {
        "heading": "Things to consider",
        "paragraphs": [
          "Keep in mind that this template was created by a user rather than n8n itself, so it might not reflect the most recent versions. You will need to set up your own connections for Gmail, Telegram, and an AI service, which involves granting them access to your email. Make sure you are comfortable with these permissions before proceeding."
        ]
      }
    ]
  },
  "n8n-personlig-assistent": {
    "lead": "Transform your Telegram app into a personal assistant using an n8n template. Whether you send a text message or a voice note, this assistant can summarize your emails, review your calendar, and manage your to-do lists.",
    "sections": [
      {
        "heading": "How the template works",
        "paragraphs": [
          "The process starts when you interact with a Telegram bot through typing or speaking. If you choose to send a voice message, the system first converts that audio into text. From there, an AI agent takes control and decides which specific tool is needed to fulfill your request.",
          "This agent is capable of summarizing unread emails, checking your upcoming calendar events, and organizing your tasks within Google Tasks."
        ]
      },
      {
        "heading": "Setup requirements",
        "paragraphs": [
          "To get this running, you will need to configure several connections, including a Telegram bot token, API keys for AI services, and Google account authentication. Because of these requirements, this setup is best suited for users who are comfortable with a bit of technical configuration."
        ]
      },
      {
        "heading": "Important considerations",
        "paragraphs": [
          "Please keep in mind that this is a community-made template rather than a finished consumer product. You should only grant the assistant access to the specific data it needs and ensure all your API keys are stored securely. Never share your tokens or passwords with anyone."
        ]
      }
    ]
  },
  "openclaw-hverdag": {
    "lead": "OpenClaw's own documentation highlights its ability to handle research, drafting, summaries, reminders, and browser automation. Any tasks you trigger from your mobile device are processed on a server, with the results delivered directly back to your chat.",
    "sections": [
      {
        "heading": "What is OpenClaw?",
        "paragraphs": [
          "OpenClaw functions as a personal AI assistant that you interact with via a chat interface. According to its documentation, the tool is designed to assist with a variety of mostly everyday tasks."
        ]
      },
      {
        "heading": "Key use cases",
        "paragraphs": [
          "The assistant can create personal summaries by gathering information that is important to you. It is also capable of conducting research, writing drafts, and setting reminders. Additionally, it features browser automation, which allows the assistant to navigate through websites on your behalf."
        ]
      },
      {
        "heading": "From mobile to server",
        "paragraphs": [
          "A useful feature of the system is its mobile compatibility. You can send a request from your phone, the actual processing takes place on a remote server, and the final answer is sent back to you in the chat once the job is complete."
        ]
      },
      {
        "heading": "Things to keep in mind",
        "paragraphs": [
          "Because assistants that can browse the web and read messages gain access to much of your personal life, you should proceed with caution. It is best to start with small, low-risk tasks and avoid giving the AI access to banking, payments, or any sensitive information."
        ]
      }
    ]
  },
  "egen-agent-telegram": {
    "lead": "Using an expandable n8n template, you can build your own personal agent directly on Telegram. This setup provides access to Gmail, your calendar, Google Drive, and web searches, while maintaining conversation memory and the ability to escalate tasks to a human.",
    "sections": [
      {
        "heading": "What is in the template",
        "paragraphs": [
          "This template serves as a foundation for a custom personal agent that you can expand over time. It connects Telegram to several essential tools, including Gmail, your calendar, Google Drive files, and internet search capabilities.",
          "To ensure continuity, conversations are saved in a database so the agent remembers previous interactions. It can also respond using voice messages and includes a system to hand off tasks to a person if it cannot resolve an issue on its own."
        ]
      },
      {
        "heading": "Why build your own agent?",
        "paragraphs": [
          "Most ready-made services only perform the tasks their providers have pre-defined. By using a template like this, you decide exactly which tools the agent uses and how it behaves. You can start with a basic setup and add more complexity as you go."
        ]
      },
      {
        "heading": "Things to consider",
        "paragraphs": [
          "This is the most advanced of our templates, meaning it requires more configuration than a simple assistant. The benefit of the human hand-off feature is that it prevents the agent from making solo decisions on important matters."
        ]
      }
    ]
  },
};
