import React, { useState } from 'react';
import DashboardHeader from '../../../Components/Common/DashboardHeader';
import { Trash2, Plus, Minus, Heart, Truck } from 'lucide-react';
import img1 from '/Images/cart/1.png'
import img2 from '/Images/cart/2.png'
import img3 from '/Images/cart/3.png'
import img4 from '/Images/cart/4.png'
import img5 from '/Images/cart/5.png'
import img6 from '/Images/cart/6.png'
import img7 from '/Images/cart/7.png'
import img8 from '/Images/cart/8.png'
import img9 from '/Images/cart/9.png'
import img10 from '/Images/cart/10.png'
import img11 from '/Images/cart/11.png'
import img12 from '/Images/cart/12.png'

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { 
      id: 1, 
      image: img1, 
      name: 'Lightweight Sneakers', 
      size: 'M', 
      color: 'primary3', 
      inStock: true,
      price: 771.00, 
      quantity: 1 
    },
    {
      id: 2, 
      image: img2, 
      name: "Kids' Party Wear Frock", 
      size: 'L', 
      color: 'info', 
      inStock: false,
      price: 236.00, 
      quantity: 1 
    },
    { 
      id: 3, 
      image: img3, 
      name: "Ladies' Slim Bag", 
      size: 'M', 
      color: 'primary1', 
      inStock: true,
      price: 124.00, 
      quantity: 1 
    },
     { 
      id: 4, 
      image: img4, 
      name: 'Elegant Flower Pot', 
      size: 'Free', 
      color: 'Brown', 
      inStock: true,
      price: 99.00, 
      quantity: 1 
    },
    { 
      id: 5, 
      image: img5, 
      name: 'Trendy Sunglasses', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 6, 
      image: img6, 
      name: '  Sleek Modern Chair ', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 7, 
      image: img7, 
      name: ' Advanced Smartwatch', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 8, 
      image: img8, 
      name: 'Classic T-Shirt', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 9, 
      image: img9, 
      name: 'Versatile Hoodie', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 10, 
      image: img10, 
      name: 'Wireless Headphones', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 11, 
      image: img11, 
      name: 'Wireless Earbuds', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
    { 
      id: 12, 
      image: img12, 
      name: 'Trendy Sunglasses', 
      size: '9', 
      color: 'White', 
      inStock: false,
      price: 399.00, 
      quantity: 1 
    },
  ]);

  const [activeDelivery, setActiveDelivery] = useState('free');

  
  
  
  const updateQuantity = (id, delta) => {
    setCartItems(items => items.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }; 
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  
  const subTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountPercentage = 20; 
  const discountAmt = subTotal * (discountPercentage / 100);
  const deliveryCharge = activeDelivery === 'free' ? 0 : 15;
  const serviceTax = 12; 
  const finalTotal = subTotal - discountAmt + deliveryCharge + serviceTax;

  return (
    <div className="font-poppins w-full text-formtext dark:text-gray-200">
      
      <DashboardHeader title="Cart" page="Ecommerce" />

      <div className="mt-4 sm:mt-6 pb-6">
        <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
          
          <div className="col-span-12 xl:col-span-9 flex flex-col gap-6">
            
            <div className="bg-white dark:bg-[#19191c] border border-[#ecf3fb] dark:border-white/10 rounded-lg shadow-sm overflow-hidden">
              
              <div className="px-6 py-4 border-b border-[#ecf3fb] dark:border-white/10">
                <h5 className="text-[15px] font-medium text-formtext dark:text-white m-0">
                  Cart Items
                </h5>
              </div>

              <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden w-full">
                <table className="w-full text-left border-collapse min-w-[850px]">
                  
                  <thead className="bg-[#f8f9fa] dark:bg-[#19191c] border-b border-[#ecf3fb] dark:border-white/10">
                    <tr>
                      <th className="px-6 py-3.5 text-[13.6px] font-medium text-[#4d5875] dark:text-white/80 whitespace-nowrap w-[40%]">Product Name</th>
                      <th className="px-6 py-3.5 text-[13.6px] font-medium text-[#4d5875] dark:text-white/80 whitespace-nowrap">Price</th>
                      <th className="px-6 py-3.5 text-[13.6px] font-medium text-[#4d5875] dark:text-white/80 whitespace-nowrap text-center">Quantity</th>
                      <th className="px-6 py-3.5 text-[13.6px] font-medium text-[#4d5875] dark:text-white/80 whitespace-nowrap">Total</th>
                      <th className="px-6 py-3.5 text-[13.6px] font-medium text-[#4d5875] dark:text-white/80 whitespace-nowrap text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id} className="border-b border-[#ecf3fb] dark:border-white/10 hover:bg-gray-50 dark:hover:bg-[#2b2e31]/30 transition-colors group">
                        
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-[80px] h-[80px] rounded bg-[#f8f9fa] dark:bg-[#2b2e31] flex items-center justify-center shrink-0 p-2">
                              <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain drop-shadow-sm" />
                            </div>
                            
                            <div className="flex flex-col items-start gap-1">
                              <span className="text-[14.5px] font-semibold text-formtext dark:text-white hover:text-[#5c67f7] cursor-pointer transition-colors leading-tight">
                                {item.name}
                              </span>
                              
                              <div className="text-[12px] flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 mt-1 mb-0.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="bg-[#f3f4f7] dark:bg-[#2b2e31] text-[#4d5875] dark:text-white px-1.5 py-0.5 rounded text-[11px] font-medium">Size:</span>
                                  <span className="text-[#4d5875] dark:text-white/80 font-medium text-[12px]">{item.size}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="bg-[#f3f4f7] dark:bg-[#2b2e31] text-[#4d5875] dark:text-white px-1.5 py-0.5 rounded text-[11px] font-medium">Color:</span>
                                  <span className="text-[#4d5875] dark:text-white/80 font-medium text-[12px]">{item.color}</span>
                                </div>
                              </div>
                              
                              <span className={`px-2 py-0.5 mt-1 rounded text-[11px] font-medium tracking-wide ${item.inStock ? 'bg-[#28c76f]/10 text-[#28c76f]' : 'bg-[#fb4242]/10 text-[#fb4242]'}`}>
                                {item.inStock ? 'In Stock' : 'Out Of Stock'}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-[14.5px] font-semibold text-formtext dark:text-white">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)} 
                              className="w-[28px] h-[28px] rounded-full bg-[#5c67f7]/10 flex items-center justify-center text-[#5c67f7] hover:bg-[#5c67f7] hover:text-white transition-all outline-none"
                            >
                              <Minus size={14} strokeWidth={2.5} />
                            </button>
                            
                            <input 
                              type="text" 
                              readOnly 
                              value={item.quantity}
                              className="w-[60px] sm:w-[82px] h-[28px] rounded-full bg-[#f8f9fa] dark:bg-[#19191c] border border-[#ecf3fb] dark:border-white/10 flex items-center justify-center text-center text-[13px] font-medium text-formtext dark:text-white shadow-sm outline-none"
                            />
                            
                            <button 
                              onClick={() => updateQuantity(item.id, 1)} 
                              className="w-[28px] h-[28px] rounded-full bg-[#5c67f7]/10 flex items-center justify-center text-[#5c67f7] hover:bg-[#5c67f7] hover:text-white transition-all outline-none"
                            >
                              <Plus size={14} strokeWidth={2.5} />
                            </button>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-[15px] font-semibold text-formtext dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              title="Add to Wishlist"
                              className="w-[33.5px] h-[33.5px] inline-flex items-center justify-center rounded-[4px] bg-[#5c67f7] text-white hover:bg-[#4b55eb] transition-colors outline-none"
                            >
                              <Heart size={15} strokeWidth={2} />
                            </button>
                            <button 
                              onClick={() => removeItem(item.id)} 
                              title="Remove Item"
                              className="w-[33.5px] h-[33.5px] inline-flex items-center justify-center rounded-[4px] bg-[#ff5d9f] text-white hover:bg-[#e04c8c] transition-colors outline-none"
                            >
                              <Trash2 size={15} strokeWidth={2} />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}

                    {cartItems.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-6 py-16 text-center">
                          <h3 className="text-[24px] font-semibold text-formtext dark:text-white mb-2">Your Cart is Empty</h3>
                          <p className="text-[13px] text-[#8c98a4] dark:text-white/50 mb-4">Add some items to make me happy :)</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-3 sticky top-6">
            <div className="bg-white dark:bg-[#19191c] border border-[#ecf3fb] dark:border-white/10 rounded-lg shadow-sm">
              
              <div className="px-4 py-4">
                <h5 className="text-[15.2px] font-medium text-formtext dark:text-white m-0">
                  Order Summary
                </h5>
              </div>

              <div className="px-4 pb-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10">
                <label className="block text-[13px] font-medium text-formtext dark:text-white mb-1">
                  Have a Promo Code?
                </label>
                <div className="text-[11px] text-[#8c98a4] dark:text-white/50 mb-4">
                  Apply Your Promo Code for an Instant Discount!
                </div>
                <div className="flex items-stretch h-[33.7px]">
                  <input 
                    type="text" 
                    placeholder="Enter Promo Code" 
                    className="flex-1 px-3 py-1.5 text-[12.8px] bg-white dark:bg-[#19191c] border border-[#ecf3fb] dark:border-white/10 border-r-0 rounded-l-[4px] focus:outline-none text-formtext dark:text-white transition-colors" 
                  />
                  <button className="px-3 py-1.5 text-[13.6px] font-medium text-white bg-[#5c67f7] border border-[#5c67f7] rounded-r-[4px] hover:bg-[#4b55eb] transition-colors outline-none">
                    Apply
                  </button>
                </div>
              </div>

              <div className="px-4 py-4 border-b border-dashed border-[#ecf3fb] dark:border-white/10">
                <p className="text-[13px] font-semibold text-formtext dark:text-white mb-2">
                  Delivery:
                </p>
                <div className="flex gap-2 bg-transparent h-[35px]">
               
                  <button 
                    onClick={() => setActiveDelivery('free')}
                    className={`flex-1 py-1 px-2 text-[13px] font-medium text-center rounded-[4.8px] transition-all border outline-none
                      ${activeDelivery === 'free' 
                        ? 'bg-[#5c67f7]/5 text-[#5c67f7] border-[#5c67f7]' 
                        : 'bg-[#f8f9fa] dark:bg-[#2b2e31] text-[#4d5875] dark:text-white/80 border-transparent hover:bg-gray-100 dark:hover:bg-[#2b2e31]/80'}`}
                  >
                    Free Shipping
                  </button>
                
                  <button 
                    onClick={() => setActiveDelivery('express')}
                    className={`flex-1 py-1 px-2 text-[13px] font-medium text-center rounded-[4.8px] transition-all border outline-none
                      ${activeDelivery === 'express' 
                        ? 'bg-[#5c67f7]/5 text-[#5c67f7] border-[#5c67f7]' 
                        : 'bg-[#f8f9fa] dark:bg-[#2b2e31] text-[#4d5875] dark:text-white/80 border-transparent hover:bg-gray-100 dark:hover:bg-[#2b2e31]/80'}`}
                  >
                    Express Shipping
                  </button>
                </div>
              </div>

              <div className="p-4">
                
                <div className="flex items-center gap-1.5 text-[12px] text-[#8c98a4] dark:text-white/50 mb-4">
                  <Truck size={14} className="text-[#8c98a4]" /> 
                  {activeDelivery === 'free' ? 'Delivered Within 7 Days' : 'Delivered by Tomorrow'}
                </div>

                <div className="flex flex-col gap-4 mb-4 text-[13px]">
                  <div className="flex justify-between items-center">
                    <span className="text-[#8c98a4] dark:text-white/80">Sub Total</span>
                    <span className="font-medium text-formtext dark:text-white">${subTotal.toLocaleString(undefined, {minimumFractionDigits: 0})}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#8c98a4] dark:text-white/80">Discount</span>
                    <span className="font-medium text-[#28c76f]">{discountPercentage}% - ${discountAmt.toLocaleString(undefined, {minimumFractionDigits: 0})}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#8c98a4] dark:text-white/80">Delivery Charges</span>
                    <span className="font-medium text-[#fb4242]">- ${deliveryCharge}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#8c98a4] dark:text-white/80">Service Tax (18%)</span>
                    <span className="font-medium text-formtext dark:text-white">- ${serviceTax}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-[16px] font-semibold text-formtext dark:text-white">Total :</span>
                  <span className="text-[20px] font-semibold text-formtext dark:text-white">${finalTotal.toLocaleString(undefined, {minimumFractionDigits: 0})}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="w-full py-1.5 px-3 text-[13.6px] font-medium text-white bg-[#5c67f7] border border-[#5c67f7] rounded-[4px] hover:bg-[#4b55eb] transition-colors outline-none">
                    Proceed To Checkout
                  </button>
                  <button className="w-full py-1.5 px-3 text-[13.6px] font-medium text-[#e354d4] bg-[rgba(227,84,212,0.1)] border border-transparent rounded-[4px] hover:bg-[rgba(227,84,212,0.2)] transition-colors outline-none">
                    Continue Shopping
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;