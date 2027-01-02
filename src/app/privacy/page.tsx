import { site } from "@/config/site";
import { pageMeta } from "@/lib/utils";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the information you share through this website and our enquiry form.`,
  path: "/privacy",
});

/* Template policy — review with a qualified adviser before publication. */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" href="/privacy" updated="2 January 2027">
      <p>
        This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), based in {site.location.city}, {site.location.country}, handles
        personal information collected through this website. If you have questions, email{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details</strong> you submit through the contact form: your name, business email, company, phone number, country,
          preferred contact method, the services you are interested in, your project description, website address, project stage, timeline and
          budget range.
        </li>
        <li>
          <strong>Technical information</strong> sent with a form submission, such as your browser&rsquo;s user-agent string, used to prevent spam
          and abuse.
        </li>
        <li>
          <strong>How you found us</strong>: when you submit an enquiry, we also record the page you arrived on, the site or campaign that referred you
          (for example a search engine or a link with campaign tags) and the page you were on before the contact form. This is kept in your
          browser&rsquo;s local storage until then, contains no personal details, and is only sent to us with an enquiry you choose to submit.
        </li>
        <li>
          <strong>Correspondence</strong> — emails or messages you send us directly.
        </li>
      </ul>
      <p>
        We do not use advertising trackers on this website. Figures you enter into our free calculators are processed in your browser and are not
        sent to us.
      </p>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and discuss a potential project.</li>
        <li>To prepare proposals, estimates and project communication you ask for.</li>
        <li>To keep the website and enquiry form secure and free of spam.</li>
      </ul>
      <p>We do not sell your personal information or share it with third parties for their own marketing.</p>
      <h2>Where it is stored</h2>
      <p>
        Enquiries are stored in a managed database provided by Supabase, and enquiry notifications may be delivered by email through Resend.
        These providers process data on our behalf and may store it outside your country. Access is restricted to the people who need it to
        respond to you.
      </p>
      <h2>How long we keep it</h2>
      <p>
        We keep enquiry information for as long as needed to respond and, if we work together, for the duration of the engagement and any period
        required for legal or accounting purposes. You can ask us to delete an enquiry at any time.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal information, and to
        object to certain processing. To make a request, email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. We will respond
        within a reasonable time.
      </p>
      <h2>Security</h2>
      <p>
        We use encrypted connections, restrict database access to server-side code and keep credentials out of the browser. No system is
        perfectly secure, but we take reasonable steps to protect your information.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
    </LegalPage>
  );
}
