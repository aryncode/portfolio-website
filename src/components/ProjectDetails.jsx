import {motion} from 'motion/react'


const ProjectDetails = ({title, description, subDescription, tags, href, image, closeModal}) => {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm'>
        <motion.div className='relative max-w-2xl border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10'
        initial={{opacity: 0, scale: 0.5}}
        animate={{opacity: 1, scale: 1}}
        >
            <button onClick={closeModal} className='absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500'>
                <img src="assets/close.svg" alt="" className='w-6 h-6'/>
            </button>
            <img src={image} alt={title} className='w-full rounded-t-2xl'/>
            <div className='p-5'>
                <h5 className='mb-5 text-2xl font-bold text-white '>{title}</h5>
                <p className='mb-3 font-normal text-neutral-400'>{description}</p>
                {subDescription.map((subDesc, index)=>(<p className='mb-3 font-normal text-neutral-400'>{subDesc}</p>))}
                <div className='flex items-center justify-between mt-4'>
                    <div className='flex flex-row gap-5 mt-5 mb-4'>
                        {tags.map((tag)=>(
                            <div key={tag.id} className="relative group">
                                <img src={tag.path} alt={tag.name} className='rounded-lg size-10 hover-animation '/>
                                <span className="absolute px-2 py-1 mb-1 text-xs text-white transition-opacity duration-300 transform -translate-x-1/2 bg-black rounded opacity-0 pointer-events-none -top-8 left-1/2 group-hover:opacity-100 whitespace-nowrap">
                                    {tag.name}
                                </span>
                            </div>
                        ))}
                    </div>
                    <a href={href} className='inline-flex items-center gap-1 font-medium hover-animation cursor-pointer'>View Project <img src="assets/arrow-up.svg" className='size-4' alt="" /></a>
                </div>
            </div>
        </motion.div>
    </div>
  )
}

export default ProjectDetails