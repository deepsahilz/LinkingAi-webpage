import React from 'react'
import Navx from './components/navx';
import Herox from './components/herox';
import Blogs from './components/blogs';
import Collabx from './components/collabx';
import Showoff from './components/showoff';
import Pricex from './components/pricex';
import Workingon from './components/workingon';
import Footerx from './components/footerx';


function App() {
  return (
    <div className=' bg-black text-n-1
      overflow-hidden'>
  
      <Navx/>
      <Herox/>
      <Blogs />
      <Collabx/>
      <Showoff/>
      <Pricex/>
      <Workingon/>
      <Footerx/>

    </div>
  )
}

export default App