import React from 'react'
import Buttonx from './buttonx';
import checkmark from '../assets/checkmark.svg';

const pricedata=[
  {
    price :"179",
    title: "Basic",
    descript:"Ideal for small businesses looking to explore AI solutions.",
    tags: ["Basic AI model development", "Initial data analysis", "Limited support"],
    cta:["Subscribe"]
  },
  {
    price :"379",
    title: "Premium",
    tags: ["Advanced AI model development", "Comprehensive data analysis", "Ongoing support"],
    descript:"Perfect for growing businesses aiming to optimize operations with AI.",
    cta:["Subscribe"]
  },
  {
    price :null,
    title: "Enterprise",
    tags: ["Full-scale AI model integration", "Custom data solutions", "Dedicated support team"],
    descript:"Comprehensive AI solutions for large enterprises with complex needs.",
    cta:["Contact us"]
  },
];

const pricex = () => {
  return (
    // <div></div>
    <div className='border-t border-n-7 px-8 md:px-20 py-10 md:py-28 mb-20' id='pricex'>

      <h1 className='text-center mx-auto mb-12 md:mb-28 headlinex '><span className='text-[#4f5efc]'>Choose</span> your monthly plan to access all the products and services</h1>
      
      <div className="flex flex-wrap lg:flex-nowrap  justify-center gap-12  lg:gap-5">{ 
        pricedata.map((item,i)=>(
          <div className={` h-auto border justify-center px-8 w-full max-w-[30rem]  rounded-lg   border-neutral-800 pb-0
          
          ${i===1?"-my-[1.5rem] bg-neutral-950 pt-14":"pt-8 "} `}>

            <h2 className={`text-[2rem] mb-2 md:mb-3 ${i===1?"bg-bloopy inline-block bg-clip-text text-transparent":""}`}>{item.title}</h2>
            <h2 className='md:h-[5rem] h-[20vw] text-n-3 '>{item.descript}</h2>

            <div className='h-[4rem] md:mt-8 md:mb-3  my-6 flex items-center'>
              {item.price &&<h2 className='text-[3rem]  md:text-[4rem] font-bold leading-none'><span className='text-3xl mr-2 font-light'>&#8377;</span>{item.price}<span className='text-xl mr-2 font-code font-light'>/m</span></h2>}
            </div>

            <Buttonx className="md:mb-10 mb-4" showarrow expand href="#pricex">{item.cta}</Buttonx>

            <ul className=' flex flex-col'>
              {item.tags.map((tag,j)=>(
                
                <li className='border-t py-4 md:py-5 items-center border-n-6 flex' key={j}>
                  <img src={checkmark} />
                  <h4 className='ml-2.5'>{tag}</h4>
                </li>
                ))}
            </ul>

          </div>
        ))
      }
        
      </div>
    </div>
  )
}

export default pricex