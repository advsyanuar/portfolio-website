export interface Project {
    title: string;
    description: string;
    tags: string[];
    isCurrent?: boolean;
    notionLink?: string;
  }
export type Experience = {
    id: string
    role: string
    company: string
    type: string
    workMode: string
    startDate: string
    endDate: string
    description: string
    technologies: string[]
    achievements: string[]
  }
export type HobbyItem = {
  name: string
  icon: React.ReactNode
  imageUrl: string
}