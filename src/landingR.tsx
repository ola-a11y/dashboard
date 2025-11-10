const LandingR: React.FC<{ activeSection: string }> = ({ activeSection }) => { 
    
  return (
    <div>
      <p className="font-bold">Hi John Doe,</p>
      <h2 className="text-2xl capitalize">{activeSection}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-3 w-fit mx-auto">
        {/* Card 1 */}
        <div className='rounded-[8px] shadow-custom p-2 flex gap-5  items-center justify-center'>
          <div className="shadow-custom2 rounded-full p-2 flex items-center justify-center w-20 h-20">
            <i className="fa-solid fa-file text-sky-500 text-3xl"></i>
          </div>
          <div className="">
            <p>Blocked IPs</p>
            <p className="text-2xl">1,643</p>
            <p>20% of all file block ips</p>
            <button 
              type="button" 
              className="text-sm text-sky-500 hover:underline 
                         focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
            >
              View More details
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className='rounded-[8px] shadow-custom p-2 flex gap-5  items-center justify-center'>
          <div className="shadow-custom2 rounded-full p-2 flex items-center justify-center w-20 h-20">
            <i className="fa-solid fa-clipboard text-sky-500 text-3xl"></i>
          </div>
          <div className="">
            <p>Blocked IPs</p>
            <p className="text-2xl">1,643</p>
            <p>20% of all file block ips</p>
            <button 
              type="button" 
              className="text-sm text-sky-500 hover:underline 
                         focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
            >
              View More details
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className='rounded-[8px] shadow-custom2 p-2 flex gap-5  items-center justify-center'>
          <div className="shadow-custom2 rounded-full p-2 flex items-center justify-center w-20 h-20">
            <i className="fa-solid fa-paper-plane text-sky-500 text-3xl"></i>
          </div>
          <div className="">
            <p>Blocked IPs</p>
            <p className="text-2xl">1,643</p>
            <p>20% of all file block ips</p>
            <button 
              type="button" 
              className="text-sm text-sky-500 hover:underline 
                         focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
            >
              View More details
            </button>
          </div>
        </div>
      </div>
      
      <div className='rounded-[8px] shadow-custom2 pl-3 mt-3'>

        <div className="flex gap-3">
          <button 
            type="button" 
            className='rounded-[8px] shadow-custom2 p-1 mt-3 w-fit 
                       focus:outline-none focus:ring-2 focus:ring-sky-500 
                       font-medium bg-white' 
          >
            Blocked Ips
          </button>
          <button 
            type="button" 
            className='rounded-[8px] shadow-custom2 p-1 mt-3 w-fit 
                       focus:outline-none focus:ring-2 focus:ring-sky-500 
                       text-gray-500' 
          >
            Ad Clicks
          </button>
          <button 
            type="button" 
            className='rounded-[8px] shadow-custom2 p-1 mt-3 w-fit 
                       focus:outline-none focus:ring-2 focus:ring-sky-500 
                       text-gray-500' 
          >
            Vistor From Ads
          </button>
          </div>
          
           <div className="flex gap-10">
              <ul className="list-none p-5">
              <li>1000</li>
              <li>800</li>
              <li>400</li>
              <li>100</li>
              <li>50</li>
              </ul>
             
             <div className="flex">
              <ul className="list-none flex gap-14 items-end">
                 <li className="flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                  <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd1"></span></span><span>oct 25</span></li>
                 <li className="flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                  <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd2"></span></span><span>oct 26</span></li>
                 <li className="flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                 <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd3"></span></span><span>oct 27</span></li>
                 <li className="hidden lg:flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                 <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd4"></span> </span><span>oct 28</span></li>
                 <li className="hidden lg:flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                 <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd5"></span></span><span>oct 30</span></li>
                 <li className="hidden lg:flex flex-col"><span className="rounded-[8px] shadow-custom h-24 relative">
                 <span className="absolute left-0 bottom-0 w-full bg-sky-500 rounded-[6px] hd6"></span></span><span>oct 31</span></li>
                </ul>  
               </div>
               </div>

      </div>
       
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-3">
       <div className='rounded-[8px] shadow-custom2 p-2 flex gap-5  items-center justify-center'>
          <i className="fa-solid fa-users text-sky-500 text-3xl"></i>
         <div className="">
         
         <p className="text-2xl">120</p>
         <p>Organic Visitor</p>
       
         </div>
         </div>

         <div className='rounded-[8px] shadow-custom2 p-2 flex gap-5  items-center justify-center'>
         <i className="fa-solid fa-image text-sky-500 text-3xl"></i>
         <div className="">
         
         <p className="text-2xl">934</p>
         <p>Organic Visitor</p>
       
         </div>
         </div>

         <div className='rounded-[8px] shadow-custom2 p-2 flex gap-5  items-center justify-center'>
          <i className="fa-solid fa-desktop text-sky-500 text-3xl"></i>
         <div className="">
         
         <p className="text-2xl">21.1%</p>
         <p>Organic Visitor</p>
       
         </div>
         </div>

         <div className='rounded-[8px] shadow-custom2 p-2 flex gap-5  items-center justify-center'>
         <i className="fa-solid fa-chart-column text-sky-500 text-3xl"></i>
         <div className="">
         
         <p className="text-2xl">85,7%</p>
         <p>Organic Visitor</p>
       
         </div>
         </div>
      </div>
       
    </div>
  );
};

export default LandingR;


