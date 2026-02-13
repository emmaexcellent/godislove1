"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Calendar, Search } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import FunnelChart from '../../components/admin/FunnelChart';
import ActivityChart from '../../components/admin/ActivityChart';
import ModerationTable from '../../components/admin/ModerationTable';
import { getDashboardStats, getFunnelData, getChartData, getTestimonies, exportData } from '../../services/adminService';

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Simple mock auth check
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [router]);

  const stats = getDashboardStats();
  const funnelData = getFunnelData();
  const chartData = getChartData();
  const testimonies = getTestimonies();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-serif font-bold text-stone-900">Dashboard</h1>
            <p className="text-stone-500 text-sm mt-1">Overview of spiritual engagement & growth.</p>
        </div>
        <div className="flex items-center gap-3">
            <button 
                className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors"
                onClick={() => alert('Date picker placeholder')}
            >
                <Calendar size={16} />
                <span>Last 30 Days</span>
            </button>
            <button 
                onClick={exportData}
                className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-lg text-sm font-medium hover:bg-stone-800 transition-colors shadow-sm"
            >
                <Download size={16} />
                <span>Export Data</span>
            </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((metric, i) => (
            <StatCard key={i} metric={metric} />
        ))}
      </div>

      {/* Main Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <ActivityChart data={chartData} />
        </div>
        <div>
            <FunnelChart data={funnelData} />
        </div>
      </div>

      {/* Social & Geography Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
            <h3 className="text-stone-800 font-serif text-lg mb-4">Share Platforms</h3>
            <div className="space-y-4">
                {[
                    { name: 'WhatsApp', val: 1240, color: 'bg-green-500' },
                    { name: 'X (Twitter)', val: 430, color: 'bg-black' },
                    { name: 'Facebook', val: 320, color: 'bg-blue-600' },
                    { name: 'Instagram', val: 390, color: 'bg-pink-600' },
                ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${p.color}`}></div>
                            <span className="text-sm font-medium text-stone-700">{p.name}</span>
                        </div>
                        <div className="text-sm text-stone-500">{p.val.toLocaleString()} clicks</div>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
            <h3 className="text-stone-800 font-serif text-lg mb-4">Top Regions</h3>
             <div className="space-y-3">
                {[
                    { country: 'United States', visitors: '8.2k' },
                    { country: 'Nigeria', visitors: '4.1k' },
                    { country: 'United Kingdom', visitors: '3.5k' },
                    { country: 'Brazil', visitors: '2.8k' },
                ].map((c, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-stone-50 last:border-0">
                         <span className="text-sm font-medium text-stone-700">{c.country}</span>
                         <span className="text-sm text-stone-500">{c.visitors}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Moderation Section */}
      <div>
         <ModerationTable data={testimonies} />
      </div>
    </div>
  );
}