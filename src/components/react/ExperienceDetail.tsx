import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { experiencesData } from "@/data/mockMeta"

export default function ExperienceDetail() {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full max-w-2xl">
      {experiencesData.map((exp) => (
        <Dialog key={exp.id}>
          <DialogTrigger asChild>
            <button className="flex-1 w-full text-left group cursor-pointer">
              <div>
                <h4 className="text-xl font-bold group-hover:underline ">
                  {exp.role}
                </h4>
                <p className="text-gray-300 text-sm">
                  {exp.company} &bull; {exp.type} &bull; {exp.workMode}
                </p>
              </div>
              <div className="text-tertiary text-sm shrink-0 mt-1">
                {exp.startDate} &rarr; {exp.endDate}
              </div>
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{exp.role}</DialogTitle>
              <DialogDescription>
                {exp.company} &bull; {exp.type} &bull; {exp.workMode}
              </DialogDescription>
            </DialogHeader>

            <div className="text-sm text-muted-foreground">
              {exp.startDate} &mdash; {exp.endDate}
            </div>

            <Separator className="my-2" />

            <div className="space-y-4">
              <p className="text-sm text-foreground/80 leading-relaxed">
                {exp.description}
              </p>

              <div>
                <h5 className="text-sm font-semibold text-foreground mb-2">
                  Technologies
                </h5>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-primary/30 text-sky-100 text-xs font-normal border border-tertiary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-foreground mb-2">
                  Key Achievements
                </h5>
                <ul className="space-y-2">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                      <span className="text-tertiary mt-1.5 shrink-0">&bull;</span>
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}
