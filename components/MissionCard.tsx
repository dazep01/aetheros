import React from 'react';
import { ArrowRight, Clock, CheckCircle2, PauseCircle, PlayCircle } from 'lucide-react';
import { Mission, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface MissionCardProps {
  mission: Mission;
  onClick: () => void;
  lang: Language;
}

const StatusBadge = ({ status, lang }: { status: Mission['status']; lang: Language }) => {
  const t = TRANSLATIONS[lang];
  const styles = {
    progress: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800',
    pending: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700',
    hold: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
    done: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800',
  };

  const icons = {
    progress: PlayCircle,
    pending: Clock,
    hold: PauseCircle,
    done: CheckCircle2
  };

  const labels = {
    progress: t.lbl_status_progress,
    pending: t.lbl_status_pending,
    hold: t.lbl_status_hold,
    done: t.lbl_status_done
  };

  const Icon = icons[status];

  return (
    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      <Icon size={14} />
      {labels[status]}
    </span>
  );
};

export const MissionCard: React.FC<MissionCardProps> = ({ mission, onClick, lang }) => {
  return (
    <div 
      onClick={onClick}
      className="
        group relative overflow-hidden
        bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 
        rounded-2xl p-6 cursor-pointer
        hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-700
        transition-all duration-300 ease-out
      "
    >
      <div className="flex justify-between items-start mb-4">
        <StatusBadge status={mission.status} lang={lang} />
        <span className="text-xs text-slate-400 font-mono">
          #{mission.id.substring(0, 4)}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
        {mission.title}
      </h3>
      
      <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-6">
        {mission.objective}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex -space-x-2">
           {/* Placeholder for assigned agents avatars if we implemented assignment */}
        </div>
        <button className="
          w-10 h-10 rounded-full flex items-center justify-center
          bg-slate-50 dark:bg-slate-800 text-slate-400
          group-hover:bg-indigo-600 group-hover:text-white
          transition-all duration-300
        ">
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};