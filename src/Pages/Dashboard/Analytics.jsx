import React, { lazy, Suspense } from 'react';
import DashboardHeader from '../../Components/Common/DashboardHeader.jsx';
import DashboardSkeleton from '../../Components/Common/DashboardSkeleton.jsx';

const UpgradePromo = lazy(() => import('../../Components/Dashboard/Analytics/UpgradePromo.jsx'));
const AnalyticsStatCards = lazy(() => import('../../Components/Dashboard/Analytics/AnalyticsStatCards.jsx'));
const ActivityList = lazy(() => import('../../Components/Dashboard/Analytics/ActivityList.jsx'));
const VisitorAnalytics = lazy(() => import('../../Components/Dashboard/Analytics/VisitorAnalytics.jsx'));
const UsersByCountries = lazy(() => import('../../Components/Dashboard/Analytics/UsersByCountries.jsx'));
const SiteReferrals = lazy(() => import('../../Components/Dashboard/Analytics/SiteReferrals.jsx'));
const TopLandingPages = lazy(() => import('../../Components/Dashboard/Analytics/TopLandingPages.jsx'));
const SalesGrowthRate = lazy(() => import('../../Components/Dashboard/Analytics/SalesGrowthRate.jsx'));
const VisitorsStatistics = lazy(() => import('../../Components/Dashboard/Analytics/VisitorsStatistics.jsx'));

const Analytics = () => {
  return (
    <div className="font-poppins w-full text-gray-800 dark:text-gray-200">
      <Suspense fallback={<DashboardSkeleton />}>
      <DashboardHeader title="Dashboard" page="Analytics Dashboard" />
      
        <div className="grid grid-cols-12 gap-4 sm:gap-6 mt-4 sm:mt-6 pb-6">
          
          <div className="col-span-12 2xl:col-span-3">
            <UpgradePromo />
          </div>
        
          <div className="col-span-12 2xl:col-span-9">
            <AnalyticsStatCards />
          </div>

          <div className="col-span-12 lg:col-span-5 xl:col-span-4 2xl:col-span-3">
            <ActivityList />
          </div>

          <div className="col-span-12 lg:col-span-7 xl:col-span-8 2xl:col-span-6">
            <VisitorAnalytics />
          </div>

          <div className="col-span-12 xl:col-span-12 2xl:col-span-3">
            <UsersByCountries />
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-6 2xl:col-span-4">
            <SiteReferrals />
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-6 2xl:col-span-4">
            <TopLandingPages />
          </div>

          <div className="col-span-12 xl:col-span-12 2xl:col-span-4">
            <SalesGrowthRate />
          </div>
          
          <div className="col-span-12">
            <VisitorsStatistics />
          </div>

        </div>
      </Suspense>
    </div>
  );
};

export default Analytics;