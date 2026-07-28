export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
      {/* A faint grid, so empty space reads as prepared rather than broken. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div className="relative">
        {Icon ? (
          <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border/70 bg-background text-muted-foreground">
            <Icon className="size-5" />
          </span>
        ) : null}
        <h2 className="mt-5 text-[17px] font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
      </div>
    </div>
  );
}
