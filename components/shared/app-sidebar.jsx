"use client";

import {
  Bell,
  Compass,
  FolderKanban,
  Home,
  MessageSquare,
  Plus,
  Settings,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/shared/logo";
import { UserMenu } from "@/components/shared/user-menu";
import { cn } from "@/lib/utils";

const NAV_GROUPS = [
  {
    label: "Discover",
    items: [
      { href: "/dashboard", label: "Home", icon: Home },
      { href: "/explore", label: "Explore", icon: Compass },
    ],
  },
  {
    label: "Your work",
    items: [
      { href: "/collaborations", label: "Collaborations", icon: Users },
      { href: "/projects", label: "Projects", icon: FolderKanban },
    ],
  },
  {
    label: "Inbox",
    items: [
      { href: "/messages", label: "Messages", icon: MessageSquare },
      { href: "/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "You",
    items: [
      { href: "/profile", label: "Profile", icon: User },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

const MOBILE_NAV = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/collaborations/new", label: "Create", icon: Plus },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/messages", label: "Messages", icon: MessageSquare },
];

function isActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar({ user }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col gap-6 border-r border-border/60 bg-sidebar px-3.5 py-5 md:flex">
      <div className="px-2">
        <Logo href="/dashboard" />
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="eyebrow px-2 pb-2">{group.label}</p>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[14px] transition-colors",
                      active
                        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground",
                    )}
                  >
                    {/* A spine marker for the active item — quieter than a filled pill. */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -left-3.5 h-4 w-[3px] rounded-r-full bg-primary transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <Icon className="size-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {user ? (
        <div className="border-t border-border/60 pt-3">
          <UserMenu user={user} />
        </div>
      ) : null}
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 z-40 grid grid-cols-5 border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
      {MOBILE_NAV.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 py-2.5 text-[11px] transition-colors",
              active ? "text-primary" : "text-muted-foreground",
            )}
          >
            <Icon className="size-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
