import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHeader } from "@/components/PageHeader";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "Y888 Game FAQs – APK, Install & Safety",
  description:
    "Answers to common Y888 Game questions: what Y888 is, how to download and install the Y888 APK, Android and iOS availability, safety, age limits and support.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHeader title="Y888 Game FAQs" subtitle="Frequently asked questions about the Y888 APK, installation and safety" crumbs={[{ label: "FAQs", href: "/faqs" }]} />
      <section aria-label="Questions and answers" className="mx-auto mt-10 max-w-3xl px-4 sm:px-6">
        <FaqAccordion items={faqs} />
      </section>
      <section className="mx-auto mt-10 max-w-3xl px-4 sm:px-6">
        <div className="card flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <span className="icon-tile size-14 shrink-0 rounded-full">
            <MessageCircleQuestion className="size-7" aria-hidden />
          </span>
          <div className="flex-1">
            <h2 className="text-lg font-bold">Still have questions?</h2>
            <p className="text-muted">Contact our support team, or read the <Link href="/how-to-install" className="text-pink underline underline-offset-2">install guide</Link>.</p>
          </div>
          <ButtonLink href="/contact">
            Contact Us <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>
      <RelatedPages current="/faqs" />
    </>
  );
}
