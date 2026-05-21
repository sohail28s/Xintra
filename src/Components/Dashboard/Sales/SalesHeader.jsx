import React, { useState } from 'react';
import { ListFilter, ChevronLeft, ChevronRight } from 'lucide-react';
import { RiShareForwardLine, RiCalendarLine } from 'react-icons/ri';

const SalesHeader = () => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const handlePrevMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleSelectDate = (day, e) => {
    e.stopPropagation();
    setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
    setIsCalendarOpen(false); 
  };

  const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-7 mt-2 font-poppins relative z-0">
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-[13px] font-medium leading-[19.5px]">
          <span className="text-theme-blue cursor-pointer hover:underline">Dashboards</span>
          <span className="text-gray-400 dark:text-dark-text-main/50 text-[10px]">/</span>
          <span className="text-gray-600 dark:text-dark-text-main">Sales</span>
        </div>
        <h1 className="text-[18px] font-medium text-[#212b37] dark:text-dark-text-title m-0 leading-[21.6px]">
          Sales Dashboard
        </h1>
      </div>

      <div className="flex items-center flex-wrap gap-[8px]">
        
        <div className="relative shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded">
          <div 
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            className="flex items-stretch h-[35.7px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div 
              className="flex items-center justify-center w-[39.6px] bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border rounded-l text-[#212b37] dark:text-dark-text-main relative z-10 transition-colors"
              style={{ marginRight: '-1px' }} 
            >
              <RiCalendarLine size={14} />
            </div>
            
            <input 
              type="text" 
              readOnly 
              value={formattedDate}
              placeholder="2016-10-10, 2016-10-20"
              className="bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border rounded-r px-3 text-[13px] text-[#212b37] dark:text-dark-text-title font-medium outline-none cursor-pointer w-[187px] transition-colors"
            />
          </div>

          {isCalendarOpen && (
            <div className="absolute top-full mt-2 right-0 bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded-lg p-4 w-[280px] z-50">
              
              <div className="flex justify-between items-center mb-4 px-1">
                <button onClick={handlePrevMonth} className="text-gray-400 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-2 text-sm font-medium text-theme-blue">
                  <span className="cursor-pointer border-b border-dashed border-theme-blue/30 pb-0.5">{monthNames[currentDate.getMonth()]}</span>
                  <span className="cursor-pointer">{currentDate.getFullYear()}</span>
                </div>
                <button onClick={handleNextMonth} className="text-gray-400 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="grid grid-cols-7 mb-2">
                {weekDays.map(day => (
                  <div key={day} className="text-center text-[11px] font-semibold text-theme-blue mb-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-2">
                {blanks.map(blank => (
                  <div key={`blank-${blank}`} className="text-center"></div>
                ))}
                
                {days.map(day => {
                  const isSelected = selectedDate.getDate() === day && 
                                     selectedDate.getMonth() === currentDate.getMonth() && 
                                     selectedDate.getFullYear() === currentDate.getFullYear();
                  
                  return (
                    <div key={day} className="flex justify-center items-center">
                      <button 
                        onClick={(e) => handleSelectDate(day, e)}
                        className={`w-7 h-7 flex items-center justify-center rounded-full text-[13px] font-medium transition-colors ${
                          isSelected 
                            ? 'bg-theme-blue text-white shadow-sm' 
                            : 'text-gray-700 dark:text-dark-text-main hover:bg-gray-100 dark:hover:bg-dark-hover'
                        }`}
                      >
                        {day}
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>
          )}
        </div>

        <button className="flex items-center justify-center gap-1.5 bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border text-[#212b37] dark:text-dark-text-title font-medium text-[13.6px] h-[34px] px-3 rounded shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors">
          <ListFilter size={14} strokeWidth={2.5} />
          Filter
        </button>

        <button className="flex items-center justify-center gap-1.5 bg-theme-blue border border-theme-blue text-white font-medium text-[13.6px] h-[34px] px-3 rounded shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] hover:bg-theme-blue/90 transition-colors">
          <RiShareForwardLine className="text-[15px]" />
          Share
        </button>

      </div>

    </div>
  );
};

export default SalesHeader;