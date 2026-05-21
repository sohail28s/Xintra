import { Package, DollarSign, ShoppingCart, PieChart ,ShoppingBag, Truck, Star, UserPlus , Globe, Compass, Flame, Layout, Disc ,
 CreditCard, Smartphone, Wallet } from 'lucide-react';
export const paymentMethodsData = [
  {
    id: 1,
    name: "Credit Card",
    percentage: "25%",
    icon: CreditCard,
    colorClass: "text-theme-blue bg-theme-blue/10",
  },
  {
    id: 2,
    name: "PayPal",
    percentage: "20%",
    icon: DollarSign,
    colorClass: "text-theme-magenta bg-theme-magenta/10",
  },
  {
    id: 3,
    name: "VISA",
    percentage: "15%",
    icon: CreditCard,
    colorClass: "text-theme-cyan bg-theme-cyan/10",
  },
  {
    id: 4,
    name: "Apple Pay",
    percentage: "10%",
    icon: Smartphone,
    colorClass: "text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-dark-hover",
  },
  {
    id: 5,
    name: "Master Card",
    percentage: "30%",
    icon: Wallet,
    colorClass: "text-theme-coral bg-theme-coral/10",
  }
];

export const newlyAddedProductsData = [
  {
    id: "#1547988",
    name: "Sweater Coat",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/12.png",
    category: "Women's wear",
    discount: "40%",
    price: "$241.08",
    status: "Published",
    date: "15-05-2024"
  },
  {
    id: "#1415023",
    name: "Cushion Chair",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/6.png",
    category: "Furniture",
    discount: "30%",
    price: "$1,489.00",
    status: "Pending",
    date: "20-05-2024"
  },
  {
    id: "#4578162",
    name: "Smart Watch",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/23.png",
    category: "Gadgets",
    discount: "10%",
    price: "$2,457.08",
    status: "Saved as Draft",
    date: "06-02-2024"
  },
  {
    id: "#4578954",
    name: "Alarm Clock",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/32.png",
    category: "Home Decor",
    discount: "20%",
    price: "$359.99",
    status: "Published",
    date: "26-01-2024"
  },
  {
    id: "#8745814",
    name: "Running Shoes",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/28.png",
    category: "Athletic Footwear",
    discount: "0%",
    price: "$568.87",
    status: "Published",
    date: "24-03-2024"
  }
];


export const trafficSourcesData = [
  {
    id: 1,
    browser: "Chrome",
    traffic: "80%",
    sessions: "80,453",
    icon: Globe,
    barColor: "bg-theme-blue",
    iconColor: "text-theme-blue bg-theme-blue/10",
  },
  {
    id: 2,
    browser: "Safari",
    traffic: "60%",
    sessions: "60,123",
    icon: Compass,
    barColor: "bg-theme-magenta",
    iconColor: "text-theme-magenta bg-theme-magenta/10",
  },
  {
    id: 3,
    browser: "Firefox",
    traffic: "40%",
    sessions: "40,345",
    icon: Flame, // A flame represents Firefox nicely!
    barColor: "bg-theme-coral",
    iconColor: "text-theme-coral bg-theme-coral/10",
  },
  {
    id: 4,
    browser: "Edge",
    traffic: "30%",
    sessions: "30,567",
    icon: Layout,
    barColor: "bg-theme-yellow",
    iconColor: "text-theme-yellow bg-theme-yellow/10",
  },
  {
    id: 5,
    browser: "Opera",
    traffic: "20%",
    sessions: "20,456",
    icon: Disc,
    barColor: "bg-theme-cyan",
    iconColor: "text-theme-cyan bg-theme-cyan/10",
  }
];
export const ecommerceStatCardsData = [
  {
    id: 1,
    title: "Total Sales",
    value: "15,432",
    isIncrease: true,
    percentage: "5.1%",
    icon: Package,
    bgColorClass: "bg-theme-blue",
  },
  {
    id: 2,
    title: "Revenue",
    value: "$245,147",
    isIncrease: true,
    percentage: "0.5%",
    icon: DollarSign,
    bgColorClass: "bg-theme-magenta",
  },
  {
    id: 3,
    title: "Total Orders",
    value: "12,345",
    isIncrease: true,
    percentage: "2.1%",
    icon: ShoppingCart,
    bgColorClass: "bg-theme-coral",
  },
  {
    id: 4,
    title: "Total Profit",
    value: "$1,234",
    isIncrease: false,
    percentage: "1.5%",
    icon: PieChart, 
    bgColorClass: "bg-theme-cyan", 
  }
];






export const recentActivityData = [
  {
    id: 1,
    title: "New Order - #12345",
    description: "2 items purchased by John Doe",
    time: "3 hrs ago",
    icon: ShoppingBag,
    colorClass: "text-theme-blue bg-theme-blue/10",
  },
  {
    id: 2,
    title: "Order Shipped - #67890",
    description: "Tracking number: TRK456789",
    time: "5 hrs ago",
    icon: Truck,
    colorClass: "text-theme-magenta bg-theme-magenta/10",
  },
  {
    id: 3,
    title: "Product Review - 'Modern Chair'",
    description: "5-star rating by Jane Doe",
    time: "1 day ago",
    icon: Star,
    colorClass: "text-theme-yellow bg-theme-yellow/10",
  },
  {
    id: 4,
    title: "New User Registration",
    description: "Welcome to the platform, Alice!",
    time: "2 days ago",
    icon: UserPlus,
    colorClass: "text-theme-cyan bg-theme-cyan/10",
  }
];
export const recentOrdersData = [
  {
    id: "#SPK781",
    customer: "Mayor Kelly",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/2.jpg", // Fallback to realistic avatars if you have them!
    date: "12 Jan 2024",
    amount: "$1,254",
    status: "Pending",
  },
  {
    id: "#SPK782",
    customer: "Andrew Fite",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/12.jpg",
    date: "14 Jan 2024",
    amount: "$5,454",
    status: "Delivered",
  },
  {
    id: "#SPK783",
    customer: "Lisa Cuty",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/14.jpg",
    date: "15 Jan 2024",
    amount: "$1,154",
    status: "Delivered",
  },
  {
    id: "#SPK784",
    customer: "Simon Tabish",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/4.jpg",
    date: "15 Jan 2024",
    amount: "$546",
    status: "Canceled",
  },
  {
    id: "#SPK785",
    customer: "Luke John",
    avatar: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/faces/15.jpg",
    date: "16 Jan 2024",
    amount: "$8,234",
    status: "Pending",
  }
];
export const topSellingData = [
  {
    id: 1,
    name: "Chair with Cushion",
    category: "Furniture",
    price: "$124",
    sales: "260 Sales",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/6.png",
  },
  {
    id: 2,
    name: "Modern Headphones",
    category: "Electronics",
    price: "$299",
    sales: "195 Sales",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/17.png",
  },
  {
    id: 3,
    name: "Classic Watch",
    category: "Accessories",
    price: "$450",
    sales: "150 Sales",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/28.png",
  },
  {
    id: 4,
    name: "Smart Speaker",
    category: "Electronics",
    price: "$89",
    sales: "312 Sales",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/14.png",
  },
  {
    id: 5,
    name: "Leather Backpack",
    category: "Accessories",
    price: "$110",
    sales: "180 Sales",
    image: "https://nextjs.spruko.com/bootstrap/page/xintra-js/preview/assets/images/ecommerce/png/34.png",
  }
];
