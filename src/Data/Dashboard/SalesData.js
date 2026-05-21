import { ShoppingCart, Users, DollarSign, BarChart2 } from "lucide-react";

export const statCardsData = [
  {
    id: 1,
    title: "Total Products",
    value: "854",
    percentage: "2.56",
    isIncrease: true,
    iconBg: "bg-primary02",
    iconColor: "text-primary",
    Icon: ShoppingCart,
  },
  {
    id: 2,
    title: "Total Users",
    value: "31,876",
    percentage: "5.56",
    isIncrease: true,
    iconBg: "bg-secondary/20",
    iconColor: "text-secondary",
    Icon: Users,
  },
  {
    id: 3,
    title: "Total Revenue",
    value: "$34,241",
    percentage: "7.66",
    isIncrease: true,
    iconBg: "bg-pink",
    iconColor: "text-white",
    Icon: DollarSign,
  },
  {
    id: 4,
    title: "Total Sales",
    value: "1,76,586",
    percentage: "0.74",
    isIncrease: false,
    iconBg: "bg-orange",
    iconColor: "text-white",
    Icon: BarChart2,
  },
];








export const series = [
  {
    name: "Growth",
    type: "column",
    data: [140, 120, 190, 364, 140, 230, 166, 340, 260, 260, 120, 320],
  },
  {
    name: "Profit",
    type: "area",
    data: [180, 620, 476, 220, 520, 680, 435, 515, 638, 454, 525, 230],
  },
  {
    name: "Sales",
    type: "line",
    data: [200, 330, 110, 130, 380, 420, 580, 335, 375, 638, 454, 480],
  },
];









export const orderStatValues = [1754, 634, 878, 470]; 
export const orderStatLabels = ['Delivered', 'Cancelled', 'Pending', 'Returned'];
export const orderStatColors = ['#5c67f7', '#e354d4', '#ff5d9f', '#ff8e6f'];






export const topSellingData = [
  { id: 1, name: 'Clothing', value: '31,245', gross: '25% Gross', change: '0.45%', isIncrease: true, ringColor: 'border-theme-blue', badgeBg: 'bg-theme-green' },
  { id: 2, name: 'Electronics', value: '29,553', gross: '16% Gross', change: '0.27%', isIncrease: true, ringColor: 'border-theme-magenta', badgeBg: 'bg-theme-yellow' },
  { id: 3, name: 'Grocery', value: '24,577', gross: '22% Gross', change: '0.63%', isIncrease: true, ringColor: 'border-theme-hotpink', badgeBg: 'bg-theme-purple' }, 
  { id: 4, name: 'Automobiles', value: '19,278', gross: '18% Gross', change: '1.14%', isIncrease: false, ringColor: 'border-theme-coral', badgeBg: 'bg-theme-magenta' }, 
  { id: 5, name: 'Others', value: '15,934', gross: '15% Gross', change: '3.87%', isIncrease: true, ringColor: 'border-theme-yellow', badgeBg: 'bg-theme-blue' },
];





export const transactionsData = [
 
  { id: 1, name: 'SwiftBuds', price: '$39.99', status: 'Success', statusBg: 'bg-theme-blue', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/4.jpg' },
  { id: 2, name: 'CozyCloud Pillow', price: '$19.95', status: 'Pending', statusBg: 'bg-theme-magenta', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/6.jpg' },
  { id: 3, name: 'AquaGrip Bottle', price: '$9.99', status: 'Failed', statusBg: 'bg-theme-hotpink', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/3.jpg' },
  { id: 4, name: 'GlowLite Lamp', price: '$24.99', status: 'Success', statusBg: 'bg-theme-coral', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/1.jpg' },
  { id: 5, name: 'Bitvitamin', price: '$26.45', status: 'Success', statusBg: 'bg-theme-purple', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/2.jpg' },
  { id: 6, name: 'FitTrack', price: '$49.95', status: 'Success', statusBg: 'bg-theme-yellow', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/jpg/5.jpg' },
];



export const overallData = [
  { 
    id: 1, title: 'Total Expenses', value: '$134,032', change: '0.45%', isIncrease: true, 
    color: '#5c67f7', 
    chartData: [10, 25, 15, 35, 25, 45, 15, 30] 
  },
  { 
    id: 2, title: 'General Leads', value: '74,354', change: '3.84%', isIncrease: false, 
    color: '#e354d4', 
    chartData: [20, 35, 25, 45, 25, 50, 30, 20] 
  },
  { 
    id: 3, title: 'Churn Rate', value: '6.02%', change: '0.72%', isIncrease: true, 
    color: '#ff5d9f', 
    chartData: [15, 20, 35, 25, 40, 20, 35, 15] 
  },
  { 
    id: 4, title: 'New Users', value: '7,893', change: '11.05%', isIncrease: true, 
    color: '#ff8e6f', 
    chartData: [10, 20, 30, 45, 20, 35, 50, 20] 
  },
  { 
    id: 5, title: 'Returning Users', value: '3,258', change: '1.69%', isIncrease: true, 
    color: '#9e5cf7', 
    chartData: [25, 15, 35, 20, 45, 30, 25, 10] 
  },
];



export const initialOrders = [
 
  { id: 1, customer: 'Elena smith', email: 'elenasmith387@gmail.com', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/11.jpg', product: 'All-Purpose Cleaner', qty: 3, amount: '$9.99', status: 'In Progress', statusColor: 'text-theme-blue bg-theme-blue/10', date: '03, Sep 2024' },

  { id: 2, customer: 'Nelson Gold', email: 'noahrussell556@gmail.com', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/12.jpg', product: 'Kitchen Knife Set', qty: 4, amount: '$49.99', status: 'Pending', statusColor: 'text-theme-magenta bg-theme-magenta/10', date: '26, Jul 2024' },
  
  { id: 3, customer: 'Grace Mitchell', email: 'gracemitchell79@gmail.com', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/6.jpg', product: 'Velvet Throw Blanket', qty: 2, amount: '$29.99', status: 'Success', statusColor: 'text-theme-green bg-theme-green/10', date: '12, May 2024' },
  
  { id: 4, customer: 'Spencer Robin', email: 'leophillips124@gmail.com', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/14.jpg', product: 'Aromatherapy Diffuser', qty: 4, amount: '$19.99', status: 'Success', statusColor: 'text-theme-green bg-theme-green/10', date: '15, Aug 2024' },
 
  { id: 5, customer: 'Chloe Lewis', email: 'chloelewis67@gmail.com', img: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/3.jpg', product: 'Insulated Water Bottle', qty: 2, amount: '$14.99', status: 'Pending', statusColor: 'text-theme-coral bg-theme-coral/10', date: '11, Oct 2024' },
];

 export const countryData = [
  { id: 1, name: 'United States', value: '31,672', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/us_flag.jpg', colorClass: 'bg-theme-blue', width: '85%' },
  { id: 2, name: 'Italy', value: '29,557', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/italy_flag.jpg', colorClass: 'bg-theme-magenta', width: '80%' },
  { id: 3, name: 'Spain', value: '24,562', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/spain_flag.jpg', colorClass: 'bg-theme-hotpink', width: '68%' },
  { id: 4, name: 'Uae', value: '21,532', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/uae_flag.jpg', colorClass: 'bg-theme-coral', width: '60%' },
  { id: 5, name: 'Argentina', value: '18,753', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/argentina_flag.jpg', colorClass: 'bg-theme-purple', width: '50%' },
  { id: 6, name: 'China', value: '12,342', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/china_flag.jpg', colorClass: 'bg-theme-cyan', width: '35%' },
  { id: 7, name: 'French', value: '15,533', flag: 'https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/flags/french_flag.jpg', colorClass: 'bg-theme-yellow', width: '45%' },
];




export const seriesSalesStat = [
    {
      name: 'Total',
      data: [80, 90, 59, 86, 120, 165, 115]
    },
    {
      name: 'This Year',
      data: [55, 25, 25, 165, 75, 64, 70]
    },
    {
      name: 'Last Year',
      data: [71, 97, 72, 52, 73, 51, 71]
    }
  ];
