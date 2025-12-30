import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { MissionCard } from './components/MissionCard';
import { PromptModal } from './components/PromptModal';
import { BlueprintModal } from './components/BlueprintModal';
import { Mission, ViewState, Language, Theme, Blueprint, MissionStatus } from './types';
import { AGENTS, TRANSLATIONS, INITIAL_MISSIONS } from './constants';
import { loadFromStorage, saveToStorage, generateId, formatBlueprint } from './utils';
import { 
  Plus, Search, Moon, Sun, Download, Upload, Trash2, 
  BrainCircuit, ArrowLeft, CheckCircle2, Info
} from 'lucide-react';

const App = () => {
  // State
  const [view, setView] = useState<ViewState>('dashboard');
  const [lang, setLang] = useState<Language>(() => loadFromStorage('aether_lang', 'en'));
  const [theme, setTheme] = useState<Theme>(() => loadFromStorage('aether_theme', 'light'));
  const [missions, setMissions] = useState<Mission[]>(() => loadFromStorage('aether_missions', INITIAL_MISSIONS));
  
  // Selection State
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [promptModalOpen, setPromptModalOpen] = useState(false);
  const [blueprintModalOpen, setBlueprintModalOpen] = useState(false);
  const [selectedAgentId, setSelectedAgentId] = useState<string | undefined>(undefined);

  // Effects
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveToStorage('aether_theme', theme);
  }, [theme]);

  useEffect(() => {
    saveToStorage('aether_lang', lang);
  }, [lang]);

  useEffect(() => {
    saveToStorage('aether_missions', missions);
  }, [missions]);

  // Helpers
  const t = TRANSLATIONS[lang];

  const handleCreateMission = () => {
    const newMission: Mission = {
      id: generateId(),
      title: 'New Operation',
      objective: 'Define your objective...',
      status: 'pending',
      created: Date.now(),
      workflow: []
    };
    setMissions([newMission, ...missions]);
    setSelectedMission(newMission);
    setView('mission-detail');
  };

  const updateMission = (id: string, updates: Partial<Mission>) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
    if (selectedMission?.id === id) {
      setSelectedMission(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteMission = (id: string) => {
    if (confirm('Terminate this mission?')) {
        setMissions(prev => prev.filter(m => m.id !== id));
        setView('dashboard');
        setSelectedMission(null);
    }
  };

  const handleBlueprintSave = (bp: Blueprint) => {
    if (selectedMission) {
      updateMission(selectedMission.id, { 
        blueprint: bp,
        objective: selectedMission.objective + '\n\n' + formatBlueprint(bp)
      });
    }
  };

  // Views
  const renderDashboard = () => {
    const total = missions.length;
    const done = missions.filter(m => m.status === 'done').length;
    const rate = total > 0 ? Math.round((done / total) * 100) : 0;

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.nav_dashboard}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Welcome back, Architect.
            </p>
          </div>
          <button 
            onClick={handleCreateMission}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={20} />
            {t.lbl_mission_new}
          </button>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: t.stats_total, value: total, color: 'text-indigo-600' },
            { label: t.lbl_status_progress, value: missions.filter(m => m.status === 'progress').length, color: 'text-blue-600' },
            { label: t.stats_success, value: `${rate}%`, color: 'text-emerald-600' }
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800/50">
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</div>
              <div className={`text-4xl font-bold mt-2 ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map(mission => (
            <MissionCard 
              key={mission.id} 
              mission={mission} 
              lang={lang}
              onClick={() => {
                setSelectedMission(mission);
                setView('mission-detail');
              }} 
            />
          ))}
          {missions.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search size={24} />
              </div>
              <p className="text-slate-500">{t.empty_state}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderDetail = () => {
    if (!selectedMission) return null;
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-right-8 duration-300">
        {/* Nav */}
        <button 
          onClick={() => setView('dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        {/* Header */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <input 
                value={selectedMission.title}
                onChange={(e) => updateMission(selectedMission.id, { title: e.target.value })}
                className="text-3xl font-bold text-slate-900 dark:text-white bg-transparent outline-none w-full placeholder-slate-300"
                placeholder="Mission Title"
              />
            </div>
            <div className="flex gap-2">
                <select 
                    value={selectedMission.status}
                    onChange={(e) => updateMission(selectedMission.id, { status: e.target.value as MissionStatus })}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="pending">{t.lbl_status_pending}</option>
                    <option value="progress">{t.lbl_status_progress}</option>
                    <option value="hold">{t.lbl_status_hold}</option>
                    <option value="done">{t.lbl_status_done}</option>
                </select>
                <button onClick={() => deleteMission(selectedMission.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                    <Trash2 size={20} />
                </button>
            </div>
          </div>

          <div className="relative group">
            <textarea 
                value={selectedMission.objective}
                onChange={(e) => updateMission(selectedMission.id, { objective: e.target.value })}
                className="w-full min-h-[150px] text-slate-600 dark:text-slate-300 bg-transparent resize-y outline-none border-0 focus:ring-0 leading-relaxed"
                placeholder="Describe mission objectives..."
            />
            <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={() => setBlueprintModalOpen(true)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-semibold hover:bg-indigo-100"
                >
                    <BrainCircuit size={14} /> Blueprint
                </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <button 
                onClick={() => { setSelectedAgentId(undefined); setPromptModalOpen(true); }}
                className="p-6 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl text-white shadow-lg shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex flex-col items-center justify-center gap-3"
            >
                <BrainCircuit size={32} className="opacity-80" />
                <span className="font-bold text-lg">{t.btn_generate}</span>
            </button>
            
            <button 
                onClick={() => updateMission(selectedMission.id, { status: 'done' })}
                className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 transition-all flex flex-col items-center justify-center gap-3"
            >
                <CheckCircle2 size={32} className="opacity-50" />
                <span className="font-bold text-lg">{t.lbl_status_done}</span>
            </button>
        </div>
      </div>
    );
  };

  const renderRoster = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{t.header_roster}</h1>
            <p className="text-slate-500">{t.sub_roster}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AGENTS.map(agent => (
                <div key={agent.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start gap-4 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        {/* Dynamic Icon rendering could be mapped, using BrainCircuit as generic for simplicity in this constrained block */}
                        <BrainCircuit size={24} />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{agent.name}</h3>
                            <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">{agent.role}</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-4">{agent.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {agent.expertise.map(exp => (
                                <span key={exp} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-md">{exp}</span>
                            ))}
                        </div>
                        <button 
                            onClick={() => {
                                if (!selectedMission) handleCreateMission();
                                setSelectedAgentId(agent.id);
                                setPromptModalOpen(true);
                            }}
                            className="w-full py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            Open Comms
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-300">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{t.nav_settings}</h1>
        
        <div className="space-y-6">
            {/* Appearance */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Appearance & Locale</h3>
                <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-600 dark:text-slate-400">Theme Mode</span>
                    <button 
                        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                        className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 transition-colors"
                    >
                        {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
                <div className="flex items-center justify-between py-3">
                    <span className="text-slate-600 dark:text-slate-400">Language</span>
                    <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                        <button 
                            onClick={() => setLang('en')}
                            className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${lang === 'en' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
                        >
                            EN
                        </button>
                        <button 
                            onClick={() => setLang('id')}
                            className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${lang === 'id' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
                        >
                            ID
                        </button>
                    </div>
                </div>
            </div>

            {/* Data */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Data Management</h3>
                <div className="flex flex-wrap gap-3">
                    <button 
                        onClick={() => {
                           const blob = new Blob([JSON.stringify(missions, null, 2)], {type : 'application/json'});
                           const url = URL.createObjectURL(blob);
                           const link = document.createElement('a');
                           link.href = url;
                           link.download = `aether_backup_${Date.now()}.json`;
                           link.click();
                        }}
                        className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                        <Download size={16} /> Export JSON
                    </button>
                    
                    <label className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                        <Upload size={16} /> Import JSON
                        <input type="file" className="hidden" accept=".json" onChange={(e) => {
                            const file = e.target.files?.[0];
                            if(file) {
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                    try {
                                        const data = JSON.parse(ev.target?.result as string);
                                        if(Array.isArray(data)) setMissions(data);
                                    } catch(err) { alert('Invalid file'); }
                                };
                                reader.readAsText(file);
                            }
                        }} />
                    </label>

                    <button 
                        onClick={() => {
                            if(confirm('Clear all data?')) setMissions([]);
                        }}
                        className="flex items-center gap-2 px-4 py-2 border border-red-200 dark:border-red-900/30 text-red-600 rounded-xl text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ml-auto"
                    >
                        <Trash2 size={16} /> Reset
                    </button>
                </div>
            </div>
            
            <div className="text-center text-xs text-slate-400 mt-8">
                AetherOS Command v2.0 • React 18 • Tailwind
            </div>
        </div>
    </div>
  );

  return (
    <Layout currentView={view} onChangeView={setView} lang={lang}>
      {view === 'dashboard' && renderDashboard()}
      {view === 'mission-detail' && renderDetail()}
      {view === 'roster' && renderRoster()}
      {view === 'settings' && renderSettings()}

      {selectedMission && (
        <>
            <PromptModal 
                isOpen={promptModalOpen} 
                onClose={() => setPromptModalOpen(false)} 
                mission={selectedMission}
                preSelectedAgentId={selectedAgentId}
                lang={lang}
            />
            <BlueprintModal 
                isOpen={blueprintModalOpen}
                onClose={() => setBlueprintModalOpen(false)}
                onSave={handleBlueprintSave}
                lang={lang}
                initialData={selectedMission.blueprint}
            />
        </>
      )}
    </Layout>
  );
};

export default App;