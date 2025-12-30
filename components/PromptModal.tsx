import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Terminal, Sparkles } from 'lucide-react';
import { Agent, Mission, Language } from '../types';
import { TRANSLATIONS, AGENTS } from '../constants';
import { copyToClipboard } from '../utils';

interface PromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  mission: Mission;
  preSelectedAgentId?: string;
  lang: Language;
}

export const PromptModal: React.FC<PromptModalProps> = ({ 
  isOpen, onClose, mission, preSelectedAgentId, lang 
}) => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(preSelectedAgentId || AGENTS[0].id);
  const [contextInput, setContextInput] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (isOpen) {
      const agent = AGENTS.find(a => a.id === selectedAgentId) || AGENTS[0];
      setGeneratedPrompt(agent.systemPrompt(mission, contextInput));
    }
  }, [isOpen, selectedAgentId, contextInput, mission]);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  if (!isOpen) return null;

  const currentAgent = AGENTS.find(a => a.id === selectedAgentId);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
              <Terminal size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{t.modal_prompt_title}</h2>
              <p className="text-sm text-slate-500">Orchestrate {mission.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Agent</label>
              <select 
                value={selectedAgentId} 
                onChange={(e) => setSelectedAgentId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              >
                {AGENTS.map(agent => (
                  <option key={agent.id} value={agent.id}>{agent.name} - {agent.role}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Context Injection</label>
              <input 
                type="text" 
                value={contextInput}
                onChange={(e) => setContextInput(e.target.value)}
                placeholder="Specific instructions..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
          </div>

          {/* Output */}
          <div className="relative group">
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-slate-900/5 to-transparent rounded-t-xl pointer-events-none" />
            <textarea 
              readOnly 
              value={generatedPrompt}
              className="w-full h-64 p-4 font-mono text-sm bg-slate-900 text-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <button 
              onClick={() => {
                copyToClipboard(generatedPrompt);
                setCopied(true);
              }}
              className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-white text-xs font-medium transition-all"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? t.action_copied : t.action_copy}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 rounded-b-2xl flex justify-between items-center">
            <div className="text-xs text-slate-400 flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-500" />
                <span>AI-Optimized for {currentAgent?.name}</span>
            </div>
        </div>
      </div>
    </div>
  );
};