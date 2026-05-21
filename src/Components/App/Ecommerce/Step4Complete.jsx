import React from 'react';
import { ArrowRight } from 'lucide-react';

const Step4Complete = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="w-full dark:bg-dark-card rounded-lg p-6 sm:p-10 flex flex-col items-center justify-center text-center">
        <h5 className="text-[20px] font-semibold text-[#28c76f] mb-6">Payment Successful...</h5>
        <div className="w-[200px] h-[200px] mb-6">
          <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/24.png" alt="Payment Successful" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col items-center gap-1 mb-8">
          <p className="text-[14px] dark:text-white/80 m-0 text-black">
            You can track your order with Order Id <b className="font-bold dark:text-white text-black">SPK#1FR</b> from{' '}
            <a href="#" className="text-[#e354d4] hover:text-[#d040c0] transition-colors">Track Order</a>
          </p>
          <p className="text-[13px] text-gray-500 m-0">Thankyou for shopping with us.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-2 text-[13.6px] font-medium text-white bg-[#5c67f7] hover:bg-[#4b55eb] rounded-[4px] transition-colors shadow-sm outline-none">
          Continue Shopping <ArrowRight size={14} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default Step4Complete;