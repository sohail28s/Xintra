import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Mail, CheckSquare, Settings, HeadphonesIcon, LogOut, 
  X, ShoppingBag, Gift 
} from 'lucide-react';
import Profile from '/Images/profile.jpg';

import { useClerk, useUser } from '@clerk/react'; 

const initialCartItems = [
  { id: 1, name: "Wireless Headphones", desc: "Wireless freedom with crystal-clear sound and comfortable", price: "$78", total: "$75", img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/30.png", bg: "bg-[#5c67f7]/10" },
  { id: 2, name: "Ladies Hand Bag", desc: "Both fashion and functionality.", price: "$30", total: "$15", img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/29.png", bg: "bg-[#e354d4]/10" },
  { id: 3, name: "Alarm Clock", desc: "Add natural beauty to your space", price: "$84", total: "$84", img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/32.png", bg: "bg-[#ff8e6f]/10" },
  { id: 4, name: "Kids' Party Wear Frock", desc: "Crafted from soft, breathable fabric and adorned with delightful", price: "$37", total: "$37", img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/12.png", bg: "bg-[#21ce9e]/10" },
  { id: 5, name: "Advanced Smart Watch", desc: "ultimate in wearable technology,combining cutting-edge", price: "$29", total: "$48", img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/16.png", bg: "bg-[#ffc658]/10" }
];

const initialNotifications = [
  { id: 1, type: 'image', img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/1.jpg", title: "New Messages", desc: "Jane Sam sent you a message.", time: "Now" },
  { id: 2, type: 'icon', bg: "bg-[#5c67f7]", icon: <ShoppingBag size={18} className="text-white" />, title: "Order Updates", desc: <>Order <span className="text-[#e354d4] font-medium">#54321</span> has been shipped.</>, time: "2 hours ago" },
  { id: 3, type: 'image', img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/10.jpg", title: "Comment on Post", desc: <>Reacted: <span className="text-[#ff8e6f] font-medium">John Richard</span> on your next purchase!</>, time: "2 hours ago" },
  { id: 4, type: 'image', img: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/11.jpg", title: "Follow Request", desc: <><span className="text-[#0ea5e8] font-medium">Kelin Brown</span> has sent you the request.</>, time: "1 Day ago" },
  { id: 5, type: 'icon', bg: "bg-[#ff5d9f]", icon: <Gift size={18} className="text-white" />, title: "Exclusive Offers", desc: <>Enjoy <span className="text-[#21ce9e] font-medium">20% off</span> on your next purchase!</>, time: "5 hours ago" }
];

const TopNavbar = ({ toggleSidebar, isSidebarOpen }) => {
  const [activeModal, setActiveModal] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const navAreaRef = useRef(null);

  const { signOut } = useClerk();
  const { user } = useUser();
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });
  
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [notifications, setNotifications] = useState(initialNotifications);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navAreaRef.current && !navAreaRef.current.contains(event.target)) {
        setActiveModal(null);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleModal = (modalName) => {
    setActiveModal(activeModal === modalName ? null : modalName);
  };

  const handleRemoveCartItem = (e, id) => {
    e.stopPropagation();
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleRemoveNotification = (e, id) => {
    e.stopPropagation();
    setNotifications(notifications.filter(item => item.id !== id));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.error(err));
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <header className="h-[70px] bg-white dark:bg-dark-card border-b border-[#ecf3fb] dark:border-dark-border flex justify-between items-center px-4 sm:px-6 shrink-0 z-[100] relative transition-colors duration-300">
      
      <div className="flex items-center h-full">
        <button onClick={toggleSidebar} className="flex items-center justify-center w-[32px] h-[32px] rounded-md text-[#6e829f] dark:text-dark-text-main hover:bg-[#f3f4f7] dark:hover:bg-dark-hover transition-colors mr-4 outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

            {isSidebarOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </>
            )}
          </svg>
        </button>

        <div className="hidden md:flex items-center gap-2 border-1 h-[36px] pl-2 pr-4 rounded-md w-[250px] bg-[#f3f4f7] dark:bg-dark-input transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#6e829f] dark:text-dark-text-main">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input type="text" placeholder="Search for Results..." className="bg-transparent border-none outline-none text-[13px] font-medium text-gray-700 dark:text-dark-text-title w-full placeholder:text-[#6e829f]/70 dark:placeholder:text-dark-text-main/70" />
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-2.5 h-full" ref={navAreaRef}>
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="hidden sm:flex items-center justify-center w-[32px] h-[32px] rounded-md border border-[#ecf3fb] dark:border-dark-border hover:bg-[#f3f4f7] dark:hover:bg-dark-hover text-[#6e829f] dark:text-dark-text-main transition-colors outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {isDarkMode 
              ? <path d="M 12 3 V 5.25 M 18.364 5.636 L 16.773 7.227 M 21 12 H 18.75 M 18.364 18.364 L 16.773 16.773 M 12 18.75 V 21 M 7.227 16.773 L 5.636 18.364 M 5.25 12 H 3 M 7.227 7.227 L 5.636 5.636 M 15.75 12 A 3.75 3.75 0 1 1 8.25 12 A 3.75 3.75 0 0 1 15.75 12 Z" />
              : <path d="M 21.752 15.002 A 9.72 9.72 0 0 1 18 15.75 C 12.615 15.75 8.25 11.385 8.25 6 C 8.25 4.67 8.516 3.403 8.998 2.248 A 9.753 9.753 0 0 0 3 11.25 C 3 16.635 7.365 21 12.75 21 A 9.753 9.753 0 0 0 21.752 15.002 Z" />
            }
          </svg>
        </button>
        <div className="relative">
          <button onClick={() => toggleModal('cart')} className="hidden sm:flex items-center justify-center w-[32px] h-[32px] rounded-md border border-[#ecf3fb] dark:border-dark-border hover:bg-[#f3f4f7] dark:hover:bg-dark-hover text-[#6e829f] dark:text-dark-text-main transition-colors outline-none relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 2.25 3 H 3.636 C 4.146 3 4.591 3.343 4.723 3.835 L 5.106 5.272 M 7.5 14.25 A 3 3 0 0 0 4.5 17.25 H 20.25 M 7.5 14.25 H 18.718 C 19.839 11.95 20.818 9.566 21.642 7.112 A 60.114 60.114 0 0 0 5.106 5.272 M 7.5 14.25 L 5.106 5.272 M 6 20.25 A 0.75 0.75 0 1 1 4.5 20.25 A 0.75 0.75 0 0 1 6 20.25 Z M 18.75 20.25 A 0.75 0.75 0 1 1 17.25 20.25 A 0.75 0.75 0 0 1 18.75 20.25 Z" />
            </svg>
            {cartItems.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-[16px] h-[16px] bg-[#9e5cf7] text-white text-[9px] font-medium flex items-center justify-center rounded-sm border border-white dark:border-dark-card leading-none transition-colors">
                {cartItems.length}
              </span>
            )}
          </button>

          {activeModal === 'cart' && (
            <div className="absolute top-full right-0 mt-3 w-[440px] bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded z-50">
              <div className="flex justify-between items-center px-4 py-3 border-b border-[#ecf3fb] dark:border-dark-border">
                <p className="text-[14px] font-medium text-[#212b37] dark:text-dark-text-title m-0">
                  Cart Items <span className="bg-[#ff5d9f] text-white text-[11px] font-medium rounded-sm px-2 py-0.5 ml-1">{cartItems.length}</span>
                </p>
                <div className="text-[13px] text-[#212b37] dark:text-dark-text-main font-medium">
                  Sub Total : <span className="font-semibold text-[#212b37] dark:text-dark-text-title ml-1">$740</span>
                </div>
              </div>
              <ul className="max-h-[320px] overflow-y-auto m-0 p-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <li key={item.id} className="flex gap-4 p-4 border-b border-[#ecf3fb] dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors group cursor-pointer">
                      <div className={`w-16 h-16 shrink-0 rounded flex items-center justify-center ${item.bg}`}>
                        <img src={item.img} alt={item.name} className="w-full h-full object-contain p-1" />
                      </div>
                      <div className="flex-1 flex justify-between items-start min-w-0">
                        <div className="flex flex-col pr-2">
                          <span className="text-[13px] font-medium text-[#212b37] dark:text-dark-text-title hover:text-[#5c67f7] transition-colors">{item.name}</span>
                          <p className="text-[11px] text-[#6e829f] dark:text-dark-text-main truncate w-[220px] mt-0.5 mb-1.5">{item.desc}</p>
                          <h6 className="text-[13px] font-semibold text-[#212b37] dark:text-dark-text-title leading-none">
                            <span className="text-[#21ce9e] text-[11px] font-normal mr-1.5">(Qty : 1)</span>{item.price}
                          </h6>
                        </div>
                        <div className="flex flex-col items-end justify-between h-full shrink-0">
                          <button onClick={(e) => handleRemoveCartItem(e, item.id)} className="text-[#6e829f] dark:text-dark-text-main hover:text-[#fb4242] dark:hover:text-[#fb4242] transition-colors">
                            <X size={14} strokeWidth={2.5} />
                          </button>
                          <h6 className="text-[13px] font-semibold text-[#212b37] dark:text-dark-text-title leading-none mt-auto whitespace-nowrap">
                            <span className="text-[#0ea5e8] text-[11px] font-normal mr-1.5">Total :</span>{item.total}
                          </h6>
                        </div>
                      </div>
                    </li>
                  ))
                ) : (
                  <div className="p-10 text-center flex flex-col items-center">
                    <ShoppingBag size={48} className="text-gray-200 dark:text-dark-text-main/20 mb-3" />
                    <p className="text-gray-500 dark:text-dark-text-main font-medium text-[14px]">Your Cart is Empty</p>
                  </div>
                )}
              </ul>
              {cartItems.length > 0 && (
                <div className="p-4 border-t border-[#ecf3fb] dark:border-dark-border">
                  <button className="w-full bg-[#5c67f7] text-white font-medium text-[13.6px] py-2.5 rounded transition-colors hover:bg-[#5c67f7]/90">
                    Proceed to checkout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="relative">
          <button onClick={() => toggleModal('notif')} className="flex items-center justify-center w-[32px] h-[32px] rounded-md border border-[#ecf3fb] dark:border-dark-border hover:bg-[#f3f4f7] dark:hover:bg-dark-hover text-[#6e829f] dark:text-dark-text-main transition-colors outline-none relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 14.857 17.082 A 23.848 23.848 0 0 0 20.311 15.772 A 8.967 8.967 0 0 1 18 9.75 V 9 A 6 6 0 0 0 6 9 V 9.75 A 8.967 8.967 0 0 1 3.688 15.772 C 5.421 16.412 7.248 16.857 9.143 17.082 M 14.857 17.082 A 24.255 24.255 0 0 1 9.143 17.082 M 14.857 17.082 A 3 3 0 1 1 9.143 17.082 M 3.124 7.5 A 8.969 8.969 0 0 1 5.292 3 M 18.708 3 A 8.969 8.969 0 0 1 20.876 7.5" />
            </svg>
            {notifications.length > 0 && (
              <span className="absolute top-[6px] right-[8px] flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5d9f] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff5d9f]"></span>
              </span>
            )}
          </button>

          {activeModal === 'notif' && (
            <div className="absolute top-full right-0 mt-3 w-80 bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded z-50">
              <div className="flex justify-between items-center px-4 py-3 border-b border-[#ecf3fb] dark:border-dark-border">
                <p className="text-[14px] font-medium text-[#212b37] dark:text-dark-text-title m-0">Notifications</p>
                <span className="bg-[#ff5d9f] text-white text-[11px] font-medium rounded-sm px-2 py-0.5">{notifications.length} Unread</span>
              </div>
              <ul className="max-h-[320px] overflow-y-auto m-0 p-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {notifications.length > 0 ? (
                  notifications.map((item) => (
                    <li key={item.id} className="flex items-center gap-3.5 px-4 py-3.5 border-b border-[#ecf3fb] dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors group cursor-pointer">
                      <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center overflow-hidden ${item.bg || ''}`}>
                        {item.type === 'image' ? (
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          item.icon
                        )}
                      </div>
                      <div className="flex-1 flex justify-between items-start min-w-0">
                        <div className="flex flex-col min-w-0 pr-3">
                          <span className="text-[13.6px] font-medium text-[#212b37] dark:text-dark-text-title hover:text-[#5c67f7] transition-colors leading-tight mb-0.5">{item.title}</span>
                          <p className="text-[11px] text-[#6e829f] dark:text-dark-text-main truncate">{item.desc}</p>
                          <span className="text-[10px] text-[#6e829f]/80 dark:text-dark-text-main/80 mt-1">{item.time}</span>
                        </div>
                        <button onClick={(e) => handleRemoveNotification(e, item.id)} className="text-[#6e829f] dark:text-dark-text-main hover:text-[#fb4242] dark:hover:text-[#fb4242] transition-colors shrink-0">
                          <X size={14} strokeWidth={2.5} />
                        </button>
                      </div>
                    </li>
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-gray-500 dark:text-dark-text-main font-medium text-[14px]">You are all caught up!</p>
                  </div>
                )}
              </ul>
              {notifications.length > 0 && (
                <div className="p-3 border-t border-[#ecf3fb] dark:border-dark-border text-center">
                  <button className="text-[#5c67f7] font-medium text-[13px] hover:underline transition-all">
                    View All
                  </button>
                </div>
              )}
            </div>
          )}
        </div>


        
        <button onClick={toggleFullscreen} className="hidden md:flex items-center justify-center w-[32px] h-[32px] rounded-md border border-[#ecf3fb] dark:border-dark-border hover:bg-[#f3f4f7] dark:hover:bg-dark-hover text-[#6e829f] dark:text-dark-text-main transition-colors outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {isFullscreen 
              ? <path d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9V4.5M15 9h4.5M15 9l5.25-5.25M15 15v4.5M15 15h4.5M15 15l5.25 5.25" />
              : <path d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            }
          </svg>
        </button>
        <div className="relative">
          <button onClick={() => toggleModal('profile')} className="flex items-center justify-center outline-none w-[32px] h-[32px] rounded-md p-0.5 hover:bg-[#f3f4f7] dark:hover:bg-dark-hover transition-colors">
            <img src={Profile} alt="Profile" className="w-full h-full rounded-md object-cover" />
          </button>
          
          {activeModal === 'profile' && (
            <div className="absolute top-full right-0 mt-3 w-[220px] bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded py-1 z-50">
              <div className="px-4 py-3 border-b border-[#ecf3fb] dark:border-dark-border text-center">
                <div className="text-[14px] font-semibold text-[#212b37] dark:text-dark-text-title leading-none mb-1">
                  {user?.fullName || "Guest User"}
                </div>
                <div className="text-[11px] text-[#6e829f] dark:text-dark-text-main truncate">
                  {user?.primaryEmailAddress?.emailAddress || "Sign in to see details"}
                </div>
              </div>
              <div className="py-2 flex flex-col">
                <div className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group">
                  <User size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Profile
                </div>
                <div className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group">
                  <Mail size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Inbox
                </div>
                <div className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group">
                  <CheckSquare size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Task Manager
                </div>
                <div className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group border-b border-[#ecf3fb] dark:border-dark-border mb-1 pb-3">
                  <HeadphonesIcon size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Support
                </div>
                <div className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group mt-1">
                  <Settings size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Settings
                </div>
                
                <div 
                  onClick={() => signOut({ redirectUrl: '/' })}
                  className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded hover:bg-[#5c67f7]/10 dark:hover:bg-dark-hover text-[13px] font-medium text-[#212b37] dark:text-dark-text-main hover:text-[#5c67f7] dark:hover:text-white cursor-pointer transition-colors group"
                >
                  <LogOut size={16} className="text-[#5c67f7] dark:text-theme-blue" /> Log Out
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <button onClick={() => toggleModal('settings')} className="flex items-center justify-center w-[32px] h-[32px] rounded-md border border-[#ecf3fb] dark:border-dark-border hover:bg-[#f3f4f7] dark:hover:bg-dark-hover text-[#6e829f] dark:text-dark-text-main transition-colors outline-none ml-1">
            <Settings size={18} strokeWidth={1.5} />
          </button>
          {activeModal === 'settings' && (
            <div className="absolute top-full right-0 mt-3 w-48 bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] rounded py-2 z-50">
              <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-dark-hover text-[13px] cursor-pointer text-gray-700 dark:text-dark-text-main dark:hover:text-white transition-colors">System Settings</div>
              <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-dark-hover text-[13px] cursor-pointer text-gray-700 dark:text-dark-text-main dark:hover:text-white transition-colors">Preferences</div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default TopNavbar;