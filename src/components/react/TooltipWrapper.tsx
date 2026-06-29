import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import type { ReactNode } from "react"

const TooltipWrapper = ({ children, info }: { children: ReactNode, info: string }) => {
  return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger>{children}</TooltipTrigger>
            <TooltipContent side="right">
                <p>{info}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  )
}

export default TooltipWrapper