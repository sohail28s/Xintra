import React from 'react';
import { MoreVertical } from 'lucide-react';
import {paymentMethodsData} from "../../../Data/Dashboard/EcommerceData"


const PaymentMethods = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Payment Methods
        </h6>
        
        {/* More Options Button */}
        <button className="text-gray-400 dark:text-dark-text-main hover:text-gray-600 dark:hover:text-white bg-gray-50 dark:bg-dark-input p-1.5 rounded transition-colors cursor-pointer border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* List Container */}
      <div className="p-4 lg:p-5 flex-1 overflow-y-auto">
        <ul className="m-0 p-0 list-none flex flex-col gap-4
       ">
          
          {paymentMethodsData.map((item) => {
            const IconComponent = item.icon;

            return (
              <li key={item.id} className="flex items-center justify-between w-full group">
                
                {/* Left Side: Icon & Name */}
                <div className="flex items-center gap-3">
                  
                  {/* Icon Box */}
                  <div className={`w-10 h-10 shrink-0 rounded-md flex items-center justify-center ${item.colorClass} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                    {IconComponent && <IconComponent size={20} strokeWidth={2} />}
                  </div>
                  
                  {/* Method Name */}
                  <span className="text-[14px] font-medium text-gray-800 dark:text-dark-text-title leading-none">
                    {item.name}
                  </span>

                </div>

                {/* Right Side: Percentage */}
                <span className="text-[14px] font-semibold text-gray-800 dark:text-dark-text-title">
                  {item.percentage}
                </span>
                
              </li>
            );
          })}

        </ul>
      </div>

    </div>
  );
};

export default PaymentMethods;