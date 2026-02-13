import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DailyData } from '../../services/adminService';

interface Props {
  data: DailyData[];
}

const ActivityChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-stone-800 font-serif text-lg">Traffic & Conversions</h3>
        <div className="flex gap-4 text-xs">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E6B65C]"></div>
                <span className="text-stone-500">Visitors</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-stone-800"></div>
                <span className="text-stone-500">Completed</span>
             </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data} margin={{ top: 5, right: 0, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#a8a29e', fontSize: 12 }} 
            dy={10}
            minTickGap={30}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#a8a29e', fontSize: 12 }} 
            dx={-10}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e7e5e4', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ fontSize: '12px', fontWeight: 500 }}
            labelStyle={{ color: '#78716c', marginBottom: '4px', fontSize: '11px' }}
          />
          <Line 
            type="monotone" 
            dataKey="visitors" 
            stroke="#E6B65C" 
            strokeWidth={2} 
            dot={false} 
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Line 
            type="monotone" 
            dataKey="conversions" 
            stroke="#44403c" 
            strokeWidth={2} 
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActivityChart;