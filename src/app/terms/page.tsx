import Link from "next/link";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/utils";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description: `The terms that apply when you use the ${site.name} website.`,
  path: "/terms",
});

/* Template terms — review with a qualified adviser before publication. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" href="/terms" updated="31 December 2026">
      <p>
        These terms apply to your use of this website, operated by {site.name} in {site.location.city}, {site.location.country}. By using the site
        you agree to them.
      </p>
      <h2>Website content</h2>
      <p>
        The content on this site is provided for general information about our services. It is not a quotation, an offer or professional advice
        for your specific situation. Service descriptions list capabilities we can provide; what is included in any project is set out in a
        separate written agreement.
      </p>
      <h2>Concept interfaces and project information</h2>
      <p>
        Interface illustrations marked &ldquo;Concept&rdquo; use sample data and do not represent any client&rsquo;s system. Projects in{" "}
        <Link href="/work">Our Work</Link> are labelled by type — client work, personal product, website build, tool or academic project — and any
        figures shown are those we can verify.
      </p>
      <h2>Enquiries and budgets</h2>
      <p>
        Budget ranges in the enquiry form help us understand scope. They are not published prices. Submitting an enquiry does not create a contract
        or an obligation on either side.
      </p>
      <h2>Projects</h2>
      <p>
        Any project we undertake is governed by its own proposal or agreement covering scope, timelines, fees, intellectual property, warranties and
        support. If those documents conflict with these terms, the project agreement applies.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The design, text and code of this website belong to {site.name} unless stated otherwise. Third-party names and logos, including technology
        logos, belong to their owners and are shown to describe the tools we use — not to imply partnership or endorsement.
      </p>
      <h2>Links to other sites</h2>
      <p>We link to live projects and third-party sites for reference. We are not responsible for their content or availability.</p>
      <h2>Liability</h2>
      <p>
        We work to keep this website accurate and available but cannot guarantee it will always be error-free or uninterrupted. To the extent
        permitted by law, we are not liable for losses arising from use of the website.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
