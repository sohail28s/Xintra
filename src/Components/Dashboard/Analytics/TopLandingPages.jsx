import React from 'react';
import {topLandingPagesData} from "../../../Data/Dashboard/AnalyticsData"

const TopLandingPages = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col h-full font-poppins transition-colors duration-300 w-full">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Top Landing Pages
        </h6>
        
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>

      <div className="p-5 flex-1 overflow-y-auto">
        <ul className="m-0 p-0 list-none flex flex-col gap-5 pt-1">
          
          {topLandingPagesData.map((item) => (
            <li key={item.id} className="flex flex-col w-full">
              
              <div className="flex justify-between items-end mb-2">
                <span className="text-[12.5px] font-medium text-gray-800 dark:text-dark-text-title truncate pr-4 leading-none">
                  {item.path}
                </span>
                <span className="text-[12px] font-medium text-gray-500 dark:text-dark-text-main shrink-0 leading-none">
                  {item.visits}
                </span>
              </div>

              <div className="w-full h-1.5 bg-gray-100 dark:bg-dark-border rounded-full overflow-hidden flex">
                
                <div 
                  className={`h-full rounded-full animated-stripes transition-all duration-700 ease-in-out ${item.colorClass}`} 
                  style={{ width: item.percent }}
                ></div>
              </div>

            </li>
          ))}

        </ul>
      </div>
    </div>
  );
};

export default TopLandingPages;