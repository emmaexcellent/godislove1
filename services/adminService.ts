// Mock Data Service for Admin Dashboard

export interface StatMetric {
  label: string;
  value: number | string;
  change?: number; // percentage
  trend?: 'up' | 'down' | 'neutral';
}

export interface FunnelStep {
  name: string;
  count: number;
  dropOff: number; // percentage
}

export interface DailyData {
  date: string;
  visitors: number;
  conversions: number;
}

export interface Testimony {
  id: string;
  content: string;
  author: string; // usually 'Anonymous'
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
  featured: boolean;
}

export const getDashboardStats = (): StatMetric[] => {
  return [
    { label: "Total Visitors", value: "24.4k", change: 12, trend: 'up' },
    { label: "Gratitude Sent", value: "18.2k", change: 8, trend: 'up' },
    { label: "Confirmations", value: "14.1k", change: 15, trend: 'up' },
    { label: "Shares", value: "4,320", change: 5, trend: 'up' },
  ];
};

export const getFunnelData = (): FunnelStep[] => {
  return [
    { name: "Landing", count: 24381, dropOff: 0 },
    { name: "Gratitude", count: 18200, dropOff: 25 },
    { name: "Repentance", count: 16500, dropOff: 9 },
    { name: "Confirmed", count: 14100, dropOff: 14 },
    { name: "Shared", count: 4320, dropOff: 69 },
  ];
};

export const getChartData = (): DailyData[] => {
  const data: DailyData[] = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      visitors: Math.floor(Math.random() * 500) + 800,
      conversions: Math.floor(Math.random() * 200) + 300,
    });
  }
  return data;
};

export const getTestimonies = (): Testimony[] => {
  return [
    { id: '1', content: "I feel lighter… like something lifted off my heart.", author: "Anonymous", timestamp: "2024-05-20T10:30:00Z", status: 'approved', featured: true },
    { id: '2', content: "I didn’t expect to cry, but I did. Thank you.", author: "Anonymous", timestamp: "2024-05-20T11:15:00Z", status: 'pending', featured: false },
    { id: '3', content: "This is exactly what I needed today.", author: "Anonymous", timestamp: "2024-05-20T12:00:00Z", status: 'approved', featured: true },
    { id: '4', content: "I don't believe in this.", author: "Anonymous", timestamp: "2024-05-19T09:00:00Z", status: 'rejected', featured: false },
    { id: '5', content: "Peace at last.", author: "Anonymous", timestamp: "2024-05-19T14:20:00Z", status: 'pending', featured: false },
  ];
};

export const exportData = () => {
  // Mock export functionality
  console.log("Exporting CSV...");
  alert("Data export started. Check your downloads.");
};
