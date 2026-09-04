import React from 'react';
import { Link } from 'react-router-dom';
import { PackageOpen, Search, ShoppingBag, Heart, FileText, ArrowRight } from 'lucide-react';

export default function EmptyState({
  icon = 'package',
  title = 'No items found',
  description = 'Try adjusting your search criteria or explore our featured mall collections.',
  actionText,
  actionLink,
  onActionClick
}) {
  const iconElements = {
    package: <PackageOpen size={44} className="text-slate-400 dark:text-slate-500" />,
    search: <Search size={44} className="text-slate-400 dark:text-slate-500" />,
    cart: <ShoppingBag size={44} className="text-slate-400 dark:text-slate-500" />,
    wishlist: <Heart size={44} className="text-slate-400 dark:text-slate-500" />,
    orders: <FileText size={44} className="text-slate-400 dark:text-slate-500" />
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700 my-6">
      <div className="w-20 h-20 rounded-3xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shadow-inner mb-4">
        {iconElements[icon] || iconElements.package}
      </div>

      <h3 className="text-lg font-bold text-slate-900 dark:text-white max-w-sm">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-1.5 leading-relaxed">
        {description}
      </p>

      {(actionText && (actionLink || onActionClick)) && (
        <div className="mt-6">
          {actionLink ? (
            <Link
              to={actionLink}
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md transition"
            >
              <span>{actionText}</span>
              <ArrowRight size={14} />
            </Link>
          ) : (
            <button
              onClick={onActionClick}
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md transition"
            >
              <span>{actionText}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
