import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, PlusCircle, CheckCircle2, ArrowRight, Tag, Image as ImageIcon } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function VendorAddProduct() {
  const { stores, categories, addProduct } = useStoreData();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Electronics');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [stock, setStock] = useState(15);
  const [description, setDescription] = useState('');
  const [image1, setImage1] = useState('https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80');
  const [image2, setImage2] = useState('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80');
  const [specKey, setSpecKey] = useState('Warranty');
  const [specVal, setSpecVal] = useState('2 Years International');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) {
      showToast('Please provide a product title and valid price.', 'error');
      return;
    }

    const numericPrice = parseFloat(price);
    const numericDiscount = parseInt(discountPercentage) || 0;
    const finalPrice = numericDiscount > 0 ? numericPrice * (1 - numericDiscount / 100) : numericPrice;

    const newProduct = {
      name: name.trim(),
      brand: brand.trim() || vendorStore.name,
      category,
      store: vendorStore.name,
      storeId: vendorStore.id,
      price: numericPrice,
      discountPercentage: numericDiscount,
      finalPrice: Math.round(finalPrice * 100) / 100,
      stock: parseInt(stock) || 10,
      rating: 5.0,
      reviewCount: 0,
      description: description.trim() || 'Premium item curated for SmartMall shoppers.',
      images: [image1.trim(), image2.trim()].filter(Boolean),
      image: image1.trim(),
      isTrending: true,
      isNewArrival: true,
      specifications: {
        [specKey]: specVal,
        Store: vendorStore.name,
        Floor: vendorStore.floor,
        Authenticity: '100% Certified Genuine'
      }
    };

    addProduct(newProduct);
    showToast(`Added "${name}" to your boutique catalog!`, 'success', 'Product Published');
    navigate('/vendor/products');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <PlusCircle size={22} className="text-primary-600" />
          <span>Publish New Product to {vendorStore?.name}</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Fill in specifications, pricing, inventory levels, and image gallery.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Product Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Master Wireless ANC Headphones Mk II"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Brand / Manufacturer
            </label>
            <input
              type="text"
              placeholder="e.g. Sony, Apple, Nike"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Mall Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Base Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              required
              placeholder="199.99"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Discount Percentage (% OFF)
            </label>
            <input
              type="number"
              min="0"
              max="90"
              value={discountPercentage}
              onChange={(e) => setDiscountPercentage(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Initial Stock Units
            </label>
            <input
              type="number"
              min="0"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Primary Image URL
            </label>
            <input
              type="url"
              required
              value={image1}
              onChange={(e) => setImage1(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Secondary Gallery Image URL
            </label>
            <input
              type="url"
              value={image2}
              onChange={(e) => setImage2(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Product Description
            </label>
            <textarea
              rows={4}
              required
              placeholder="Highlight features, build materials, warranty, package inclusions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-8 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Publish Product to Mall</span>
        </button>
      </form>
    </div>
  );
}
