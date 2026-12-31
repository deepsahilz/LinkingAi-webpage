import React from 'react'

import insta from '../assets/instagram.svg'
import discord from '../assets/discord.svg'
import fb from '../assets/facebook.svg'
import telegram from '../assets/telegram.svg'

const footerx = () => {
  return (
    <div className='px-10 md:px-20 pt-20 pb-20  border-t  border-n-7'>
    
        <div className=' flex  flex-wrap md:justify-between justify-center items-center gap-y-5'>
            <h4 className='text-neutral-500 '>&copy;{new Date().getFullYear()} All rights reserved</h4>
            <div className='flex gap-12'>
                <a href='#'>
                <img className=' bg-neutral-900 hover:bg-neutral-800 rounded-lg p-2' src={insta}/>
                </a>
                <a href='#'>
                <img className=' bg-neutral-900 hover:bg-neutral-800 rounded-lg p-2' src={discord}/>
                </a>
                <a href='#'>
                <img className=' bg-neutral-900 hover:bg-neutral-800 rounded-lg p-2' src={fb}/>
                </a>
                <a href='#'>
                <img className=' bg-neutral-900 hover:bg-neutral-800 rounded-lg p-2' src={telegram}/>
                </a>
                </div>
        </div>
        {/* <h1 className='mt-10 text-[17rem] text-neutral-900 tracking-tighter text-center leading-none'>LinkingAi</h1> */}
        
    </div>
  )
}

export default footerx