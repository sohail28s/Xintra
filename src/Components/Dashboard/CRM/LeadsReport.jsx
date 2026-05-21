import React from 'react';
import { ChevronDown, MapPin, Eye, Edit, Trash2 } from 'lucide-react';

// --------------------------------------------------------
// EXACT DATA EXTRACTED FROM HTML
// --------------------------------------------------------
export const leadsReportData = [
  {
    id: "01",
    name: "Sophia Sara",
    email: "sophiasara@gmail.com",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/2.jpg",
    phone: "+1(222) 547 6897",
    company: "Nova Solutions",
    status: "Won Lead",
    location: "Italy",
    date: "10-05-2024",
    amount: "$2457"
  },
  {
    id: "02",
    name: "Jane Smith",
    email: "simonleo@gmail.com",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/12.jpg",
    phone: "+1(222) 987 9874",
    company: "Global Innovations Ltd.",
    status: "New Lead",
    location: "Paris",
    date: "12-05-2024",
    amount: "$14009"
  },
  {
    id: "03",
    name: "Michael Johnson",
    email: "hadleykylin@gmail.com",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/14.jpg",
    phone: "+1(222) 654 6541",
    company: "Blue Enterprises",
    status: "New Lead",
    location: "Japan",
    date: "14-05-2024",
    amount: "$20000"
  },
  {
    id: "04",
    name: "Emily Davis",
    email: "ishabella@gmail.com",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/4.jpg",
    phone: "+1(222) 321 1232",
    company: "Silver Techns.",
    status: "Lost Lead",
    location: "Califonia",
    date: "20-06-2024",
    amount: "$24000"
  },
  {
    id: "05",
    name: "Anna Garcia",
    email: "redsiddique@gmail.com",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/3.jpg",
    phone: "+1(222) 658 3256",
    company: "Omega Systems Ltd.",
    status: "New Lead",
    location: "Brazil",
    date: "03-06-2024",
    amount: "$35789"
  }
];

// Helper to assign proper badge colors
const getStatusBadge = (status) => {
  switch(status) {
    case 'Won Lead':
      return 'bg-success/10 text-success'; 
    case 'New Lead':
      return 'bg-theme-blue/10 text-theme-blue'; 
    case 'Lost Lead':
      return 'bg-danger/10 text-danger'; 
    default:
      return 'bg-gray-100 text-gray-500';
  }
};

const LeadsReport = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col font-poppins w-full h-full transition-colors duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 sm:p-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Leads Report
        </h6>
        
        {/* View All Button */}
        <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-gray-600 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border px-3 py-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors shadow-sm">
          View All <ChevronDown size={14} />
        </button>
      </div>

      {/* Table Container */}
      <div className="w-full px-3 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          
          {/* Table Head (Tighter padding: px-2.5 and px-3) */}
          <thead>
            <tr>
              <th className="py-3 px-3 font-medium text-[13px] text-gray-500 dark:text-dark-text-main w-10 text-center border border-gray-50 dark:border-dark-border">
                S.NO
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Lead
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Phone Number
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Company Name
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Status
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Location
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Date
              </th>
              <th className="py-3 px-2.5 font-medium text-[13px] text-gray-500 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                Amount
              </th>
              <th className="py-3 px-3 font-medium text-[13px] text-gray-500 dark:text-dark-text-main text-right border border-gray-50 dark:border-dark-border">
                Action
              </th>
            </tr>
          </thead>
          
          {/* Table Body */}
          <tbody>
            {leadsReportData.map((row) => (
              <tr key={row.id}>
                
                {/* Serial Number */}
                <td className="py-3 px-3 text-center border border-gray-50 dark:border-dark-border">
                  <span className="text-[13.5px] font-medium text-gray-600 dark:text-dark-text-main">
                    {row.id}
                  </span>
                </td>
                
                {/* Lead (Avatar + Name + Email) */}
                <td className="py-3 px-2.5 border border-gray-50 dark:border-dark-border">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 shrink-0 rounded border border-gray-200 dark:border-dark-border overflow-hidden">
                      <img 
                        src={row.avatar} 
                        alt={row.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[13.5px] font-medium text-gray-800 dark:text-dark-text-title leading-none mb-1 m-0">
                        {row.name}
                      </p>
                      <span className="text-xs text-gray-500 dark:text-theme-blue hover:underline leading-none transition-colors cursor-pointer">
                        {row.email}
                      </span>
                    </div>
                  </div>
                </td>
                
                {/* Phone Number */}
                <td className="py-3 px-2.5 text-[13.5px] font-medium text-gray-600 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                  {row.phone}
                </td>
                
                {/* Company Name */}
                <td className="py-3 px-2.5 text-[13.5px] font-medium text-gray-600 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                  {row.company}
                </td>

                {/* Status Badge */}
                <td className="py-3 px-2.5 border border-gray-50 dark:border-dark-border">
                  <span className={`px-2 py-1 rounded-[4px] text-[11px] font-medium ${getStatusBadge(row.status)}`}>
                    {row.status}
                  </span>
                </td>

                {/* Location (with Map Pin icon) */}
                <td className="py-3 px-2.5 border border-gray-50 dark:border-dark-border">
                  <span className="flex items-center gap-1 text-[13.5px] font-medium text-gray-600 dark:text-dark-text-main">
                    <MapPin size={13} className="text-gray-400 dark:text-gray-500" /> 
                    {row.location}
                  </span>
                </td>

                {/* Date */}
                <td className="py-3 px-2.5 text-[13.5px] font-medium text-gray-600 dark:text-dark-text-main border border-gray-50 dark:border-dark-border">
                  {row.date}
                </td>

                {/* Amount */}
                <td className="py-3 px-2.5 text-[13.5px] font-semibold text-gray-800 dark:text-dark-text-title border border-gray-50 dark:border-dark-border">
                  {row.amount}
                </td>
                
                {/* Actions (View, Edit, Delete) */}
                <td className="py-3 px-3 text-right border border-gray-50 dark:border-dark-border">
                  <div className="flex items-center justify-end gap-1.5">
                    
                    {/* View Button */}
                    <button className="w-7 h-7 flex items-center justify-center rounded-full bg-theme-blue/10 text-theme-blue hover:bg-theme-blue hover:text-white transition-colors cursor-pointer shadow-sm">
                      <Eye size={13} strokeWidth={2.5} />
                    </button>
                    
                    {/* Edit Button */}
                    <button className="w-7 h-7 flex items-center justify-center rounded-full bg-info/10 text-info hover:bg-info hover:text-white transition-colors cursor-pointer shadow-sm">
                      <Edit size={13} strokeWidth={2.5} />
                    </button>
                    
                    {/* Delete Button */}
                    <button className="w-7 h-7 flex items-center justify-center rounded-full bg-theme-hotpink/10 text-theme-hotpink hover:bg-theme-hotpink hover:text-white transition-colors cursor-pointer shadow-sm">
                      <Trash2 size={13} strokeWidth={2.5} />
                    </button>

                  </div>
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 sm:p-5 border-t border-gray-50 dark:border-dark-border shrink-0">
        <div className="text-[13px] text-gray-500 dark:text-dark-text-main">
          Showing 5 Entries <span className="inline-flex ml-1 items-center justify-center rounded-full w-4 h-4 bg-gray-100 dark:bg-white/10 text-[10px]">▶</span>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 text-[13px] font-medium text-gray-500 dark:text-dark-text-main rounded-md hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors">
            Previous
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[13px] font-medium bg-theme-blue text-white rounded-md shadow-sm">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[13px] font-medium text-gray-600 dark:text-dark-text-main hover:bg-gray-50 dark:hover:bg-dark-hover rounded-md transition-colors">
            2
          </button>
          <button className="px-3 py-1.5 text-[13px] font-medium text-gray-600 dark:text-dark-text-main hover:bg-gray-50 dark:hover:bg-dark-hover rounded-md transition-colors">
            Next
          </button>
        </div>
      </div>

    </div>
  );
};

export default LeadsReport;