import React from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, CheckCircle2, Clock, Users, Store } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';

export default function CEOStrategicInsights() {
  const insights = [
    {
      title: 'High-Performing Category Expansion',
      tag: 'Revenue Driver',
      color: 'emerald',
      icon: <TrendingUp className="text-emerald-500" size={20} />,
      desc: 'Luxury & Contemporary Fashion (Urban Fashion, Zara) generates 34% of mall revenue with 24% YoY growth. Recommendation: Re-allocate 40,000 sq.ft on Level 1 to aspirational streetwear brands.'
    },
    {
      title: 'Peak Revenue Hours Synchronization',
      tag: 'Footfall Optimization',
      color: 'indigo',
      icon: <Clock className="text-indigo-500" size={20} />,
      desc: '64% of total daily till receipts occur between 05:30 PM and 09:30 PM on Thursdays through Sundays. Recommendation: Launch twilight promotional entertainment passes and extend food court hours to 11:30 PM.'
    },
    {
      title: 'Underperforming Store Remediation',
      tag: 'Lease Attention',
      color: 'rose',
      icon: <AlertTriangle className="text-rose-500" size={20} />,
      desc: 'Kids World Plaza on Level 2 has seen -4% revenue contraction with low 9.2% sales conversion. Action Plan: Transition 50% of the bay into an interactive family STEM gaming zone to revive family dwell time.'
    },
    {
      title: 'Digital VIP Loyalty Retention Engine',
      tag: 'Customer LTV',
      color: 'purple',
      icon: <Users className="text-purple-500" size={20} />,
      desc: 'Diamond Elite and Platinum VIP shoppers account for 48% of gross retail spend despite making up only 36% of the customer base. Retention stands at 84.2%. Opportunity: Expand dedicated concierge lounge amenities.'
    },
    {
      title: 'EV Charging & Green Energy Monetization',
      tag: 'Ancillary Growth',
      color: 'blue',
      icon: <Lightbulb className="text-blue-500" size={20} />,
      desc: '32 rapid DC EV chargers on Level -3 have reached 91% daily utilization, generating $48,000 monthly net ancillary income while attracting high-income demographic shoppers with $180+ average basket sizes.'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            AI Strategic Engine
          </span>
        </div>
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles size={22} className="text-indigo-600" />
          <span>Executive Strategic Insights & Opportunity Intelligence</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Synthesized insights across tenant sales velocity, peak revenue hours, retention cohorts, and capital opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-3 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  {item.tag}
                </span>
                {item.icon}
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">Executive Board Actionable</span>
              <span className="text-[10px] text-slate-400">Updated Real-Time</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
