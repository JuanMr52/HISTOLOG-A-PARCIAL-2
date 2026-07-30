import React from 'react';
import { SubTopic, MainTopic } from '../types';
import { Layers, Activity, Shield, GitBranch, Grid, Brain, Zap, Cpu, Droplet, FileText } from 'lucide-react';

interface SubtopicTabsProps {
  subtopics: SubTopic[];
  activeSubtopicId: string;
  onSelectSubtopic: (id: string) => void;
  activeTopic: MainTopic;
}

export const SubtopicTabs: React.FC<SubtopicTabsProps> = ({
  subtopics,
  activeSubtopicId,
  onSelectSubtopic,
  activeTopic,
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Layers': return <Layers className="w-4 h-4" />;
      case 'Activity': return <Activity className="w-4 h-4" />;
      case 'Shield': return <Shield className="w-4 h-4" />;
      case 'GitBranch': return <GitBranch className="w-4 h-4" />;
      case 'Grid': return <Grid className="w-4 h-4" />;
      case 'Brain': return <Brain className="w-4 h-4" />;
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Droplet': return <Droplet className="w-4 h-4" />;
      case 'FileText': return <FileText className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  const getThemeColorClass = () => {
    switch (activeTopic) {
      case 'connective':
        return {
          active: 'bg-white text-emerald-900 border-2 border-emerald-600 shadow-md ring-2 ring-emerald-100 font-bold',
          inactive: 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm font-medium',
          accent: 'emerald',
          badge: 'bg-emerald-100 text-emerald-800 font-bold',
        };
      case 'nervous':
        return {
          active: 'bg-white text-indigo-900 border-2 border-indigo-600 shadow-md ring-2 ring-indigo-100 font-bold',
          inactive: 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm font-medium',
          accent: 'indigo',
          badge: 'bg-indigo-100 text-indigo-800 font-bold',
        };
      case 'blood':
        return {
          active: 'bg-white text-rose-900 border-2 border-rose-600 shadow-md ring-2 ring-rose-100 font-bold',
          inactive: 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm font-medium',
          accent: 'rose',
          badge: 'bg-rose-100 text-rose-800 font-bold',
        };
      default:
        return {
          active: 'bg-white text-amber-900 border-2 border-amber-600 shadow-md ring-2 ring-amber-100 font-bold',
          inactive: 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm font-medium',
          accent: 'amber',
          badge: 'bg-amber-100 text-amber-800 font-bold',
        };
    }
  };

  const theme = getThemeColorClass();

  return (
    <div className="bg-slate-100/90 border-b border-slate-200 py-3 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs text-slate-500 mb-2 font-bold flex items-center gap-1.5 uppercase tracking-wide">
          <span>Subtemas e Histología Específica:</span>
        </p>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {subtopics.map((sub) => {
            const isSelected = sub.id === activeSubtopicId;
            return (
              <button
                key={sub.id}
                onClick={() => onSelectSubtopic(sub.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all min-w-max ${
                  isSelected ? theme.active : theme.inactive
                }`}
              >
                {getIcon(sub.iconName)}
                <span>{sub.title}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${isSelected ? theme.badge : 'bg-slate-100 text-slate-500'}`}>
                  {sub.slides.length} diaps
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
