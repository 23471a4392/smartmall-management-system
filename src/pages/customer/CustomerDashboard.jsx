import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  FileText,
  Tag,
  CreditCard,
  Sparkles,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  Printer
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import ProductCard from '../../components/product/ProductCard';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';

export default function CustomerDashboard() {
  const { currentUser } = useAuth();
  const { getOrdersByCustomer } = useOrder();
  const { wishlistItems } = useWishlist();
  const { formatPrice } = useTheme();

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);

  const customerOrders = getOrdersByCustomer(currentUser?.id || 'usr-customer-001');
  const recentOrders = customerOrders.slice(0, 4);

  const totalSpent = customerOrders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  return (
    <div className="space-y-6 bg-[#171717] text-[#F5F5F5]">
      {/* Welcome Banner - Luxury Charcoal & Gold Accent */}
      <div className="relative rounded-2xl overflow-hidden bg-[#242424] text-[#F5F5F5] p-5 sm:p-6 shadow-xl border border-[#383838] space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
            VIP Shopper Portal
          </span>
          <span className="text-xs text-[#888888]">Member Since: {currentUser?.memberSince || '2024'}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black">
          Welcome back, {currentUser?.name?.split(' ')[0] || 'Samantha'}!
        </h1>
        <p className="text-xs text-[#888888] max-w-xl leading-relaxed">
          Track active deliveries, manage default mall pickup lockers, review recent boutique purchases, and unlock VIP loyalty rewards.
        </p>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Orders"
          value={customerOrders.length}
          change="+2 this month"
          icon={<ShoppingBag size={18} />}
          color="gold"
        />
        <MetricCard
          title="Total Mall Spend"
          value={formatPrice(totalSpent)}
          change="+14.2%"
          icon={<CreditCard size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Saved in Wishlist"
          value={wishlistItems.length}
          change="3 in stock"
          icon={<Heart size={18} />}
          color="purple"
        />
        <MetricCard
          title="Loyalty Points"
          value={currentUser?.loyaltyPoints || 1450}
          change="Worth $29 Off"
          icon={<Sparkles size={18} />}
          color="amber"
        />
      </div>

      {/* Recent Orders Section */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h2 className="text-sm font-black text-[#F5F5F5]">Recent Orders</h2>
            <p className="text-[11px] text-[#888888]">Live order fulfillment and delivery updates</p>
          </div>
          <Link
            to="/customer/orders"
            className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>View All ({customerOrders.length})</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#333333] text-[#888888] uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 font-bold">Order ID</th>
                  <th className="py-2.5 font-bold">Items & Store</th>
                  <th className="py-2.5 font-bold">Date</th>
                  <th className="py-2.5 font-bold">Total</th>
                  <th className="py-2.5 font-bold">Status</th>
                  <th className="py-2.5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B2B2B]">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#2B2B2B] transition">
                    <td className="py-3 font-black text-[#F5F5F5]">
                      <Link to={`/customer/orders/${order.id}`} className="hover:text-[#D4AF37]">
                        {order.orderNumber || order.id}
                      </Link>
                    </td>
                    <td className="py-3 text-[#B8B8B8]">
                      <div className="font-semibold text-[#F5F5F5]">{order.items[0]?.name}</div>
                      <div className="text-[10px] text-[#888888]">
                        {order.items[0]?.store} {order.items.length > 1 ? `+${order.items.length - 1} more` : ''}
                      </div>
                    </td>
                    <td className="py-3 text-[#888888]">{formatDate(order.createdAt)}</td>
                    <td className="py-3 font-black text-[#D4AF37]">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50'
                            : order.status === 'Cancelled'
                            ? 'bg-rose-950/70 text-rose-400 border border-rose-800/50'
                            : 'bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/40'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="p-1 rounded-lg text-[#888888] hover:text-[#D4AF37] hover:bg-[#1C1C1C] transition"
                        title="View & Print Tax Invoice"
                      >
                        <Printer size={14} />
                      </button>
                      <Link
                        to={`/customer/orders/${order.id}`}
                        className="inline-flex items-center text-xs font-bold text-[#D4AF37] hover:underline"
                      >
                        Track →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-[#888888]">
            You haven't placed any orders yet. Explore our catalog!
          </div>
        )}
      </div>

      {/* Saved Wishlist Snippet */}
      {wishlistItems.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-[#F5F5F5]">
              From Your Wishlist ({wishlistItems.length})
            </h2>
            <Link
              to="/customer/wishlist"
              className="text-xs font-bold text-[#D4AF37] hover:underline"
            >
              View Full Wishlist →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlistItems.slice(0, 3).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          isOpen={!!selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </div>
  );
}
