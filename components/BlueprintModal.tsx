import React, { useState } from 'react';
import { X, Hammer, Plus, Trash2 } from 'lucide-react';
import { Blueprint, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface BlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bp: Blueprint) => void;
  lang: Language;
  initialData?: Blueprint;
}

export const BlueprintModal: React.FC<BlueprintModalProps> = ({ isOpen, onClose, onSave, lang, initialData }) => {
  const [goals, setGoals] = useState<string[]>(initialData?.goals || []);
  const [features, setFeatures] = useState<string[]>(initialData?.features || []);
  const [stack, setStack] = useState<string[]>(initialData?.stack || []);
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [currentGoal, setCurrentGoal] = useState('');
  const [currentFeature, setCurrentFeature] = useState('');
  const [currentStack, setCurrentStack] = useState('');

  if (!isOpen) return null;
  const t = TRANSLATIONS[lang];

  const addItem = (val: string, setVal: any, list: string[], setList: any) => {
    if (!val.trim()) return;
    setList([...list, val.trim()]);
    setVal('');
  };

  const removeItem = (idx: number, list: string[], setList: any) => {
    setList(list.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    onSave({ goals, features, stack, notes });
    onClose();
  };

  const renderList = (items: string[], setter: any) => (
    <div className="flex flex-wrap gap-2 mt-2">
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1 px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 text-xs rounded-md">
          {item}
          <button onClick={() => removeItem(idx, items, setter)} className="hover:text-red-500"><X size={12}/></button>
        </span>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] animate-in fade-in slide-in-from-bottom-4 duration-300">
        
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-xl font-bold flex items-center gap-2">
                <Hammer className="text-indigo-500" /> {t.modal_blueprint_title}
            </h2>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
            {/* Goals */}
            <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Goals</label>
                <div className="flex gap-2 mt-1">
                    <input className="flex-1 input-base" value={currentGoal} onChange={e => setCurrentGoal(e.target.value)} placeholder="Add primary goal..." onKeyDown={e => e.key === 'Enter' && addItem(currentGoal, setCurrentGoal, goals, setGoals)} />
                    <button onClick={() => addItem(currentGoal, setCurrentGoal, goals, setGoals)} className="btn-icon bg-indigo-100 text-indigo-600"><Plus size={18}/></button>
                </div>
                {renderList(goals, setGoals)}
            </div>

            {/* Features */}
            <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Key Features</label>
                <div className="flex gap-2 mt-1">
                    <input className="flex-1 input-base" value={currentFeature} onChange={e => setCurrentFeature(e.target.value)} placeholder="Add feature..." onKeyDown={e => e.key === 'Enter' && addItem(currentFeature, setCurrentFeature, features, setFeatures)} />
                    <button onClick={() => addItem(currentFeature, setCurrentFeature, features, setFeatures)} className="btn-icon bg-indigo-100 text-indigo-600"><Plus size={18}/></button>
                </div>
                {renderList(features, setFeatures)}
            </div>

            {/* Stack */}
            <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Tech Stack</label>
                <div className="flex gap-2 mt-1">
                    <input className="flex-1 input-base" value={currentStack} onChange={e => setCurrentStack(e.target.value)} placeholder="Add technology..." onKeyDown={e => e.key === 'Enter' && addItem(currentStack, setCurrentStack, stack, setStack)} />
                    <button onClick={() => addItem(currentStack, setCurrentStack, stack, setStack)} className="btn-icon bg-indigo-100 text-indigo-600"><Plus size={18}/></button>
                </div>
                {renderList(stack, setStack)}
            </div>

            {/* Notes */}
            <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Extra Notes</label>
                <textarea className="w-full mt-1 input-base min-h-[80px]" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Constraints, timeline, etc..." />
            </div>
        </div>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <button onClick={handleSave} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all">Generate Blueprint</button>
        </div>
      </div>
    </div>
  );
};