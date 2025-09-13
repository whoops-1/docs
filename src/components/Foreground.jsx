import React, {useRef, useState} from 'react'
import Card from './Card.jsx'
export default function Foreground(){
  const data = [
    {
      desc: "This is the damn description",
      close: false,
      fileData: ".9mb",
      tag: {
        tagTitle: "Download Not!",
        tagColor: "blue",
        tagClose: true
      }
    },
    {
      desc: "This is the damn description idk what im writing just increasing the length",
      close: true,
      fileData: "12.3mb",
      tag: {
        tagTitle: "Download Not!",
        tagColor: "blue",
        tagClose: false
      }
    },
    {
      desc: "This is the damn description oh lol what the hell is this man? wtf ",
      close: false,
      fileData: ".69mb",
      tag: {
        tagTitle: "Upload here",
        tagColor: "green",
        tagClose: true
      }
    },
  ]
  const ref = useRef(null)
  return(      
   <div ref={ref} className="absolute z-[3] w-full h-screen p-2 flex flex-wrap gap-5 overflow-scroll">
      
      {data.map((items,index) => (
        <Card data={items} reference={ref}/>
      ))}
       
  </div>
    )
}