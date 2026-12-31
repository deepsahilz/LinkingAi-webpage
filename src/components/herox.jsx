import React from 'react'
import { ScrollParallax } from "react-just-parallax";
import { motion } from 'framer-motion';
// import { heroIcons } from "../costants";

// import  l1 from '../assets/la_7.jpg';
// import  l2 from '../assets/la_8.jpg';
// import  l3 from '../assets/la_3.jpg';
// import  l4 from '../assets/la_5.mp4';
// import { gradient } from '../assets';
import Buttonx from './buttonx';
import Bracketline from './bracketline';
import { useState,useEffect } from 'react';

const herox = () => {

    const [scrollY, setScrollY] = useState(0);
  
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
  
    // Attach scroll event listener when component mounts
    useEffect(() => {
      window.addEventListener('scroll', handleScroll);
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);

  return ( 
    <section className='relative'>
    <div 
    style={{ transform: `translateY(${scrollY * 0.3}px)` }}
    // initial={{height:0}} 
    // animate ={{height:"auto"}}
    // transition={{ease:[0.76,0,0.24,1] ,duration:2}}  
    // initial={{ scale:1 }}
    // whileScroll={{
    //     scale: 1.5, // Adjust the translateY value for slower movement
    //     transition: { ease: 'easeOut', duration: 0.5 } // Optional: smooth transition
    // }}

    // data-scroll data-scroll-section data-scroll-speed="-.5"
    className='z-1 pt-[5.45rem] pb-20 bg-cover xl:min-h-screen bg-[url("assets/img100.jpg")] '>
        <div  className='text-center max-w-[22rem] md:max-w-[50rem] lg:max-w-[60rem]  mx-auto pt-20 '>
            <motion.h1 
            initial={{translateY:"-10rem"}} 
            animate ={{translateY:"0rem"}}
            transition={{ease:[0.76,0,0.24,1] ,duration:2}}  
            className='  text-4xl md:text-[4rem] lg:text-[4.5rem] leading-[3.5rem] md:leading-[4.5rem] lg:leading-[5.25rem] '>Explore infinite possibilities of Ai with <span className=''>LinkingAi</span></motion.h1>
            
            {/* <ScrollParallax isAbsolutelyPositioned>
                    <ul className="hidden z-10 absolute left-[10rem] bottom-[7rem] hover:border-white  transition-colors px-12 py-8 backdrop-blur-lg border border-n-1/10 rounded-2xl xl:flex">
                      <h1 className='uppercase'>its working</h1>
                     
                    </ul>
                  </ScrollParallax>  

                  <ScrollParallax isAbsolutelyPositioned>
                    <ul className="hidden z-10 absolute right-[10rem] hover:border-white transition-colors bottom-[10rem] px-12 py-8 backdrop-blur-lg border  border-n-1/10 rounded-2xl xl:flex">
                      <h1 className='uppercase'>its working</h1>
                    </ul>
                  </ScrollParallax>  
                   */}
        </div>                                          

        <Bracketline className="font-bold mx-auto md:text-[1rem] text-stone-300 font-code uppercase mt-5 h-8 max-w-[20rem] sm:max-w-max" >We create custom Ai models to automate your  workflow</Bracketline>

        <div className="flex mt-[2rem] ">
          <Buttonx className="mx-auto uppercase font-semibold " href="#pricex">Get started</Buttonx>  
        </div>

        {/* <div className="mx-auto mt-10 w-[60rem] rounded-lg bg-[#F9F6EE] h-[20rem]"></div> */}
      
        
        
       
    </div>
    </section>
  )
}

export default herox


