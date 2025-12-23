import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ProgressCircle } from './ProgressCircle';
import { ItemTypeTag } from './ItemTypeTag';
import { ItemType, ChecklistItem, Phase } from '@/hooks/useStudyPlan';

interface PhaseCardProps {
  phase: Phase;
  progress: number;
  isExpanded: boolean;
  onToggle: () => void;
  onToggleItem: (phaseId: number, itemId: string) => void;
  onAddItem: (phaseId: number, title: string) => void;
  onDeleteItem: (phaseId: number, itemId: string) => void;
}

export function PhaseCard({
  phase,
  progress,
  isExpanded,
  onToggle,
  onToggleItem,
  onAddItem,
  onDeleteItem,
}: PhaseCardProps) {
  const [newItemText, setNewItemText] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddItem = () => {
    if (newItemText.trim()) {
      onAddItem(phase.phase, newItemText);
      setNewItemText('');
      setShowAddForm(false);
    }
  };

  // Agrupar itens por tipo
  const itemsByType: Record<ItemType, ChecklistItem[]> = {
    course: [],
    reading: [],
    video: [],
    learning: [],
    project: [],
  };

  phase.checklist.forEach((item) => {
    itemsByType[item.type].push(item);
  });

  const getTypeLabel = (type: ItemType): string => {
    const labels: Record<ItemType, string> = {
      course: 'Cursos',
      reading: 'Leitura',
      video: 'Vídeos',
      learning: 'Aprendizado',
      project: 'Projetos',
    };
    return labels[type];
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden transition-all hover:border-primary/30">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center gap-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex-shrink-0">
          <ProgressCircle progress={progress} size={56} />
        </div>

        <div className="flex-1 text-left min-w-0">
          <h3 className="text-base font-semibold text-foreground">
            Fase {phase.phase}: {phase.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {phase.duration_months} meses • {phase.total_hours}h • {phase.checklist.length} itens
          </p>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{progress}%</p>
          </div>
          {isExpanded ? (
            <ChevronUp size={20} className="text-muted-foreground" />
          ) : (
            <ChevronDown size={20} className="text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="border-t border-border bg-background/40 p-6 space-y-5">
          {/* Itens por tipo */}
          {Object.entries(itemsByType).map(([type, items]) => {
            if (items.length === 0) return null;

            return (
              <div key={type} className="space-y-2">
                <div className="flex items-center gap-2 mb-3">
                  <ItemTypeTag type={type as ItemType} />
                  <span className="text-xs font-medium text-muted-foreground">
                    {getTypeLabel(type as ItemType)} ({items.length})
                  </span>
                </div>

                <div className="space-y-1">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                    >
                      <Checkbox
                        checked={item.completed}
                        onCheckedChange={() => onToggleItem(phase.phase, item.id)}
                        className="mt-0.5 flex-shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium transition-all ${
                            item.completed
                              ? 'line-through text-muted-foreground'
                              : 'text-foreground'
                          }`}
                        >
                          {item.title}
                        </p>

                        {item.provider && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.provider}
                          </p>
                        )}

                        {item.estimated_hours && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.estimated_hours}h
                          </p>
                        )}

                        {item.tech_stack && item.tech_stack.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {item.tech_stack.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                            {item.tech_stack.length > 3 && (
                              <span className="text-xs text-muted-foreground px-2 py-0.5">
                                +{item.tech_stack.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 hover:bg-primary/10 rounded transition-colors"
                            title="Abrir link"
                          >
                            <ExternalLink size={14} className="text-muted-foreground hover:text-primary" />
                          </a>
                        )}

                        {item.id.startsWith('extra-') && (
                          <button
                            onClick={() => onDeleteItem(phase.phase, item.id)}
                            className="p-1.5 hover:bg-destructive/10 rounded transition-colors"
                            title="Remover item"
                          >
                            <Trash2 size={14} className="text-muted-foreground hover:text-destructive" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Add Item Form */}
          <div className="border-t border-border pt-4 mt-4">
            {!showAddForm ? (
              <Button
                onClick={() => setShowAddForm(true)}
                variant="outline"
                className="w-full gap-2 text-sm"
              >
                <Plus size={16} />
                Adicionar Item
              </Button>
            ) : (
              <div className="space-y-2">
                <input
                  type="text"
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  placeholder="Título do novo item..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleAddItem();
                  }}
                  autoFocus
                />

                <div className="flex gap-2">
                  <Button
                    onClick={handleAddItem}
                    className="flex-1 text-sm h-9"
                  >
                    Adicionar
                  </Button>
                  <Button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewItemText('');
                    }}
                    variant="outline"
                    className="flex-1 text-sm h-9"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
