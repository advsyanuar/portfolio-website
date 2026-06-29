import { socialLinksData } from '@/data/mockMeta';

type SocialLink = typeof socialLinksData[0];
const SocialLinks = () => {
  return (
    <ul className='grid grid-cols-2 items-start gap-2 w-full'>
        {socialLinksData.map((social, i) => 
            <li key={`icon-${social.label}-${i}`} className='w-full'>
                <LinkItem data={social}/>
            </li>
        )}
    </ul>
  )
}


const LinkItem = ({ data }: { data: SocialLink }) => {
    return(
      <a href={data.href} target='_blank' className="flex items-center gap-3 p-2 w-full bg-surface-variant/20 border border-primary/10 hover:bg-primary/50 transition-colors group/social">
        <data.icon className="text-gray-200 size-5 group-hover/social:scale-110 group-hover/social:text-sky-300 transition-transform" />
        <span className="text-sm capitalize group-hover/social:text-sky-300 group-hover/social:font-semibold">{data.label}</span>
      </a>
      )
}
export default SocialLinks