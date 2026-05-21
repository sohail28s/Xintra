import React from 'react';
import { Truck, CreditCard } from 'lucide-react';

const Step2PersonalDetails = ({ setCurrentStep, inputClasses, labelClasses }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-start flex-col gap-3 mb-6">
        <div className="w-8 h-8 rounded text-[#6e829f]  dark:text-dark-text-main flex items-center justify-center font-semibold text-xl opacity-65">02</div>
        <p className="text-[15px] font-semibold dark:text-white m-0">Personal Details:</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className={labelClasses} htmlFor="firstname-personal">First Name</label>
          <input type="text" id="firstname-personal" placeholder="First Name" defaultValue="Victoria" className={inputClasses} />
        </div>
        <div className="flex flex-col">
          <label className={labelClasses} htmlFor="lastname-personal">Last Name</label>
          <input type="text" id="lastname-personal" placeholder="Last Name" defaultValue="Gracie" className={inputClasses} />
        </div>
        <div className="flex flex-col">
          <label className={labelClasses} htmlFor="email-personal">Email</label>
          <input type="email" id="email-personal" placeholder="victoriagracie@jinno.mail" className={inputClasses} />
        </div>
        <div className="flex flex-col">
          <label className={labelClasses} htmlFor="phoneno-personal">Phone no</label>
          <input type="text" id="phoneno-personal" placeholder="554-874113" className={inputClasses} />
        </div>
      </div>
      <div className="flex items-center justify-between mt-8 pt-5 border-t border-[#ecf3fb] dark:border-dark-border">
        <button onClick={() => setCurrentStep(1)} className="flex items-center gap-2 px-4 py-2 text-[13.6px] font-medium text-white dark:text-dark-text-main bg-[#4b55eb]/50 
        hover:bg-[#4b55eb] border border-[#ecf3fb] dark:border-white/10 rounded-[4px] dark:hover:bg-[#4b55eb] transition-colors outline-none">
          <Truck size={16} strokeWidth={2.5} /> Back To Shipping
        </button>
        <button onClick={() => setCurrentStep(3)} className="flex items-center gap-2 px-4 py-2 text-[13.6px] font-medium text-white bg-[#e354d4]/50 hover:bg-[#e354d4] rounded-[4px] transition-colors shadow-sm shadow-[#5c67f7]/30 outline-none">
          Continue To Payment <CreditCard size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default Step2PersonalDetails;