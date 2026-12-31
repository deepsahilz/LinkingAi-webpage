import React from 'react'

const buttonx = ({children, className,href,onClick,showarrow=false, expand=false}) => {

    const renderbutton=()=>(
    <div className={`flex  ${className||""}`}>
        <button className='bg-bloopy clip-corner-2 flex  items-center' onClick={onClick}> 
            <h2 className='bg-black clip-corner-2 hover:bg-bloopy hover:text-zinc-900 transition-colors text-zinc-200 m-0.25 px-5 py-2 text-[13px] tracking-[1px]'>{children}
            {showarrow && <span className='font-code font-bold text-[20px]'> &gt;</span>}
            </h2>
        </button>
    </div>
    )

    const renderlink=()=>(
    <div className={`flex text-[13px] tracking-[1px]  ${className||""}`}>
        <a className={`bg-bloopy  ${expand?'w-full':''} clip-corner-2 flex`} href={href}> 
            <div className="flex w-full justify-center items-center bg-black clip-corner-2 hover:bg-bloopy hover:text-zinc-900 transition-colors  text-zinc-200 m-0.25  px-5 py-2">
                <h2 className='flex '>{children}</h2>
                {showarrow && <h2 className='ml-2 font-code font-bold text-[20px]'> &gt;</h2>}

            </div>
        </a>
    </div>
    )



    return href? renderlink(): renderbutton();
}

export default buttonx