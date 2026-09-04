import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';

export default function ProductGallery({ images = [], name = 'Product Image' }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const currentImage = images[activeImageIndex] || images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="space-y-4">
      {/* Main Image View */}
      <div
        className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm cursor-crosshair group"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={currentImage}
          alt={name}
          className={`w-full h-full object-cover transition duration-300 ${
            isZoomed ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Zoomed Lens Layer */}
        {isZoomed && (
          <div
            className="absolute inset-0 pointer-events-none bg-no-repeat transition-transform duration-75"
            style={{
              backgroundImage: `url(${currentImage})`,
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
              backgroundSize: '220%'
            }}
          />
        )}

        <div className="absolute top-3 right-3 bg-slate-900/60 backdrop-blur-md text-white p-2 rounded-xl text-xs opacity-70 group-hover:opacity-100 transition">
          <ZoomIn size={16} />
        </div>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                activeImageIndex === idx
                  ? 'border-primary-600 ring-2 ring-primary-500/20'
                  : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`${name} preview ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
