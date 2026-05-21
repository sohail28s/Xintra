import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { usersByCountriesData } from '../../../Data/Dashboard/AnalyticsData';


const UsersByCountries = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col h-full font-poppins transition-colors duration-300 w-full">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Users By Countries
        </h6>
        
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        <ul className="m-0 p-0 list-none flex flex-col gap-[20px] pt-1">
          
          {usersByCountriesData.map((item) => (
            <li key={item.id} className="flex items-center justify-between w-full">
              
              <div className="flex items-center gap-3">
                <img 
                  src={item.flag} 
                  alt={item.country} 
                  className="w-5 h-5 rounded-full object-cover shrink-0" 
                />
                <span className="text-[13.5px] font-medium text-gray-700 dark:text-dark-text-main leading-none">
                  {item.country}
                </span>
              </div>

              <div className="flex items-center gap-5">
                
                <div className={`text-[12px] font-medium flex items-center tracking-wide ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
                  {item.percent}
                  {item.isIncrease ? (
                    <ArrowUp size={12} className="ml-0.5" strokeWidth={2.5} />
                  ) : (
                    <ArrowDown size={12} className="ml-0.5" strokeWidth={2.5} />
                  )}
                </div>
                
                <span className="text-[12px] font-semibold text-gray-800 dark:text-dark-text-title bg-gray-50 dark:bg-dark-input px-2.5 py-1 rounded min-w-[55px] text-center border border-gray-100 dark:border-transparent transition-colors">
                  {item.value}
                </span>
                
              </div>

            </li>
          ))}

        </ul>
      </div>

    </div>
  );
};

export default UsersByCountries;