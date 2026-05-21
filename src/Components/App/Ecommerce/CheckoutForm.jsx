import React, { useState } from 'react';
import { Truck, User, CreditCard, CheckCircle2 } from 'lucide-react';
import Step1Shipping from './Step1Shipping';
import Step2PersonalDetails from './Step2PersonalDetails';
import Step3Payment from './Step3Payment';
import Step4Complete from './Step4Complete';

const CheckoutForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('free');
  const [defaultAddress, setDefaultAddress] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [savedCard, setSavedCard] = useState('card1');

  const inputClasses = "w-full px-3.5 py-2 text-[14px] bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-white/10 rounded text-formtext dark:text-white focus:outline-none focus:border-[#5c67f7] transition-colors appearance-none";
  const labelClasses = "block text-[13px] font-medium text-formtext dark:text-dark-text-main mb-1.5";

  const steps = [
    { id: 1, name: 'Shipping', icon: Truck },
    { id: 2, name: 'Personal Details', icon: User },
    { id: 3, name: 'Payment', icon: CreditCard },
    { id: 4, name: 'Complete Order', icon: CheckCircle2 },
  ];

  return (
    <div className="col-span-12 xl:col-span-9">
      <div className="bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border rounded-lg shadow-sm p-6">
        <div className="flex flex-nowrap w-full mb-6 overflow-x-auto bg-[#f8f9fa] dark:bg-[#2b2e31] border border-dashed border-[#ecf3fb] dark:border-white/10 border-b-[1px] border-b-solid !border-b-[#ecf3fb] dark:!border-b-white/10 rounded-t-[6px] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const Icon = step.icon;
            
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`relative flex-1 flex items-center justify-center gap-2 py-4 px-4 text-[13px] font-medium transition-colors outline-none whitespace-nowrap border-r border-dashed border-[#ecf3fb] dark:border-white/10 last:border-r-0
                  ${isActive 
                    ? 'text-[#5c67f7]' 
                    : 'text-[#4d5875] dark:text-white/80 hover:text-formtext dark:hover:text-white'
                  }`}
              >
                <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                <span>{step.name}</span>
                
                {isActive && (
                  <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#5c67f7]"></span>
                )}
              </button>
            );
          })}
        </div>

        <div>
          {currentStep === 1 && (
            <Step1Shipping setCurrentStep={setCurrentStep} shippingMethod={shippingMethod} setShippingMethod={setShippingMethod} defaultAddress={defaultAddress} setDefaultAddress={setDefaultAddress} />
          )}
          {currentStep === 2 && (
            <Step2PersonalDetails setCurrentStep={setCurrentStep} inputClasses={inputClasses} labelClasses={labelClasses} />
          )}
          {currentStep === 3 && (
            <Step3Payment setCurrentStep={setCurrentStep} paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} savedCard={savedCard} setSavedCard={setSavedCard} inputClasses={inputClasses} labelClasses={labelClasses} />
          )}
          {currentStep === 4 && <Step4Complete />}
        </div>
        
      </div>
    </div>
  );
};

export default CheckoutForm;