// Brevo-skjema «E-bok og nyhetsbrev» (liste: Nyhetsbrev, enkel påmelding med
// påkrevd avkrysning). Skjemaet er bygget i vår egen stil, men sender til
// Brevos adresse og bruker Brevos skript (main.js) for innsending.
export const BREVO_FORM_ACTION =
  "https://10bbc8d8.sibforms.com/serve/MUIFAA6hvDji5X404jRXnTtlkeh43008fNi98JMjo7zl_z5hE5e2q_OhyHvneyiFp5d8XTFBTl0QzdyxUaFNFvp1TvTXfy-QZiQ6ZcpFTYDlSN0MVAqHvMXS1L6TlaDp22owXIgnGTMJKSpB3r7WBUQFzCtBrOuMZqaK-UBhibwt2tmSJIzNZMlEMtiJeWWmW-zppPSkDRtRpXNFXg==";

export const BREVO_SCRIPT = "https://sibforms.com/forms/end-form/build/main.js";

// Engelsk skjema «E-book and newsletter (English)», liste «Newsletter (English)».
// Laget 20.12.2026. Velkomst-e-post: mal «English simple confirmation (e-book)»
// med lenke til /ebook.pdf. Er den tom, vises ikke påmeldingen på engelsk
// (vi sender aldri engelske påmeldinger til den norske listen).
export const BREVO_FORM_ACTION_EN =
  "https://10bbc8d8.sibforms.com/serve/MUIFACRWorOZLXxGndySNzGnM9vpZdaZ8ILi9Zz92YaLdjzhf0--ELjoOH_d9BrJl7bcqBpn-yjyCqqgt4tDbWO7CT0MONhSj2mNysRWK4QVItVf5g_aTAxa-B5xhRB2gtGaiUkpLYeX-k8ZS6LF2MvymQOH9z2Fh8XxW-JtnH37QC_js4Wxil8xJxVL-uhQU-vZGcYkUXNHBIeRCw==";

// Midlertidig levering av e-boken (til Brevo kan sende bekreftelses-e-post).
export const EBOOK_THANKS_PATH = "/ebok/takk/";
