import React from 'react'
import Buttonx from './buttonx';

// import blog1 from '../assets/la_1.jpg'
// import blog2 from '../assets/la_2.jpg'
// import blog3 from '../assets/la_3.jpg'


const cardcontent =[
    {
        id :"1",
        title:"Is Ai really taking over our jobs ?",
        text:"The rise of Ai and automation has sparked a debate over its impact on employment. While Ai promises increased efficiency and innovation, it also poses a threat to traditional job markets. The rise of Ai and automation has sparked a debate over its impact on employment. While Ai promises increased efficiency and innovation, it also poses a threat to traditional job markets.",
        date:"9 june 2024",
        // image: blog1,
    },
    {
        id :"2",
        title:"Ai and Privacy: Are we safe ?",
        text:"AI systems collect and analyze vast amount of personal data to provide services and improve efficiency.However, this data raises serious privacy concerns.",
        date:"5 june 2024",
        // image: blog2,
    },
    {
        id :"3",
        title:"OpenAi releases ChatGPT 4o.",
        text:"ChatGPT-4 omni is the latest version of ChatGPT which enables custom GPT models for specefic domains.It provides users with free trial features of generative art, content writing and coding.",
        date:"4 june 2024",
        // image: blog3,
    },
];

const blogs = () => {
  return (
    <div className='bg-black  border-t z-5 relative border-n-7 pb-20 font-sans xl:px-20 lg:px-12 px-5 md:px-10'>

        <div className='headlinex mb-20 mt-20 text-center mx-auto 
        '>
            {/* md:max-w-[30rem] lg:max-w-[38rem] */}
            <h1><span className='text-[#4f5efc]'>Bringing</span> to you, the latest information about tech and Ai</h1>
        </div>

        {/* <div className="relative w-full pb-28 lg:mx-16 "> */}
            
            <div className=" relative mb-28 grid lg:grid-cols-3 md:grid-cols-2 gap-2 lg:gap-4">
                {cardcontent.map((item)=>(
                    <div className='group w-full mx-auto  relative max-w-[25rem]  border-2  border-n-5 hover:border-n-4 p-8 transition-colors rounded-xl bg-black min-h-[26rem]'>
                        <div className=" relative  flex flex-col h-full">
                            <h2 className='text-n-4 text-[12px]'>{item.date}</h2>
                            {/* <div className=' mt-2 mb-2 h-32 rounded-lg overflow-hidden'>
                            <img className='w-full ' src={item.image}/>
                            </div> */}
                            <h2 className='text-[1.5rem] mb-8 mt-2 leading-[2rem]'>{item.title}</h2>
                            <div className=" max-h-[12rem]  overflow-hidden relative z-5 flex-1 pointer-events-none">
                                <p className='relative z-2 text-n-3 text-[1rem] pb-5 mb-5'>{item.text}</p>
                                <div className="absolute pointer-events-none inset-0 bottom-0 top-0 h-auto -left-2 z-2 bg-gradient-to-b from-transparent to-black "></div>
                            </div>
                            <div className='absolute z-20 items-center cursor-pointer flex text-[14px] border border-zinc-300 text-zinc-200  mt-auto bottom-3 uppercase px-3 rounded-xl py-1 bg-black  group-hover:bg-blue-600 group-hover:border-transparent'>
                                <h2 className=' font-bold'>Read more
                                {/* <span className='font-code ml-2 font-bold ml-2'>&gt;</span> */}
                                </h2>
                            </div>
                        </div>
                        {/* <div className="absolute cursor-pointer flex justify-center items-center opacity-0 top-8 right-8 transition-opacity group-hover:opacity-100 bg-[#4f5fec] w-6 h-6 rounded-full">
                            <h4 className='text-black text-[20px] font-code font-bold'>&gt;</h4>
                        </div> */}
                    </div>
                ))}
            {/* </div> */}

        </div>
            <Buttonx className="justify-center uppercase text-[15px] font-bold" showarrow href="#">&nbsp;Visit blogs&nbsp;</Buttonx>

    </div>
  )
} 

export default blogs