import type { Project } from '@/types/common'

const ProjectItem = ({project}: {project: Project}) => {
  return (
    <div className="min-w-[200px] md:min-w-[350px] group border border-secondary py-2.5 px-4 hover:scale-102 transition-transform">
        <div className="flex items-center justify-between w-full mb-2">
            <h4 className="text-ls font-bold ">{project.title}</h4>
            {project.isCurrent && 
            <span className="inline-flex items-center gap-2 px-2 py-1 bg-tertiary/10 text-yellow-300 text-xs border border-yellow-200/20">
                Current
            </span>}
        </div>
        <p className="text-gray-300 text-sm mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-surface-variant/60 text-xs text-on-surface-variant">
                {tag}
            </span>
            ))}
        </div>
    </div> 
  )
}

export default ProjectItem