import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'; 
import {
  Home, LayoutGrid, Monitor, Layers, ChevronDown, CircleSmall,
  CheckSquare, Settings, Star, Map, PieChart, Database, AlertCircle, FileText
} from 'lucide-react';

const MENU_DATA = [
  {
    category: "MAIN",
    items: [
      {
        name: "Dashboards",
        icon: <Home size={18} />,
        children: [
          { name: "Sales", path: "/sales" },
          { name: "Analytics", path: "/analytics" },
          { name: "Ecommerce", path: "/ecommerce" },
          { name: "CRM", path: "/crm" },
          "HRM", "NFT", "Crypto", "Jobs", "Projects", "Courses", "Stocks", "Medical", "POS System", "Podcast", "School", "Social Media"
        ]
      }
    ]
  },
  {
    category: "WEB APPS",
    items: [
      {
        name: "Apps",
        icon: <LayoutGrid size={18} />,
        children: [
          { name: "Ecommerce", children: [
            {name:"Add Products" , path: "/app/ecommerce/addproducts"},
            {name:"Cart" , path: "/app/ecommerce/cart"},
            {name:"Checkout" , path: "/app/ecommerce/checkout"},
             "Edit Products", "Order Details", "Orders", "Products", "Product Details", "Products List", "Wishlist"] },
          "Full Calendar",
          "Gallery",
          "Sweet Alerts",
          { name: "Projects", children: ["Project List", "Project Overview", "Create Project"] },
          { name: "Task", children: ["Kanban Board", "List View", "Task Details"] },
          { name: "Jobs", children: ["Job Details", "Search Company", "Search Jobs", "Job Post", "Jobs List", "Search Candidate", "Candidate Details"] },
          { name: "NFT", children: ["Market Place", "NFT Details", "Create NFT", "Wallet Integration", "Live Auction"] },
          { name: "CRM", children: ["Contacts", "Companies", "Deals", "Leads"] },
          { name: "Crypto", children: ["Transactions", "Currency Exchange", "Buy & Sell", "Marketcap", "Wallet"] }
        ]
      },
      {
        name: "Nested Menu",
        icon: <Layers size={18} />,
        children: [
          "Nested-1",
          { name: "Nested-2", children: ["Nested-2-1", "Nested-2-2"] }
        ]
      }
    ]
  },
  {
    category: "PAGES",
    items: [
      {
        name: "Authentication",
        icon: <Monitor size={18} />,
        children: [
          "Coming Soon",
          { name: "Create Password", children: ["Basic", "Cover"] },
          { name: "Lock Screen", children: ["Basic", "Cover"] },
          { name: "Reset Password", children: ["Basic", "Cover"] },
          { name: "Sign In", children: ["Basic", "Cover"] },
          { name: "Sign Up", children: ["Basic", "Cover"] },
          { name: "Two Step Verification", children: ["Basic", "Cover"] },
          "Under Maintainance"
        ]
      },
      {
        name: "Error",
        icon: <AlertCircle size={18} />,
        children: ["401-Error", "404-Error", "500-Error"]
      },
      {
        name: "Pages",
        icon: <FileText size={18} />,
        children: [
          { name: "Blog", children: ["Blog", "Blog-Details", "Create-Blog"] },
          "Chat",
          { name: "Email", children: ["Mail-App", "Mail-Settings"] },
          "Empty", "FAQ's", "File Manager",
          { name: "Invoice", children: ["Create Invoice", "Invoice Details", "Invoice List"] },
          "Landing Page", "Pricing", "Profile", "Profile Settings", "Reviews", "Search", "Team", "Terms & Conditions", "Timeline", "To Do List"
        ]
      }
    ]
  },
  {
    category: "GENERAL",
    items: [
      {
        name: "Forms",
        icon: <CheckSquare size={18} />,
        children: [
          "Form Advanced",
          { name: "Form Elements", children: ["Inputs", "Checks & Radios", "Input Group", "Form Select", "Range Slider", "Input Masks", "File Uploads", "Date,Time Picker", "Color Pickers"] },
          "Floating Labels", "Form Layouts", "Form Wizards", "Sun Editor", "Validation", "Select2"
        ]
      },
      {
        name: "Ui Elements",
        icon: <Layers size={18} />,
        children: [
          "Alerts", "Badge", "Breadcrumb", "Buttons", "Button Group", "Cards", "Dropdowns", "Images & Figures", "Link & Interactions", "List Group", "Navs & Tabs", "Object Fit", "Pagination", "Popovers", "Progress", "Spinners", "Toasts", "Tooltips", "Typography"
        ]
      },
      {
        name: "Advanced Ui",
        icon: <Settings size={18} />,
        children: [
          "Accordions & collapse", "Carousel", "Draggable Cards", "Media Player", "Modals & Closes", "Navbar", "Offcanvas", "Placeholders", "Ratings", "Ribbons", "Sortable Js", "Swiper JS", "Tour"
        ]
      },
      {
        name: "Utilities",
        icon: <Settings size={18} />,
        children: [
          "Avatars", "Borders", "Breakpoints", "Colors", "Columns", "Css Grid", "Flex", "Gutters", "Helpers", "Position", "Additional Content"
        ]
      },
      { name: "Widgets", icon: <LayoutGrid size={18} /> }
    ]
  },
  {
    category: "MAPS & ICONS",
    items: [
      {
        name: "Maps",
        icon: <Map size={18} />,
        children: ["Vector Maps", "Leaflet Maps"]
      },
      { name: "Icons", icon: <Star size={18} /> }
    ]
  },
  {
    category: "TABLES & CHARTS",
    items: [
      {
        name: "Charts",
        icon: <PieChart size={18} />,
        children: [
          { name: "Apex Charts", children: ["Line Charts", "Area Charts", "Column Charts", "Bar Charts", "Mixed Charts", "Range Area Charts", "Timeline Charts", "Funnel Charts", "CandleStick Charts", "Boxplot Charts", "Bubble Charts", "Scatter Charts", "Heatmap Charts", "Treemap Charts", "Pie Charts", "Radialbar Charts", "Radar Charts", "Polararea Charts"] },
          "Chartjs Charts", "Echart Charts"
        ]
      },
      {
        name: "Tables",
        icon: <Database size={18} />,
        children: ["Tables", "Grid JS Tables", "Data Tables"]
      }
    ]
  }
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [openMenus, setOpenMenus] = useState({ 'Dashboards': true });
  
  const [isHovered, setIsHovered] = useState(false);
  const effectiveIsOpen = isOpen || isHovered;

  const toggleMenu = (menuName) => {
    if (!effectiveIsOpen) return;
    setOpenMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const renderMenuItem = (item, level = 0) => {
    const isString = typeof item === 'string';
    const name = isString ? item : item.name;
    const path = !isString ? item.path : null; 
    const hasChildren = !isString && item.children && item.children.length > 0;
    const isMenuOpen = !!openMenus[name];
    const paddingLeft = effectiveIsOpen ? (level === 0 ? '16px' : `${32 + level * 10}px`) : '0px';
    const topLevelClasses = level === 0 ? (effectiveIsOpen ? 'py-2.5' : 'py-4') : 'py-[6px]';

    if (!hasChildren) {
      const content = (
        <div className={`flex items-center ${effectiveIsOpen ? 'gap-3' : 'justify-center w-full'}`}>
          {level === 0 ? (
            <>
              {item.icon && React.cloneElement(item.icon, { size: effectiveIsOpen ? 18 : 16 })}
              {effectiveIsOpen && <span className="font-medium text-[13.5px] whitespace-nowrap">{name}</span>}
            </>
          ) : (
            <>
              {effectiveIsOpen && <span className="shrink-0 text-[12px] opacity-40 dark:opacity-60 mr-1">-</span>}
              {effectiveIsOpen && <span className="text-[12.5px] whitespace-nowrap">{name}</span>}
            </>
          )}
        </div>
      );

      if (path) {
        return (
          <NavLink
            key={name}
            to={path}
            onClick={() => {
              if (window.innerWidth < 768) toggleSidebar(); 
            }}
            className={({ isActive }) =>
              `flex items-center no-underline cursor-pointer transition-colors ${
                isActive ? 'text-white font-medium' : 'text-[#a3aed1] dark:text-dark-text-main hover:text-white'
              } ${topLevelClasses}`
            }
            style={{ paddingLeft, paddingRight: effectiveIsOpen ? '16px' : '0px' }}
          >
            {content}
          </NavLink>
        );
      }

      return (
        <div
          key={name}
          className={`flex items-center no-underline cursor-pointer text-[#a3aed1] dark:text-dark-text-main hover:text-white transition-colors ${topLevelClasses}`}
          style={{ paddingLeft, paddingRight: effectiveIsOpen ? '16px' : '0px' }}
        >
          {content}
        </div>
      );
    }

    return (
      <div key={name} className="flex flex-col">
        <div
          onClick={() => toggleMenu(name)}
          className={`flex items-center justify-between cursor-pointer no-underline ${isMenuOpen && effectiveIsOpen ? 'text-white dark:text-dark-text-title' : 'text-[#a3aed1] dark:text-dark-text-main'
            } ${topLevelClasses}`}
          style={{ paddingLeft, paddingRight: effectiveIsOpen ? '16px' : '0px' }}
        >
          <div className={`flex items-center ${effectiveIsOpen ? 'gap-3' : 'justify-center w-full'}`}>
            {level === 0 ? (
              <>
                {item.icon && React.cloneElement(item.icon, {
                  size: effectiveIsOpen ? 18 : 16,
                  className: `shrink-0 ${isMenuOpen && !effectiveIsOpen ? 'text-theme-blue' : ''}`
                })}
                {effectiveIsOpen && <span className="font-medium text-[13.5px] whitespace-nowrap">{name}</span>}
              </>
            ) : (
              <>
                {effectiveIsOpen && <span className="shrink-0 text-[12px] opacity-40 dark:opacity-60 mr-1">-</span>}
                {effectiveIsOpen && <span className="text-[12.5px] whitespace-nowrap">{name}</span>}
              </>
            )}
          </div>

          {effectiveIsOpen && (
            <ChevronDown size={14} className={`shrink-0 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} />
          )}
        </div>
        <div className={`flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen && effectiveIsOpen ? 'max-h-[2500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          {item.children.map(child => renderMenuItem(child, level + 1))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 dark:bg-black/70 z-[100] md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={toggleSidebar}
      />

      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bg-[#202947] dark:bg-dark-card text-[#a3aed1] dark:text-dark-text-main transition-all duration-300 ease-in-out flex flex-col shrink-0 border-r border-white/5 dark:border-dark-border overflow-hidden
          fixed md:relative inset-y-0 left-0 z-[110] transform
          ${effectiveIsOpen 
            ? 'translate-x-0 w-[260px] md:w-[230px]' 
            : '-translate-x-full md:translate-x-0 md:w-[80px]'
          }
        `}
      >
        <div className="h-[70px] flex items-center justify-center border-b border-white/5 dark:border-dark-border sticky top-0 bg-[#202947] dark:bg-dark-card z-10 shrink-0 px-4 transition-all overflow-hidden">
          <div className="flex items-center justify-center w-full outline-none cursor-pointer">
        
            {effectiveIsOpen ? (
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/brand-logos/desktop-dark.png" alt="Xintra Logo" className="h-8 object-contain transition-all duration-300" />
            ) : (
              <img src="https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/brand-logos/toggle-dark.png" alt="X Logo" className="h-7 w-7 object-contain transition-all duration-300" />
            )}
          </div>
        </div>

        <nav className="flex-1 py-4 flex flex-col overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-20">

          {MENU_DATA.map((section, idx) => (
            <React.Fragment key={idx}>
              <div className="mt-3 mb-1.5 flex items-center justify-center h-5" style={{ paddingLeft: effectiveIsOpen ? '16px' : '0px', paddingRight: effectiveIsOpen ? '16px' : '0px' }}>
                {effectiveIsOpen ? (
                  <span className="text-[11px] font-semibold text-white/40 dark:text-dark-text-main/50 uppercase tracking-wider w-full">{section.category}</span>
                ) : (
                  <CircleSmall size={12} strokeWidth={2} className="text-white/20 dark:text-dark-text-main/30" />
                )}
              </div>

              {section.items.map(item => renderMenuItem(item, 0))}

            </React.Fragment>
          ))}

        </nav>
      </aside>
    </>
  );
};

export default Sidebar;