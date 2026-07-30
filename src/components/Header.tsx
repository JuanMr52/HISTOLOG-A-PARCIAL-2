import React from 'react';
import { MainTopic, ViewMode } from '../types';
import { Layers, Brain, Droplet, BookOpen, Map, Image as ImageIcon, Table, HelpCircle, Search, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTopic: MainTopic;
  setActiveTopic: (topic: MainTopic) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTopic,
  setActiveTopic,
  viewMode,
  setViewMode,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 shadow-md shadow-blue-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
                HISTOCITOS - Tecnología Médica
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
                Guía Interactiva
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Cátedra de Citología e Histología (Prof. Rosa María Guerra)
            </p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar término (ej. Albúmina, Perineuro, Monocito)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-xs rounded-xl pl-9 pr-8 py-2 border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 bg-slate-200 hover:bg-slate-300 w-4 h-4 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Main Topic Tabs */}
      <div className="bg-slate-100/80 border-t border-b border-slate-200 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar py-2 gap-2">
          <div className="flex items-center gap-2 min-w-max">
            {/* Connective Tissue Tab */}
            <button
              onClick={() => setActiveTopic('connective')}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 border ${
                activeTopic === 'connective'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-md shadow-emerald-600/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:text-emerald-700 hover:bg-slate-50 hover:border-emerald-300 shadow-sm'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTopic === 'connective' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600'}`}>
                <Layers className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block font-bold">Tejido Conectivo</span>
                <span className={`text-[10px] font-medium ${activeTopic === 'connective' ? 'text-emerald-100' : 'text-slate-500'}`}>Sostén & Matriz</span>
              </div>
            </button>

            {/* Nervous Tissue Tab */}
            <button
              onClick={() => setActiveTopic('nervous')}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 border ${
                activeTopic === 'nervous'
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-600/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:text-indigo-700 hover:bg-slate-50 hover:border-indigo-300 shadow-sm'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTopic === 'nervous' ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                <Brain className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block font-bold">Tejido Nervioso</span>
                <span className={`text-[10px] font-medium ${activeTopic === 'nervous' ? 'text-indigo-100' : 'text-slate-500'}`}>Neuronas & Glía 1:10</span>
              </div>
            </button>

            {/* Blood Tissue Tab */}
            <button
              onClick={() => setActiveTopic('blood')}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 border ${
                activeTopic === 'blood'
                  ? 'bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-600/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:text-rose-700 hover:bg-slate-50 hover:border-rose-300 shadow-sm'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTopic === 'blood' ? 'bg-white/20 text-white' : 'bg-rose-50 text-rose-600'}`}>
                <Droplet className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block font-bold">Tejido Sanguíneo</span>
                <span className={`text-[10px] font-medium ${activeTopic === 'blood' ? 'text-rose-100' : 'text-slate-500'}`}>Elementos & Plasma</span>
              </div>
            </button>
          </div>

          {/* AI Guide & Study Center Tab */}
          <div className="flex items-center gap-2 min-w-max">
            <button
              onClick={() => setActiveTopic('guide')}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 border ${
                activeTopic === 'guide'
                  ? 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-600/20'
                  : 'bg-white text-amber-700 border-amber-200 hover:bg-amber-50 hover:border-amber-300 shadow-sm'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTopic === 'guide' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-700'}`}>
                <HelpCircle className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block font-bold flex items-center gap-1.5">
                  Guía Pedagógica & IA
                </span>
                <span className={`text-[10px] font-medium ${activeTopic === 'guide' ? 'text-amber-100' : 'text-amber-600'}`}>Tutor, Quiz & Flashcards</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* View Mode Bar (Only when viewing a specific tissue topic) */}
      {activeTopic !== 'guide' && (
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar text-xs">
            <span className="text-slate-500 font-bold mr-2 flex items-center gap-1 min-w-max">
              Modo de Estudio:
            </span>
            <div className="flex items-center gap-1.5 min-w-max bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('summary')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'summary'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                Resumen Diapositiva por Diapositiva
              </button>

              <button
                onClick={() => setViewMode('mindmap')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'mindmap'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <Map className="w-3.5 h-3.5 text-emerald-600" />
                Mapa Conceptual
              </button>

              <button
                onClick={() => setViewMode('diagrams')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'diagrams'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                Esquemas & Linajes
              </button>

              <button
                onClick={() => setViewMode('tables')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'tables'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <Table className="w-3.5 h-3.5 text-amber-600" />
                Tabla Comparativa Maestro
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
