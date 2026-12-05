import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Responsible Gaming – Play Safely, 18+ Only",
  description: "Responsible gaming guidance for Y888 Game players: 18+ age restriction, setting time and money limits, warning signs and where to find support.",
  path: "/responsible-gaming",
});

export default function ResponsibleGamingPage() {
  return (
    <LegalLayout title="Responsible Gaming" subtitle="Play responsibly and ensure you are 18+" path="/responsible-gaming" crumb="Responsible Gaming" updated="5 December 2026">
      <p>
        Gaming should always be entertainment — never a way to make money or escape problems. These guidelines help you enjoy Y888 Game safely
        and stay in control.
      </p>
      <h2>18+ Only</h2>
      <p>
        Y888 is intended strictly for adults aged 18 and over. Parents and guardians can use device-level parental controls (such as Google
        Family Link) to stop minors installing or opening gaming apps.
      </p>
      <h2>Set Your Limits</h2>
      <ul>
        <li>Decide on a time limit and a spending limit before you start — and stick to them.</li>
        <li>Only use money you can afford to lose; never borrow to play.</li>
        <li>Take regular breaks and set an alarm to remind you.</li>
        <li>Never try to win back losses (&quot;chasing&quot;).</li>
        <li>Avoid playing when you are stressed, upset, tired or have been drinking.</li>
      </ul>
      <h2>Warning Signs</h2>
      <ul>
        <li>Spending more time or money than you planned.</li>
        <li>Hiding your gaming from family or friends.</li>
        <li>Feeling anxious or irritable when you are not playing.</li>
        <li>Neglecting work, study, sleep or relationships.</li>
      </ul>
      <p>If any of these sound familiar, take a break and talk to someone you trust.</p>
      <h2>Getting Help</h2>
      <p>
        Speak to a trusted friend, family member or a doctor or counsellor. International support services such as Gamblers Anonymous run
        free, confidential meetings. Many apps also let you request account limits or self-exclusion — contact the app&apos;s official support
        to ask.
      </p>
      <h2>Our Commitment</h2>
      <p>
        We do not promise winnings, we only publish verified offers, and we place responsible gaming information throughout this site. If you
        have suggestions, please <Link href="/contact">contact us</Link>.
      </p>
    </LegalLayout>
  );
}
