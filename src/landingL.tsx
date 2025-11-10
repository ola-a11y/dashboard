import React from 'react';

type LandingLProps = {
  setActiveSection: (section: string) => void;
};

const LandingL: React.FC<LandingLProps> = ({ setActiveSection }) => {

  return (
    <div className='rounded-[8px] shadow-custom p-5 w-full max-w-64 mx-auto mb-11 lg:mb-0'>
      
      <div className="flex items-center gap-3 mb-4">
        <i className="fa-solid fa-arrows-rotate text-sky-500 text-xl"></i>
        <p className="font-semibold text-xl">Analitycs</p>
      </div>

      <div className="flex flex-col gap-2">

        <button 
          type="button" 
          className="shadow-custom2 rounded-full p-2 text-center w-full 
                     font-medium text-gray-800 
                     focus:outline-none focus:ring-2 focus:ring-sky-500"
          onClick={() => setActiveSection('Dashboard')} 
        >
          Dashboard <i className="fa-solid fa-caret-down text-sky-500"></i>
        </button>
        
        <button 
          type="button" 
          className="text-center p-2 rounded-full w-full 
                     font-medium text-gray-700 hover:bg-gray-200 
                     focus:outline-none focus:ring-2 focus:ring-sky-500"
          onClick={() => setActiveSection('Advertising')} 
        >
          Advertising
        </button>

        <div className="mt-2">
          <div className="flex items-center gap-3 font-bold pl-3 mb-2">
            <i className="fa-solid fa-sliders text-sky-500"></i>
            <span>Setups</span>
          </div>
          
          <button 
            type="button" 
            className="text-center p-2 rounded-full w-full 
                       font-medium text-gray-700 hover:bg-gray-200 
                       focus:outline-none focus:ring-2 focus:ring-sky-500"
            onClick={() => setActiveSection('Customization')} 
          >
            Customization
          </button>
          <button 
            type="button" 
            className="text-center p-2 rounded-full w-full 
                       font-medium text-gray-700 hover:bg-gray-200 
                       focus:outline-none focus:ring-2 focus:ring-sky-500"
            onClick={() => setActiveSection('Integration')} 
          >
            Integration
          </button>
        </div>

        <button 
          type="button" 
          className="flex items-center justify-center gap-3 p-3 rounded-full w-full 
                     mt-3 font-medium text-gray-700 hover:bg-gray-200 
                     focus:outline-none focus:ring-2 focus:ring-sky-500"
          onClick={() => setActiveSection('Notifications')} 
        >
          <i className="fa-solid fa-bell text-sky-500"></i>
          <span>Notifications</span>
          <span className="px-3 py-[2px] bg-sky-500 text-white rounded-xl text-sm">17</span>
        </button>

        <button 
          type="button" 
          className="flex items-center justify-center gap-3 font-semibold p-3 rounded-full w-full 
                     mt-3 text-gray-700 hover:bg-gray-200 
                     focus:outline-none focus:ring-2 focus:ring-sky-500"
          onClick={() => setActiveSection('Logout')} 
        >
          <i className=" fa-solid fa-arrow-rotate-right text-sky-500 text-xl"></i>
          <span>Logout</span>
        </button>

      </div>

      <div className="shadow-custom2 rounded-[8px] p-2 h-48 flex items-center justify-center mt-5">
        <div className="rounded-[8px] shadow-custom w-[95%] h-[95%] relative flex items-center justify-center">
          <div className="absolute bg-slate-600 rounded-full  shadow-custom3">
            <img 
              src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Profile picture of John Doe"
              className="rounded-full w-32 h-32 bg-slate-600   shadow-custom3"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingL;
