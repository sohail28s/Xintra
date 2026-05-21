import React from 'react';
import { Plus, PencilLine } from 'lucide-react';
import { CiUser } from "react-icons/ci";
import Truck1 from '/Images/truckups.png';
import Truck2 from '/Images/truckusps.png';

const Step1Shipping = ({ setCurrentStep, shippingMethod, setShippingMethod, defaultAddress, setDefaultAddress }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-6">
       <div className="flex items-start flex-col gap-3 mb-6">
        <div className="w-8 h-8 rounded text-[#6e829f]  dark:text-dark-text-main flex items-center justify-center font-semibold text-xl opacity-65">01</div>
        <p className="text-[15px] font-semibold dark:text-white m-0">Shipping Method:</p>
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className={`flex items-center justify-between p-4 rounded-md border cursor-pointer transition-colors group ${shippingMethod === 'free' ? 'border-dark-hover bg-dark-border' : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-white/5'}`}>
            <div className="flex items-center gap-4">
              <div className="w-[50px] h-[50px] rounded flex items-center justify-center shrink-0">
                <img src={Truck1} alt="Free Delivery" className="w-8 h-8 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14.5px] font-medium text-formtext dark:text-white leading-tight mb-1">USPS</span>
                <span className="text-[13px] text-[#8c98a4]">Delivered By 11,May 2024</span>
              </div>
            </div>
            <div className="shrink-0 pl-4 flex flex-row gap-8 font-semibold">
              <p className='text-sm text-black'>9.99$</p>
              <input type="radio" name="shipping_method" value="free" checked={shippingMethod === 'free'} onChange={() => setShippingMethod('free')} className="w-4 h-4 accent-[#5c67f7] cursor-pointer" />
            </div>
          </label>




          <label className={`flex items-center justify-between p-4 rounded-md border cursor-pointer transition-colors group ${shippingMethod === 'express' ? 'border-dark-hover bg-dark-border' : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-white/5'}`}>
            <div className="flex items-center gap-4">
              <div className="w-[50px] h-[50px] rounded flex items-center justify-center shrink-0">
                <img src={Truck2} alt="Express Delivery" className="w-8 h-8 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14.5px] font-medium text-formtext dark:text-white leading-tight mb-1">USPS</span>
                <span className="text-[13px] text-[#8c98a4]">Delivered by 15,May 2024</span>
              </div>
            </div>
            <div className="shrink-0 pl-4 flex flex-row gap-8 font-semibold">
              <p className='text-sm text-black'>9.99$</p>
              <input type="radio" name="shipping_method" value="express" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} className="w-4 h-4 accent-[#5c67f7] cursor-pointer" />
            </div>
          </label>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[14px] font-semibold text-formtext dark:text-white m-0">Shipping Address</p>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-[12.8px] font-medium text-white bg-theme-blue hover:bg-theme-blue/90 rounded-[4px] transition-colors shadow-sm shadow-[#28c76f]/20 outline-none">
            <Plus size={14} strokeWidth={2.5} /> Add a new address
          </button>
        </div>
        
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div 
              onClick={() => setDefaultAddress('home')}
              className={`rounded-md border transition-colors flex flex-col cursor-pointer ${
                defaultAddress === 'home' 
                  ? 'border-dark-border bg-white dark:bg-[#2b2e31]' 
                  : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-[#2b2e31]/50'
              }`}
            >
              <label className="flex items-center gap-2 cursor-pointer px-6 pt-6">
                <input 
                  type="radio" 
                  name="default_address" 
                  value="home" 
                  checked={defaultAddress === 'home'} 
                  onChange={() => setDefaultAddress('home')} 
                  className="w-3.5 h-3.5 accent-[#5c67f7] cursor-pointer" 
                />
                <div className="text-[13px] font-medium text-formtext dark:text-dark-text-main">Set as default</div>
              </label>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-formtext dark:text-white">My Home Address</span>
                  <button className="px-3 py-1 text-[12px] font-medium bg-theme-blue text-white rounded transition-colors outline-none flex flex-row gap-1 items-center justify-between">
                    <PencilLine className='w-4' /> Change
                  </button>
                </div>
                <div className='flex flex-col gap-0 tracking-tighter'>
                  <p className="text-sm text-[#8c98a4] leading-[1.6]">Victoria Gracie</p>
                  <p className="text-sm text-[#8c98a4] leading-[1.6] mb-1">victoriagracie@jinno.mail</p>
                  <p className="text-[13px] font-medium text-formtext dark:text-white mb-1">+05-554-874113</p>
                </div>
                <p className="text-[13px] text-[#8c98a4] leading-[1.6]">
                  MIG-1-11, Monroe Street, Georgetown, Washington D.C, USA, 20071
                </p>
              </div>
              <div className="px-4 py-3 border-t border-dashed border-[#ecf3fb] dark:border-white/10 flex items-center justify-between bg-white/50 dark:bg-transparent rounded-b-md"></div>
            </div>

            <div 
              onClick={() => setDefaultAddress('office')}
              className={`rounded-md border transition-colors flex flex-col cursor-pointer ${
                defaultAddress === 'office' 
                  ? 'border-dark-border bg-white dark:bg-[#2b2e31]' 
                  : 'border-[#ecf3fb] dark:border-white/10 bg-transparent hover:bg-gray-50 dark:hover:bg-[#2b2e31]/50'
              }`}
            >
              <label className="flex items-center gap-2 cursor-pointer px-6 pt-6">
                <input 
                  type="radio" 
                  name="default_address" 
                  value="office" 
                  checked={defaultAddress === 'office'} 
                  onChange={() => setDefaultAddress('office')} 
                  className="w-3.5 h-3.5 accent-[#5c67f7] cursor-pointer" 
                />
                <div className="text-[13px] font-medium text-formtext dark:text-dark-text-main">Set as default</div>
              </label>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-formtext dark:text-white">My Office Address</span>
                  <button className="px-3 py-1 text-[12px] font-medium bg-theme-blue text-white rounded transition-colors outline-none flex flex-row gap-1 items-center justify-between">
                    <PencilLine className='w-4' /> Change
                  </button>
                </div>
                <div className='flex flex-col gap-0 tracking-tighter'>
                  <p className="text-sm text-[#8c98a4] leading-[1.6]">Victoria Gracie</p>
                  <p className="text-sm text-[#8c98a4] leading-[1.6] mb-1">victoriagracie@jinno.mail</p>
                  <p className="text-[13px] font-medium text-formtext dark:text-white mb-1">+05-554-874113</p>
                </div>
                <p className="text-[13px] text-[#8c98a4] leading-[1.6]">
                  Sunset Plaza, 5th Floor, Suite No: 502, Ocean Avenue, Seaview Heights, Sunnydale, CA 90210, United States
                </p>
              </div>
              <div className="px-4 py-3 border-t border-dashed border-[#ecf3fb] dark:border-white/10 flex items-center justify-between bg-white/50 dark:bg-transparent rounded-b-md"></div>
            </div>

          </div>
      </div>

      <div className="flex justify-end pt-5">
        <button onClick={() => setCurrentStep(2)} className="flex items-center gap-2 px-3 py-1.5 text-[13.6px] font-medium text-[#e354d4] bg-[#e354d4]/10 rounded-[4px] hover:bg-[#e354d4]/20 transition-colors outline-none">
          Personal Details <CiUser size={14} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default Step1Shipping;