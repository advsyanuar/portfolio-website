import { hobbiesData } from "@/data/mockMeta"

const HobbyBento = () => {
  return (
    <div className="grid grid-cols-3 gap-2 w-full">
      {hobbiesData.map((hobby, i) => {
        const isLastFull = i === hobbiesData.length - 1
        return (
          <div
            key={hobby.name}
            className={`relative overflow-hidden group cursor-pointer ${isLastFull ? "col-span-2" : ""}`}
            style={{ height: isLastFull ? "4.5rem" : "4.5rem" }}
          >
            <img
              src={hobby.imageUrl}
              alt={hobby.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gray-900/60" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-primary/50 transition-all duration-300" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-1.5 text-white">
              <span className="opacity-80 group-hover:opacity-100 transition-opacity">
                {hobby.icon}
              </span>
              <span className="text-xs font-semibold tracking-wider uppercase drop-shadow-md">
                {hobby.name}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default HobbyBento