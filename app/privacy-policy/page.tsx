import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Read the Y888 Game website privacy policy: what information we collect, how we use cookies, how we protect data and the choices you have.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" subtitle="We value your privacy and protect your personal information" path="/privacy-policy" crumb="Privacy Policy" updated="5 December 2026">
      <p>
        This Privacy Policy explains how this Y888 Game information website (&quot;we&quot;, &quot;us&quot;) handles information when you visit
        it. It applies to this website only. The Y888 app itself is operated separately and has its own privacy terms, which you should read
        inside the app.
      </p>
      <h2>1. Information We Collect</h2>
      <h3>Information you give us</h3>
      <p>If you contact us, we receive the details you choose to share, such as your name, email address and message.</p>
      <h3>Information collected automatically</h3>
      <ul>
        <li>Basic technical data such as browser type, device type, approximate region and pages visited.</li>
        <li>Server logs used to keep the site secure and working properly.</li>
      </ul>
      <p>We do not ask for, and you should never send us, passwords, OTP codes, card numbers or other financial details.</p>
      <h2>2. How We Use Information</h2>
      <ul>
        <li>To answer your questions and support requests.</li>
        <li>To keep the website secure, prevent abuse and fix errors.</li>
        <li>To understand which pages are useful so we can improve content.</li>
      </ul>
      <h2>3. Cookies</h2>
      <p>
        We aim to use only essential cookies. If analytics or other optional cookies are added in future, this policy will be updated and,
        where required, your consent will be requested. You can block or delete cookies in your browser settings.
      </p>
      <h2>4. Sharing of Information</h2>
      <p>
        We do not sell your personal information. We may share limited data with service providers that host or secure the website, or when
        required by law.
      </p>
      <h2>5. Data Retention &amp; Security</h2>
      <p>
        We keep messages only as long as needed to respond and for reasonable record keeping. We use reasonable technical measures to protect
        information, but no method of transmission over the internet is completely secure.
      </p>
      <h2>6. Third-Party Links</h2>
      <p>
        This site may link to the Y888 app download or other websites. We are not responsible for the privacy practices of third parties;
        please review their policies.
      </p>
      <h2>7. Children</h2>
      <p>This website is intended for adults aged 18 and over. We do not knowingly collect information from anyone under 18.</p>
      <h2>8. Your Choices</h2>
      <p>
        You may ask us to access, correct or delete personal information you have sent us by using our <Link href="/contact">contact page</Link>.
      </p>
      <h2>9. Changes to This Policy</h2>
      <p>We may update this policy from time to time. The &quot;Last updated&quot; date above shows when it was last changed.</p>
    </LegalLayout>
  );
}
