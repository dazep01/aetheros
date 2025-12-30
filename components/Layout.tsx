import React from 'react';
import { LayoutDashboard, Users, Settings, Command } from 'lucide-react';
import { ViewState, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
  lang: Language;
}

const NavItem = ({ 
  active, 
  onClick, 
  icon: Icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: any; 
  label: string 
}) => (
  <button
    onClick={onClick}
    className={`
      flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300
      ${active 
        ? 'bg-aether-500 text-white shadow-lg shadow-aether-500/30 scale-105' 
        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:text-slate-500'}
    `}
    title={label}
  >
    <Icon size={24} strokeWidth={active ? 2.5 : 2} />
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children, lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Sidebar / Bottom Bar */}
      <nav className="
        z-50
        fixed bottom-0 w-full h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800
        md:relative md:w-24 md:h-full md:flex-col md:border-t-0 md:border-r
        flex justify-around md:justify-start items-center md:pt-8 md:gap-8
      ">
        <div className="hidden md:flex items-center justify-center w-12 h-12 mb-4 bg-gradient-to-br from-aether-500 to-indigo-600 rounded-xl shadow-lg">
          <Command className="text-white" size={24} />
        </div>

        <NavItem 
          active={currentView === 'dashboard' || currentView === 'mission-detail'} 
          onClick={() => onChangeView('dashboard')} 
          icon={LayoutDashboard} 
          label={t.nav_dashboard} 
        />
        <NavItem 
          active={currentView === 'roster'} 
          onClick={() => onChangeView('roster')} 
          icon={Users} 
          label={t.nav_roster} 
        />
        <NavItem 
          active={currentView === 'settings'} 
          onClick={() => onChangeView('settings')} 
          icon={Settings} 
          label={t.nav_settings} 
        />
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden relative">
        <div className="absolute inset-0 pointer-events-none opacity-50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-200/40 via-transparent to-transparent dark:from-indigo-900/20"></div>
        <div className="relative z-10 p-6 md:p-10 pb-28 md:pb-10 max-w-7xl mx-auto min-h-full">
           {children}
        </div>
      </main>
    </div>
  );
};