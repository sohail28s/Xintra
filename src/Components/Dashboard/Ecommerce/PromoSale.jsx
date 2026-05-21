import React from 'react';

const PromoSale = () => {
  return (
    <div className="relative bg-theme-blue rounded-lg shadow-sm overflow-hidden flex items-center justify-between w-full h-full min-h-[280px] sm:min-h-[314px] font-poppins text-white">
      
      <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col justify-center p-6 lg:p-8 w-full md:w-[70%] h-full">
        
        <div className="flex items-center gap-2.5 mb-3.5">
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center p-1.5 shrink-0 shadow-sm border border-white/10">
            <img 
              src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/17.png" 
              alt="Headphones Icon" 
              className="w-full h-full object-contain"
            />
          </div>
          <h6 className="text-[13.5px] font-medium tracking-wide m-0 text-white/90">
            Today's Sale
          </h6>
        </div>

        {/* Main Headline */}
        <h3 className="text-xl sm:text-[22px] font-medium mb-4 leading-snug">
          Up to 20% Off on <br className="hidden sm:block" />
          <span className="font-bold">HeadPhones</span>
        </h3>

        {/* Pricing Info */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[13px] text-white/80 mb-6">
          <span className="bg-black/10 px-2.5 py-1 rounded">
            Price: <span className="text-white font-semibold tracking-wide">$9.99</span>
          </span>
          <span className="bg-black/10 px-2.5 py-1 rounded">
            Discount: <span className="text-white font-semibold tracking-wide">20%</span>
          </span>
        </div>

        {/* CTA Button */}
        <div>
          <button className="bg-white text-theme-blue hover:bg-gray-50 px-5 py-2.5 rounded text-[13px] font-semibold transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 cursor-pointer border border-transparent">
            Add to Cart
          </button>
        </div>

      </div>

      {/* Right Image (Decorative Model) */}
      <div className="absolute right-0 bottom-0 h-[90%] w-[50%] max-w-[200px] lg:max-w-[240px] pointer-events-none flex items-end justify-end z-0">
        <img 
          src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/media/media-90.png" 
          alt="Promo Model" 
          className="object-contain object-bottom h-full w-full drop-shadow-2xl"
        />
      </div>

    </div>
  );
};

export default PromoSale;