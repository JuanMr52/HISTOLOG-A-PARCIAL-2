import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini Client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Tutor Endpoint for Cytology and Histology
  app.post('/api/tutor', async (req, res) => {
    try {
      const { prompt, topic, history } = req.body;

      if (!prompt || typeof prompt !== 'string') {
        res.status(400).json({ error: 'Se requiere una pregunta válida.' });
        return;
      }

      const systemInstruction = `Eres un Profesor de Histología y Citología de nivel universitario altamente pedagógico y didáctico, especializado en la carrera de Tecnología Médica.
Tu misión es ayudar al estudiante a comprender y memorizar conceptos histológicos complejos para exámenes parciales y finales.

Áreas de Especialidad:
1. TEJIDO CONECTIVO: Fibroblastos/fibrocitos, células fijas vs móviles, macrófagos y SFM (Kupffer, Polvo, Langerhans, Osteoclastos), mastocitos (histamina/heparina), fibras colágenas (glicina 33.5%, prolina, hidroxiprolina), elásticas (elastina + fibrilina), reticulares (colágeno III, argirófilas), matriz fundamental (GAGs, ácido hialurónico, proteoglicanos, laminina/fibronectina), tejido laxo, denso regular/irregular, mucoso (gelatina de Wharton).
2. TEJIDO NERVIOSO: Proporción 1:10 neuronas-glía, neuronas (postmitóticas, 14 billones), clasificación (homópodas/heterópodas, uni/bi/multipolar, piramidal/piriforme/estrellada, Golgi I/II, sensitiva/motora/interneurona), soma (eucromático, Nissl), dendritas (anisodiamétricas, espinas), axón (isodiamétrico, cono axónico, sin Nissl), sinapsis química/eléctrica, neurotransmisores (ACh, catecolaminas, serotonina), SNC (sustancia gris/blanca, cicatriz glial, neurogénesis en ZSV y ZSG), SNP (endoneuro, perineuro, epineuro, reacción axónica).
3. TEJIDO SANGUÍNEO: Elementos celulares (99% eritrocitos, <1% leucocitos/plaquetas), hematocrito (hombres 47%, mujeres 41%), plasma (90% agua, 54% albúmina, 38% globinas, 7% fibrinógeno), eritrocitos (7.5-7.8 µm, bicóncavos, anucleados, 95% Hb, hemólisis/crenación), leucocitos granulares (neutrófilos 60-70%, eosinófilos 2-5%, basófilos 0.5%) y agranulares (linfocitos 20-35% B/T, monocitos 5.3%), hematopoyesis (saco vitelino -> hígado/bazo -> médula ósea roja).

Instrucciones de Respuesta:
- Responde en ESPAÑOL impecable, claro, motivador y estructurado con viñetas.
- Incluye mnemotecnias, analogías sencillas y tips de examen cuando sea apropiado.
- Resalta en negrita los términos técnicos y parámetros numéricos clave para memorización rápida.
- Mantén un tono académico pero accesible y empático.`;

      let fullPrompt = prompt;
      if (topic) {
        fullPrompt = `[Tema actual de estudio: ${topic}]\nPregunta del alumno de Tecnología Médica: ${prompt}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: fullPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'No se pudo generar respuesta en este momento.';
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Error in /api/tutor:', error);
      res.status(500).json({
        error: 'Ocurrió un error al procesar la consulta pedagógica con IA.',
        details: error?.message || String(error),
      });
    }
  });

  // Vite development middleware or production static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
