import React, { useState } from 'react';
import { MainTopic } from '../types';
import { Sparkles, Layers, Activity, Brain, Droplet, CheckCircle } from 'lucide-react';

interface DiagramsViewProps {
  activeTopic: MainTopic;
}

export const DiagramsView: React.FC<DiagramsViewProps> = ({ activeTopic }) => {
  const [selectedDiagram, setSelectedDiagram] = useState<string>('primary');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            Esquemas & Diagramas Visuales
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Representación Gráfica e Histológica
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Modelos esquemáticos interactivos para memorizar linajes celulares, densidades e histotopografía.
          </p>
        </div>

        {/* Diagram Selector */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setSelectedDiagram('primary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedDiagram === 'primary'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            Diagrama Principal
          </button>
          <button
            onClick={() => setSelectedDiagram('secondary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedDiagram === 'secondary'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            Esquema Secundario
          </button>
        </div>
      </div>

      {/* Render Topic Specific Diagrams */}
      {activeTopic === 'blood' && (
        <div className="space-y-6">
          {selectedDiagram === 'primary' ? (
            /* Hematopoiesis Lineage Tree */
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-rose-700 flex items-center gap-2">
                    <Droplet className="w-5 h-5 text-rose-600" />
                    Árbol de Linaje Hematopoyético (Célula Madre Sanguínea)
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Bifurcación en Progenitor Mieloide y Progenitor Linfoide
                  </p>
                </div>
              </div>

              {/* Interactive Lineage SVG / Flow */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto">
                <div className="min-w-[700px] flex flex-col items-center gap-6 py-4">
                  {/* Stem Cell */}
                  <div className="p-3.5 bg-gradient-to-r from-rose-600 to-red-600 rounded-2xl shadow-md text-center text-white border border-rose-400 w-64">
                    <span className="text-xs font-black uppercase tracking-wider block">
                      Célula Madre Hematopoyética
                    </span>
                    <span className="text-[10px] text-rose-100 font-medium">
                      Pluripotencial (Médula Ósea)
                    </span>
                  </div>

                  {/* Split Connector */}
                  <div className="w-full flex items-center justify-around relative">
                    <div className="h-6 w-0.5 bg-rose-400 absolute -top-6 left-1/2 -translate-x-1/2" />
                    <div className="w-1/2 h-0.5 bg-rose-400" />
                  </div>

                  {/* Bifurcation Nodes */}
                  <div className="w-full grid grid-cols-2 gap-8">
                    {/* Progenitor Mieloide */}
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl space-y-4">
                      <div className="bg-rose-600 text-white p-2.5 rounded-lg text-center font-bold text-xs shadow-sm">
                        Progenitor Mieloide
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 shadow-sm">
                          <span className="font-bold text-rose-700 block">Eritrocito</span>
                          <span className="text-[10px] text-slate-500">7.5 µm | Bicóncavo</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 shadow-sm">
                          <span className="font-bold text-rose-700 block">Megacariocito</span>
                          <span className="text-[10px] text-slate-500">Plaquetas (2-5 µm)</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 shadow-sm col-span-2">
                          <span className="font-bold text-rose-700 block">Mieloblasto</span>
                          <span className="text-[10px] text-slate-500">
                            Granulocitos (Neutrófilo, Eosinófilo, Basófilo) & Monocito
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progenitor Linfoide */}
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl space-y-4">
                      <div className="bg-indigo-600 text-white p-2.5 rounded-lg text-center font-bold text-xs shadow-sm">
                        Progenitor Linfoide
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 shadow-sm">
                          <span className="font-bold text-indigo-700 block">Linfocito B</span>
                          <span className="text-[10px] text-slate-500">Diferencia a Plasmocito</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 shadow-sm">
                          <span className="font-bold text-indigo-700 block">Linfocito T</span>
                          <span className="text-[10px] text-slate-500">Madura en Timo</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Centrifugation Density Tube Diagram */
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-rose-700 flex items-center gap-2">
                <Droplet className="w-5 h-5 text-rose-600" />
                Separación por Densidad en Centrifugación
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Visual Centrifuge Tube */}
                <div className="flex justify-center">
                  <div className="w-24 h-64 bg-slate-100 border-2 border-slate-300 rounded-b-full p-1 flex flex-col shadow-md relative overflow-hidden">
                    {/* Plasma */}
                    <div className="h-[55%] bg-amber-200 text-[10px] text-amber-950 font-black p-1 text-center flex items-center justify-center border-b border-amber-300">
                      PLASMA (55%)
                    </div>
                    {/* Buffy Coat */}
                    <div className="h-[4%] bg-white text-[8px] text-slate-900 font-bold text-center flex items-center justify-center border-y border-slate-300 shadow-sm">
                      LEUCOCITOS (&lt;1%)
                    </div>
                    {/* RBC Hematocrit */}
                    <div className="h-[41%] bg-rose-600 text-[10px] text-white font-black p-1 text-center flex items-center justify-center">
                      ERITROCITOS (45%)
                    </div>
                  </div>
                </div>

                {/* Explanation Cards */}
                <div className="md:col-span-2 space-y-3 text-xs md:text-sm">
                  <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-slate-800">
                    <span className="font-bold text-amber-900 block">Capa Superior: Plasma (55%)</span>
                    <p className="text-slate-700 text-xs mt-0.5">
                      Componente fluido más ligero. Contiene 90% agua, 54% albúmina, 38% globinas y 7% fibrinógeno.
                    </p>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800">
                    <span className="font-bold text-slate-900 block">Capa Intermedia: Banda Blanquecina (&lt;1%)</span>
                    <p className="text-slate-700 text-xs mt-0.5">
                      Conocida como &quot;Buffy coat&quot;. Contiene todos los leucocitos (neutrófilos, linfocitos, monocitos, etc.) y plaquetas.
                    </p>
                  </div>
                  <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-slate-800">
                    <span className="font-bold text-rose-900 block">Capa Inferior: Hematocrito (45%)</span>
                    <p className="text-slate-700 text-xs mt-0.5">
                      Componente más pesado por densidad. Glóbulos rojos empaquetados. Promedio Hombres: 47%, Mujeres: 41%.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTopic === 'nervous' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-indigo-700 flex items-center gap-2">
              <Brain className="w-5 h-5 text-indigo-600" />
              Anatomía y Ultraestructura de la Neurona Multipolar
            </h3>

            {/* Visual Diagram Box */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                {/* Dendrites */}
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-sm">
                  <span className="font-bold text-indigo-800 block mb-1">1. DENDRITAS</span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    Extensiones protoplasmáticas cortas, ANISODIAMÉTRICAS. Tienen espinas dendríticas sinápticas. Conducción centrípeta.
                  </p>
                </div>

                {/* Soma */}
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-sm">
                  <span className="font-bold text-indigo-800 block mb-1">2. SOMA / PERICARIÓN</span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    Núcleo vesiculoso pálido, eucromático. Contiene grumos de Nissl (RER). Representa ~10% de la superficie.
                  </p>
                </div>

                {/* Cono & Axon */}
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-sm">
                  <span className="font-bold text-indigo-800 block mb-1">3. AXÓN (CILINDRO EJE)</span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    Origina en cono axónico. SIN NISSL. Isodiamétrico (diámetro constante). Conducción centrífuga.
                  </p>
                </div>

                {/* Sheath & Terminals */}
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-sm">
                  <span className="font-bold text-indigo-800 block mb-1">4. MIELINA & SCHWANN</span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    Vaina lipídica con Nódulos de Ranvier. Mielinización permite conducción saltatoria rápida (120 m/s).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTopic === 'connective' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-emerald-700 flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              Taxonomía y Componentes del Tejido Conectivo
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-slate-800">
                <span className="font-bold text-emerald-900 text-sm block">1. CÉLULAS FIJAS (RESIDENTES)</span>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• Fibroblasto (sintetiza matriz)</li>
                  <li>• Fibrocito (inactivo)</li>
                  <li>• Miofibroblasto (contráctil)</li>
                  <li>• Adipocitos (triglicéridos)</li>
                  <li>• Mastocitos (histamina/heparina)</li>
                  <li>• Macrófagos (Kupffer, Polvo, Langerhans)</li>
                  <li>• Pericitos (células murales)</li>
                </ul>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2 text-slate-800">
                <span className="font-bold text-blue-900 text-sm block">2. CÉLULAS MÓVILES (TRANSITORIAS)</span>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• Plasmocitos (anticuerpos)</li>
                  <li>• Linfocitos (B y T)</li>
                  <li>• Neutrófilos (bacterias)</li>
                  <li>• Eosinófilos (parásitos)</li>
                  <li>• Basófilos (inflamación)</li>
                </ul>
              </div>

              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-slate-800">
                <span className="font-bold text-amber-900 text-sm block">3. FIBRAS EXTRACELULARES</span>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• Colágenas (Glicina 33.5%, Prolina, Hidroxiprolina)</li>
                  <li>• Elásticas (Elastina + Fibrilina, 1.5x)</li>
                  <li>• Reticulares (Colágeno III, Argirófilas)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
