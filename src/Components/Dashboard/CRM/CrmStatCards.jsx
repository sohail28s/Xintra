import React from 'react';
import { ArrowUpLeft, ArrowDownLeft } from 'lucide-react';
import { crmStatCardsData } from '../../../Data/Dashboard/CRM';



const CrmStatCards = () => {
return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 w-full font-poppins">
      
      {crmStatCardsData.map((item) => (
        <div 
          key={item.id} 
          className="bg-white dark:bg-dark-card rounded-xl px-3 py-3 relative overflow-hidden flex flex-col justify-between w-full min-h-[130px] shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300"
        >
          
          <div 
           
            className="absolute inset-y-0 right-0 w-[70%] opacity-[0.05] dark:opacity-[0.08] pointer-events-none z-0"
            style={{ 
              backgroundImage: 'url("https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/_next/static/media/media-73.fb58b1ee.png")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right top',
              backgroundSize: 'cover',
              transform: 'scaleX(-1)', 
              WebkitMaskImage: 'linear-gradient(to left, transparent, black 50%)',
              maskImage: 'linear-gradient(to left, transparent, black 50%)'
            }}
          ></div>

          <div className="relative z-10 flex flex-col gap-3">
            
            <div className={`w-14 h-14 rounded-full flex items-center justify-center border-${item.iconBgClass} ${item.bgColorClass}`}>
            
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${item.iconBgClass}`}>
                <svg viewBox="0 0 256 256" className="w-5 h-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d={item.svgPath} />
                </svg>
              </div>
            </div>

            <p className="text-[13.5px] font-medium text-gray-500 dark:text-dark-text-main m-0 leading-none transition-colors duration-300">
              {item.title}
            </p>

          </div>

          <div className="relative z-10 flex justify-between items-end mt-1 ">
            
            <h4 className="text-2xl font-normal text-gray-800 dark:text-dark-text-title m-0 leading-none tracking-wider transition-colors duration-300">
              {item.value}
            </h4>


            <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium ${
              item.isIncrease 
                ? 'bg-[#21ce9e]/15 text-[#21ce9e]' 
                : 'bg-[#fb4242]/15 text-[#fb4242]' 
            }`}>
              {item.isIncrease ? (
                <ArrowUpLeft size={12} strokeWidth={2.5} />
              ) : (
                <ArrowDownLeft size={12} strokeWidth={2.5} />
              )}
              {item.trend}
            </span>

          </div>

        </div>
      ))}

    </div>
  );
};

export default CrmStatCards;