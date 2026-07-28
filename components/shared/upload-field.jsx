"use client";

import { FileCheck2, Loader2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function formatSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Uploads a file straight to Cloudinary using a signature minted by our API.
 * The file never touches our server, so a large scan doesn't tie up a route
 * handler — but folder, delivery type and limits are still server-decided.
 */
export function UploadField({
  kind,
  label = "Upload a file",
  hint,
  accept = "image/*",
  value,
  onChange,
  className,
}) {
  const inputRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  async function handleFile(file) {
    if (!file) return;
    setError("");
    setStatus("signing");

    try {
      const signatureResponse = await fetch("/api/uploads/signature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind }),
      });
      if (!signatureResponse.ok) throw new Error("Could not start the upload");
      const { data: signed } = await signatureResponse.json();

      if (file.size > signed.maxBytes) {
        throw new Error(`That file is over ${formatSize(signed.maxBytes)}`);
      }
      if (signed.formats.length && !signed.formats.includes(file.type)) {
        throw new Error("That file type isn't accepted");
      }

      setStatus("uploading");

      // Field names and values must match what was signed exactly.
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", signed.apiKey);
      form.append("timestamp", String(signed.timestamp));
      form.append("signature", signed.signature);
      form.append("folder", signed.folder);
      form.append("type", signed.type);
      form.append("context", signed.context);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signed.cloudName}/${signed.resourceType}/upload`,
        { method: "POST", body: form },
      );

      const result = await uploadResponse.json();
      if (!uploadResponse.ok) {
        throw new Error(result?.error?.message ?? "Cloudinary rejected the upload");
      }

      setFileName(file.name);
      setStatus("done");
      onChange?.({
        url: result.secure_url,
        publicId: result.public_id,
        type: file.type,
        name: file.name,
      });
    } catch (uploadError) {
      setStatus("idle");
      setError(uploadError.message ?? "Upload failed. Try again.");
    }
  }

  function clear() {
    setFileName("");
    setStatus("idle");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
    onChange?.(null);
  }

  const busy = status === "signing" || status === "uploading";
  const uploaded = status === "done" || Boolean(value);

  return (
    <div className={cn("space-y-2", className)}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      {uploaded ? (
        <div className="flex items-center gap-3 rounded-xl border border-success/40 bg-success/8 px-4 py-3">
          <FileCheck2 className="size-4 shrink-0 text-success" />
          <span className="min-w-0 flex-1 truncate text-[14px]">
            {fileName || "File uploaded"}
          </span>
          <button
            type="button"
            onClick={clear}
            aria-label="Remove file"
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start rounded-xl border-dashed"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          {busy ? "Uploading…" : label}
        </Button>
      )}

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
