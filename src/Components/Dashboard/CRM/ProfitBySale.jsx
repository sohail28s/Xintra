import React from 'react';
import { ChevronDown, ShoppingCart, PieChart, BarChart3, TrendingDown } from 'lucide-react';

export const profitBySaleData = [
  {
    id: 1,
    title: "Total Sales",
    subtitle: "10% Increases",
    value: "$12,345",
    progress: "80%",
    icon: ShoppingCart,
    iconColorClass: "text-theme-blue bg-theme-blue/10",
    barColorClass: "bg-theme-blue",
  },
  {
    id: 2,
    title: "Total Profit",
    subtitle: "12% Increases",
    value: "$9,345",
    progress: "75%",
    icon: PieChart,
    iconColorClass: "text-theme-purple bg-theme-purple/10",
    barColorClass: "bg-theme-purple",
  },
  {
    id: 3,
    title: "Total Revenue",
    subtitle: "11% Decrease",
    value: "$9,345",
    progress: "78%",
    icon: BarChart3,
    iconColorClass: "text-theme-magenta bg-theme-magenta/10",
    barColorClass: "bg-theme-magenta",
  },
  {
    id: 4,
    title: "Total loss", 
    subtitle: "11% Decrease",
    value: "$11,345",
    progress: "68%",
    icon: TrendingDown,
    iconColorClass: "text-theme-hotpink bg-theme-hotpink/10",
    barColorClass: "bg-theme-hotpink",
  }
];




const ProfitBySale = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col font-poppins w-full h-full min-h-[400px] transition-colors duration-300">
      
      <div className="flex justify-between items-center p-3 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Profit By Sale
        </h6>
        
        {/* Sort By Dropdown Button */}
        <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-gray-600 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border px-3 py-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors">
          Sort By <ChevronDown size={14} />
        </button>
      </div>

      {/* List Container */}
      <div className="p-3 flex-1 flex flex-col justify-center">
        <ul className="m-0 p-0 list-none flex flex-col gap-4">
          
          {profitBySaleData.map((item, index) => {
            const IconComponent = item.icon;

            return (
              <li key={item.id} className="flex flex-col w-full group">
                
                {/* Top Text & Value Area */}
                <div className="flex items-center justify-between w-full">
                  
                  {/* Left Side: Icon & Titles */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${item.iconColorClass} transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent size={18} strokeWidth={2} />
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <p className="text-[13.5px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-gray-500 dark:text-dark-text-main m-0 leading-none">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Value */}
                  <h6 className="text-[16px] font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
                    {item.value}
                  </h6>

                </div>

                {/* Bottom Area: Animated Progress Bar */}
                <div className="w-full h-1 bg-gray-100 dark:bg-dark-border rounded-full mt-3.5 overflow-hidden flex">
                  <div 
                    
                    className={`h-full rounded-full animated-stripes transition-all duration-700 ease-in-out ${item.barColorClass}`} 
                    style={{ width: item.progress }}
                  ></div>
                </div>

              </li>
            );
          })}

        </ul>
      </div>

    </div>
  );
};

export default ProfitBySale;