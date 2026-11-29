import React, { useMemo, useState } from 'react';
import DiagnosisWizard from './components/DiagnosisWizard.jsx';
import HeroBlueprint from './components/HeroBlueprint.jsx';
import InspectionSheet from './components/InspectionSheet.jsx';
import Navbar from './components/Navbar.jsx';
import ResultView from './components/ResultView.jsx';
import RuleBook from './components/RuleBook.jsx';
import TelemetryRibbon from './components/TelemetryRibbon.jsx';
import { SYMPTOMS } from './data/knowledgeBase.js';
import { runDiagnosis } from './engine/inferenceEngine.js';

function createInitialInputs() {
  return Object.fromEntries(SYMPTOMS.map((s) => [s.id, 0]));
}

export default function App() {
  const [activeTab, setActiveTab] = useState('inspeksi'); // 'inspeksi' | 'konsultasi' | 'aturan'
  const [showResult, setShowResult] = useState(false);
  const [userInputs, setUserInputs] = useState(createInitialInputs);

  const diagnosis = useMemo(() => runDiagnosis(userInputs), [userInputs]);

  const handleUpdateInput = (symptomId, value) => {
    setUserInputs((prev) => ({
      ...prev,
      [symptomId]: value,
    }));
  };

  const handleReset = () => {
    setUserInputs(createInitialInputs());
  };

  const handleResetAll = () => {
    setUserInputs(createInitialInputs());
    setShowResult(false);
    setActiveTab('inspeksi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToInspection = () => {
    setActiveTab('inspeksi');
    setShowResult(false);
    requestAnimationFrame(() => {
      const el = document.getElementById('cek');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleAnalyze = () => {
    setShowResult(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F223D] text-white">
      <Navbar activeTab={activeTab} onNavigate={handleNavigate} />

      <main className="flex-1">
        {showResult ? (
          <ResultView
            diagnosis={diagnosis}
            onBackToEdit={() => {
              setShowResult(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetAll={handleResetAll}
          />
        ) : activeTab === 'aturan' ? (
          <RuleBook onGoToInspection={handleScrollToInspection} />
        ) : activeTab === 'konsultasi' ? (
          <>
            <TelemetryRibbon />
            <DiagnosisWizard
              userInputs={userInputs}
              onUpdateInput={handleUpdateInput}
              onReset={handleReset}
              onAnalyze={handleAnalyze}
            />
          </>
        ) : (
          <>
            <HeroBlueprint
              onStartInspection={handleScrollToInspection}
              onOpenRuleBook={() => handleNavigate('aturan')}
              onStartWizard={() => handleNavigate('konsultasi')}
            />
            <TelemetryRibbon />
            <InspectionSheet
              userInputs={userInputs}
              onUpdateInput={handleUpdateInput}
              onReset={handleReset}
              onAnalyze={handleAnalyze}
            />
          </>
        )}
      </main>

      <footer className="no-print border-t border-white/20 bg-[#081324]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
            BIJAK/HP — SISTEM PAKAR FORWARD CHAINING + CERTAINTY FACTOR
          </span>
          <span className="font-mono-tech text-[11px] text-[#CBD5E1]">
            PRINSIP ANTI-MUBAZIR · VALUE FOR MONEY
          </span>
        </div>
      </footer>
    </div>
  );
}
