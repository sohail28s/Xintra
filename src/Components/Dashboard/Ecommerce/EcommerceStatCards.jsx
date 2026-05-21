import React from 'react';
import {ArrowUp, ArrowDown } from 'lucide-react';
import { ecommerceStatCardsData } from '../../../Data/Dashboard/EcommerceData';

const EcommerceStatCards = () => {
  return (
    <div  className="flex flex-col gap-4 sm:gap-6 w-full font-poppins">
 
      
      {ecommerceStatCardsData.map((item) => {
        const IconComponent = item.icon;
        return (
          <div 
            key={item.id} 
            className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg p-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-center w-full min-h-[120px]"
          >
            
            <div className="flex justify-between items-start mb-4">
              
              <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-gray-500 dark:text-dark-text-main leading-none">
                  {item.title}
                </span>
                <h4 className="text-[24px] font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
                  {item.value}
                </h4>
              </div>

              <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white shadow-sm ${item.bgColorClass}`}>
                {IconComponent && <IconComponent size={20} strokeWidth={2.5} />}
              </div>

            </div>

            <div className="text-[12.5px] text-gray-500 dark:text-dark-text-main flex items-center leading-none">
              {item.isIncrease ? 'Increased By' : 'Decreased By'}
              <span className={`ml-1.5 font-medium tracking-wide flex items-center ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
                {item.percentage}
                {item.isIncrease ? (
                  <ArrowUp size={13} className="ml-0.5" strokeWidth={2.5} />
                ) : (
                  <ArrowDown size={13} className="ml-0.5" strokeWidth={2.5} />
                )}
              </span>
            </div>

          </div>
        );
      })}

    </div>
  );
};

export default EcommerceStatCards;