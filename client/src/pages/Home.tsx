import { useState } from 'react';
import { Menu, X, BookMarked, BarChart3, Sparkles } from 'lucide-react';
import { useStudyPlan } from '@/hooks/useStudyPlan';
import { PhaseCard } from '@/components/PhaseCard';
import { ExtraItems } from '@/components/ExtraItems';
import { PerformanceStats } from '@/components/PerformanceStats';

export default function Home() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'phases' | 'stats' | 'extras'>('phases');

  const {
    state,
    toggleChecklistItem,
    addChecklistItem,
    deleteChecklistItem,
    getPhaseProgress,
    getOverallProgress,
    getCompletedPhasesCount,
  } = useStudyPlan();

  const togglePhase = (phaseId: number) => {
    setExpandedPhase(expandedPhase === phaseId ? null : phaseId);
  };

  const handleToggleItem = (phaseId: number, itemId: string) => {
    toggleChecklistItem(phaseId, itemId);
  };

  const handleAddExtraItem = (phaseId: number, title: string) => {
    addChecklistItem(phaseId, title, 'learning');
  };

  const handleDeleteItem = (phaseId: number, itemId: string) => {
    deleteChecklistItem(phaseId, itemId);
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-card border-r border-border transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-border">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-foreground">Centro de</h1>
            <h1 className="text-2xl font-bold text-primary">Inteligência</h1>
          </div>
          <p className="text-xs text-muted-foreground mt-3 font-medium">Plano de 30 Meses</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('phases')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
              activeTab === 'phases'
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <BookMarked size={18} />
            <span>Fases</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
              activeTab === 'stats'
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <BarChart3 size={18} />
            <span>Estatísticas</span>
          </button>

          <button
            onClick={() => setActiveTab('extras')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
              activeTab === 'extras'
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <Sparkles size={18} />
            <span>Extras</span>
          </button>
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <div className="bg-primary/5 border border-primary/10 rounded-lg p-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Concluídos
            </p>
            <p className="text-xl font-bold text-primary mt-2">
              {state.phases.reduce(
                (sum, phase) =>
                  sum + phase.checklist.filter((i) => i.completed).length,
                0
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              de {state.phases.reduce((sum, phase) => sum + phase.checklist.length, 0)}
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
            <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide">
              Fases
            </p>
            <p className="text-xl font-bold text-green-700 dark:text-green-400 mt-2">
              {getCompletedPhasesCount()}/{state.phases.length}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {activeTab === 'phases' && 'Fases de Aprendizado'}
                {activeTab === 'stats' && 'Estatísticas'}
                {activeTab === 'extras' && 'Itens Extras'}
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                {activeTab === 'phases' &&
                  'Acompanhe seu progresso em cada fase'}
                {activeTab === 'stats' &&
                  'Visualize seu desempenho'}
                {activeTab === 'extras' &&
                  'Registre aprendizados adicionais'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase font-semibold">Progresso</p>
              <p className="text-3xl font-bold text-primary mt-1">{getOverallProgress()}%</p>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {activeTab === 'phases' && (
            <div className="p-6 space-y-3 max-w-6xl">
              {state.phases.map((phase) => (
                <PhaseCard
                  key={phase.phase}
                  phase={phase}
                  isExpanded={expandedPhase === phase.phase}
                  onToggle={() => togglePhase(phase.phase)}
                  onToggleItem={handleToggleItem}
                  onAddItem={handleAddExtraItem}
                  onDeleteItem={handleDeleteItem}
                  progress={getPhaseProgress(phase.phase)}
                />
              ))}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="p-6 max-w-6xl">
              <PerformanceStats phases={state.phases} />
            </div>
          )}

          {activeTab === 'extras' && (
            <div className="p-6 max-w-6xl">
              <ExtraItems
                phases={state.phases}
                onAddItem={handleAddExtraItem}
                onDeleteItem={handleDeleteItem}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
