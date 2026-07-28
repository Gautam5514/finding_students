/**
 * Shared shell for the written pages — policies, audience pages, company
 * pages. Keeps one measure and one rhythm across all of them.
 */
export function ProsePage({ eyebrow, title, intro, updated, children }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-20 md:py-28">
      <header>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display mt-5 text-5xl text-balance md:text-6xl">{title}</h1>
        {intro ? (
          <p className="mt-7 text-[17px] leading-relaxed text-muted-foreground">
            {intro}
          </p>
        ) : null}
        {updated ? (
          <p className="mt-6 font-mono text-[11px] text-muted-foreground">
            Last updated {updated}
          </p>
        ) : null}
      </header>

      <div className="mt-14 space-y-10">{children}</div>
    </div>
  );
}

export function ProseSection({ title, children }) {
  return (
    <section className="border-t border-border/70 pt-8">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function ProseList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden className="text-primary">
            ·
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
