import React, { useState } from 'react';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Phase } from '@/hooks/useStudyPlan';

interface ExtraItemsProps {
  phases: Phase[];
  onAddItem: (phaseId: number, title: string) => void;
  onDeleteItem: (phaseId: number, itemId: string) => void;
}

export function ExtraItems({ phases, onAddItem, onDeleteItem }: ExtraItemsProps) {
  const [newItemText, setNewItemText] = useState('');
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(0);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddItem = () => {
    if (newItemText.trim()) {
      onAddItem(selectedPhaseId, newItemText);
      setNewItemText('');
      setShowAddForm(false);
    }
  };

  // Filtrar apenas itens extras (aqueles com id começando com 'extra-')
  const extraItems = phases.flatMap((phase) => ({
    phase,
    items: phase.checklist.filter((item) => item.id.startsWith('extra-')),
  }));

  const totalExtraItems = extraItems.reduce((sum, p) => sum + p.items.length, 0);
  const completedExtraItems = extraItems.reduce(
    (sum, p) => sum + p.items.filter((i) => i.completed).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm font-semibold text-muted-foreground uppercase">
            Total de Itens Extras
          </p>
          <p className="text-3xl font-bold text-primary mt-2">{totalExtraItems}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm font-semibold text-muted-foreground uppercase">
            Itens Concluídos
          </p>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
            {completedExtraItems}
          </p>
        </div>
      </div>

      {/* Add Item Form */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-primary" />
          Adicionar Item Extra
        </h3>

        {!showAddForm ? (
          <Button onClick={() => setShowAddForm(true)} className="w-full gap-2">
            <Plus size={18} />
            Novo Item Extra
          </Button>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Selecione a Fase
              </label>
              <select
                value={selectedPhaseId}
                onChange={(e) => setSelectedPhaseId(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {phases.map((phase) => (
                  <option key={phase.phase} value={phase.phase}>
                    Fase {phase.phase}: {phase.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Título do Item
              </label>
              <input
                type="text"
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                placeholder="Ex: Leitura de artigo sobre..."
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleAddItem();
                }}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddItem} className="flex-1 gap-2">
                <Plus size={16} />
                Adicionar
              </Button>
              <Button
                onClick={() => {
                  setShowAddForm(false);
                  setNewItemText('');
                }}
                variant="outline"
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Extra Items by Phase */}
      <div className="space-y-4">
        {extraItems.map(({ phase, items }) => {
          if (items.length === 0) return null;

          return (
            <div key={phase.phase} className="bg-card border border-border rounded-lg p-6">
              <h4 className="text-base font-semibold text-foreground mb-4">
                Fase {phase.phase}: {phase.name}
              </h4>

              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors group"
                  >
                    <Checkbox checked={item.completed} disabled={true} className="mt-0" />

                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium transition-all ${
                          item.completed
                            ? 'line-through text-muted-foreground'
                            : 'text-foreground'
                        }`}
                      >
                        {item.title}
                      </p>
                    </div>

                    <button
                      onClick={() => onDeleteItem(phase.phase, item.id)}
                      className="p-1 hover:bg-destructive/10 rounded transition-colors opacity-0 group-hover:opacity-100"
                      title="Remover item"
                    >
                      <Trash2 size={16} className="text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {totalExtraItems === 0 && (
          <div className="text-center py-12">
            <Sparkles size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              Nenhum item extra adicionado ainda.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Registre aprendizados adicionais que não estão no plano original.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
