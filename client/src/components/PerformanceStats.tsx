import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { Phase } from '@/hooks/useStudyPlan';

interface PerformanceStatsProps {
  phases: Phase[];
}

export function PerformanceStats({ phases }: PerformanceStatsProps) {
  // Calcular dados
  const totalItems = phases.reduce((sum, phase) => sum + phase.checklist.length, 0);
  const completedItems = phases.reduce(
    (sum, phase) => sum + phase.checklist.filter((i) => i.completed).length,
    0
  );
  const overallProgress = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  // Dados para gráfico de barras
  const chartData = phases.map((phase) => {
    const phaseCompleted = phase.checklist.filter((i) => i.completed).length;
    const phaseProgress = phase.checklist.length === 0 ? 0 : Math.round((phaseCompleted / phase.checklist.length) * 100);
    return {
      name: `F${phase.phase}`,
      progress: phaseProgress,
      completed: phaseCompleted,
      total: phase.checklist.length,
    };
  });

  // Dados para gráfico de pizza
  const pieData = [
    { name: 'Concluído', value: completedItems },
    { name: 'Pendente', value: totalItems - completedItems },
  ];

  const COLORS = ['#3b82f6', '#e5e7eb'];

  return (
    <div className="space-y-6">
      {/* Overall Progress Card */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Progresso Geral
            </p>
            <p className="text-4xl font-bold text-primary mt-3">{overallProgress}%</p>
            <p className="text-sm text-muted-foreground mt-2">
              {completedItems} de {totalItems} itens concluídos
            </p>
          </div>
          <div className="text-right">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{overallProgress}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Progress by Phase */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            Progresso por Fase
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="progress" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Completion Status */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">
            Status de Conclusão
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Phase Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-base font-semibold text-foreground mb-4">
          Detalhes por Fase
        </h3>
        <div className="space-y-3">
          {phases.map((phase) => {
            const phaseCompleted = phase.checklist.filter((i) => i.completed).length;
            const phaseProgress = phase.checklist.length === 0 ? 0 : Math.round((phaseCompleted / phase.checklist.length) * 100);

            return (
              <div key={phase.phase} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    Fase {phase.phase}: {phase.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {phaseCompleted} de {phase.checklist.length} itens
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${phaseProgress}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-primary w-12 text-right">
                    {phaseProgress}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Total de Itens
          </p>
          <p className="text-3xl font-bold text-foreground mt-2">{totalItems}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Itens Concluídos
          </p>
          <p className="text-3xl font-bold text-primary mt-2">{completedItems}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Itens Pendentes
          </p>
          <p className="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-2">
            {totalItems - completedItems}
          </p>
        </div>
      </div>
    </div>
  );
}
