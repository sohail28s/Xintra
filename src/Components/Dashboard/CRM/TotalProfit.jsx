import React from 'react';
import { ArrowUp } from 'lucide-react';

const TotalProfit = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl p-3 sm:px-4  shadow-sm flex items-center justify-between w-full h-full min-h-[140px] font-poppins transition-colors duration-300">
      
      <div className="flex flex-col">
        <span className="text-sm font-medium text-black dark:text-dark-text-main m-0 leading-none transition-colors duration-300">
          Total Profit
        </span>
        <h4 className="text-xl sm:text-2xl font-normal text-gray-800 dark:text-dark-text-title mt-2 mb-2 leading-none tracking-tight transition-colors duration-300">
          $37,566
        </h4>
        
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-dark-text-main font-medium leading-none transition-colors duration-300">
            Increased By
          </span>
          <span className="bg-[#ff8e6f] text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5 font-medium tracking-wide shadow-sm">
            5.66% <ArrowUp size={12} strokeWidth={2.5} />
          </span>
        </div>
      </div>

      <div className="w-12 h-12 rounded-lg bg-theme-hotpink/10 dark:bg-theme-hotpink/5 flex items-center justify-center shadow-sm shrink-0 transition-colors duration-300">
    
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 256 256" 
          fill="currentColor" 
          className="w-6 h-6 text-theme-hotpink"
        >
          <path d="M 230.33 141.06 A 24.43 24.43 0 0 0 209.09 136.83 L 167.25 146.45 A 28 28 0 0 0 140 112 H 89.94 A 31.82 31.82 0 0 0 67.31 121.37 L 44.69 144 H 16 A 16 16 0 0 0 0 160 V 200 A 16 16 0 0 0 16 216 H 120 A 7.93 7.93 0 0 0 121.94 215.76 L 185.94 199.76 A 6.94 6.94 0 0 0 187.13 199.36 L 226 182.82 L 226.44 182.62 A 24.6 24.6 0 0 0 230.37 141.06 Z M 16 160 H 40 V 200 H 16 Z M 219.43 168.21 L 181.43 184.39 L 119 200 H 56 V 155.31 L 78.63 132.69 A 15.86 15.86 0 0 1 89.94 128 H 140 A 12 12 0 0 1 140 152 H 112 A 8 8 0 0 0 112 168 H 144 A 8.32 8.32 0 0 0 145.79 167.8 L 212.79 152.39 L 213.1 152.31 A 8.6 8.6 0 0 1 219.4 168.21 Z M 164 96 A 36 36 0 0 0 169.9 95.52 A 36 36 0 1 0 198.12 48.52 A 36 36 0 1 0 164 96 Z M 224 84 A 20 20 0 1 1 204 64 A 20 20 0 0 1 224 84 Z M 164 40 A 20 20 0 0 1 183.25 54.61 A 36 36 0 0 0 168.25 79.54 A 20.42 20.42 0 0 1 164 80 A 20 20 0 0 1 164 40 Z" />
        </svg>
      </div>

    </div>
  );
};

export default TotalProfit;