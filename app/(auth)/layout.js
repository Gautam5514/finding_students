import Image from "next/image";
import Link from "next/link";

import { Logo } from "@/components/shared/logo";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-full lg:grid-cols-[minmax(0,1.05fr)_minmax(460px,0.95fr)]">
      <aside className="relative hidden min-h-screen overflow-hidden bg-primary lg:block">
        <Image
          src="/images/finding-auth-journey.png"
          alt="Two students following different paths toward a shared creative project"
          fill
          priority
          sizes="55vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#121b45]/80 via-[#121b45]/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
          <p className="text-[11px] font-medium tracking-[0.14em] text-white/60 uppercase">
            Finding
          </p>
          <p className="display mt-4 max-w-lg text-[2.25rem] text-balance text-white">
            The best work starts when different strengths meet.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
            Find people who fit the goal, the schedule, and the commitment.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="mx-auto flex h-16 w-full max-w-xl items-center px-5">
          <Logo />
        </header>

        <main className="flex flex-1 items-center justify-center px-5 py-12">
          <div className="w-full max-w-100">{children}</div>
        </main>

        <footer className="mx-auto w-full max-w-xl px-5 py-8 text-center text-[13px] text-muted-foreground">
          <Link href="/terms" className="transition-colors hover:text-foreground">
            Terms
          </Link>
          <span className="mx-2.5 text-border">·</span>
          <Link href="/privacy" className="transition-colors hover:text-foreground">
            Privacy
          </Link>
          <span className="mx-2.5 text-border">·</span>
          <Link href="/safety" className="transition-colors hover:text-foreground">
            Safety
          </Link>
        </footer>
      </div>
    </div>
  );
}
