import React, { useState } from 'react';
import { ConceptNode, MainTopic } from '../types';
import { ChevronDown, ChevronRight, MapPin, Sparkles, FolderTree } from 'lucide-react';

interface MindMapViewProps {
  rootNode: ConceptNode;
  activeTopic: MainTopic;
}

const NodeItem: React.FC<{
  node: ConceptNode;
  level: number;
  activeTopic: MainTopic;
}> = ({ node, level, activeTopic }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const hasChildren = node.children && node.children.length > 0;

  const getIndentPadding = () => {
    switch (level) {
      case 0: return 'pl-0';
      case 1: return 'pl-4 sm:pl-6';
      case 2: return 'pl-8 sm:pl-12';
      case 3: return 'pl-12 sm:pl-16';
      default: return 'pl-16 sm:pl-20';
    }
  };

  return (
    <div className={`space-y-2 ${getIndentPadding()} relative transition-all`}>
      {/* Node Container Card */}
      <div
        className="p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
        style={{ borderLeftColor: node.color, borderLeftWidth: '4px' }}
      >
        <div className="flex items-start gap-3">
          {hasChildren ? (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors mt-0.5 border border-slate-200"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-slate-700" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-700" />
              )}
            </button>
          ) : (
            <div className="p-1 rounded-lg bg-slate-100 text-slate-500 mt-0.5 border border-slate-200">
              <MapPin className="w-3.5 h-3.5" style={{ color: node.color }} />
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-sm sm:text-base text-slate-900 tracking-tight">
                {node.label}
              </span>
              {node.subtitle && (
                <span className="text-xs px-2.5 py-0.5 rounded-lg font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  {node.subtitle}
                </span>
              )}
            </div>
            {node.description && (
              <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                {node.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded text-white font-bold opacity-90 shadow-sm"
            style={{ backgroundColor: node.color }}
          >
            Nivel {level + 1}
          </span>
        </div>
      </div>

      {/* Render Sub-nodes */}
      {hasChildren && isExpanded && (
        <div className="space-y-2 relative border-l-2 border-slate-200 ml-3 sm:ml-4 pl-2 sm:pl-3">
          {node.children!.map((child) => (
            <NodeItem
              key={child.id}
              node={child}
              level={level + 1}
              activeTopic={activeTopic}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const MindMapView: React.FC<MindMapViewProps> = ({ rootNode, activeTopic }) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
              <FolderTree className="w-3.5 h-3.5 text-blue-600" />
              Mapa de Conceptos Interactivo
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Estructura Jerárquica e Interrelaciones Histológicas
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Haz clic en las flechas para desplegar o colapsar cada rama del árbol de conceptos con distinción por color.
          </p>
        </div>
      </div>

      {/* Tree Render */}
      <div className="bg-slate-100/70 p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <NodeItem node={rootNode} level={0} activeTopic={activeTopic} />
      </div>
    </div>
  );
};
