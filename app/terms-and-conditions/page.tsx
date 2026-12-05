import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Y888 Game website, including eligibility, acceptable use, third-party app downloads, liability and changes.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" subtitle="Please read our terms carefully" path="/terms-and-conditions" crumb="Terms & Conditions" updated="5 December 2026">
      <p>
        By using this website you agree to these Terms &amp; Conditions. If you do not agree, please do not use the site. These terms cover this
        informational website only; the Y888 app has its own terms set by its operator.
      </p>
      <h2>1. Eligibility</h2>
      <p>
        You must be at least 18 years old to use this website. You are responsible for making sure that downloading and using the Y888 app is
        legal where you live.
      </p>
      <h2>2. Nature of the Website</h2>
      <p>
        This website provides general information about the Y888 Game app, its games and how to install it. Content is provided for
        information only and may change without notice.
      </p>
      <h2>3. Acceptable Use</h2>
      <ul>
        <li>Do not use the site for any unlawful purpose.</li>
        <li>Do not attempt to disrupt, hack or overload the website.</li>
        <li>Do not copy or republish our content or artwork without permission.</li>
      </ul>
      <h2>4. Third-Party App and Links</h2>
      <p>
        The Y888 app and any external links are provided by third parties. We do not control and are not responsible for their content,
        availability, policies, payments or outcomes. Your use of the app is governed by the operator&apos;s terms.
      </p>
      <h2>5. No Guarantees</h2>
      <p>
        We work to keep information accurate, but we do not guarantee that it is complete, current or error-free. Games may involve
        financial risk, and no outcome or winnings are ever guaranteed.
      </p>
      <h2>6. Limitation of Liability</h2>
      <p>
        To the extent permitted by law, we are not liable for any loss or damage arising from your use of this website, the Y888 app, or
        reliance on any information published here.
      </p>
      <h2>7. Intellectual Property</h2>
      <p>The design, text and original artwork on this website belong to their respective owners and are protected by applicable laws.</p>
      <h2>8. Changes</h2>
      <p>We may update these terms at any time. Continued use of the site after changes means you accept the updated terms.</p>
      <h2>9. Contact</h2>
      <p>
        Questions about these terms? Reach us via our <Link href="/contact">contact page</Link>.
      </p>
    </LegalLayout>
  );
}
