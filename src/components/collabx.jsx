import React from 'react'
import checkmark from '../assets/checkmark.svg';
import Buttonx from './buttonx';
import collabpic from '../assets/la_0.jpg'
import { motion } from 'framer-motion';

const collabdata = [
    {
        id:"1",
        text:"Seamless integration",
        img:collabpic,
    },
    {
        id:"2",
        text:"Smart automation",
        img:collabpic,
    },
    {
        id:"3",
        text:"Increased productivity",
        img:collabpic,
    },
];
const collabx = () => {
  return (
    <div className='border-t border-b border-n-7 py-20 px-[10vw] md:px-10 lg:px-20'>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between ">

        <div className="flex flex-col xl:pt-4 max-w-[30rem] min-w-[40vw] ">
            <h2 className='headlinex mb-10 
            '> 
            {/* lg:max-w-[32rem] md:max-w-[25rem] md:text-[1.8rem] lg:text-[2rem] md:leading-[2.5rem] */}
            
            <span className='text-[#4f5efc]'>Creating</span> customized Ai models to automate your workflow</h2>
            <ul className='flex flex-col gap-5'>{collabdata.map((item)=>(
                <li className='flex'>
                        <img src={checkmark} />
                        <h4 className='ml-5'>{item.text}</h4>
                    </li>
                    ))} 
            </ul>
            <Buttonx className="mt-10 ml-10 " href="#pricex" showarrow>Get Started</Buttonx>
        </div>

        <div className=" max-h-[60rem] md:max-w-[40vw] md:mx-auto   gap-2 grid grid-cols-1 md:grid-cols-6 auto-rows-[12rem]">
            {[collabpic,collabpic,collabpic,collabpic].map((item,i)=>(
            <motion.div

            initial={{height:0}} 
            animate ={{height:"auto"}}
            transition={{ease:[0.76,0,0.24,1] ,duration:3}}

            className={`overflow-hidden rounded-md                         
            ${i===0? "md:col-span-6 lg:col-span-4 ":""} 
            ${i===1? "md:hidden lg:block md:col-span-2 ":""}
            ${i===2||i===3? "hidden md:block md:col-span-3 ":""} 
            `}>
                <img className='min-w-full min-h-full' src={item}/>                         
            </motion.div>
            ))}
            
        </div>
        {/* <div className=" md:h-[45vw] md:w-[40vw]  lg:h-[30vw] bg-bloopy p-1 mt-20 md:mt-0 overflow-hidden rounded-xl ">
            <img className='h-full w-full object-cover rounded-xl' src={collabpic}/>
        </div> */}
            
        </div>
    </div>
  )
}

export default collabx