import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen w-full bg-[#f3f4f7] dark:bg-dark-bg overflow-hidden font-poppins transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto overflow-x-hidden transition-all duration-300">

        <div className="sticky top-0 z-40 w-full">
          <TopNavbar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        </div>

        <main className="flex-1 relative p-4 sm:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default MainLayout;