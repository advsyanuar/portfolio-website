import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
  } from "@/components/ui/hover-card";

const PreferredLocations = ({title}: {title: string}) => {
  return (
    <HoverCard>
        <HoverCardTrigger>
          <span className="inline-flex items-center gap-2 px-4 py-1 bg-tertiary/10 text-tertiary text-xs border border-tertiary/20 pointer-events-none">
            <span className="w-2 h-2 bg-tertiary rounded-full"></span>
            <p className="uppercase font-semibold">{title}</p>
          </span>
        </HoverCardTrigger>
        <HoverCardContent className="w-fit">
          <h3 className="font-semibold text-sm">Preferred Work Locations</h3>
          <ul>
            <li>Jakarta</li>
            <li>Surabaya</li>
            <li>Malang</li>
          </ul>
        </HoverCardContent>
      </HoverCard>
  )
}

export default PreferredLocations