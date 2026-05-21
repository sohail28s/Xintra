import React from 'react';
import { topSellingData } from '../../../Data/Dashboard/EcommerceData';

const TopSellingProducts = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Top-Selling Products
        </h6>
        
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors cursor-pointer"
        >
          View All
        </a>
      </div>

      <div className="p-4 lg:p-5 flex-1 overflow-y-auto">
        <ul className="m-0 p-0 list-none flex flex-col gap-4">
          
          {topSellingData.map((item) => (
            <li key={item.id} className="flex items-center justify-between w-full">
              
              <div className="flex items-center gap-3">
                
                <div className="w-12 h-12 shrink-0 bg-gray-50 dark:bg-dark-input rounded-md flex items-center justify-center p-2 border border-gray-100 dark:border-dark-border">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-contain"
                   
                    onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=Product' }}
                  />
                </div>
                
                {/* Text Info */}
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium text-gray-800 dark:text-dark-text-title leading-none truncate max-w-[140px] sm:max-w-full">
                    {item.name}
                  </span>
                  <span className="text-[11.5px] text-gray-500 dark:text-dark-text-main leading-none">
                    {item.category}
                  </span>
                </div>

              </div>

              {/* Right Side: Price & Sales */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[14px] font-semibold text-gray-800 dark:text-dark-text-title leading-none">
                  {item.price}
                </span>
                <span className="text-[11px] text-gray-500 dark:text-dark-text-main leading-none">
                  {item.sales}
                </span>
              </div>
              
            </li>
          ))}

        </ul>
      </div>

    </div>
  );
};

export default TopSellingProducts;