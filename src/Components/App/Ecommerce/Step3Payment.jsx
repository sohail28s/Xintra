import React from 'react';
import { User, ArrowRight, Info ,CreditCard } from 'lucide-react';

const Step3Payment = ({ setCurrentStep, paymentMethod, setPaymentMethod, savedCard, setSavedCard, inputClasses, labelClasses }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-start flex-col gap-3 mb-6">
        <div className="w-8 h-8 rounded text-[#6e829f]  dark:text-dark-text-main flex items-center justify-center font-semibold text-xl opacity-65">03</div>
        <p className="text-[15px] font-semibold dark:text-white m-0">Payment Details:</p>
      </div>

      <div className="flex flex-wrap items-center gap-5 sm:gap-8 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="paymentType" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-[18px] h-[18px] accent-[#5c67f7] cursor-pointer" />
          <span className="text-[13px] font-medium text-formtext dark:text-white">Credit/Debit Card</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="paymentType" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-[18px] h-[18px] accent-[#5c67f7] cursor-pointer" />
          <span className="text-[13px] font-medium text-formtext dark:text-white">C.O.D (Cash on delivery)</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="paymentType" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="w-[18px] h-[18px] accent-[#5c67f7] cursor-pointer" />
          <span className="text-[13px] font-medium text-formtext dark:text-white">UPI Payment</span>
        </label>
      </div>

      <div className="grid grid-cols-12 gap-x-4 gap-y-5 mb-6">
        <div className="col-span-12">
          <label className={labelClasses} htmlFor="payment-card-number">Card Number</label>
          <input type="text" id="payment-card-number" placeholder="Card Number" defaultValue="1245 - 5447 - 8934 - XXXX" className={inputClasses} />
        </div>
        <div className="col-span-12">
          <label className={labelClasses} htmlFor="payment-card-name">Name On Card</label>
          <input type="text" id="payment-card-name" placeholder="Name On Card" defaultValue="JSON TAYLOR" className={inputClasses} />
        </div>
        <div className="col-span-12 sm:col-span-4">
          <label className={labelClasses} htmlFor="payment-cardexpiry-date">Expiration Date</label>
          <input type="text" id="payment-cardexpiry-date" placeholder="MM/YY" defaultValue="08/2024" className={inputClasses} />
        </div>
        <div className="col-span-12 sm:col-span-4">
          <label className={labelClasses} htmlFor="payment-cvv">CVV</label>
          <input type="text" id="payment-cvv" placeholder="XXX" defaultValue="341" className={inputClasses} />
        </div>
        <div className="col-span-12 sm:col-span-4 flex flex-col">
          <label className={labelClasses} htmlFor="payment-security">O.T.P</label>
          <input type="text" id="payment-security" placeholder="XXXXXX" defaultValue="183467" className={inputClasses} />
          <p className="text-[11px] text-[#8c98a4] mt-1.5 flex items-center gap-1">
            <Info size={12} /> Do not share O.T.P with anyone
          </p>
        </div>
        <div className="col-span-12 mt-1">
          <label className="flex items-center gap-2 cursor-pointer w-fit" htmlFor="payment-card-save">
            <input type="checkbox" id="payment-card-save" className="w-[14px] h-[14px] accent-[#5c67f7] cursor-pointer rounded" />
            <span className="text-[13px] font-medium text-[#4d5875] dark:text-dark-text-main">Save this card</span>
          </label>
        </div>
      </div>

      <p className="text-[14px] font-semibold text-formtext dark:text-white mb-4">Saved Cards :</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={`flex items-center gap-4 p-3 rounded-md border cursor-pointer transition-colors group ${savedCard === 'card1' ? 'border-dark-hover bg-dark-border' : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-white/5'}`}>
          <div className="shrink-0 pl-1">
            <input type="radio" name="saved_card" value="card1" checked={savedCard === 'card1'} onChange={() => setSavedCard('card1')} className="w-[16px] h-[16px] accent-[#5c67f7] cursor-pointer" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 flex items-center justify-center bg-white rounded border border-[#ecf3fb] dark:border-transparent px-1">
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/26.png" alt="Visa" className="max-w-full max-h-full object-contain" />
            </div>
            <p className="text-[13px] font-medium text-formtext dark:text-white m-0">XXXX - XXXX - XXXX - 7646</p>
          </div>
        </label>
        <label className={`flex items-center gap-4 p-3 rounded-md border cursor-pointer transition-colors group ${savedCard === 'card2' ? 'border-dark-hover bg-dark-border' : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-white/5'}`}>
          <div className="shrink-0 pl-1">
            <input type="radio" name="saved_card" value="card2" checked={savedCard === 'card2'} onChange={() => setSavedCard('card2')} className="w-[16px] h-[16px] accent-[#5c67f7] cursor-pointer" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 flex items-center justify-center bg-white rounded border border-[#ecf3fb] dark:border-transparent px-1">
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/27.png" alt="Card" className="max-w-full max-h-full object-contain" />
            </div>
            <p className="text-[13px] font-medium text-formtext dark:text-white m-0">XXXX - XXXX - XXXX - 9556</p>
          </div>
        </label>
      </div>

      <div className="flex items-center justify-between mt-8 pt-5 border-t border-[#ecf3fb] dark:border-dark-border">
        <button 
          onClick={() => setCurrentStep(2)} 
          className="flex items-center gap-2 px-4 py-2 text-[13.6px] font-medium text-white dark:text-dark-text-main bg-[#4b55eb]/50 hover:bg-[#4b55eb] border border-[#ecf3fb] dark:border-white/10 rounded-[4px] dark:hover:bg-[#4b55eb] transition-colors outline-none"
        >
          <User size={16} strokeWidth={2.5} /> Back To Personal Details
        </button>
        
        <button 
          onClick={() => setCurrentStep(4)} 
          className="flex items-center gap-2 px-4 py-2 text-[13.6px] font-medium text-white bg-[#e354d4]/50 hover:bg-[#e354d4] rounded-[4px] transition-colors shadow-sm shadow-[#e354d4]/30 outline-none"
        >
          Continue Payment <CreditCard size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default Step3Payment;