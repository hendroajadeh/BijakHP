import { RULES, SYMPTOMS, VERDICTS } from '../data/knowledgeBase.js';

/**
 * Clamp nilai ke rentang [0, 1] untuk menjaga validitas Certainty Factor.
 * @param {number} value
 * @returns {number}
 */
function clampCF(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Pure function untuk menjalankan Forward Chaining + Certainty Factor (CF).
 * Rumus:
 *   CF_gejala  = CF_pakar * CF_user
 *   CF_combine = CF_lama + CF_baru * (1 - CF_lama)
 *
 * @param {Record<string, number>} userInputs - Peta { [symptomId]: cfUser (0.0 | 0.4 | 0.7 | 1.0) }
 * @returns {{
 *   isHealthy: boolean,
 *   activeSymptoms: Array<{ id: string, code: string, name: string, clusterId: string, cfUser: number }>,
 *   scores: Array<{ verdict: object, cfTotal: number, percentage: number, ruleCount: number }>,
 *   topResult: { verdict: object, cfTotal: number, percentage: number, ruleCount: number } | null,
 *   trace: Array<{
 *     step: number,
 *     ruleId: string,
 *     symptomId: string,
 *     symptomCode: string,
 *     symptomName: string,
 *     verdictId: string,
 *     verdictCode: string,
 *     verdictTitle: string,
 *     cfPakar: number,
 *     cfUser: number,
 *     cfGejala: number,
 *     cfLama: number,
 *     cfCombine: number,
 *     rationale: string
 *   }>
 * }}
 */
export function runDiagnosis(userInputs = {}) {
  const symptomMap = new Map(SYMPTOMS.map((s) => [s.id, s]));
  const verdictMap = new Map(VERDICTS.map((v) => [v.id, v]));

  // Kumpulkan gejala aktif (CF_user > 0)
  const activeSymptoms = SYMPTOMS.filter((symptom) => {
    const raw = Number(userInputs[symptom.id] ?? 0);
    return Number.isFinite(raw) && raw > 0;
  }).map((symptom) => ({
    ...symptom,
    cfUser: clampCF(Number(userInputs[symptom.id])),
  }));

  // Kondisi 0 gejala: kembalikan status sehat secara graceful tanpa NaN
  if (activeSymptoms.length === 0) {
    return {
      isHealthy: true,
      activeSymptoms: [],
      scores: VERDICTS.map((verdict) => ({
        verdict,
        cfTotal: 0,
        percentage: 0,
        ruleCount: 0,
      })),
      topResult: null,
      trace: [],
    };
  }

  // State CF gabungan berjalan untuk setiap vonis
  const cfAccumulator = new Map(VERDICTS.map((v) => [v.id, 0]));
  const ruleCounter = new Map(VERDICTS.map((v) => [v.id, 0]));
  const trace = [];

  // Forward Chaining: evaluasi setiap aturan di Knowledge Base terhadap fakta aktif
  for (const rule of RULES) {
    const cfUserRaw = Number(userInputs[rule.symptomId] ?? 0);
    const cfUser = clampCF(cfUserRaw);

    if (cfUser <= 0) {
      continue;
    }

    const symptom = symptomMap.get(rule.symptomId);
    const verdict = verdictMap.get(rule.verdictId);
    if (!symptom || !verdict) continue;

    const cfPakar = clampCF(rule.cfPakar);
    const cfGejala = clampCF(cfPakar * cfUser);
    const cfLama = cfAccumulator.get(rule.verdictId) ?? 0;
    const cfCombine = clampCF(cfLama + cfGejala * (1 - cfLama));

    cfAccumulator.set(rule.verdictId, cfCombine);
    ruleCounter.set(rule.verdictId, (ruleCounter.get(rule.verdictId) ?? 0) + 1);

    trace.push({
      step: trace.length + 1,
      ruleId: rule.id,
      symptomId: symptom.id,
      symptomCode: symptom.code,
      symptomName: symptom.name,
      verdictId: verdict.id,
      verdictCode: verdict.code,
      verdictTitle: verdict.title,
      cfPakar,
      cfUser,
      cfGejala,
      cfLama,
      cfCombine,
      rationale: rule.rationale,
    });
  }

  // Susun skor akhir untuk semua vonis, urutkan dari CF tertinggi
  const scores = VERDICTS.map((verdict) => {
    const cfTotal = clampCF(cfAccumulator.get(verdict.id) ?? 0);
    const percentage = Number((cfTotal * 100).toFixed(1));
    return {
      verdict,
      cfTotal,
      percentage,
      ruleCount: ruleCounter.get(verdict.id) ?? 0,
    };
  }).sort((a, b) => b.cfTotal - a.cfTotal);

  return {
    isHealthy: false,
    activeSymptoms,
    scores,
    topResult: scores[0] ?? null,
    trace,
  };
}
