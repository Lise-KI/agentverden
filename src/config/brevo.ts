// Brevo-skjema «E-bok og nyhetsbrev» (liste: Nyhetsbrev, enkel påmelding med
// påkrevd avkrysning). Skjemaet er bygget i vår egen stil, men sender til
// Brevos adresse og bruker Brevos skript (main.js) for innsending.
export const BREVO_FORM_ACTION =
  "https://10bbc8d8.sibforms.com/serve/MUIFAA6hvDji5X404jRXnTtlkeh43008fNi98JMjo7zl_z5hE5e2q_OhyHvneyiFp5d8XTFBTl0QzdyxUaFNFvp1TvTXfy-QZiQ6ZcpFTYDlSN0MVAqHvMXS1L6TlaDp22owXIgnGTMJKSpB3r7WBUQFzCtBrOuMZqaK-UBhibwt2tmSJIzNZMlEMtiJeWWmW-zppPSkDRtRpXNFXg==";

export const BREVO_SCRIPT = "https://sibforms.com/forms/end-form/build/main.js";

// Engelsk skjema «E-book and newsletter (English)», liste «Newsletter (English)».
// Tom til eieren har laget skjemaet i Brevo. Så lenge den er tom, vises ikke
// påmeldingen på engelsk (vi sender aldri engelske påmeldinger til den norske listen).
export const BREVO_FORM_ACTION_EN = "";

// Midlertidig levering av e-boken (til Brevo kan sende bekreftelses-e-post).
export const EBOOK_THANKS_PATH = "/ebok/takk/";
