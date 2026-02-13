import React from 'react';
import { FunnelStep } from '../../services/adminService';

interface Props {
  data: FunnelStep[];
}

const FunnelChart: React.FC<Props> = ({ data }) => {
  const maxVal = Math.max(...data.map(d => d.count));

  return (
    <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
      <h3 className="text-stone-800 font-serif text-lg mb-6">Journey Conversion Funnel</h3>
      <div className="space-y-4">
        {data.map((step, index) => {
          const widthPercentage = (step.count / maxVal) * 100;
          return (
            <div key={step.name} className="relative">
              <div className="flex justify-between text-sm text-stone-600 mb-1">
                <span className="font-medium">{step.name}</span>
                <span className="font-mono text-stone-500">{step.count.toLocaleString()}</span>
              </div>
              <div className="h-8 bg-stone-50 rounded-md overflow-hidden relative">
                <div 
                  className="h-full bg-[#E6B65C] opacity-80 rounded-md transition-all duration-1000"
                  style={{ width: `${widthPercentage}%` }}
                />
              </div>
              {index < data.length - 1 && (
                <div className="flex justify-end pr-2">
                    <div className="text-xs text-stone-400 mt-1 flex items-center gap-1">
                        ↓ {step.dropOff}% drop-off
                    </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FunnelChart;