import React from 'react';
import { ArrowRight } from 'lucide-react';

const UpgradePromo = () => {
  return (
    <div className="relative overflow-hidden bg-theme-blue rounded-lg font-poppins h-full min-h-[190px] w-full flex items-center shadow-sm">
      
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{ 
          backgroundImage: 'url("https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/_next/static/media/media-87.626abd54.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>

      <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-center h-full max-w-[65%] sm:max-w-[60%] md:max-w-[70%]">
        <h4 className="text-white text-[20px] sm:text-2xl font-medium mb-3 leading-tight m-0">
          Upgrade to get more
        </h4>
        <p className="text-white/90 text-[11px] sm:text-xs leading-[16.5px] mb-4 max-w-[220px] m-0">
          Upgrade Now for Premium Access and Unlock Exclusive Features!
        </p>
        <a 
          href="#!" 
          className="inline-flex items-center gap-1 text-[13px] font-medium text-white hover:text-white/80 transition-colors w-max group"
        >
          <span className="border-b border-transparent group-hover:border-white/80 transition-colors pb-px">
            Upgrade Now
          </span>
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>

      {/* 3D Character Image */}
      <div className="absolute -bottom-2 right-0 sm:right-4 w-[130px] sm:w-[150px] md:w-[170px] z-10 pointer-events-none">
        <img 
          src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/media/media-91.png" 
          alt="Upgrade Character" 
          className="w-full h-auto object-contain drop-shadow-md"
        />
      </div>

    </div>
  );
};

export default UpgradePromo;