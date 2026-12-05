import { Download } from "lucide-react";
import { siteConfig } from "@/lib/site";

/**
 * The primary APK download button. It stays disabled until a verified
 * download URL is configured via NEXT_PUBLIC_APK_URL.
 */
export function DownloadButton({ className = "", label = "Download APK" }: { className?: string; label?: string }) {
  const url = siteConfig.apk.downloadUrl;
  if (!url) {
    return (
      <span className="inline-flex flex-col items-center gap-1.5">
        <button type="button" disabled aria-disabled="true" className={`btn btn-primary ${className}`} title="Download link coming soon">
          <Download className="size-4" aria-hidden />
          {label}
        </button>
        <span className="text-xs text-muted/80">Verified download link coming soon</span>
      </span>
    );
  }
  return (
    <a href={url} className={`btn btn-primary ${className}`} target="_blank" rel="nofollow noopener noreferrer">
      <Download className="size-4" aria-hidden />
      {label}
    </a>
  );
}
