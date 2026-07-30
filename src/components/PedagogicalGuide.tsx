import React, { useState } from 'react';
import { MainTopic, Flashcard, QuizQuestion, MnemonicItem } from '../types';
import { flashcards, quizQuestions, mnemonics } from '../data/quizData';
import { Sparkles, HelpCircle, CheckCircle2, RotateCcw, Send, BookOpen, Brain, Zap, Lightbulb, RefreshCw } from 'lucide-react';

interface PedagogicalGuideProps {
  initialQuestion?: string;
}

export const PedagogicalGuide: React.FC<PedagogicalGuideProps> = ({ initialQuestion = '' }) => {
  const [activeTab, setActiveTab] = useState<'tutor' | 'flashcards' | 'quiz' | 'mnemonics'>('tutor');

  // AI Tutor State
  const [prompt, setPrompt] = useState<string>(initialQuestion);
  const [chatTopic, setChatTopic] = useState<string>('Tejido Nervioso y Sanguíneo');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'tutor'; text: string }>>([
    {
      sender: 'tutor',
      text: '¡Hola! Soy tu Asistente Pedagógico de Citología e Histología para Tecnología Médica. Puedo responder dudas sobre preparaciones histológicas, fórmulas leucocitarias, neurogénesis, envolturas de Schwann y más. ¿En qué te ayudo hoy?',
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Flashcards State
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('todos');

  // Quiz State
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<boolean>(false);

  // Filtered flashcards
  const filteredFlashcards = flashcards.filter((card) => {
    if (difficultyFilter === 'todos') return true;
    return card.difficulty === difficultyFilter;
  });

  const handleAskTutor = async (textToSend?: string) => {
    const text = textToSend || prompt;
    if (!text.trim() || isLoading) return;

    // Add user message to chat
    setChatHistory((prev) => [...prev, { sender: 'user', text }]);
    setPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          topic: chatTopic,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setChatHistory((prev) => [...prev, { sender: 'tutor', text: data.reply }]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            sender: 'tutor',
            text: 'Disculpa, ocurrió un inconveniente con el servidor de IA. Por favor intenta de nuevo.',
          },
        ]);
      }
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'tutor',
          text: 'Error de conexión con el tutor pedagógico.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionSelect = (questionId: string, optionIdx: number) => {
    if (submittedQuiz) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1.5 w-max">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            Centro Pedagógico Integrado & Tutor IA
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Herramientas Didácticas para Tecnología Médica
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Resuelve dudas con el Tutor IA, practica con tarjetas de memoria, simula exámenes parciales y repasa mnemotecnias.
          </p>
        </div>

        {/* Inner Tab Selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab('tutor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'tutor'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Tutor IA
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            Flashcards ({flashcards.length})
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Simulador Examen
          </button>
          <button
            onClick={() => setActiveTab('mnemonics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'mnemonics'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Mnemotecnias
          </button>
        </div>
      </div>

      {/* TABS CONTENT */}

      {/* 1. TUTOR IA CHAT */}
      {activeTab === 'tutor' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Tutor Pedagógico de Histología</h3>
                <span className="text-[10px] text-amber-700 font-bold">Gemini 3.6 Flash • Especialista en Tecnología Médica</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium hidden sm:inline">Tema:</span>
              <select
                value={chatTopic}
                onChange={(e) => setChatTopic(e.target.value)}
                className="bg-white text-slate-800 text-xs rounded-lg border border-slate-200 px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-medium shadow-xs"
              >
                <option value="Tejido Nervioso y Sanguíneo">Nervioso y Sanguíneo</option>
                <option value="Tejido Conectivo y Matriz">Conectivo y Matriz</option>
                <option value="Hematopoyesis y Leucocitos">Hematopoyesis y Leucocitos</option>
                <option value="Neurogénesis y Reacción Axónica">Neurogénesis y Axón</option>
              </select>
            </div>
          </div>

          {/* Chat Messages Scrollable */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm space-y-2'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl p-3 text-xs text-amber-800 flex items-center gap-2 shadow-sm">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
                  <span>El Tutor IA está analizando la diapositiva y redactando la respuesta...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-200 overflow-x-auto flex gap-2 no-scrollbar text-[11px]">
            <span className="text-slate-500 self-center pl-2 whitespace-nowrap font-bold">Preguntas sugeridas:</span>
            <button
              onClick={() => handleAskTutor('¿Por qué el hematocrito es diferente en hombres y mujeres?')}
              className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 whitespace-nowrap border border-slate-200 shadow-xs font-medium"
            >
              Diferencia Hematocrito
            </button>
            <button
              onClick={() => handleAskTutor('Diferencia exacta entre microglia y astrocito en la cicatriz glial')}
              className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 whitespace-nowrap border border-slate-200 shadow-xs font-medium"
            >
              Cicatriz Glial
            </button>
            <button
              onClick={() => handleAskTutor('¿Qué aminoácidos componen el colágeno y en qué proporciones?')}
              className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 whitespace-nowrap border border-slate-200 shadow-xs font-medium"
            >
              Bioquímica del Colágeno
            </button>
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              placeholder="Escribe tu pregunta sobre cualquier diapositiva o preparación..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskTutor()}
              className="flex-1 bg-slate-50 text-slate-900 placeholder-slate-400 text-xs md:text-sm rounded-xl px-4 py-2.5 border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-amber-500/20"
            />
            <button
              onClick={() => handleAskTutor()}
              disabled={isLoading || !prompt.trim()}
              className="p-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl transition-all disabled:opacity-50 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-600 font-bold uppercase tracking-wider">
              Filtrar Dificultad:
            </span>
            <div className="flex gap-2">
              {['todos', 'fácil', 'medio', 'examen'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => {
                    setDifficultyFilter(diff);
                    setCurrentCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs capitalize transition-all font-bold ${
                    difficultyFilter === diff
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {filteredFlashcards.length > 0 ? (
            <div className="flex flex-col items-center gap-6">
              {/* Card Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full max-w-2xl h-80 bg-white rounded-2xl border-2 border-amber-300 p-8 shadow-md cursor-pointer flex flex-col justify-between transition-all hover:shadow-lg relative"
              >
                <div className="flex justify-between items-center text-xs text-amber-800">
                  <span className="font-bold uppercase tracking-wider">
                    {filteredFlashcards[currentCardIndex].category}
                  </span>
                  <span className="bg-amber-100 px-2.5 py-0.5 rounded text-[10px] uppercase font-bold text-amber-800 border border-amber-200">
                    {filteredFlashcards[currentCardIndex].difficulty}
                  </span>
                </div>

                <div className="my-auto text-center space-y-4">
                  {!isFlipped ? (
                    <div>
                      <span className="text-xs text-slate-500 uppercase font-bold block mb-2">
                        Pregunta de Tarjeta:
                      </span>
                      <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {filteredFlashcards[currentCardIndex].question}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs text-emerald-700 uppercase font-bold block mb-2">
                        Respuesta Histológica:
                      </span>
                      <p className="text-base sm:text-lg font-bold text-emerald-800 leading-snug">
                        {filteredFlashcards[currentCardIndex].answer}
                      </p>
                      <p className="text-xs text-slate-600 mt-3 italic">
                        {filteredFlashcards[currentCardIndex].explanation}
                      </p>
                    </div>
                  )}
                </div>

                <div className="text-center text-[11px] text-slate-500 font-medium">
                  Haz clic en cualquier parte de la tarjeta para {isFlipped ? 'ver la pregunta' : 'revelar la respuesta'}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentCardIndex((prev) => (prev > 0 ? prev - 1 : filteredFlashcards.length - 1));
                  }}
                  className="px-4 py-2 bg-white text-slate-700 text-xs rounded-xl border border-slate-200 hover:bg-slate-50 shadow-sm font-bold"
                >
                  ← Anterior
                </button>
                <span className="text-xs text-slate-600 font-mono font-bold">
                  {currentCardIndex + 1} / {filteredFlashcards.length}
                </span>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentCardIndex((prev) => (prev < filteredFlashcards.length - 1 ? prev + 1 : 0));
                  }}
                  className="px-4 py-2 bg-amber-600 text-white text-xs rounded-xl hover:bg-amber-500 font-bold shadow-sm"
                >
                  Siguiente →
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-sm font-medium">
              No hay flashcards registradas para la dificultad seleccionada.
            </div>
          )}
        </div>
      )}

      {/* 3. EXAM SIMULATOR */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-600" />
                Simulador de Preguntas de Examen (Tecnología Médica)
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Preguntas de opción múltiple basadas exactamente en los datos numéricos y clínicos del curso.
              </p>
            </div>

            {submittedQuiz && (
              <div className="bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl text-center shadow-xs">
                <span className="text-xs text-amber-800 block font-bold">Resultado Final:</span>
                <span className="text-xl font-black text-amber-900">
                  {calculateScore()} / {quizQuestions.length}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {quizQuestions.map((q, qIdx) => {
              const selectedOpt = userAnswers[q.id];
              const isCorrect = selectedOpt === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-amber-800 uppercase tracking-wider">
                      Pregunta #{qIdx + 1} - {q.clinicalContext}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">
                    {q.question}
                  </p>

                  <div className="space-y-2 pt-2">
                    {q.options.map((opt, oIdx) => {
                      let btnStyle = 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100/80 shadow-xs';
                      if (selectedOpt === oIdx) {
                        btnStyle = 'bg-blue-600 text-white border-blue-700 font-bold shadow-sm';
                      }
                      if (submittedQuiz) {
                        if (oIdx === q.correctAnswer) {
                          btnStyle = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-extrabold shadow-xs';
                        } else if (selectedOpt === oIdx && oIdx !== q.correctAnswer) {
                          btnStyle = 'bg-rose-100 text-rose-900 border-rose-300 font-bold';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleOptionSelect(q.id, oIdx)}
                          className={`w-full text-left p-3 rounded-xl text-xs md:text-sm border transition-all flex items-start gap-3 ${btnStyle}`}
                        >
                          <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submittedQuiz && (
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-xs">
                      <span className="font-bold text-amber-800 block mb-1">Fundamento Clínico/Histológico:</span>
                      {q.rationale}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-200">
            {submittedQuiz ? (
              <button
                onClick={() => {
                  setSubmittedQuiz(false);
                  setUserAnswers({});
                }}
                className="px-5 py-2.5 bg-slate-100 text-slate-800 text-xs font-bold rounded-xl hover:bg-slate-200 border border-slate-200 flex items-center gap-2 shadow-xs"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar Examen
              </button>
            ) : (
              <button
                onClick={() => setSubmittedQuiz(true)}
                className="px-6 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Evaluar Respuestas
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. MNEMONICS */}
      {activeTab === 'mnemonics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mnemonics.map((m) => (
            <div
              key={m.id}
              className="p-5 bg-white rounded-2xl border border-amber-200 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>{m.title}</span>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
                <span className="text-base font-black text-amber-900 block text-center">
                  &quot;{m.phrase}&quot;
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Significado Histológico:</strong> {m.meaning}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
