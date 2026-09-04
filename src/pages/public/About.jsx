import React from 'react';
import { Store, ShieldCheck, Award, Users, MapPin, Sparkles, Building, Clock, HeartHandshake } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function About() {
  const stats = [
    { label: 'Square Feet Retail Space', value: '450,000+' },
    { label: 'Verified Brand Stores', value: '15+' },
    { label: 'Curated Catalog Items', value: '100+' },
    { label: 'Annual Mall Visitors', value: '2.4 Million' }
  ];

  const pillars = [
    {
      icon: <Building size={24} className="text-primary-600" />,
      title: 'Architectural Excellence',
      description: 'SmartMall features sustainable biophilic architecture with soaring 4-level glass skylights, solar-powered EV supercharger corridors, and climate-controlled luxury shopping avenues.'
    },
    {
      icon: <ShieldCheck size={24} className="text-emerald-600" />,
      title: '100% Verified Boutiques',
      description: 'Every vendor inside SmartMall undergoes strict authenticity certification. From Italian virgin wool tailoring to GIA-graded diamonds, every purchase is authentic and backed by our mall guarantee.'
    },
    {
      icon: <Sparkles size={24} className="text-purple-600" />,
      title: 'Unified Omni-Channel Living',
      description: 'Seamlessly blend physical visits with online ease: reserve parking spaces live, order artisan trattoria dining for rapid pickup, and schedule in-store VIP consultations.'
    },
    {
      icon: <HeartHandshake size={24} className="text-amber-600" />,
      title: 'Community & Culture',
      description: 'Hosting weekly international fashion galas, kids STEM championships, gourmet sommelier masterclasses, and cinema festivals in our state-of-the-art IMAX multiplex.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white p-8 sm:p-14 border border-slate-800 shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1400&q=80"
          alt="SmartMall Architecture"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="bg-primary-600/90 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
            About SmartMall Metropolitan Plaza
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Where Premier Luxury, Tech & Living Converge.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded in 2024, SmartMall is the premier destination for discerning shoppers, tech innovators, food connoisseurs, and families seeking an elevated lifestyle experience.
          </p>
        </div>
      </div>

      {/* Key Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 text-center space-y-1 shadow-sm"
          >
            <div className="text-3xl font-black text-primary-600 dark:text-primary-400">
              {stat.value}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Core Pillars */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            Our Foundation
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Pillars of the SmartMall Standard
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-3 shadow-sm"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-700/60 flex items-center justify-center shadow-inner">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
