import { img } from "motion/react-client"
import { OrbitingCircles } from "../components/OrbitingCircles"

export function Frameworks() {
    const skills = [
        "nextjs",
        "expressjs",
        "nodejs",
        "tailwindcss",
        "vitejs",
        "mongodb",
        "mysql",
        "react",
        "JavaScript",
        "css3",
        "html5",
    ]
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <OrbitingCircles 
        iconSize={50}>
                {skills.map((skill, index) => (<Icon key={index} src={`/assets/logos/${skill}.svg`} />)
            )}
      </OrbitingCircles>
      <OrbitingCircles 
      iconSize={35} 
      radius={100} 
      reverse 
      speed={2}>
      {skills.reverse().map((skill, index) => (<Icon key={index} src={`/assets/logos/${skill}.svg`} />)
            )}
      </OrbitingCircles>
    </div>
  )
}

const Icon = ({src}) => (
    <img src={src} alt="" className="duration-200 hover:scale-110 rounded-sm" />
)






