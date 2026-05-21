import React, { useState } from 'react';
import DashboardHeader from '../../../Components/Common/DashboardHeader';
import RichTextEditor from '../../../Components/App/Ecommerce/RichTextEditor'; 
import { X , Plus , Download } from 'lucide-react'; 

const AddProduct = () => {
  
  const inputClasses = "w-full px-3.5 py-2 text-[14px] bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded text-formtext dark:text-white focus:outline-none focus:border-[#5c67f7] transition-colors appearance-none";
  const labelClasses = "block text-xs font-medium text-formtext dark:text-dark-text-main mb-1.5";

  const [selectedColors, setSelectedColors] = useState(['White']);
  const [availableColors, setAvailableColors] = useState(['Black', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Pink', 'Purple', 'Brown', 'Grey', 'Cyan', 'Magenta']);
  const [isColorDropdownOpen, setIsColorDropdownOpen] = useState(false);

  const handleAddColor = (color) => {
    setSelectedColors([...selectedColors, color]); 
    setAvailableColors(availableColors.filter(c => c !== color)); 
    setIsColorDropdownOpen(false); 
  };

  const handleRemoveColor = (color, e) => {
    e.stopPropagation(); 
    setAvailableColors([...availableColors, color].sort()); 
    setSelectedColors(selectedColors.filter(c => c !== color)); 
  };

  
  const [selectedTags, setSelectedTags] = useState(['Relaxed', 'Solid']);
  const [availableTags, setAvailableTags] = useState(['Summer', 'Winter', 'Sale', 'New Arrival', 'Featured', 'Trending', 'Clearance']);
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false);

  const handleAddTag = (tag) => {
    setSelectedTags([...selectedTags, tag]); 
    setAvailableTags(availableTags.filter(t => t !== tag)); 
    setIsTagDropdownOpen(false); 
  };

  const handleRemoveTag = (tag, e) => {
    e.stopPropagation(); 
    setAvailableTags([...availableTags, tag].sort()); 
    setSelectedTags(selectedTags.filter(t => t !== tag)); 
  };

  
  
  
  const [productFeatures, setProductFeatures] = useState('');

  return (
    <div className="font-poppins w-full text-formtext dark:text-gray-200">
      
      <DashboardHeader title="Add Product" page="Apps/Ecommerce" PageMain="" /> 

      <div className="mt-4 sm:mt-6 pb-6">
        <div className="bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border rounded-lg shadow-sm p-6">
          
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            




            <div className="col-span-12 lg:col-span-6">
              <div className="grid grid-cols-12 gap-x-4 gap-y-5">
                
                <div className="col-span-12">
                  <label className={labelClasses}>Product Name</label>
                  <input type="text" placeholder="Name" className={inputClasses} />
                  <p className="text-[11px] text-[#8c98a4] mt-1.5">*Product Name should not exceed 30 characters</p>
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Size</label>
                  <select className={inputClasses}>
                    <option>Select</option>
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
                  </select>
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Brand</label>
                  <select className={inputClasses}>
                    <option>Select</option>
                    <option>Nike</option>
                    <option>Adidas</option>
                  </select>
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Category</label>
                  <select className={inputClasses}>
                    <option>Category</option>
                    <option>Clothing</option>
                    <option>Electronics</option>
                  </select>
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Gender</label>
                  <select className={inputClasses}>
                    <option>Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Unisex</option>
                  </select>
                </div>

                <div className="col-span-12 sm:col-span-6 relative">
                  <label className={labelClasses}>Colors</label>
                  <div 
                    className="w-full px-2 py-1.5 min-h-[38px] flex items-center flex-wrap gap-1.5 bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded cursor-pointer focus-within:border-[#5c67f7] transition-colors"
                    onClick={() => setIsColorDropdownOpen(!isColorDropdownOpen)}
                  >
                    {selectedColors.map(color => (
                      <span key={color} className="inline-flex items-center gap-1.5 bg-[#5c67f7] text-white px-2.5 py-0.5 rounded-[4px] text-[11px] font-medium z-10 leading-[16.5px]">
                        {color}
                        <button onClick={(e) => handleRemoveColor(color, e)} className="text-white hover:text-white/70 transition-colors outline-none flex items-center justify-center">
                          <X size={13} strokeWidth={2.5} />
                        </button>
                      </span>
                    ))}
                    <input 
                      type="text" 
                      placeholder={selectedColors.length === 0 ? "Select" : ""} 
                      className="flex-1 bg-transparent text-[13px] text-formtext dark:text-white focus:outline-none min-w-[60px] cursor-pointer"
                      readOnly
                    />
                  </div>
                  {isColorDropdownOpen && availableColors.length > 0 && (
                    <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded-md shadow-lg z-50 max-h-[220px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      {availableColors.map(color => (
                        <div 
                          key={color} 
                          className="px-3.5 py-2.5 text-[13px] text-formtext dark:text-white hover:bg-[#f3f4f7] dark:hover:bg-white/5 cursor-pointer transition-colors"
                          onClick={() => handleAddColor(color)}
                        >
                          {color}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Enter Cost</label>
                  <input type="text" placeholder="Cost" className={inputClasses} />
                  <p className="text-[11px] text-[#8c98a4] mt-1.5">*Mention final price of the product</p>
                </div>

                <div className="col-span-12">
                  <label className={labelClasses}>Product Description</label>
                  <textarea rows="3" className={`${inputClasses} resize-none`}></textarea>
                  <p className="text-[11px] text-[#8c98a4] mt-1.5">*Description should not exceed 500 letters</p>
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Product Type</label>
                  <input type="text" placeholder="Type" className={inputClasses} />
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Item Weight</label>
                  <input type="text" placeholder="Weight in gms" className={inputClasses} />
                </div>

                <div className="col-span-12 mt-2">
                  <p className={labelClasses}>Product Images :</p>
                  <div className="border border-dashed border-[#ecf3fb] dark:border-white/20 rounded bg-white dark:bg-dark-bg p-6 text-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                    <input type="file" className="hidden" id="file-upload" />
                    <label htmlFor="file-upload" className="cursor-pointer flex items-center justify-center w-full h-full">
                      <span className="text-[13px] font-medium text-[#4d5875] dark:text-dark-text-main">Drag & Drop your file here or click</span>
                    </label>
                  </div>
                  <p className="text-[11px] text-[#8c98a4] mt-1.5">* Minimum of 6 images are need to be uploaded, all images should be uniformly maintained, width and height to the container.</p>
                </div>

                <div className="col-span-12 sm:col-span-6 mt-1">
                  <label className={labelClasses}>Availability</label>
                  <select className={inputClasses}>
                    <option>Select</option>
                    <option>In Stock</option>
                    <option>Out of Stock</option>
                  </select>
                </div>

              </div>
            </div>

            <div className="col-span-12 lg:col-span-6">
              
              <div className="grid grid-cols-12 gap-x-4 gap-y-5">
                
                <div className="col-span-12">
                  <label className={labelClasses}>Product Features</label>
                  <RichTextEditor 
                    value={productFeatures} 
                    onChange={(html) => setProductFeatures(html)} 
                  />
                </div>

                <div className="col-span-12 mt-2">
                  <p className={labelClasses}>Warranty Documents :</p>
                  <div className="border border-dashed border-[#ecf3fb] dark:border-white/20 rounded bg-white dark:bg-dark-bg p-6 text-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                    <input type="file" className="hidden" id="warranty-upload" />
                    <label htmlFor="warranty-upload" className="cursor-pointer flex items-center justify-center w-full h-full">
                      <span className="text-[13px] font-medium text-[#4d5875] dark:text-dark-text-main">Drag & Drop your file here or click</span>
                    </label>
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-4">
                  <label className={labelClasses}>Actual Price</label>
                  <input type="text" placeholder="Actual Price" className={inputClasses} />
                </div>

                <div className="col-span-12 sm:col-span-4">
                  <label className={labelClasses}>Dealer Price</label>
                  <input type="text" placeholder="Dealer Price" className={inputClasses} />
                </div>

                <div className="col-span-12 sm:col-span-4">
                  <label className={labelClasses}>Discount</label>
                  <input type="text" placeholder="%" className={inputClasses} />
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Published Date</label>
                  <input 
                    type="date" 
                    className={`${inputClasses} [color-scheme:light] dark:[color-scheme:dark]`} 
                  />
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Published Time</label>
                  <input 
                    type="time" 
                    className={`${inputClasses} [color-scheme:light] dark:[color-scheme:dark]`} 
                  />
                </div>

                <div className="col-span-12 sm:col-span-6">
                  <label className={labelClasses}>Published Status</label>
                  <select className={inputClasses}>
                    <option>Select</option>
                    <option>Published</option>
                    <option>Draft</option>
                    <option>Scheduled</option>
                  </select>
                </div>

                <div className="col-span-12 relative">
                  <label className={labelClasses}>Product Tags</label>
                  <div 
                    className="w-full px-2 py-1.5 min-h-[38px] flex items-center flex-wrap gap-1.5 bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded cursor-pointer focus-within:border-[#5c67f7] transition-colors"
                    onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                  >
                    {selectedTags.map(tag => (
                      <span key={tag} className="inline-flex items-center gap-1.5 bg-[#5c67f7] text-white px-2.5 py-0.5 rounded-[4px] text-[11px] font-medium z-10 leading-[16.5px]">
                        {tag}
                        <button onClick={(e) => handleRemoveTag(tag, e)} className="text-white hover:text-white/70 transition-colors outline-none flex items-center justify-center">
                          <X size={13} strokeWidth={2.5} />
                        </button>
                      </span>
                    ))}
                    <input 
                      type="text" 
                      placeholder={selectedTags.length === 0 ? "Select Tags" : ""} 
                      className="flex-1 bg-transparent text-[13px] text-formtext dark:text-white focus:outline-none min-w-[60px] cursor-pointer"
                      readOnly
                    />
                  </div>
                  {isTagDropdownOpen && availableTags.length > 0 && (
                    <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded-md shadow-lg z-50 max-h-[220px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      {availableTags.map(tag => (
                        <div 
                          key={tag} 
                          className="px-3.5 py-2.5 text-[13px] text-formtext dark:text-white hover:bg-[#f3f4f7] dark:hover:bg-white/5 cursor-pointer   transition-colors"
                          onClick={() => handleAddTag(tag)}
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-dashed border-[#ecf3fb] dark:border-white/10 flex items-center justify-end gap-2.5">
            <button className="flex items-center justify-center gap-2 px-3 py-1.5 text-[13.6px] font-medium text-white bg-[#e354d4] hover:bg-[#d040c0] rounded-[4px] transition-colors shadow-sm outline-none">
              Add Product
              <Plus size={14} strokeWidth={2.5} />
            </button>
            
            <button className="flex items-center justify-center gap-2 px-3 py-1.5 text-[13.6px] font-medium text-white bg-[#5c67f7] hover:bg-[#4b55eb] rounded-[4px] transition-colors shadow-sm outline-none">
              Save Product
              <Download size={14} strokeWidth={2.5} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddProduct;