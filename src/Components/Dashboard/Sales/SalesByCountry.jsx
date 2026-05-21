import React from 'react';
import {countryData} from "../../../Data/Dashboard/SalesData.js"

const SalesByCountry = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales By Country
        </h6>
        <button className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors cursor-pointer">
          View All
        </button>
      </div>
      
      <div className="p-4 flex flex-col gap-4 flex-1 justify-center">
        {countryData.map((item) => (
          <div key={item.id} className="flex items-center gap-3.5">
            
            <div className="shrink-0">
              <img 
                src={item.flag} 
                alt={item.name} 
                className="w-7 h-7 rounded object-cover shadow-sm" 
              />
            </div>

            <div className="flex flex-col w-full">
              
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-sm font-medium text-gray-700 dark:text-dark-text-main leading-none">
                  {item.name}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-dark-text-title leading-none">
                  {item.value}
                </span>
              </div>

              <div className="w-full h-1 bg-transparent">
                <div 
                  className={`h-full rounded-full animated-stripes transition-all duration-700 ease-in-out ${item.colorClass}`}
                  style={{ 
                    width: item.width 
                  }}
                ></div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SalesByCountry;