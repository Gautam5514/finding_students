import Link from "next/link";

import { Button } from "@/components/ui/button";

/**
 * A link styled as a button.
 *
 * Base UI's Button assumes a native <button> unless told otherwise, so
 * rendering an anchor needs `nativeButton={false}` — without it the component
 * warns and keeps button semantics on an element that isn't one. Wrapping it
 * once here keeps that detail out of every call site.
 */
export function ButtonLink({ href, children, ...props }) {
  return (
    <Button render={<Link href={href} />} nativeButton={false} {...props}>
      {children}
    </Button>
  );
}
