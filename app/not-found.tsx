import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-14 text-center sm:py-20">
      <Image
        src="/images/404-controller.webp"
        alt="Sad pink game controller with a bandage and question marks"
        width={800}
        height={600}
        sizes="(min-width:640px) 420px, 86vw"
        className="art mx-auto h-auto w-full max-w-[420px]"
      />
      <p className="mt-2 text-6xl font-black text-pink text-glow">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/games" variant="dark">
          Explore Games
        </ButtonLink>
      </div>
    </section>
  );
}
