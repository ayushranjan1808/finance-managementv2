import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
    {
        variants: {
            variant: {
                default: "bg-[#3B82F6] text-white shadow-lg hover:bg-[#2563EB] hover:shadow-xl hover:scale-105",
                destructive:
                    "bg-[#EF4444] text-white shadow-lg hover:bg-red-600 hover:shadow-xl hover:scale-105",
                outline:
                    "border-2 border-slate-600 bg-transparent hover:bg-slate-800 hover:border-blue-400 text-white",
                secondary:
                    "bg-[#1E293B] text-white shadow-lg hover:bg-slate-700 hover:shadow-xl hover:scale-105",
                success:
                    "bg-[#22C55E] text-white shadow-lg hover:bg-green-600 hover:shadow-xl hover:scale-105",
                ghost: "hover:bg-slate-800 hover:text-white text-slate-300",
                link: "text-blue-400 underline-offset-4 hover:underline hover:text-blue-300",
            },
            size: {
                default: "h-11 px-6 py-3",
                sm: "h-9 rounded-lg px-4 text-xs",
                lg: "h-12 rounded-xl px-8 text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
