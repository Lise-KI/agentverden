import Link from "next/link";
import Script from "next/script";
import { BREVO_FORM_ACTION, BREVO_SCRIPT } from "@/config/brevo";

type Variant = "newsletter" | "ebook" | "hero";

const headings: Record<Variant, { heading: string; what: string }> = {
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
}: {
  variant?: Variant;
}) {
  const c = headings[variant];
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
              <span className="sib-form-message-panel__inner-text">
                Påmeldingen ble ikke lagret. Prøv igjen om litt.
              </span>
            </div>
            <div id="success-message" className="sib-form-message-panel signup__msg signup__msg--ok">
              <span className="sib-form-message-panel__inner-text">
                Takk, du er påmeldt! Sjekk innboksen din, e-boken er på vei. Fant
                du den ikke, se i søppelpost.
              </span>
            </div>

            <div id="sib-container">
              <form
                id="sib-form"
                method="POST"
                action={BREVO_FORM_ACTION}
                data-type="subscription"
              >
                <div className="signup__row">
                  <div className="sib-input sib-form-block">
                    <div className="form__entry entry_block">
                      <label htmlFor="EMAIL" className="entry__label visually-hidden">
                        E-postadresse
                      </label>
                      <div className="entry__field">
                        <input
                          className="input signup__email"
                          type="email"
                          id="EMAIL"
                          name="EMAIL"
                          autoComplete="email"
                          placeholder="din@epost.no"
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
                    Send meg e-boken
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
                          Ja, jeg vil ha e-boken og nyhetsbrevet fra Agentverden
                          (5 use cases i uken). Jeg har lest{" "}
                          <Link href="/personvern" className="prose-link">
                            personvernerklæringen
                          </Link>
                          .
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

        <p className="signup__help">
          Gratis. Meld deg av når som helst via lenken nederst i hver e-post.
          Skjemaet sendes til e-posttjenesten Brevo.
        </p>
      </div>

      <Script id="brevo-messages" strategy="afterInteractive">
        {brevoMessages}
      </Script>
      <Script src={BREVO_SCRIPT} strategy="afterInteractive" />
    </section>
  );
}
