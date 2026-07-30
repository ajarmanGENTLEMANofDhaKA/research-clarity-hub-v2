import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png.asset.json";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="AI Research Paper Assistant logo"
      className={cn("size-9 rounded-md object-cover object-top", className)}
      width={72}
      height={72}
    />
  );
}

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-tight text-navy">AI RESEARCH</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
            Paper Assistant
          </span>
        </span>
      )}
    </Link>
  );
}
