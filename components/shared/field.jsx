import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Label + control + error, so every form in the app reports errors the same way. */
export function Field({ label, htmlFor, error, hint, className, children }) {
  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <Label htmlFor={htmlFor} className="text-[13px]">
          {label}
        </Label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[13px] text-destructive" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[13px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
