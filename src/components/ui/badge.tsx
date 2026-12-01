import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap transition-[color,box-shadow,transform] [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-[var(--brand-50)] text-[var(--brand)] border-[var(--brand-100)]",
        brand: "bg-[var(--brand-50)] text-[var(--brand)] border-[var(--brand-100)]",
        hero: "bg-[var(--brand-100)] text-[var(--brand-hover)] border-[var(--brand-200)] font-bold h-9 px-4 text-xs rounded-full shadow-[var(--sh-xs)]",
        success: "bg-[var(--success-bg)] text-[var(--success)] border-[var(--success-border)]",
        danger: "bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger-border)]",
        warning: "bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning-border)]",
        info: "bg-[var(--info-bg)] text-[var(--info)] border-[var(--info-border)]",
        neutral: "bg-[var(--surface-2)] text-[var(--text-2)] border-[var(--border)]",
        glass: "bg-white/12 text-white border-white/20",
        free: "bg-[#ecfdf3] text-[#16a34a] border-[#bbf7d0] font-bold tracking-wide",
        secondary: "bg-[var(--surface-2)] text-[var(--text-2)] border-[var(--border)]",
        destructive: "bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger-border)]",
        outline: "border-[var(--border)] text-[var(--text)] bg-transparent",
        ghost: "hover:bg-[var(--surface-2)] text-[var(--text-2)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
