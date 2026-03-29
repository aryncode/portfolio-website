import { button } from "motion/react-client"
import {AnimatePresence, motion} from "motion/react"
import { useState } from "react"


function CopyEmailButton() {
    const [copied, setCopied] = useState(false)
    const email = "karan9136004101@gmail.com"
    const copytoClipboard = () => {
        navigator.clipboard.writeText(email)
        setCopied(true)

        setTimeout(() => {
            setCopied(false)
        }, 2000)
    }
    
  return (
    <motion.button onClick={copytoClipboard}
    whileHover={{y:-5}}
    whileTap={{scale:1.05}}
    className="relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden">
        <AnimatePresence mode="wait">
        {copied?(<motion.p 
        key = "copied"
        initial={{y:-10, opacity:0}}
        animate={{y:0, opacity:1}}
        exit={{y:10, opacity:0}}
        transition={{duration: 0.1, ease: "easeInOut"}}
        className="flex items-center justify-center gap-2">
            <img src="assets/copy-done.svg" className="w-5" alt="copy icon" />
            Email has been copied!
        </motion.p>
        ) : (
        <motion.p 
        key = "copy"
        initial={{opacity:0}}
        animate={{opacity:1}}
        exit={{opacity:0}}
        transition={{duration: 0.1}}
        className="flex items-center justify-center gap-2">
            <img src="assets/copy.svg" alt="copy icon" className="w-5" />
            Copy Email Address</motion.p>)}
            </AnimatePresence>
    </motion.button>
        
  )
}

export default CopyEmailButton