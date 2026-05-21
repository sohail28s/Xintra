import React from 'react';
import { ShoppingBag, Truck, Star, UserPlus, ChevronRight } from 'lucide-react';
import {recentActivityData} from "../../../Data/Dashboard/EcommerceData"



const EcommerceRecentActivity = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Recent Activity
        </h6>
        
        <a 
          href="#!" 
          className="flex items-center gap-0.5 text-xs font-medium text-gray-500 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors cursor-pointer"
        >
          View All <ChevronRight size={14} strokeWidth={2} />
        </a>
      </div>

      <div className="p-4 lg:p-5 flex-1 overflow-y-auto">
        <ul className="m-0 p-0 list-none flex flex-col gap-5 pt-1">
          
          {recentActivityData.map((item) => {
            const IconComponent = item.icon;

            return (
              <li key={item.id} className="flex items-start sm:items-center justify-between w-full group">
                
                <div className="flex items-start sm:items-center gap-3.5 flex-1 pr-4">
                  
                  <div className={`w-[38px] h-[38px] shrink-0 rounded-full flex items-center justify-center ${item.colorClass} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                    {IconComponent && <IconComponent size={18} strokeWidth={2} />}
                  </div>
                  
                  <div className="flex flex-col gap-1.5 mt-0.5 sm:mt-0">
                    <span className="text-[13.5px] font-medium text-gray-800 dark:text-dark-text-title leading-none">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-gray-500 dark:text-dark-text-main leading-none">
                      {item.description}
                    </span>
                  </div>

                </div>
                <div className="shrink-0 mt-1 sm:mt-0">
                  <span className="text-[11.5px] font-medium text-gray-400 dark:text-dark-text-main/70">
                    {item.time}
                  </span>
                </div>
                
              </li>
            );
          })}

        </ul>
      </div>

    </div>
  );
};

export default EcommerceRecentActivity;