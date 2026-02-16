type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          {eyebrow}
        </p>
      ) : null}

      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>

      {subtitle ? (
        <p className="mt-3 text-base leading-7 text-zinc-600">{subtitle}</p>
      ) : null}
    </div>
  );
}
