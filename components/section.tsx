import Link from "next/link";

/** Page heading in the same style as blog post titles. */
export function PageTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <header className="mb-8">
      <h1 className="title text-2xl font-semibold tracking-tighter">
        {children}
      </h1>
      {subtitle && (
        <p className="mt-2 text-[13px] text-neutral-600 dark:text-neutral-400">
          {subtitle}
        </p>
      )}
    </header>
  );
}

export function Section({
  id,
  title,
  more,
  children,
}: {
  id?: string;
  title: string;
  more?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mb-12 scroll-mt-8 border-l-2 border-border pl-5"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-medium tracking-tight">{title}</h2>
        {more && (
          <Link
            href={more.href}
            className="text-sm text-neutral-600 underline-offset-4 hover:text-neutral-800 hover:underline dark:text-neutral-400 dark:hover:text-neutral-200"
          >
            {more.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

const chipVariants = {
  default: "border-border text-muted-foreground",
  tech: "border-transparent bg-muted text-muted-foreground",
  highlight:
    "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200",
  active:
    "border-emerald-300 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300",
} as const;

export type ChipVariant = keyof typeof chipVariants;

export function Chip({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: ChipVariant;
}) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-xs leading-none ${chipVariants[variant]}`}
    >
      {children}
    </span>
  );
}

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>
          <Chip variant="tech">{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

/** Two-column row: title block on the left, date on the right. */
export function EntryHeader({
  title,
  subtitle,
  date,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  date?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <h3 className="font-medium tracking-tight">{title}</h3>
        {subtitle && (
          <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
            {subtitle}
          </p>
        )}
      </div>
      {date && (
        <p className="order-first shrink-0 text-sm tabular-nums text-muted-foreground sm:order-none">
          {date}
        </p>
      )}
    </div>
  );
}
