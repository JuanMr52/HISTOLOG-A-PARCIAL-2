import React from 'react';
import { MainTopic } from '../types';
import { Table, Check, AlertCircle, Droplet, Layers, Brain } from 'lucide-react';

interface ComparativeTableViewProps {
  activeTopic: MainTopic;
}

export const ComparativeTableView: React.FC<ComparativeTableViewProps> = ({ activeTopic }) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
            Tablas Comparativas Maestro
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Matriz Histológica y Diagnóstica de Examen
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Comparativa estructurada de parámetros numéricos, tipos celulares y características diagnósticas.
          </p>
        </div>
      </div>

      {/* Render Topic Matrix Table */}
      {activeTopic === 'blood' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-base font-bold text-rose-700 flex items-center gap-2">
              <Droplet className="w-5 h-5 text-rose-600" />
              Matriz Comparativa de Leucocitos (Fórmula Leucocitaria Relativa)
            </h3>
            <span className="text-xs text-slate-500 font-bold bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-xs">
              Total Normal: 5.000 - 10.000 / µL
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[11px] font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Tipo Leucocitario</th>
                  <th className="p-3.5">Porcentaje (%)</th>
                  <th className="p-3.5">Clasificación</th>
                  <th className="p-3.5">Diámetro (µm)</th>
                  <th className="p-3.5">Morfología del Núcleo</th>
                  <th className="p-3.5">Función Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-rose-700">Neutrófilo</td>
                  <td className="p-3.5 font-extrabold text-slate-900">60% - 70%</td>
                  <td className="p-3.5 font-medium">Granulocito</td>
                  <td className="p-3.5 font-medium">10 - 12 µm</td>
                  <td className="p-3.5 font-medium">Multilobulado (3 a 5 lób.)</td>
                  <td className="p-3.5 font-medium">Fagocitosis de bacterias. Primera línea de defensa. Forma el pus.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-rose-700">Linfocito (B/T)</td>
                  <td className="p-3.5 font-extrabold text-slate-900">20% - 35%</td>
                  <td className="p-3.5 font-medium">Agranulocito</td>
                  <td className="p-3.5 font-medium">7 - 12 µm</td>
                  <td className="p-3.5 font-medium">Redondo grande (ocupa casi toda la célula)</td>
                  <td className="p-3.5 font-medium">Respuesta inmune adaptativa, producción de anticuerpos y citotoxicidad.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-rose-700">Monocito</td>
                  <td className="p-3.5 font-extrabold text-slate-900">3% - 8% (5.3%)</td>
                  <td className="p-3.5 font-medium">Agranulocito</td>
                  <td className="p-3.5 font-medium">15 - 20 µm (Más grande)</td>
                  <td className="p-3.5 font-medium">Arriñonado o en escotadura</td>
                  <td className="p-3.5 font-medium">Migra a tejidos para convertirse en Macrófago (SFM). Fagocitosis crónica.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-rose-700">Eosinófilo</td>
                  <td className="p-3.5 font-extrabold text-slate-900">2% - 5%</td>
                  <td className="p-3.5 font-medium">Granulocito</td>
                  <td className="p-3.5 font-medium">12 - 14 µm</td>
                  <td className="p-3.5 font-medium">Bilobulado (en anteojos)</td>
                  <td className="p-3.5 font-medium">Defensa antiparasitaria (MBP, ECP) y degradación de histamina en alergias.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-rose-700">Basófilo</td>
                  <td className="p-3.5 font-extrabold text-slate-900">0.5% - 1%</td>
                  <td className="p-3.5 font-medium">Granulocito</td>
                  <td className="p-3.5 font-medium">10 - 12 µm</td>
                  <td className="p-3.5 font-medium">Lobulado en &quot;S&quot; oculto por gránulos</td>
                  <td className="p-3.5 font-medium">Reacciones de hipersensibilidad inmediata y anafilaxia (histamina, heparina).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTopic === 'nervous' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-base font-bold text-indigo-700 flex items-center gap-2">
              <Brain className="w-5 h-5 text-indigo-600" />
              Matriz Comparativa de Neuronas y Glía
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[11px] font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Criterio</th>
                  <th className="p-3.5">Golgi Tipo I</th>
                  <th className="p-3.5">Golgi Tipo II</th>
                  <th className="p-3.5">SNC (Central)</th>
                  <th className="p-3.5">SNP (Periférico)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-indigo-800">Axón & Función</td>
                  <td className="p-3.5 font-medium">Axón largo de proyección (hasta 1 metro). Ej: Piramidales de la corteza.</td>
                  <td className="p-3.5 font-medium">Axón corto local (ramificado cerca del soma). Interneuronas de asociación.</td>
                  <td className="p-3.5 font-medium">Sustancia Gris (central en médula) y Blanca (profunda).</td>
                  <td className="p-3.5 font-medium">Nervios sensitivos, motores y mixtos con ganglios.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-indigo-800">Célula Mielinizante</td>
                  <td className="p-3.5 font-medium" colSpan={2}>Oligodendrocitos (SNC) / Schwann (SNP)</td>
                  <td className="p-3.5 font-bold text-slate-900">Oligodendrocito (Mieliniza hasta 50 axones)</td>
                  <td className="p-3.5 font-bold text-slate-900">Célula de Schwann (1 axón por segmento)</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-indigo-800">Capas Conjuntivas</td>
                  <td className="p-3.5 font-medium" colSpan={2}>Sin tejido conjuntivo en parénquima</td>
                  <td className="p-3.5 font-bold text-rose-700">AUSENTES (solo meninges)</td>
                  <td className="p-3.5 font-bold text-emerald-700">Endoneuro, Perineuro, Epineuro</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-indigo-800">Regeneración Axonal</td>
                  <td className="p-3.5 font-medium" colSpan={2}>Depende de presencia de tubos de Schwann</td>
                  <td className="p-3.5 font-bold text-rose-700">NULA (Cicatriz Glial por Astrocitos)</td>
                  <td className="p-3.5 font-bold text-emerald-700">POSIBLE (Reacción Axónica, ~1-3 mm/día)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTopic === 'connective' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-base font-bold text-emerald-700 flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              Matriz de Clasificación del Tejido Conectivo Adulto y Especial
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[11px] font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Variedad</th>
                  <th className="p-3.5">Proporción Fibras vs Matriz</th>
                  <th className="p-3.5">Organización Fibrilar</th>
                  <th className="p-3.5">Ubicación Histológica Típica</th>
                  <th className="p-3.5">Función Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-emerald-800">Conectivo Laxo (Areolar)</td>
                  <td className="p-3.5 font-medium">Abundante matriz y células; pocas fibras.</td>
                  <td className="p-3.5 font-medium">Fibras colágenas y elásticas entrelazadas laxamente.</td>
                  <td className="p-3.5 font-medium">Lámina propia de mucosas, bajo epitelios, estroma visceral.</td>
                  <td className="p-3.5 font-medium">Sostén flexible, nutrición por difusión y difusión inmunológica.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-emerald-800">Denso Regular (Modelado)</td>
                  <td className="p-3.5 font-medium">Abundantes fibras colágenas; pocas células.</td>
                  <td className="p-3.5 font-medium">Haces de colágeno apretados en PARALELO perfecto.</td>
                  <td className="p-3.5 font-medium">Tendones, ligamentos, aponeurosis.</td>
                  <td className="p-3.5 font-medium">Resistencia extrema a fuerzas de tracción unidireccional.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-emerald-800">Denso Irregular (No Modelado)</td>
                  <td className="p-3.5 font-medium">Predominio masivo de colágeno gruesa.</td>
                  <td className="p-3.5 font-medium">Redes tridimensionales entretejidas desordenadamente.</td>
                  <td className="p-3.5 font-medium">Dermis reticular de la piel, cápsulas orgánicas, submucosas.</td>
                  <td className="p-3.5 font-medium">Resistencia al estiramiento y tensión en múltiples direcciones.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-emerald-800">Conectivo Mucoso (Gelatina Wharton)</td>
                  <td className="p-3.5 font-medium">Matriz gelatinosa rica en Ácido Hialurónico.</td>
                  <td className="p-3.5 font-medium">Fibras colágenas finas dispersas.</td>
                  <td className="p-3.5 font-medium">Cordón Umbilical fetal.</td>
                  <td className="p-3.5 font-medium">Protección turgente amortiguadora de vasos umbilicales.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
