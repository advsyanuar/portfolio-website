import {
  ChevronDownIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SiGmail, SiWhatsapp } from "react-icons/si"

export function ContactMeButton() {
  return (
    <ButtonGroup>
      <Button variant="default" size="sm">Contact Me</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="default" size="icon-sm" className="p-4">
            <ChevronDownIcon size={18} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <a href="mailto:adinagyanuar@gmail.com">
              <DropdownMenuItem>
                <SiGmail />
                Email
              </DropdownMenuItem>
            </a>
            <DropdownMenuItem>
              <SiWhatsapp />
              Chat
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
