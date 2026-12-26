import { ImageOff } from "lucide-react";

export default function ProductImagePlaceholder({
  className = "",
  compact = false,
}) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-bg to-brand-white text-center text-brand-muted ${className}`}
      role="img"
      aria-label="Imagen próximamente"
    >
      <span className="flex flex-col items-center gap-2 px-3">
        <ImageOff
          className={compact ? "size-5" : "size-8 sm:size-10"}
          aria-hidden
        />
        <span
          className={
            compact
              ? "sr-only"
              : "text-xs font-semibold uppercase tracking-[0.12em] sm:text-sm"
          }
        >
          Imagen próximamente
        </span>
      </span>
    </div>
  );
}
