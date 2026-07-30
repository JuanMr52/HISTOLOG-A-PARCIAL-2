import React, { useState } from 'react';
import { MainTopic, ViewMode } from './types';
import { connectiveSubtopics, connectiveConceptMap } from './data/connectiveData';
import { nervousSubtopics, nervousConceptMap } from './data/nervousData';
import { bloodSubtopics, bloodConceptMap } from './data/bloodData';
import { Header } from './components/Header';
import { SubtopicTabs } from './components/SubtopicTabs';
import { DetailedSummaryView } from './components/DetailedSummaryView';
import { MindMapView } from './components/MindMapView';
import { DiagramsView } from './components/DiagramsView';
import { ComparativeTableView } from './components/ComparativeTableView';
import { PedagogicalGuide } from './components/PedagogicalGuide';
import { BookOpen, Sparkles } from 'lucide-react';

export function App() {
  const [activeTopic, setActiveTopic] = useState<MainTopic>('connective');
  const [viewMode, setViewMode] = useState<ViewMode>('summary');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tutorInitialQuestion, setTutorInitialQuestion] = useState<string>('');

  // Selected subtopics per topic
  const [activeSubtopics, setActiveSubtopics] = useState<Record<string, string>>({
    connective: connectiveSubtopics[0].id,
    nervous: nervousSubtopics[0].id,
    blood: bloodSubtopics[0].id,
  });

  const getSubtopicsForTopic = () => {
    switch (activeTopic) {
      case 'connective':
        return connectiveSubtopics;
      case 'nervous':
        return nervousSubtopics;
      case 'blood':
        return bloodSubtopics;
      default:
        return [];
    }
  };

  const getConceptMapForTopic = () => {
    switch (activeTopic) {
      case 'connective':
        return connectiveConceptMap;
      case 'nervous':
        return nervousConceptMap;
      case 'blood':
        return bloodConceptMap;
      default:
        return connectiveConceptMap;
    }
  };

  const currentSubtopics = getSubtopicsForTopic();
  const currentSubtopicId = activeSubtopics[activeTopic] || (currentSubtopics[0]?.id ?? '');
  const selectedSubtopicObj =
    currentSubtopics.find((s) => s.id === currentSubtopicId) || currentSubtopics[0];

  const handleAskTutorFromSlide = (question: string) => {
    setTutorInitialQuestion(question);
    setActiveTopic('guide');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* App Header Bar */}
      <Header
        activeTopic={activeTopic}
        setActiveTopic={setActiveTopic}
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Subtopic Sub-navigation (Visible when viewing a tissue topic) */}
      {activeTopic !== 'guide' && currentSubtopics.length > 0 && (
        <SubtopicTabs
          subtopics={currentSubtopics}
          activeSubtopicId={currentSubtopicId}
          onSelectSubtopic={(id) =>
            setActiveSubtopics((prev) => ({
              ...prev,
              [activeTopic]: id,
            }))
          }
          activeTopic={activeTopic}
        />
      )}

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTopic === 'guide' ? (
          <PedagogicalGuide initialQuestion={tutorInitialQuestion} />
        ) : (
          <>
            {viewMode === 'summary' && selectedSubtopicObj && (
              <DetailedSummaryView
                subtopic={selectedSubtopicObj}
                activeTopic={activeTopic}
                searchQuery={searchQuery}
                onAskTutor={handleAskTutorFromSlide}
              />
            )}

            {viewMode === 'mindmap' && (
              <MindMapView
                rootNode={getConceptMapForTopic()}
                activeTopic={activeTopic}
              />
            )}

            {viewMode === 'diagrams' && (
              <DiagramsView activeTopic={activeTopic} />
            )}

            {viewMode === 'tables' && (
              <ComparativeTableView activeTopic={activeTopic} />
            )}
          </>
        )}
      </main>

      {/* Sleek Interface AI Pedagogy Bottom Bar / Footer */}
      <footer className="bg-white text-slate-700 border-t border-slate-200 py-4 px-6 md:px-8 shadow-xs mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl text-white font-black flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 tracking-wide">
                HISTOCITOS © 2026 • Guía Histológica e Interactiva de Tecnología Médica
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Cátedra Prof. Rosa María Guerra • Cobertura 100% Diapositivas e Imágenes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTopic('guide')}
              className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Consultar Tutor IA</span>
            </button>
            <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-slate-600 font-bold">100% Datos Oficiales</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
