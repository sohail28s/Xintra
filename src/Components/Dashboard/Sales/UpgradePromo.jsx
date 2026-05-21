import React from 'react';
import { ArrowRight } from 'lucide-react';

const UpgradePromo = () => {
  return (
    <div className="relative w-full h-full min-h-[160px] rounded-lg overflow-hidden font-poppins shadow-sm flex items-center bg-[linear-gradient(to_right_top,rgb(255,151,148),rgb(253,141,172),rgb(229,140,198),rgb(191,124,220),rgb(111,120,244))]">
      
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/_next/static/media/media-87.626abd54.png')] bg-cover bg-center bg-repeat"></div>

      <div className="relative z-10 p-4 sm:p-5 lg:p-6 flex justify-between items-center w-full h-full">
        
        <div className="flex flex-col justify-center w-2/3 sm:w-[65%] z-20 relative">
          <h4 className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-tight mb-2 m-0">
            Upgrade to get more
          </h4>
          <p className="text-white text-xs sm:text-sm leading-relaxed mb-3 md:mb-4 m-0 max-w-sm">
            Maximize sales insights. Optimize performance. Achieve success with pro.
          </p>
          <a 
            href="#!" 
            className="text-white text-xs sm:text-sm font-medium flex items-center gap-1 hover:underline w-max"
          >
            Upgrade To Pro <ArrowRight size={14} />
          </a>
        </div>

        <img 
          src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/media/media-86.png" 
          alt="Upgrade to Pro" 
          className="absolute -bottom-2 -right-2 sm:-bottom-5 sm:right-0 md:-bottom-8 md:right-2 w-28 sm:w-40 md:w-52 object-contain drop-shadow-lg z-10 pointer-events-none"
        />
        
      </div>
    </div>
  );
};

export default UpgradePromo;