import { motion } from "motion/react"
export default function Card({data, reference}){
  return(
    <motion.div drag dragConstraints={reference} dragElastic={0.2} whileDrag={{scale:1.5}} dragTransition={{ min: 0, max: 100, bounceStiffness: 100
  }} className="relative w-40 h-52 md:w-60 md:h-72 rounded-[40px] md:rounded-[45px] bg-zinc-900/90 text-white md:px-5 md:py-10 px-2 py-3 overflow-hidden">
      <i className="ri-file-text-line block "></i>
      <p className="leading-tight text-xs md:text-sm font-semibold mt-2">{data.desc}</p>
      <div  className="footer w-full bottom-0 absolute left-0 ">
        
        <div className="flex w-full justify-between items-center py-3 md:px-8 px-4">
          
          <h5>{data.fileData}</h5>
          
          <span className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-200 p-1 text-black hover:bg-zinc-600 hover:text-white">
            {data.close ? <i class="ri-close-line"></i> : <i className="ri-download-2-line font-semibold "></i> }
          </span>
        </div>
        {data.tag.tagClose && (
           
        <div className={`w-full py-4 ${data.tag.tagColor === "green" ? "bg-green-600" : "bg-blue-600"} flex items-center justify-center`}>
          <h3 className="text-sm font-semibold">{data.tag.tagTitle}</h3>
        </div>
         
         ) 
        }
      </div>
    </motion.div>
    )
}