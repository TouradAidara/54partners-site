import { cn } from "@/lib/utils"

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <div className={cn("mb-4 flex items-center gap-3", className)}>
      <span className={cn("h-px w-8 flex-none", tone === "dark" ? "bg-gold-light" : "bg-gold")} aria-hidden="true" />
      <span
        className={cn(
          "text-xs font-semibold tracking-[0.22em] uppercase",
          tone === "dark" ? "text-gold-light" : "text-gold-dark",
        )}
      >
        {children}
      </span>
    </div>
  )
}
