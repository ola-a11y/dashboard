import './App.css'
import Header from './header.tsx';
import LandingL from './landingL.tsx';
import LandingR from './landingR.tsx';
import { useState } from 'react';
const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState('Dashboard');
  return (
    <div className="flex items-center justify-center m-0 p-0 bg-[#ecf0f3] h-fit min-h-[100vh] font-serif">
    <div className='lg:w-[100%] lg:h-[75vh] rounded-[8px] shadow-custom p-5'>
         <Header/>
         <div className=" md:flex items-center justify-around mt-5 gap-7">
         <LandingL setActiveSection={setActiveSection}/>
         <LandingR activeSection={activeSection}/>
         </div>
     </div>
     
    </div>
  )
}

export default App