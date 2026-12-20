import Link from "next/link";
import Script from "next/script";
import { BREVO_FORM_ACTION, BREVO_FORM_ACTION_EN, BREVO_SCRIPT } from "@/config/brevo";
import type { Lang } from "@/i18n/lang";

type Variant = "newsletter" | "ebook" | "hero";

const headingsNo: Record<Variant, { heading: string; what: string }> = {
  hero: {
    heading: "Fem nye eksempler hver uke, og e-boka gratis",
    what: "",
  },
  newsletter: {
    heading: "Få 5 use cases i uken",
    what: "Gratis nyhetsbrev fra Agentverden med fem nye, norske eksempler på hva folk gjør med AI-agenter, én gang i uken. Som takk får du e-boken «10 ting nordmenn kan gjøre med AI i hverdagen».",
  },
  ebook: {
    heading: "Meld deg på nyhetsbrevet og få e-boken gratis",
    what: "Du melder deg på nyhetsbrevet fra Agentverden: fem nye, norske eksempler på hva folk gjør med AI-agenter, én gang i uken. Som takk får du e-boken. Du kan melde deg av når som helst, og e-boken beholder du.",
  },
};

const headingsEn: Record<Variant, { heading: string; what: string }> = {
  hero: {
    heading: "Five new examples every week, and the e-book for free",
    what: "",
  },
  newsletter: {
    heading: "Get 5 use cases a week",
    what: "A free weekly newsletter from Agentverden with five new examples of what people do with AI agents. As a thank-you, you get the e-book “10 everyday things you can do with AI”.",
  },
  ebook: {
    heading: "Join the newsletter and get the e-book for free",
    what: "You sign up for the Agentverden newsletter: five new examples of what people do with AI agents, once a week. As a thank-you, you get the e-book. You can unsubscribe at any time and keep the e-book.",
  },
};

const T = {
  no: {
    headings: headingsNo,
    action: BREVO_FORM_ACTION,
    error: "Påmeldingen ble ikke lagret. Prøv igjen om litt.",
    success: "Nesten ferdig! Vi har sendt deg en e-post. Trykk på knappen i den for å bekrefte, så får du e-boken med en gang. Fant du den ikke, se i søppelpost.",
    emailLabel: "E-postadresse",
    placeholder: "din@epost.no",
    button: "Send meg e-boken",
    consentBefore: "Ja, jeg vil ha e-boken og nyhetsbrevet fra Agentverden (5 use cases i uken). Jeg har lest ",
    privacy: "personvernerklæringen",
    consentAfter: ".",
    help: "Gratis. Du bekrefter påmeldingen i en e-post fra oss. Meld deg av når som helst via lenken nederst i hver e-post. Skjemaet sendes til e-posttjenesten Brevo.",
  },
  en: {
    headings: headingsEn,
    action: BREVO_FORM_ACTION_EN,
    error: "Your sign-up was not saved. Please try again in a moment.",
    success: "Almost done! We have sent you an email. Press the button in it to confirm, and the e-book will arrive straight away. If you cannot find it, look in your spam folder.",
    emailLabel: "Email address",
    placeholder: "you@example.com",
    button: "Send me the e-book",
    consentBefore: "Yes, I want the e-book and the Agentverden newsletter (5 use cases a week). I have read the ",
    privacy: "privacy policy (in Norwegian)",
    consentAfter: ".",
    help: "Free. You confirm your sign-up in an email from us. Unsubscribe at any time with the link at the bottom of every email. The form is sent to the email service Brevo.",
  },
};

const brevoMessagesEn = `
window.LOCALE='en';
window.EMAIL_INVALID_MESSAGE=window.SMS_INVALID_MESSAGE="Check that the email address is spelled correctly.";
window.REQUIRED_ERROR_MESSAGE="This field is required.";
window.GENERIC_INVALID_MESSAGE="Something in the form is not right. Check the fields and try again.";
window.INVALID_NUMBER=window.GENERIC_INVALID_MESSAGE;
window.INVALID_DATE="Enter a valid date.";
window.REQUIRED_CODE_ERROR_MESSAGE="Choose a country code.";
window.REQUIRED_MULTISELECT_MESSAGE="Choose at least one option.";
window.translation={common:{selectedList:'{quantity} list selected',selectedLists:'{quantity} lists selected',selectedOption:'{quantity} selected',selectedOptions:'{quantity} selected'}};
var AUTOHIDE=Boolean(0);`;

// Tekster som Brevos skript (main.js) viser ved feil, på norsk.
const brevoMessages = `
window.LOCALE='en';
window.EMAIL_INVALID_MESSAGE=window.SMS_INVALID_MESSAGE="Sjekk at e-postadressen er skrevet riktig.";
window.REQUIRED_ERROR_MESSAGE="Dette feltet må fylles ut.";
window.GENERIC_INVALID_MESSAGE="Noe er feil i skjemaet. Sjekk feltene og prøv igjen.";
window.INVALID_NUMBER=window.GENERIC_INVALID_MESSAGE;
window.INVALID_DATE="Skriv inn en gyldig dato.";
window.REQUIRED_CODE_ERROR_MESSAGE="Velg landskode.";
window.REQUIRED_MULTISELECT_MESSAGE="Velg minst ett alternativ.";
window.translation={common:{selectedList:'{quantity} liste valgt',selectedLists:'{quantity} lister valgt',selectedOption:'{quantity} valgt',selectedOptions:'{quantity} valgt'}};
var AUTOHIDE=Boolean(0);`;

// Påmeldingsskjema. Markupen følger strukturen Brevos main.js forventer
// (id-er og klassenavn), men er stylet som resten av siden. Bare ett skjema
// per side, fordi Brevo bruker faste id-er.
export default function NewsletterSignup({
  variant = "newsletter",
  lang = "no",
}: {
  variant?: Variant;
  lang?: Lang;
}) {
  const t = T[lang];
  // Engelsk skjema mangler til eieren har laget det i Brevo: da vises ingenting.
  if (!t.action) return null;
  const c = t.headings[variant];
  const boxed = variant !== "hero";

  return (
    <section
      id="nyhetsbrev"
      aria-labelledby="signup-heading"
      className={boxed ? "signup-box" : undefined}
    >
      <div className="signup">
        {variant === "hero" ? (
          <h2 id="signup-heading" style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-md)", fontWeight: 700, letterSpacing: 0, marginBottom: "var(--space-xs)" }}>
            {c.heading}
          </h2>
        ) : (
          <>
            <h2 id="signup-heading">{c.heading}</h2>
            <p className="signup__what">{c.what}</p>
          </>
        )}

        <div className="sib-form">
          <div id="sib-form-container" className="sib-form-container">
            <div id="error-message" className="sib-form-message-panel signup__msg signup__msg--error">
              <span className="sib-form-message-panel__inner-text">{t.error}</span>
            </div>
            <div id="success-message" className="sib-form-message-panel signup__msg signup__msg--ok">
              <span className="sib-form-message-panel__inner-text">{t.success}</span>
            </div>

            <div id="sib-container">
              <form
                id="sib-form"
                method="POST"
                action={t.action}
                data-type="subscription"
              >
                <div className="signup__row">
                  <div className="sib-input sib-form-block">
                    <div className="form__entry entry_block">
                      <label htmlFor="EMAIL" className="entry__label visually-hidden">
                        {t.emailLabel}
                      </label>
                      <div className="entry__field">
                        <input
                          className="input signup__email"
                          type="email"
                          id="EMAIL"
                          name="EMAIL"
                          autoComplete="email"
                          placeholder={t.placeholder}
                          data-required="true"
                          required
                        />
                      </div>
                      <label className="entry__error entry__error--primary signup__error" />
                    </div>
                  </div>
                  <button
                    className="sib-form-block__button sib-form-block__button-with-loader btn btn--primary"
                    form="sib-form"
                    type="submit"
                  >
                    <svg
                      className="icon clickable__icon progress-indicator__icon sib-hide-loader-icon"
                      viewBox="0 0 512 512"
                      width="14"
                      height="14"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M460.116 373.846l-20.823-12.022c-5.541-3.199-7.54-10.159-4.663-15.874 30.137-59.886 28.343-131.652-5.386-189.946-33.641-58.394-94.896-95.833-161.827-99.676C261.028 55.961 256 50.751 256 44.352V20.309c0-6.904 5.808-12.337 12.703-11.982 83.556 4.306 160.163 50.864 202.11 123.677 42.063 72.696 44.079 162.316 6.031 236.832-3.14 6.148-10.75 8.461-16.728 5.01z"
                      />
                    </svg>
                    {t.button}
                  </button>
                </div>

                <div className="sib-optin sib-form-block" data-required="true">
                  <div className="form__entry entry_mcq">
                    <div className="entry__choice">
                      <label className="signup__consent">
                        <input
                          type="checkbox"
                          className="input_replaced"
                          value="1"
                          id="OPT_IN"
                          name="OPT_IN"
                          required
                        />
                        <span>
                          {t.consentBefore}
                          <Link href="/personvern" className="prose-link">
                            {t.privacy}
                          </Link>
                          {t.consentAfter}
                        </span>
                      </label>
                    </div>
                    <label className="entry__error entry__error--primary signup__error" />
                  </div>
                </div>

                {/* Felle for roboter (Brevo): skal være tom og skjult. */}
                <input
                  type="text"
                  name="email_address_check"
                  defaultValue=""
                  className="input--hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <input type="hidden" name="locale" value="en" />
              </form>
            </div>
          </div>
        </div>

        <p className="signup__help">{t.help}</p>
      </div>

      <Script id="brevo-messages" strategy="afterInteractive">
        {lang === "en" ? brevoMessagesEn : brevoMessages}
      </Script>
      <Script src={BREVO_SCRIPT} strategy="afterInteractive" />
    </section>
  );
}
