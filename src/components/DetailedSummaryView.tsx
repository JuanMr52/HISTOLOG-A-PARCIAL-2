import React, { useState } from 'react';
import { SubTopic, MainTopic } from '../types';
import { BookOpen, CheckCircle2, Bookmark, Sparkles, ChevronRight, FileCheck, Layers } from 'lucide-react';

interface DetailedSummaryViewProps {
  subtopic: SubTopic;
  activeTopic: MainTopic;
  searchQuery?: string;
  onAskTutor?: (question: string) => void;
}

export const DetailedSummaryView: React.FC<DetailedSummaryViewProps> = ({
  subtopic,
  activeTopic,
  searchQuery = '',
  onAskTutor,
}) => {
  const [memorizedSlides, setMemorizedSlides] = useState<Record<number, boolean>>({});

  const toggleMemorized = (slideNum: number) => {
    setMemorizedSlides((prev) => ({
      ...prev,
      [slideNum]: !prev[slideNum],
    }));
  };

  const getTopicStyles = () => {
    switch (activeTopic) {
      case 'connective':
        return {
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          accentBorder: 'border-l-emerald-600',
          headerBg: 'from-emerald-700 to-teal-800',
          chipBg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
          buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
        };
      case 'nervous':
        return {
          badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          accentBorder: 'border-l-indigo-600',
          headerBg: 'from-indigo-700 to-blue-800',
          chipBg: 'bg-indigo-50 border-indigo-200 text-indigo-900',
          buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
        };
      case 'blood':
        return {
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
          accentBorder: 'border-l-rose-600',
          headerBg: 'from-rose-700 to-pink-800',
          chipBg: 'bg-rose-50 border-rose-200 text-rose-900',
          buttonBg: 'bg-rose-600 hover:bg-rose-700',
        };
      default:
        return {
          badge: 'bg-amber-100 text-amber-800 border-amber-200',
          accentBorder: 'border-l-amber-600',
          headerBg: 'from-amber-700 to-orange-800',
          chipBg: 'bg-amber-50 border-amber-200 text-amber-900',
          buttonBg: 'bg-amber-600 hover:bg-amber-700',
        };
    }
  };

  const styles = getTopicStyles();

  // Filter slides if search query exists
  const filteredSlides = subtopic.slides.filter((slide) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      slide.title.toLowerCase().includes(q) ||
      slide.subtitle?.toLowerCase().includes(q) ||
      slide.detailedContent.toLowerCase().includes(q) ||
      slide.keyPoints.some((kp) => kp.toLowerCase().includes(q)) ||
      slide.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      slide.parameters?.some((p) => p.label.toLowerCase().includes(q) || p.value.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Subtopic Banner Header */}
      <div className={`p-6 rounded-2xl bg-gradient-to-r ${styles.headerBg} border border-slate-200 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 text-white`}>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles.badge}`}>
              Sección Histológica
            </span>
            <span className="text-xs text-white/80 font-medium">
              {subtopic.slides.length} diapositivas analizadas en detalle
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
            {subtopic.title}
          </h2>
          <p className="text-sm text-white/90 max-w-3xl leading-relaxed">
            {subtopic.description}
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-white/10 backdrop-blur p-3.5 rounded-xl border border-white/20 text-right min-w-max">
          <div className="text-xs text-white/80 mb-1 flex items-center justify-end gap-1 font-medium">
            <Bookmark className="w-3.5 h-3.5 text-amber-300" />
            <span>Progreso de Memorización:</span>
          </div>
          <p className="text-lg font-black text-white">
            {Object.values(memorizedSlides).filter(Boolean).length} / {subtopic.slides.length}{' '}
            <span className="text-xs font-normal text-white/80">diaps aprendidas</span>
          </p>
        </div>
      </div>

      {/* Slide List */}
      {filteredSlides.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">
            No se encontraron diapositivas con el término de búsqueda &quot;{searchQuery}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredSlides.map((slide) => {
            const isMemorized = memorizedSlides[slide.slideNumber];

            return (
              <div
                key={slide.slideNumber}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                  isMemorized
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200'
                } border-l-4 ${styles.accentBorder}`}
              >
                {/* Slide Card Header */}
                <div className="bg-slate-50/80 p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-blue-700 text-xs font-bold flex items-center justify-center shadow-sm">
                      #{slide.slideNumber}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {slide.title}
                      </h3>
                      {slide.subtitle && (
                        <p className="text-xs text-slate-500 font-medium">
                          {slide.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Memorize Toggle Button */}
                    <button
                      onClick={() => toggleMemorized(slide.slideNumber)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isMemorized
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 shadow-sm'
                      }`}
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 ${isMemorized ? 'text-emerald-600' : 'text-slate-400'}`} />
                      {isMemorized ? 'Memorizado' : 'Marcar Memorizado'}
                    </button>

                    {/* Ask Tutor Question Button */}
                    {onAskTutor && (
                      <button
                        onClick={() =>
                          onAskTutor(
                            `Explicación detallada de la Diapositiva #${slide.slideNumber}: ${slide.title}. ¿Cuáles son los puntos críticos para el examen de Tecnología Médica?`
                          )
                        }
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-all shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        Consultar IA
                      </button>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4 text-slate-800">
                  {/* Key Points Bullet List */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                      Puntos Clave y Conceptos de Diapositiva:
                    </h4>
                    <ul className="space-y-2 pl-1">
                      {slide.keyPoints.map((point, idx) => (
                        <li key={idx} className="text-xs md:text-sm text-slate-700 flex items-start gap-2 leading-relaxed font-normal">
                          <ChevronRight className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Detailed Academic Summary Text */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs md:text-sm text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900 block mb-1 text-xs uppercase tracking-wider">
                      Explicación Exhaustiva del Texto y Contenido:
                    </span>
                    <p>{slide.detailedContent}</p>
                  </div>

                  {/* Numeric Parameters & Metrics Grid (If Present) */}
                  {slide.parameters && slide.parameters.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                      {slide.parameters.map((param, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between hover:border-blue-200 transition-colors"
                        >
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                            {param.label}
                          </span>
                          <span className="text-sm font-extrabold mt-1 text-slate-900">
                            {param.value}
                          </span>
                          {param.detail && (
                            <span className="text-[10px] text-slate-500 font-medium mt-0.5">
                              {param.detail}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags and Metadata Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {slide.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    {slide.visualType && (
                      <span className="text-[11px] text-slate-500 italic font-medium flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-slate-400" />
                        Esquema: {slide.visualType}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
