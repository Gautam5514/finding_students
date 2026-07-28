import { AppSidebar, MobileNav } from "@/components/shared/app-sidebar";
import { MobileTopBar } from "@/components/shared/mobile-top-bar";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { auth } from "@/lib/auth";

/**
 * Chrome for the signed-in app. Explore is reachable while signed out, so the
 * layout falls back to the marketing header rather than rendering an empty
 * sidebar for visitors.
 */
export default async function AppLayout({ children }) {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    );
  }

  const user = {
    name: session.user.name,
    email: session.user.email,
    image: session.user.image,
    isVerifiedStudent: session.user.isVerifiedStudent,
  };

  return (
    <div className="flex min-h-full">
      <AppSidebar user={user} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar user={user} />
        <main className="flex-1 px-5 py-8 md:px-10 md:py-10">{children}</main>
        <MobileNav />
      </div>
    </div>
  );
}
