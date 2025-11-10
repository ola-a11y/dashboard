const Header: React.FC = () => {
  const currentDate = new Date(); 
  const monthIndex = currentDate.getMonth(); 
  const year = currentDate.getFullYear(); 

const monthsInArabic = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const monthName = monthsInArabic[monthIndex];
return (
  <div className="flex items-center justify-between gap-5 sm:w-[600px] md:w-[700px] lg:w-[900px] xl:w-[1200px] 2xl:w-[1450px]">
      <div className="flex items-center gap-4">
      <i className="fa-solid fa-circle-user text-4xl text-sky-500 animate-spin "></i>
      <p>RS_marque_Tech</p>
      </div>
      <div className=" md:flex items-center gap-5 hidden">
      <div className="flex gap-2 items-center shadow-custom2 rounded-[8px] p-2">
      <i className="fa-solid fa-calendar-days text-sky-500"></i>   
      {`${monthName}-${year}`}
      </div>
      <button 
          type="button" 
          className="shadow-custom2 rounded-[8px] p-2 
                     font-medium text-gray-700
                     focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          Custom <i className="fa-solid fa-caret-down text-sky-500"></i>
      </button>
      
      </div>
  </div>
)
}

export default Header;