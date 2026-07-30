export type MainTopic = 'connective' | 'nervous' | 'blood' | 'guide';

export type ViewMode = 'summary' | 'mindmap' | 'diagrams' | 'tables' | 'mnemonics';

export interface SlideData {
  slideNumber: number;
  title: string;
  subtitle?: string;
  keyPoints: string[];
  detailedContent: string;
  parameters?: { label: string; value: string; detail?: string }[];
  tags: string[];
  visualType?: 'lineage' | 'centrifuge' | 'table' | 'neuron' | 'layers' | 'fibers' | 'matrix';
  imageCaption?: string;
}

export interface SubTopic {
  id: string;
  title: string;
  iconName: string;
  description: string;
  slides: SlideData[];
}

export interface ConceptNode {
  id: string;
  label: string;
  subtitle?: string;
  description?: string;
  color: string;
  children?: ConceptNode[];
}

export interface Flashcard {
  id: string;
  topic: MainTopic;
  question: string;
  answer: string;
  category: string;
  difficulty: 'fácil' | 'medio' | 'examen';
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  topic: MainTopic;
  question: string;
  options: string[];
  correctAnswer: number;
  rationale: string;
  clinicalContext?: string;
}

export interface MnemonicItem {
  id: string;
  title: string;
  phrase: string;
  meaning: string;
  topic: MainTopic;
}
