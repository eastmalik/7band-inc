/**
 * 7Band Inc. Terms of Use (/terms)
 */
import { Link } from "wouter";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

const EMAIL = "info@7bandinc.org";

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These Terms of Use apply to your use of <a href="https://www.7bandinc.org">www.7bandinc.org</a>, operated by
        7Band Inc. ("7Band Inc.", "we", "us"). By using this website, you agree to these terms.
      </p>
    ),
  },
  {
    heading: "Educational content only",
    body: (
      <p>
        Everything on this website, including our programs, guides, workshops and events, is for general education.
        It is not financial, investment, insurance, tax or legal advice. For advice about your own situation, please
        talk with a licensed professional.
      </p>
    ),
  },
  {
    heading: "No guarantees",
    body: (
      <p>
        We work to keep our content accurate and up to date, but we don't guarantee any particular result from using
        it. Your results depend on your own situation and decisions.
      </p>
    ),
  },
  {
    heading: "Nonprofit status and donations",
    body: (
      <p>
        7Band Inc. has not yet received 501(c)(3) status from the IRS, so donations are not tax-deductible at this
        time. This website does not currently process donations or payments.
      </p>
    ),
  },
  {
    heading: "Other websites",
    body: (
      <p>
        This website links to services run by others, such as Calendly, Zoom and Skool. We don't control those
        services, and their own terms and policies apply when you use them.
      </p>
    ),
  },
  {
    heading: "Using this website",
    body: (
      <p>
        Please use this website only for lawful purposes. Our name, logo, text and design belong to 7Band Inc. You're
        welcome to share our free educational resources with credit to 7Band Inc., but please don't copy or reuse the
        rest of the website without our permission.
      </p>
    ),
  },
  {
    heading: "Limitation of liability",
    body: (
      <p>
        This website is provided "as is" for general information. To the fullest extent the law allows, 7Band Inc. is
        not liable for any loss that comes from using it or relying on its content.
      </p>
    ),
  },
  {
    heading: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of the state in which 7Band Inc. is organized, and the laws of the United
        States.
      </p>
    ),
  },
  {
    heading: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they last changed.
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
        See also our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      lastUpdated="December 15, 2026"
      intro={<p>Please read these terms before using the 7Band Inc. website.</p>}
      sections={sections}
    />
  );
}
