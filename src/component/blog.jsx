import React from 'react'

export default function Blog({image,title,date, message}) {
  return (
    <div className='flex flex-col sm:flex-row w-full h-fit rounded-lg overflow-hidden'>
      <img src={image} className='h-full sm:w-1/3'/>
      <div className='flex flex-col justify-start h-56  px-4'><h1 className='text-lg  font-lato text-[#45223A]'>{title}</h1>
      <h1 className='text-sm pt-3 line-clamp-5 font-montserrat'>{message}</h1>
      <h1 className='mt-auto ml-auto text-xs text-[#45223A]'>{date}</h1>
      </div>
      
    </div>
  )
}
