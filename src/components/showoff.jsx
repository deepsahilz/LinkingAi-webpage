import React from 'react'
import Bracketline from './bracketline'

import box1 from '../assets/podcaster.jpg'
import box2 from '../assets/la_1.jpg'
import box3 from '../assets/la_2.jpg'
import box4 from '../assets/la_3.jpg'


const bentodata=[
  {title:"AI Image generation",
  text:"Create stunning visuals and high quality images in seconds to enhance your content with custom colors, styles and elements",
  imageurl: box1,
  },
  {title:"Ai video generation",
  text:"No need to search for stock footages. Create professional high quality videos with your prompts. ",
  imageurl: box2,
  },
  {title:"Content writing",
  text:"Craft content effortlessly, write engaging SEO-optimized blogs, articles and scripts tailored to your audience interest.",
  imageurl: box3,
  },
  {title:"Ai Analytics",
  text:"Understand your impact, Track engagement metrics,identify trends and recieve actionnable recommendation to optimize your content strategy",
  imageurl: box4,
  },
  // {title:"Ai Analytics",
  // text:"Understand your impact, Track engagement metrics,identify trends and recieve actionnable recommendation to optimize your content strategy",
  // imageurl: box4,
  // },

]

const showoff = () => {
  return (
    <div className='relative py-20 md:px-20 px-10 mb-10 '>

      <h2 className='headlinex text-center text-white mb-8 mx-auto lg:max-w-max md:tracking-normal'><span className='bg-bloopy bg-clip-text text-transparent inline-block leading-none font-bold '>FUSION</span>, the ultimate tool for content creation</h2>
      
      <Bracketline className="text-n-3 mb-20 md:mb-12 ">All-in-one platform to create images,videos,scripts </Bracketline>
      {/* <div className="flex items-center justify-between mx-auto w-[50rem] h-[2.5rem] mb-20 bg-zinc-900 border border-zinc-700 rounded-full">
        <h4 className='text-neutral-400 ml-5'>/imagine . . .</h4>
        <img className='w-6 mr-5  ' src={load} />
      </div> */}


      <div className="grid md:grid-cols-2  gap-4 auto-rows-[50vh] md:auto-rows-[6.25rem]">{bentodata.map((item,i)=>(

        <div className={`flex relative cursor-pointer  overflow-hidden flex-col justify-center items-center border-2 border-neutral-800 bg-zinc-900 rounded-xl transition-colors  

        ${i===0? "md:row-span-4":""} 
        ${i===1||i===3? " md:row-span-3 ":""} 
        ${i===2? "md:row-span-4":""} 
        ${i===8? "md:row-span-3":""}
        `} 
    
        key={i}>
        {/* <div className='w-full h-full opacity-40 hover:w-[40rem] transition-all'>
          <img className='h-full w-full object-cover object-center' src={item.imageurl} />
        </div> */}

        <div className="absolute px-8 pb-8 bottom-0  pointer-events-none pt-10">
          <h2 className='pb-2 text-[1.8rem] '>{item.title}</h2>
          <p className=' text-[1rem] tracking-tight text-n-3 '>{item.text}</p>
        </div>

        
      </div>
      ))}  
      </div>




      {/* <div className="flex gap-5">
        
      <div className=" lg:h-[70vh] lg:w-[70vw] relative border border-zinc-500 overflow-hidden rounded-[1rem]">

        <div className="flex absolute z-5 ml-[18%] bottom-[50%] justify-center items-center">
          <div className="w-3 h-3 bg-white rounded-full"></div>
          <h2 className='ml-4 text-[2rem] text-white uppercase font-bold '>Text to video generation</h2>
        </div>

          <div className='absolute bottom-0 w-full h-full bg-gradient-to-b from-transparent to-[#09080f]'/>
          <video src={vid1} autoPlay className='' />

      </div>

      </div> */}

    </div>
  )
}

export default showoff

// generative ai made for creators

//  --Text to image generation
//  --Text to video generation
//  --Content writing
//  --voice synthesiser
