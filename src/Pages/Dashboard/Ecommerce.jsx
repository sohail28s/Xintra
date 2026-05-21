import React from 'react';
import DashboardHeader from "../../Components/Common/DashboardHeader";
import EcommerceStatCards from "../../Components/Dashboard/Ecommerce/EcommerceStatCards";
import SalesReport from "../../Components/Dashboard/Ecommerce/SalesReport";
import PromoSale from "../../Components/Dashboard/Ecommerce/PromoSale";
import RecentOrders from "../../Components/Dashboard/Ecommerce/RecentOrders";
import TotalOrders from "../../Components/Dashboard/Ecommerce/TotalOrders";
import TopSellingProducts from "../../Components/Dashboard/Ecommerce/TopSellingProducts";
import NewVisitors from "../../Components/Dashboard/Ecommerce/NewVisitors";
import NewlyAddedProducts from "../../Components/Dashboard/Ecommerce/NewlyAddedProducts";
import EcommerceRecentActivity from "../../Components/Dashboard/Ecommerce/EcommerceRecentActivity";
import PaymentMethods from "../../Components/Dashboard/Ecommerce/PaymentMethods";
import EcommerceTrafficSources from "../../Components/Dashboard/Ecommerce/EcommerceTrafficSources";

const Ecommerce = () => {
  return (
    <div className="font-poppins w-full text-gray-800 dark:text-gray-200">
      
      <DashboardHeader title="Ecommerce" page="Ecommerce" /> 

      <div className="flex flex-col gap-4 sm:gap-6 pb-6 mt-4 sm:mt-6">
        
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12  lg:col-span-12 xl:col-span-3 flex flex-col w-full h-full">
            <EcommerceStatCards />
          </div>
          <div className="col-span-12  xl:col-span-6 flex flex-col w-full h-full">
            <SalesReport />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-12 xl:col-span-3 flex flex-col w-full h-max">
            <PromoSale />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 lg:col-span-12 xl:col-span-6 flex flex-col w-full h-full">
            <RecentOrders />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-3 flex flex-col w-full h-full">
            <TotalOrders />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-3 flex flex-col w-full h-full">
            <TopSellingProducts />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 lg:col-span-6 xl:col-span-4 flex flex-col w-full h-full">
            <NewVisitors />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-2 flex flex-col w-full h-full">
            <PaymentMethods />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-3 flex flex-col w-full h-full">
            <EcommerceTrafficSources />
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-span-3 flex flex-col w-full h-full">
            <EcommerceRecentActivity />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 flex flex-col w-full h-full">
            <NewlyAddedProducts />
          </div>
        </div>

      </div>
      
    </div>
  );
};

export default Ecommerce;




