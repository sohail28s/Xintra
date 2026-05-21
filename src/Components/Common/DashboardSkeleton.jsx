const DashboardSkeleton = () => {
  return (
    <div className="w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-main dark:bg-dark-bg transition-colors duration-300">
      <div className="animate-pulse flex flex-col gap-4 sm:gap-6">
        <div className="flex justify-between items-center mb-2">
          <div className="h-7 bg-gray-200 dark:bg-white/10 rounded w-32"></div>
          <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-48"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-[120px] bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 lg:col-span-8 h-[350px] bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl"></div>
          <div className="col-span-12 lg:col-span-4 h-[350px] bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl"></div>
        </div>

      </div>
    </div>
  );
};


export default DashboardSkeleton;