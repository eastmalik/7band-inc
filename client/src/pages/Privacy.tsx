/**
 * 7Band Inc. Privacy Policy (/privacy)
 * Describes what the site really does today: its forms don't send
 * information anywhere, there is no tracking, and it takes no payments.
 * Update this page when a form is connected or online giving starts.
 */
import { Link } from "wouter";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

const EMAIL = "info@7bandinc.org";

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        7Band Inc. is a nonprofit organization founded in 2022 by Malik East to teach financial literacy to families
        and individuals in the community, schools and churches. Our website is{" "}
        <a href="https://www.7bandinc.org">www.7bandinc.org</a>.
      </p>
    ),
  },
  {
    heading: "Information we collect",
    body: (
      <>
        <p>
          We receive personal information only when you choose to send it to us, for example when you email us at{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call us. That can include your name, email address, phone number
          and whatever you write to us.
        </p>
        <p>
          At this time, the forms on this website (contact, volunteer, partnership, newsletter and event sign-up) do not
          send or store your information. To reach us, please email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If we
          connect these forms in the future, we will update this policy first.
        </p>
      </>
    ),
  },
  {
    heading: "How we use your information",
    body: (
      <ul>
        <li>to answer your questions and requests;</li>
        <li>to tell you about our programs, workshops and events when you ask us to; and</li>
        <li>to coordinate volunteering and partnerships you've asked about.</li>
      </ul>
    ),
  },
  {
    heading: "Sharing",
    body: (
      <p>
        We do not sell, rent or trade your personal information. We share it only with service providers who help us
        run our programs (such as our email provider), or when the law requires it.
      </p>
    ),
  },
  {
    heading: "Donations",
    body: (
      <p>
        This website does not currently process donations or any other payments. To give, please contact us. 7Band
        Inc. has not yet received 501(c)(3) status from the IRS, so donations are not tax-deductible at this time.
      </p>
    ),
  },
  {
    heading: "Other websites we link to",
    body: (
      <p>
        Some links take you to other services, such as Calendly (booking a call), Zoom (online events) and Skool (the
        Academy). Those services have their own privacy policies, which apply when you use them. This site also loads
        its fonts from Google Fonts.
      </p>
    ),
  },
  {
    heading: "Cookies and tracking",
    body: <p>This website does not use cookies to track you, and it does not use analytics or advertising tools.</p>,
  },
  {
    heading: "Children's privacy",
    body: (
      <p>
        This website is not directed to children under 13, and we do not knowingly collect personal information from
        them online. Participation in our youth programs is arranged with a parent or guardian.
      </p>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <p>
        You can ask us what information we have about you, ask us to correct it, or ask us to delete it, by emailing{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The date at the top of this page shows when it last changed.
      </p>
    ),
  },
  {
    heading: "Contact us",
    body: (
      <p>
        7Band Inc.
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <br />
        Phone: <a href="tel:+16783254094">(678) 325-4094</a>
        <br />
        See also our <Link href="/terms">Terms of Use</Link>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="December 15, 2026"
      intro={<p>This policy explains what information 7Band Inc. receives through this website, how we use it, and the choices you have.</p>}
      sections={sections}
    />
  );
}
