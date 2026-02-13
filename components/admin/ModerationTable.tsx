import React, { useState } from 'react';
import { Check, X, Star, Trash2 } from 'lucide-react';
import { Testimony } from '../../services/adminService';

interface Props {
  data: Testimony[];
}

const ModerationTable: React.FC<Props> = ({ data }) => {
  const [items, setItems] = useState(data);

  const handleAction = (id: string, action: 'approve' | 'reject' | 'delete' | 'feature') => {
    // In a real app, this would call the API
    setItems(prev => prev.map(item => {
        if (item.id !== id) return item;
        if (action === 'approve') return { ...item, status: 'approved' as const };
        if (action === 'reject') return { ...item, status: 'rejected' as const };
        if (action === 'feature') return { ...item, featured: !item.featured };
        return item;
    }).filter(item => action !== 'delete' || item.id !== id));
  };

  return (
    <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-stone-100 flex justify-between items-center">
        <h3 className="text-stone-800 font-serif text-lg">Testimony Moderation</h3>
        <span className="bg-[#E6B65C]/10 text-[#D4A045] text-xs font-semibold px-2 py-1 rounded-full">
            {items.filter(i => i.status === 'pending').length} Pending
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-stone-500 uppercase bg-stone-50 font-medium">
            <tr>
              <th className="px-6 py-3">Message</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="bg-white border-b border-stone-50 hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-stone-800 max-w-xs truncate">
                  {item.content}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wide
                    ${item.status === 'approved' ? 'bg-green-100 text-green-700' : 
                      item.status === 'rejected' ? 'bg-red-100 text-red-700' : 
                      'bg-amber-100 text-amber-800'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-stone-500">
                  {new Date(item.timestamp).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                        onClick={() => handleAction(item.id, 'feature')}
                        className={`p-1.5 rounded-md hover:bg-stone-100 transition-colors ${item.featured ? 'text-yellow-500' : 'text-stone-300'}`}
                        title="Feature"
                    >
                      <Star size={16} fill={item.featured ? "currentColor" : "none"} />
                    </button>
                    {item.status === 'pending' && (
                        <>
                            <button 
                                onClick={() => handleAction(item.id, 'approve')}
                                className="p-1.5 rounded-md text-stone-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                                title="Approve"
                            >
                                <Check size={16} />
                            </button>
                            <button 
                                onClick={() => handleAction(item.id, 'reject')}
                                className="p-1.5 rounded-md text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                title="Reject"
                            >
                                <X size={16} />
                            </button>
                        </>
                    )}
                    <button 
                        onClick={() => handleAction(item.id, 'delete')}
                        className="p-1.5 rounded-md text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModerationTable;