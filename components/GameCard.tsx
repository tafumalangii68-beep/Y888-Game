import Image from "next/image";
import Link from "next/link";
import type { Game } from "@/lib/games";

type Props = { game: Game; showDescription?: boolean; sizes?: string };

export function GameCard({ game, showDescription = false, sizes = "(min-width:1024px) 200px, (min-width:640px) 30vw, 46vw" }: Props) {
  const media = (
    <div className="relative aspect-[6/5] overflow-hidden">
      <Image
        src={game.image}
        alt={`${game.title} game on Y888`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" aria-hidden />
      <h3 className="absolute inset-x-0 bottom-2 text-center text-lg font-extrabold text-white drop-shadow sm:text-xl">{game.title}</h3>
    </div>
  );

  if (!showDescription) {
    return (
      <Link href={`/games#${game.slug}`} className="card card-hover group block overflow-hidden" aria-label={`${game.title} – view game details`}>
        {media}
      </Link>
    );
  }

  return (
    <article id={game.slug} data-category={game.category} className="card card-hover group scroll-mt-24 overflow-hidden">
      {media}
      <div className="p-4">
        <span className="inline-block rounded-full border border-line/50 px-2.5 py-0.5 text-xs font-semibold text-pink">{game.category}</span>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{game.description}</p>
      </div>
    </article>
  );
}
