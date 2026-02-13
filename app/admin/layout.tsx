import React from 'react';
import Link from 'next/link';

// In a real app, this would be a server component checking cookies/session
// For this frontend demo, we render children but include the sidebar structure.
// Auth Logic is handled in the page components via useEffect for client-side redirection mock.

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-stone-800 flex">
      {/* Basic Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200 hidden md:flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-stone-100">
          <Link href="/" className="text-xl font-serif font-bold text-stone-900 tracking-tight">
            GodisLove<span className="text-[#E6B65C]">.</span>
          </Link>
          <div className="text-xs text-stone-400 mt-1 tracking-widest uppercase">Admin Portal</div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem href="/admin" label="Dashboard" active />
          <NavItem href="/admin/testimonies" label="Testimonies" />
          <NavItem href="/admin/users" label="Users" />
          <NavItem href="/admin/settings" label="Settings" />
        </nav>
        
        <div className="p-4 border-t border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">
              A
            </div>
            <div>
              <div className="text-sm font-medium">Administrator</div>
              <div className="text-xs text-stone-400">admin@godislove.app</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto h-screen">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, label, active = false }: { href: string, label: string, active?: boolean }) {
  return (
    <Link 
      href={href}
      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active 
          ? 'bg-[#E6B65C]/10 text-[#D4A045]' 
          : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
      }`}
    >
      {label}
    </Link>
  );
}