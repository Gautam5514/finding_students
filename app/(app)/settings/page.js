import { BadgeCheck, ChevronRight, ShieldAlert, UserPen } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { SignOutButton } from "@/components/shared/sign-out-button";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";

export const metadata = { title: "Settings" };

function Row({ href, icon: Icon, title, description, trailing }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/60"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{title}</span>
        <span className="block text-[13px] text-muted-foreground">{description}</span>
      </span>
      {trailing}
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const verified = session.user.isVerifiedStudent;

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <PageHeader title="Settings" description={session.user.email} />

      <div className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
        <Row
          href="/settings/profile"
          icon={UserPen}
          title="Profile"
          description="Skills, availability, goals and links"
        />
        <Row
          href="/settings/verification"
          icon={verified ? BadgeCheck : ShieldAlert}
          title="Student verification"
          description={
            verified
              ? "Your student status is confirmed"
              : "Required before you can post or apply"
          }
          trailing={
            verified ? (
              <Badge className="bg-success text-success-foreground">Verified</Badge>
            ) : (
              <Badge variant="secondary" className="capitalize">
                {session.user.verificationStatus}
              </Badge>
            )
          }
        />
      </div>

      <div className="rounded-2xl border border-border/70 bg-card p-5">
        <h2 className="text-sm font-semibold">Session</h2>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Signs you out on this device.
        </p>
        <div className="mt-4">
          <SignOutButton />
        </div>
      </div>
    </div>
  );
}
