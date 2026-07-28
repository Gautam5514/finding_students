import { Bell } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Notification from "@/models/Notification";

export const metadata = { title: "Notifications" };

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const units = [
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];
  for (const [label, size] of units) {
    if (seconds >= size) return `${Math.floor(seconds / size)}${label} ago`;
  }
  return "just now";
}

export default async function NotificationsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const notifications = await Notification.find({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  // Opening the page is the read receipt.
  if (notifications.some((item) => !item.readAt)) {
    await Notification.updateMany(
      { userId: session.user.id, readAt: null },
      { $set: { readAt: new Date() } },
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <PageHeader title="Notifications" />

      {notifications.length ? (
        <ul className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
          {notifications.map((item) => {
            const content = (
              <>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  {item.body ? (
                    <p className="mt-0.5 text-[13px] text-muted-foreground">
                      {item.body}
                    </p>
                  ) : null}
                </div>
                <span className="shrink-0 text-[12px] text-muted-foreground">
                  {timeAgo(item.createdAt)}
                </span>
              </>
            );

            return (
              <li key={item._id.toString()}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-muted/60"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex items-start gap-4 px-5 py-4">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState
          icon={Bell}
          title="Nothing yet"
          description="Applications, invitations, milestone reminders and review requests land here."
        />
      )}
    </div>
  );
}
