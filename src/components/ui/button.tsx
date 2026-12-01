import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[12px] text-[13.5px] font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] outline-none active:translate-y-px focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--cta)] bg-[image:var(--grad-cta)] text-white shadow-[var(--sh-cta)] hover:bg-[image:var(--grad-cta-hover)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-12px_rgba(109,40,217,0.65)] after:content-[''] after:absolute after:top-0 after:-left-[60%] after:w-[40%] after:h-full after:bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.45),transparent)] after:skew-x-[-20deg] hover:after:left-[130%] after:transition-[left] after:duration-600",
        primary:
          "bg-[var(--cta)] bg-[image:var(--grad-cta)] text-white shadow-[var(--sh-cta)] hover:bg-[image:var(--grad-cta-hover)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-12px_rgba(109,40,217,0.65)] after:content-[''] after:absolute after:top-0 after:-left-[60%] after:w-[40%] after:h-full after:bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.45),transparent)] after:skew-x-[-20deg] hover:after:left-[130%] after:transition-[left] after:duration-600",
        outline:
          "border border-[1.5px] border-[var(--brand)] bg-[var(--surface)] text-[var(--brand)] shadow-[var(--sh-xs)] hover:bg-[var(--brand-50)] hover:text-[var(--brand-hover)] hover:-translate-y-0.5 hover:shadow-[var(--sh-card)]",
        "outline-brand":
          "border border-[1.5px] border-[var(--brand)] bg-[var(--surface)] text-[var(--brand)] shadow-[var(--sh-xs)] hover:bg-[var(--brand-50)] hover:text-[var(--brand-hover)] hover:-translate-y-0.5 hover:shadow-[var(--sh-card)]",
        secondary:
          "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--sh-xs)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:-translate-y-0.5 hover:shadow-[var(--sh-card)]",
        ghost:
          "bg-transparent text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
        destructive:
          "bg-[var(--danger)] text-white hover:opacity-90 hover:-translate-y-0.5 shadow-sm",
        white:
          "bg-white text-[var(--navy)] shadow-md hover:bg-slate-50 hover:-translate-y-0.5",
        glass:
          "border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5",
        success:
          "bg-[#16a34a] text-white shadow-[var(--sh-green)] hover:bg-[#15803d] hover:-translate-y-0.5",
        link: "text-[var(--brand)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3.5",
        xs: "h-6 gap-1 rounded-[7px] px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[8px] px-3 text-[12.5px] has-[>svg]:px-2.5",
        lg: "h-12 rounded-[12px] px-5.5 text-[15px] has-[>svg]:px-4.5",
        xl: "h-[52px] rounded-[14px] px-7 text-[16px] font-bold has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
        icon: "size-9.5 rounded-[10px]",
        "icon-xs": "size-6 rounded-[7px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-[8px]",
        "icon-lg": "size-11 rounded-[12px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
