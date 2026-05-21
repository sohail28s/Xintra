import React from 'react';
import { Trash2 } from 'lucide-react';

const CheckoutSummary = () => {
  return (
    <div className="col-span-12 xl:col-span-3">
      <div className="bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border rounded-lg shadow-sm sticky top-6">
        {/* Header */}
        <div className="px-4 py-4 border-b border-[#ecf3fb] dark:border-white/10 flex items-center justify-between">
          <div className="text-[15.2px] font-semibold text-formtext dark:text-white">
            Order Summary
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#5c67f7]/10 text-[#5c67f7] text-[11px] font-medium">
            02
          </span>
        </div>

        {/* Items List */}
        <ul className="flex flex-col">
          {/* Item 1 */}
          <li className="px-4 py-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10 flex items-start gap-3">
            <div className="w-12 h-12 rounded bg-[#f8f9fa] dark:bg-[#2b2e31] flex items-center justify-center shrink-0 p-1">
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/9.png" alt="Versatile Hoodie" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-1 flex flex-col">
              <p className="text-[13px] font-semibold text-formtext dark:text-white mb-1 leading-tight">
                Versatile Hoodie
              </p>
              <div className="text-[12px] text-[#8c98a4] flex items-center gap-2">
                Quantity : 2
                <span className="px-1.5 py-0.5 bg-[#28c76f]/10 text-[#28c76f] rounded text-[11px] font-medium leading-none">
                  30% Off
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end justify-between h-12">
              <button className="text-[#8c98a4] hover:text-[#fb4242] transition-colors outline-none">
                <Trash2 size={14} strokeWidth={2} />
              </button>
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-semibold text-formtext dark:text-white leading-none">$189</span>
                <span className="text-[11px] text-[#8c98a4] line-through leading-none">$329</span>
              </div>
            </div>
          </li>

          {/* Item 2 */}
          <li className="px-4 py-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10 flex items-start gap-3">
            <div className="w-12 h-12 rounded bg-[#f8f9fa] dark:bg-[#2b2e31] flex items-center justify-center shrink-0 p-1">
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/7.png" alt="Leather Hand Bag" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-1 flex flex-col">
              <p className="text-[13px] font-semibold text-formtext dark:text-white mb-1 leading-tight">
                Leather Hand Bag
              </p>
              <div className="text-[12px] text-[#8c98a4] flex items-center gap-2">
                Quantity : 1
                <span className="px-1.5 py-0.5 bg-[#28c76f]/10 text-[#28c76f] rounded text-[11px] font-medium leading-none">
                  10% Off
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end justify-between h-12">
              <button className="text-[#8c98a4] hover:text-[#fb4242] transition-colors outline-none">
                <Trash2 size={14} strokeWidth={2} />
              </button>
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-semibold text-formtext dark:text-white leading-none">$187</span>
                <span className="text-[11px] text-[#8c98a4] line-through leading-none">$139</span>
              </div>
            </div>
          </li>
        </ul>

        {/* Coupon Section */}
        <div className="px-4 py-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10 flex items-center justify-between">
          <div className="px-2 py-1 bg-[#5c67f7]/10 text-[#5c67f7] rounded text-[12px] font-semibold tracking-wide">
            SPRUKO25
          </div>
          <div className="text-[13px] font-medium text-[#28c76f]">
            COUPON APPLIED
          </div>
        </div>

        {/* Calculations Section */}
        <div className="px-4 py-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10 flex flex-col gap-3">
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-[#8c98a4] dark:text-white/50">Sub Total</span>
            <span className="font-semibold text-formtext dark:text-white/80">$318</span>
          </div>
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-[#8c98a4] dark:text-white/50">Discount</span>
            <span className="font-semibold text-[#28c76f]">10% - $31.8</span>
          </div>
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-[#8c98a4] dark:text-white/50">Delivery Charges</span>
            <span className="font-semibold text-[#fb4242]">- $29</span>
          </div>
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-[#8c98a4] dark:text-white/50">Service Tax (18%)</span>
            <span className="font-semibold text-formtext dark:text-white/80">- $45.29</span>
          </div>
        </div>

        {/* Final Total Section */}
        <div className="px-4 py-4 flex justify-between items-center">
          <span className="text-[16px] font-semibold text-formtext dark:text-white">Total :</span>
          <span className="text-[20px] font-semibold text-formtext dark:text-white">$1,387</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSummary;