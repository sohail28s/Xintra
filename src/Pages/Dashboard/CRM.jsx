
import React from 'react';
import CrmStatCards  from '../../Components/Dashboard/CRM/CrmStatCards';
import SalesOverview from '../../Components/Dashboard/CRM/SalesOverview';
import TotalRevenue from '../../Components/Dashboard/CRM/TotalRevenue';
import TotalProfit from '../../Components/Dashboard/CRM/TotalProfit';
import LeadsOverview from '../../Components/Dashboard/CRM/LeadsOverview';
import TasksList from '../../Components/Dashboard/CRM/TasksList';
import ProfitBySale from '../../Components/Dashboard/CRM/ProfitBySale';
import SalesPerformance from '../../Components/Dashboard/CRM/SalesPerformance';
import LeadsReport from '../../Components/Dashboard/CRM/LeadsReport';
import DashboardHeader from '../../Components/Common/DashboardHeader';


const CRM = () => {
  return (
    <div className="min-h-screen bg-main dark:bg-dark-bg  font-poppins transition-colors duration-300">
      
      {/* Header */}
      <DashboardHeader title="CRM" page="CRM" />

      <div className="flex flex-col gap-4 sm:gap-6 mt-4 sm:mt-6">

        <div className="w-full">
          <CrmStatCards />
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 lg:col-span-6 xl:col-span-3 flex flex-col gap-4 sm:gap-6">
            <div className="flex-1"><TotalRevenue /></div>
            <div className="flex-1"><TotalProfit /></div>
          </div>
          
          <div className="col-span-12 lg:col-span-6 xl:col-span-6 flex">
            <SalesOverview />
          </div>

          <div className="col-span-12 lg:col-span-12 xl:col-span-3 flex">
            <ProfitBySale />
          </div>
        </div>

       
        <div className="grid grid-cols-12 gap-2 sm:gap-6">
          <div className="col-span-12  lg:col-span-4 flex">
            <TasksList />
          </div>
          
          <div className="col-span-12  lg:col-span-3 flex">
            <LeadsOverview />
          </div>
          
          <div className="col-span-12 lg:col-span-5 flex">
            <SalesPerformance />
          </div>
        </div>






        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12">
            <LeadsReport />
          </div>
        </div>

      </div>

    </div>
  );
};

export default CRM;



