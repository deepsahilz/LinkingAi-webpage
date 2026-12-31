import React,{useState} from 'react'
import Buttonx from './buttonx';

import logo from "../assets/logo.png"

const navx = () => {

    const [openav, setav] = useState(false);
    // const pathnam = useLocation();
    
    const shownav =()=>{
        if(openav){
            setav(false);
        }
        else
            setav(true);
    }

  return (
    <div className='fixed z-50 top-0 border-b bg-black border-zinc-900 left-0 backdrop-blur-lg w-full py-5 font-["neue_montreal"] '>

        <div className="flex items-center justify-between h-auto px-5 xl:px-12 lg:px-8 py-1">

            <div className="flex items-center gap-2">
                <img className='' src={logo} width={33} height={15}></img>
                <a className='text-[1.6rem] font-sans font-bold' href="#">Linking Ai</a>
            </div>      {/* logo */}
            
            <div className={`${openav? 'flex':'hidden'} lg:flex justify-center flex-col lg:flex-row xl:gap-20 lg:gap-10 uppercase font-semibold text-[12px]`}>
                <a className='text-n-2 transition-colors hover:text-n-2' href='#'>Home</a>
                <a className='text-n-4 transition-colors hover:text-n-2' href='#'>Products</a>
                <a className='text-n-4 transition-colors hover:text-n-2' href='#'>Blogs</a>
                <a className='text-n-4 transition-colors hover:text-n-2' href='#'>About us</a>
            </div>     {/* nav links */}

            <div className="hidden lg:flex gap-6  text-sm justify-center items-center font-['roboto']">
                <a className='text-n-4 uppercase transition-colors hover:text-n-2 text-[13px] ' href="#">New account</a>
                <Buttonx className='uppercase' href="#">Sign in</Buttonx>
            </div>    {/* sign in options */}


            <div className="lg:hidden bg-bloopy flex justify-center items-center">
                <button className=' m-0.25 bg-black px-2.5 py-3' onClick={shownav}>
                
                <svg className="overflow-visible"
                    width="20"
                    height="12"
                    viewBox="0 0 20 12">
                        <rect
                            className="transition-all origin-center"
                            y={openav ? "5" : "0"}
                            width="20"
                            height="2"
                            rx="1"
                            fill="white"
                            transform={`rotate(${openav ? "45" : "0"})`}
                        />
                        <rect
                        className="transition-all origin-center"
                        y={openav ? "5" : "10"}
                        width="20"
                        height="2"
                        rx="1"
                        fill="white"
                        transform={`rotate(${openav ? "-45" : "0"})`}
                        />
                    </svg>
                </button>
            </div>     {/* menu button */}
   
        </div>
    </div>
  )
}

export default navx