/** Renders text with every "Y888" highlighted in neon pink, as in the design. */
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(Y888)/g).map((part, i) =>
        part === "Y888" ? (
          <span key={i} className="text-pink text-glow">
            Y888
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
