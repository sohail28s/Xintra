import React from 'react';
import DashboardHeader from '../../../Components/Common/DashboardHeader';
import CheckoutForm from '../../../Components/App/Ecommerce/CheckoutForm';
import CheckoutSummary from '../../../Components/App/Ecommerce/CheckoutSummary';

const Checkout = () => {
  return (
    <div className="font-poppins w-full text-formtext dark:text-gray-200">
      
      <DashboardHeader title="Checkout" page="Ecommerce" />

      <div className="mt-4 sm:mt-6 pb-6">
        <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
          <CheckoutForm />
          <CheckoutSummary />

        </div>
      </div>

    </div>
  );
};

export default Checkout;