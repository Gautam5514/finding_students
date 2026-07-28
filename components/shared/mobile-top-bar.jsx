import { Logo } from "@/components/shared/logo";
import { UserMenu } from "@/components/shared/user-menu";

/** The sidebar is hidden on small screens, so the account menu lives here. */
export function MobileTopBar({ user }) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border/70 bg-background/90 px-4 backdrop-blur-md md:hidden">
      <Logo href="/dashboard" />
      <div className="ml-auto w-44">
        <UserMenu user={user} />
      </div>
    </header>
  );
}
