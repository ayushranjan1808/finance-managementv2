import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
    "inline-flex items-center rounded-lg border px-3 py-1 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    {
        variants: {
            variant: {
                default:
                    "border-transparent bg-[#3B82F6] text-white shadow-sm hover:shadow-md",
                secondary:
                    "border-transparent bg-[#0EA5E9] text-white shadow-sm hover:shadow-md",
                destructive:
                    "border-transparent bg-[#EF4444] text-white shadow-sm hover:shadow-md",
                success:
                    "border-transparent bg-[#22C55E] text-white shadow-sm hover:shadow-md",
                outline: "border-slate-600 text-slate-300 bg-transparent hover:bg-slate-800",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}

export { Badge, badgeVariants }
