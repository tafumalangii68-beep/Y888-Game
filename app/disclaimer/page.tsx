import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description: "Y888 Game website disclaimer: informational purpose, no affiliation guarantees, third-party app risks, financial risk and age restrictions.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalLayout title="Disclaimer" subtitle="Important information about this website" path="/disclaimer" crumb="Disclaimer" updated="5 December 2026">
      <p>
        The information on this website is published in good faith for general informational purposes only. Y888 is presented for
        entertainment purposes only.
      </p>
      <h2>Informational Website</h2>
      <p>
        This site explains the Y888 Game app, its features and installation. We do not operate games, hold player funds or process
        payments, and we cannot access or manage player accounts.
      </p>
      <h2>Financial Risk</h2>
      <p>
        Some games in the app may involve real money depending on how the operator runs them. Such games carry a real risk of financial loss.
        Never spend money you cannot afford to lose, and never treat gaming as a way to earn income.
      </p>
      <h2>Legal Responsibility</h2>
      <p>
        Laws on online gaming differ between countries and regions. It is your responsibility to check and follow the laws that apply to you
        before downloading or using the app.
      </p>
      <h2>Accuracy of Information</h2>
      <p>
        APK details, promotions and game lists can change at any time. We only publish details we have verified, but we cannot guarantee
        that all information is current.
      </p>
      <h2>Downloads</h2>
      <p>
        Installing apps from outside the Play Store carries risk. Download only from the verified link on our Download page and follow our{" "}
        <Link href="/download">security guidance</Link>.
      </p>
      <h2>Age Restriction</h2>
      <p>
        This website and the Y888 app are for adults aged 18+ only. Read our <Link href="/responsible-gaming">Responsible Gaming</Link> page for
        help staying in control.
      </p>
    </LegalLayout>
  );
}
