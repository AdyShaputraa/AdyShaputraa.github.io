import { RevealText } from "@/components/reveal-text";

export function SectionHeader({
  id,
  label,
  title,
  body,
  revealBody = false,
}: {
  id: string;
  label: string;
  title: string;
  body: string;
  revealBody?: boolean;
}) {
  const bodyClassName =
    "max-w-xl self-end text-pretty leading-relaxed text-muted";

  return (
    <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
      <div>
        <p className="font-mono text-sm text-accent">{label}</p>
        <RevealText
          as="h2"
          id={id}
          text={title}
          className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
        />
      </div>

      {revealBody ? (
        <RevealText as="p" text={body} className={bodyClassName} />
      ) : (
        <p className={bodyClassName}>{body}</p>
      )}
    </div>
  );
}
