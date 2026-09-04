import React, { useState } from 'react';
import {
  Sparkles,
  UserCheck,
  ShoppingBag,
  RotateCcw,
  Sun,
  Moon,
  Sliders,
  CheckCircle2,
  Download,
  Share2,
  Heart,
  Eye,
  Camera,
  Shirt,
  Scissors
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function ShopperAugmentedRealityFittingRoom() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const [bodyMetrics, setBodyMetrics] = useState({
    heightCm: 178,
    chestCm: 98,
    waistCm: 82,
    inseamCm: 84
  });

  const [selectedOutfit, setSelectedOutfit] = useState({
    id: 'OUTFIT-LUXE-01',
    name: 'Midnight Bespoke Cashmere Tuxedo',
    store: 'Urban Fashion Co. (Boutique G-101)',
    price: 1250.0,
    fabric: 'Loro Piana 100% Cashmere',
    color: '#1C1C1C',
    fitRecommendation: 'Custom Tailored Fit (40R)',
    matchScorePct: 98,
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80'
  });

  const [lightingMode, setLightingMode] = useState('Runway Golden Hour');
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSimulatingPhysics, setIsSimulatingPhysics] = useState(false);

  const outfitCollection = [
    {
      id: 'OUTFIT-LUXE-01',
      name: 'Midnight Bespoke Cashmere Tuxedo',
      store: 'Urban Fashion Co. (Boutique G-101)',
      price: 1250.0,
      fabric: 'Loro Piana 100% Cashmere',
      color: '#1C1C1C',
      fitRecommendation: 'Custom Tailored Fit (40R)',
      matchScorePct: 98,
      imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'OUTFIT-LUXE-02',
      name: 'Champagne Silk Evening Gown with Pearl Inlay',
      store: 'Parisian Haute Couture (Boutique L2-204)',
      price: 1890.0,
      fabric: 'Mulberry Silk Charmeuse',
      color: '#D4AF37',
      fitRecommendation: 'Custom Tailored Silhouette (Size 6)',
      matchScorePct: 96,
      imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'OUTFIT-LUXE-03',
      name: 'Italian Merino Wool Double-Breasted Trench',
      store: 'Milan Sartorial Heritage (Boutique G-108)',
      price: 980.0,
      fabric: 'Super 150s Merino Wool',
      color: '#2B2B2B',
      fitRecommendation: 'Relaxed Tailored (Size 42)',
      matchScorePct: 94,
      imageUrl: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleSimulateFabricDrape = () => {
    setIsSimulatingPhysics(true);
    showToast(`Calculating cloth tensile physics for ${selectedOutfit.fabric}...`, 'info', 'Simulating Fabric');

    setTimeout(() => {
      setIsSimulatingPhysics(false);
      showToast(`Fabric Drape Simulation Complete: Stress points normalized. Recommended tailoring alteration: -0.5cm at waist.`, 'success', 'Drape Physics Optimal');
    }, 1500);
  };

  const handleAddToCart = () => {
    addToCart({
      id: selectedOutfit.id,
      name: selectedOutfit.name,
      finalPrice: selectedOutfit.price,
      price: selectedOutfit.price,
      store: selectedOutfit.store,
      images: [selectedOutfit.imageUrl],
      category: 'Haute Couture Tailoring',
      selectedSize: selectedOutfit.fitRecommendation
    });

    showToast(`Added custom fitted "${selectedOutfit.name}" to your shopping bag!`, 'success', 'Added to Cart');
  };

  const handleSaveToWishlist = () => {
    addToWishlist({
      id: selectedOutfit.id,
      name: selectedOutfit.name,
      finalPrice: selectedOutfit.price,
      store: selectedOutfit.store,
      images: [selectedOutfit.imageUrl]
    });
    showToast(`Saved "${selectedOutfit.name}" with your custom body measurements!`, 'success', 'Saved to Wardrobe');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Sparkles size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Augmented Reality Virtual Dressing Suite
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            3D Virtual Try-On & Bespoke Silhouette Fitting
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time biometric avatar fitting, 360° fabric drape physics simulator, dynamic environmental studio lighting, and instant bespoke boutique tailoring.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleSimulateFabricDrape}
            disabled={isSimulatingPhysics}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50"
          >
            {isSimulatingPhysics ? <RotateCcw size={14} className="animate-spin" /> : <Scissors size={14} />}
            <span>{isSimulatingPhysics ? 'Calculating Drape...' : 'Simulate Fabric Drape Physics'}</span>
          </button>

          <button
            onClick={handleAddToCart}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <ShoppingBag size={14} />
            <span>Add Tailored Outfit to Cart ({formatPrice(selectedOutfit.price)})</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Fit Accuracy Match"
          value={`${selectedOutfit.matchScorePct}% Match`}
          change="AI Sizing Algorithm"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Fabric Composition"
          value={selectedOutfit.fabric.split(' ')[0]}
          change={selectedOutfit.fabric}
          icon={<Shirt size={18} />}
          color="gold"
        />
        <MetricCard
          title="Bespoke Sizing"
          value={selectedOutfit.fitRecommendation.split('(')[0]}
          change={selectedOutfit.fitRecommendation}
          icon={<Scissors size={18} />}
          color="primary"
        />
        <MetricCard
          title="3D Drape Tension"
          value="0.04 MPa (Ideal)"
          change="Zero Fabric Pulling"
          icon={<Sparkles size={18} />}
          color="emerald"
        />
      </div>

      {/* 3D Virtual Dressing Studio & Biometric Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: 3D AR Mirror Stage */}
        <div className="lg:col-span-2 bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Camera size={16} className="text-[#D4AF37]" />
                <span>3D Virtual AR Mirror & Dynamic Studio Lighting</span>
              </h3>
              <p className="text-[11px] text-[#888888]">{selectedOutfit.name} • {selectedOutfit.store}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#888888] font-bold uppercase">Lighting:</span>
              <select
                value={lightingMode}
                onChange={e => setLightingMode(e.target.value)}
                className="bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] text-xs font-bold px-3 py-1.5 rounded-xl outline-none"
              >
                <option value="Runway Golden Hour">Runway Golden Hour (3200K)</option>
                <option value="Studio Daylight">Studio Daylight (5500K)</option>
                <option value="Evening Gala Candlelight">Evening Gala Candlelight (2400K)</option>
              </select>
            </div>
          </div>

          {/* 3D Stage Visualizer */}
          <div className="relative w-full h-96 bg-gradient-to-b from-[#1C1C1C] to-[#121212] rounded-2xl border border-[#333333] overflow-hidden p-6 flex flex-col items-center justify-center">
            {/* Spot light glow */}
            <div
              className="absolute top-0 w-72 h-72 rounded-full opacity-30 blur-3xl"
              style={{
                backgroundColor:
                  lightingMode.includes('Golden')
                    ? '#D4AF37'
                    : lightingMode.includes('Daylight')
                    ? '#67e8f9'
                    : '#f97316'
              }}
            />

            {/* Garment Image on 3D Turntable */}
            <div
              className="relative z-10 transition-transform duration-500 flex flex-col items-center"
              style={{ transform: `rotateY(${rotationDeg}deg)` }}
            >
              <img
                src={selectedOutfit.imageUrl}
                alt={selectedOutfit.name}
                className="h-64 object-cover rounded-2xl shadow-2xl border border-[#C9A227]/40"
              />
              <div className="w-48 h-3 bg-black/40 rounded-full blur-sm mt-3 shadow-2xl" />
            </div>

            {/* 360 Rotation Controls */}
            <div className="absolute bottom-4 flex items-center gap-3 bg-[#1C1C1C]/90 px-4 py-2 rounded-2xl border border-[#383838] z-20">
              <span className="text-[10px] text-[#888888] font-bold uppercase">360° Rotate:</span>
              <input
                type="range"
                min="-180"
                max="180"
                value={rotationDeg}
                onChange={e => setRotationDeg(Number(e.target.value))}
                className="w-32 accent-[#D4AF37]"
              />
              <span className="text-xs font-mono font-bold text-[#D4AF37]">{rotationDeg}°</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#888888] pt-2">
            <span>Tailoring verified according to ISO 8559 garment size specification.</span>
            <button
              onClick={handleSaveToWishlist}
              className="text-[#D4AF37] hover:underline font-bold flex items-center gap-1"
            >
              <Heart size={12} />
              <span>Save Look to Wardrobe</span>
            </button>
          </div>
        </div>

        {/* Right Col: Biometric Sizing Customizer */}
        <div className="bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
              <div>
                <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                  <UserCheck size={16} className="text-[#D4AF37]" />
                  <span>Biometric Body Model Dimensions</span>
                </h3>
                <p className="text-[11px] text-[#888888]">Adjust sliders to recalculate bespoke pattern</p>
              </div>
            </div>

            {/* Dimension Sliders */}
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#888888]">Height:</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{bodyMetrics.heightCm} cm</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="210"
                  value={bodyMetrics.heightCm}
                  onChange={e => setBodyMetrics({ ...bodyMetrics, heightCm: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#888888]">Chest / Bust:</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{bodyMetrics.chestCm} cm</span>
                </div>
                <input
                  type="range"
                  min="75"
                  max="135"
                  value={bodyMetrics.chestCm}
                  onChange={e => setBodyMetrics({ ...bodyMetrics, chestCm: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#888888]">Waist Circumference:</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{bodyMetrics.waistCm} cm</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="120"
                  value={bodyMetrics.waistCm}
                  onChange={e => setBodyMetrics({ ...bodyMetrics, waistCm: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#888888]">Inseam Length:</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{bodyMetrics.inseamCm} cm</span>
                </div>
                <input
                  type="range"
                  min="65"
                  max="100"
                  value={bodyMetrics.inseamCm}
                  onChange={e => setBodyMetrics({ ...bodyMetrics, inseamCm: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37]"
                />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#1C1C1C] border border-[#383838] text-[11px] space-y-1">
              <div className="text-[#888888]">Recommended Size:</div>
              <div className="font-bold text-sm text-emerald-400">{selectedOutfit.fitRecommendation}</div>
              <div className="text-[10px] text-[#777777]">Tailor alteration lead-time: Complimentary same-day service</div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
          >
            <ShoppingBag size={14} />
            <span>Order Tailored Fit ({formatPrice(selectedOutfit.price)})</span>
          </button>
        </div>
      </div>

      {/* Curated Collection Outfits */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Shirt size={16} className="text-[#D4AF37]" />
              <span>Haute Couture AR Virtual Try-On Catalog</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Tap any garment to load on 3D virtual mannequin</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {outfitCollection.map(outfit => (
            <div
              key={outfit.id}
              onClick={() => setSelectedOutfit(outfit)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between space-y-3 ${
                selectedOutfit.id === outfit.id
                  ? 'bg-[#1C1C1C] border-[#C9A227] shadow-gold'
                  : 'bg-[#1C1C1C] border-[#333333] hover:border-[#C9A227]/40'
              }`}
            >
              <div className="space-y-2">
                <img
                  src={outfit.imageUrl}
                  alt={outfit.name}
                  className="w-full h-40 object-cover rounded-xl border border-[#2B2B2B]"
                />
                <h4 className="font-bold text-xs text-[#F5F5F5]">{outfit.name}</h4>
                <p className="text-[10px] text-[#888888]">{outfit.store}</p>
                <p className="text-[10px] text-[#D4AF37]">Fabric: {outfit.fabric}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-[#2B2B2B]">
                <span className="font-black text-[#D4AF37]">{formatPrice(outfit.price)}</span>
                <span className="text-[11px] text-emerald-400 font-bold">{outfit.matchScorePct}% Fit Match</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
