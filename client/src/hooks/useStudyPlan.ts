import { useState, useEffect, useCallback } from 'react';

export type ItemType = 'course' | 'reading' | 'video' | 'learning' | 'project';

export interface ChecklistItem {
  id: string;
  title: string;
  type: ItemType;
  completed: boolean;
  provider?: string;
  url?: string;
  estimated_hours?: number;
  description?: string;
  tech_stack?: string[];
  deliverables?: string[];
  category?: string;
  required?: boolean;
}

export interface Week {
  week: string;
  title: string;
  items: ChecklistItem[];
}

export interface Phase {
  phase: number;
  name: string;
  duration_months: number;
  total_hours: number;
  weeks: Week[];
  checklist: ChecklistItem[];
}

export interface StudyPlanState {
  phases: Phase[];
}

export const useStudyPlan = () => {
  const [state, setState] = useState<StudyPlanState>({ phases: [] });
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar dados do localStorage ou do JSON
  useEffect(() => {
    const loadStudyPlan = async () => {
      try {
        const savedState = localStorage.getItem('studyPlanState');
        
        if (savedState) {
          // Se houver dados salvos, usar esses
          setState(JSON.parse(savedState));
          setIsLoaded(true);
        } else {
          // Caso contrário, carregar do JSON
          const response = await fetch('/study-plan.json');
          const data = await response.json();

          // Processar os dados do JSON
          const phases: Phase[] = data.roadmap.phases.map((phaseData: any) => {
            // Flatten todos os itens de todas as semanas
            const allItems: ChecklistItem[] = [];
            phaseData.weeks.forEach((week: any) => {
              week.items.forEach((item: any) => {
                allItems.push({
                  id: item.id,
                  title: item.title || item.name,
                  type: mapItemType(item.type),
                  completed: false,
                  provider: item.provider,
                  url: item.url,
                  estimated_hours: item.estimated_hours,
                  description: item.description,
                  tech_stack: item.tech_stack,
                  deliverables: item.deliverables,
                  category: item.category,
                  required: item.required ?? false,
                });
              });
            });

            return {
              phase: phaseData.phase,
              name: phaseData.name,
              duration_months: phaseData.duration_months,
              total_hours: phaseData.total_hours,
              weeks: phaseData.weeks,
              checklist: allItems,
            };
          });

          setState({ phases });
          setIsLoaded(true);
        }
      } catch (error) {
        console.error('Erro ao carregar plano de estudos:', error);
        setIsLoaded(true);
      }
    };

    loadStudyPlan();
  }, []);

  // Salvar no localStorage sempre que o estado mudar
  useEffect(() => {
    if (isLoaded && state.phases.length > 0) {
      localStorage.setItem('studyPlanState', JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const mapItemType = (type: string): ItemType => {
    const typeMap: Record<string, ItemType> = {
      course: 'course',
      reading: 'reading',
      video: 'video',
      learning: 'learning',
      project: 'project',
    };
    return typeMap[type] || 'learning';
  };

  const toggleChecklistItem = useCallback((phaseId: number, itemId: string) => {
    setState((prevState) => {
      const updatedPhases = prevState.phases.map((phase) => {
        if (phase.phase === phaseId) {
          return {
            ...phase,
            checklist: phase.checklist.map((item) => {
              if (item.id === itemId) {
                return { ...item, completed: !item.completed };
              }
              return item;
            }),
          };
        }
        return phase;
      });

      return { phases: updatedPhases };
    });
  }, []);

  const addChecklistItem = useCallback(
    (
      phaseId: number,
      title: string,
      type: ItemType = 'learning',
      category?: string
    ) => {
      const newItem: ChecklistItem = {
        id: `extra-${Date.now()}`,
        title,
        type,
        completed: false,
        category,
      };

      setState((prevState) => {
        const updatedPhases = prevState.phases.map((phase) => {
          if (phase.phase === phaseId) {
            return {
              ...phase,
              checklist: [...phase.checklist, newItem],
            };
          }
          return phase;
        });

        return { phases: updatedPhases };
      });
    },
    []
  );

  const deleteChecklistItem = useCallback((phaseId: number, itemId: string) => {
    setState((prevState) => {
      const updatedPhases = prevState.phases.map((phase) => {
        if (phase.phase === phaseId) {
          return {
            ...phase,
            checklist: phase.checklist.filter((i) => i.id !== itemId),
          };
        }
        return phase;
      });

      return { phases: updatedPhases };
    });
  }, []);

  const getPhaseProgress = useCallback((phaseId: number) => {
    const phase = state.phases.find((p) => p.phase === phaseId);
    if (!phase || phase.checklist.length === 0) return 0;

    const completed = phase.checklist.filter((item) => item.completed).length;
    return Math.round((completed / phase.checklist.length) * 100);
  }, [state.phases]);

  const getOverallProgress = useCallback(() => {
    const totalItems = state.phases.reduce(
      (sum, phase) => sum + phase.checklist.length,
      0
    );
    const completedItems = state.phases.reduce(
      (sum, phase) =>
        sum + phase.checklist.filter((item) => item.completed).length,
      0
    );

    return totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
  }, [state.phases]);

  const getCompletedPhasesCount = useCallback(() => {
    return state.phases.filter((phase) => {
      const completed = phase.checklist.filter((item) => item.completed).length;
      return phase.checklist.length > 0 && completed === phase.checklist.length;
    }).length;
  }, [state.phases]);

  const getItemsByType = useCallback((phaseId: number, type: ItemType) => {
    const phase = state.phases.find((p) => p.phase === phaseId);
    if (!phase) return [];
    return phase.checklist.filter((item) => item.type === type);
  }, [state.phases]);

  return {
    state,
    isLoaded,
    toggleChecklistItem,
    addChecklistItem,
    deleteChecklistItem,
    getPhaseProgress,
    getOverallProgress,
    getCompletedPhasesCount,
    getItemsByType,
  };
};
