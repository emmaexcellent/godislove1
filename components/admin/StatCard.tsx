import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { StatMetric } from '../../services/adminService';

interface Props {
  metric: StatMetric;
}

const StatCard: React.FC<Props> = ({ metric }) => {
  const isPositive = metric.trend === 'up';

  return (
    <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm flex flex-col justify-between h-32">
      <div className="flex justify-between items-start">
        <h3 className="text-stone-500 text-sm font-medium uppercase tracking-wide">{metric.label}</h3>
        {metric.change && (
          <span className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {isPositive ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
            {metric.change}%
          </span>
        )}
      </div>
      <div>
        <span className="text-3xl font-bold text-stone-800 font-serif">{metric.value}</span>
      </div>
    </div>
  );
};

export default StatCard;