import React from 'react'
import Bracketline from './bracketline';
import Buttonx from './buttonx';

import grid from '../assets/grid.png';

const upcoming = [
    {
        title:"Customer support automation",
        para:"Developing a chatbot that provides 24/7 customer support with human-like interactions.",
        date:"june 2024"
    },
    {
        title:"External API integration",
        para:"Enabling integration of 3rd party external Api's to maintain compatibility",
        date:"june 2024"

    },
    {
        title:"Enhancing Patient Care with AI",
        para:"Improved diagnosis accuracy by 30% and reduced patient wait times by 50%. Our AI tools assist doctors in making quicker, more accurate diagnoses.",
        date:"june 2024"
    },
    {
        title:"Game testing with Ai powered bots",
        para:"Enabling integration of 3rd party external Api's to maintain compatibility",
        date:"june 2024"
    },

];

const workingon = () => {
  return (
    <div id='working' className='border-t border-n-7 py-20 md:px-20 px-8'>
        
            <h1 className='headlinex text-white text-center mb-5 mx-auto '>What we're working on</h1>

            <Bracketline stroke={1} className="text-n-3 mb-20">
                Get premium to access beta models
            </Bracketline>
        
        <div className="grid md:grid-cols-2 gap-5">
            {upcoming.map((items,i)=>(
                <div className='relative w-full overflow-hidden sm:h-[20rem] h-[25rem] p-0.5 md:even:translate-y-8 rounded-xl bg-bloopy'>
                    <div className="bg-black w-full flex justify-center items-center h-full rounded-xl p-5">
                    <div className='absolute top-10 left-10 text-[12px] uppercase text-n-3'><Bracketline>{items.date}</Bracketline></div>
                    <div className="flex flex-col absolute z-5 px-10 bottom-10 gap-2  w-full">
                        <h2 className=' text-2xl font-bold'>{items.title}</h2>
                        <p className='text-n-4'>{items.para}</p>
                    </div>
                        <img className='w-full'  src={grid}/>
                    </div>
                </div>

            ))}    
         </div>
         <Buttonx href="#working" className="mt-36 justify-center ">See full details</Buttonx>
    </div>
  )
}

export default workingon