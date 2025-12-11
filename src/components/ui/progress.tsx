import * as React from "react"
import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { value?: number }
>(({ className, value = 0, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "relative h-3 w-full overflow-hidden rounded-full bg-slate-700 shadow-inner",
            className
        )}
        {...props}
    >
        <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500 ease-out rounded-full shadow-sm"
            style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
    </div>
))
Progress.displayName = "Progress"

export { Progress }
