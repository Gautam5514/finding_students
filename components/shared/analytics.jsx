"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { logAnalyticsEvent } from "@/lib/firebase/client";

/**
 * Firebase Analytics doesn't see client-side navigations in an SPA router, so
 * page_view is reported manually on every path change.
 */
export function Analytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    logAnalyticsEvent("page_view", {
      page_path: query ? `${pathname}?${query}` : pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, searchParams]);

  return null;
}
