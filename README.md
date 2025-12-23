# Centro de Inteligência e Performance - Plano de 30 Meses

Uma aplicação web interativa para gerenciar e monitorar um plano de estudos de 30 meses com foco em **Ciência de Dados, Machine Learning e Deep Learning**. Funciona como um centro de inteligência e performance para acompanhar seu progresso, registrar itens extras e visualizar estatísticas detalhadas.

## 🎯 Funcionalidades Principais

**Gerenciamento de Fases**
- 8 fases de aprendizado estruturadas (3780 horas totais)
- Cada fase contém semanas com checklist de itens
- Visualização de progresso com gráficos circulares (donut charts)
- Expansão/colapso de fases para melhor organização

**Acompanhamento de Progresso**
- Checklist interativo para marcar itens concluídos
- Cálculo automático de progresso por fase e geral
- Persistência de dados no localStorage (sem necessidade de backend)
- Adição e remoção de itens customizados

**Itens Extras**
- Registre aprendizados adicionais não previstos no plano
- Acompanhe tarefas extras com data de adição
- Marque como concluído para rastrear progresso

**Estatísticas e Performance**
- Dashboard com gráficos interativos (Recharts)
- Visualização de progresso por fase (gráfico de barras)
- Taxa de conclusão geral (gráfico de pizza)
- Estatísticas rápidas (fases completas, em progresso, não iniciadas)

**Design Responsivo**
- Interface moderna com design minimalista
- Sidebar colapsável para mobile
- Paleta de cores profissional (azul-índigo + neutros)
- Tipografia elegante (Playfair Display + Inter + JetBrains Mono)

## 📋 Estrutura do Plano

### Fase 0: Fundamentos Programação (3 meses, 378h)
Python fluente, Git, Linux e terminal

### Fase 1: Python & Engenharia de Dados (3 meses, 378h)
NumPy, Pandas, SQL, Databases, Data Pipeline

### Fase 2: Math & Statistics for ML (2 meses, 252h)
Linear Algebra, Calculus, Probability, Statistics

### Fase 3: Machine Learning Clássico (4 meses, 504h)
Scikit-learn, Kaggle Competitions, Feature Engineering

### Fase 4: Deep Learning & PyTorch (4 meses, 504h)
Neural Networks, CNN, RNN, Computer Vision

### Fase 5: NLP & LLMs (5 meses, 630h)
Processamento de linguagem natural, Transformers

### Fase 6: MLOps & Production (4 meses, 504h)
Deploy, Monitoring, CI/CD, Cloud

### Fase 7: Especialização Avançada (5 meses, 630h)
Aprofundamento em áreas específicas

## 🚀 Como Usar

### Instalação Local

```bash
# Clone ou baixe o projeto
cd study-plan-center

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse `http://localhost:3000` no seu navegador.

### Usando a Aplicação

1. **Visualizar Fases**: Clique em "Fases de Aprendizado" na sidebar para ver todas as fases
2. **Expandir Fase**: Clique em qualquer fase para expandir e ver os itens
3. **Marcar Itens**: Use o checkbox para marcar itens como concluídos
4. **Adicionar Itens**: Clique em "Adicionar Item" para registrar tarefas customizadas
5. **Ver Estatísticas**: Clique em "Estatísticas" para visualizar gráficos de performance
6. **Registrar Extras**: Clique em "Itens Extras" para adicionar aprendizados adicionais

## 🛠️ Tecnologias

- **React 19** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Recharts** - Gráficos interativos
- **Lucide React** - Ícones
- **Wouter** - Roteamento
- **shadcn/ui** - Componentes UI

## 📦 Deploy na Vercel

### Opção 1: Deploy Automático (Recomendado)

1. **Faça push do projeto para GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/seu-usuario/study-plan-center.git
   git push -u origin main
   ```

2. **Conecte à Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Selecione seu repositório GitHub
   - Clique em "Deploy"

### Opção 2: Deploy via CLI

```bash
# Instale o CLI da Vercel
npm install -g vercel

# Faça deploy
vercel
```

### Opção 3: Deploy Manual

1. **Build do projeto**
   ```bash
   pnpm build
   ```

2. **Upload para Vercel**
   - Acesse [vercel.com/import](https://vercel.com/import)
   - Selecione "Other"
   - Faça upload da pasta `dist`

## 💾 Dados e Persistência

Todos os dados são salvos automaticamente no **localStorage** do navegador:
- Checklist de cada fase
- Progresso de conclusão
- Itens extras adicionados

Para exportar seus dados:
1. Abra o DevTools (F12)
2. Vá para Application > Local Storage
3. Procure por `study-plan-state`
4. Copie o JSON

Para importar dados em outro navegador:
1. Abra o DevTools
2. Vá para Console
3. Cole: `localStorage.setItem('study-plan-state', '{seu-json-aqui}')`

## 🎨 Customização

### Alterar Paleta de Cores

Edite `/client/src/index.css`:

```css
:root {
  --primary: oklch(0.623 0.214 259.815); /* Azul-índigo */
  --success: oklch(0.7 0.2 142); /* Verde */
  --warning: oklch(0.8 0.15 70); /* Laranja */
  --error: oklch(0.6 0.2 25); /* Vermelho */
}
```

### Adicionar Novas Fases

Edite `/client/public/study-plan.json` e adicione novas fases ao array `phases`.

### Modificar Tipografia

Edite `/client/index.html` para alterar as fontes do Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=SuaFonte:wght@400;700&display=swap" rel="stylesheet" />
```

## 📊 Estrutura de Arquivos

```
study-plan-center/
├── client/
│   ├── public/
│   │   ├── study-plan.json          # Dados do plano de estudos
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── PhaseCard.tsx        # Card de fase
│   │   │   ├── ProgressCircle.tsx   # Gráfico de progresso circular
│   │   │   ├── ExtraItems.tsx       # Gerenciador de itens extras
│   │   │   └── PerformanceStats.tsx # Dashboard de estatísticas
│   │   ├── hooks/
│   │   │   └── useStudyPlan.ts      # Hook de gerenciamento de estado
│   │   ├── pages/
│   │   │   └── Home.tsx             # Página principal
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css                # Estilos globais
│   └── package.json
├── vercel.json                       # Configuração Vercel
├── README.md
└── package.json
```

## 🔧 Desenvolvimento

### Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview do build
pnpm preview

# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format
```

## 📝 Notas Importantes

- **Sem Backend**: Esta é uma aplicação estática que funciona totalmente no frontend
- **Dados Locais**: Todos os dados são salvos no localStorage do navegador
- **Responsivo**: Funciona em desktop, tablet e mobile
- **Offline**: Funciona completamente offline após o primeiro carregamento

## 🐛 Troubleshooting

**Dados não aparecem após reload?**
- Verifique se o localStorage está habilitado no navegador
- Limpe o cache e tente novamente

**Gráficos não aparecem?**
- Certifique-se de que o Recharts foi instalado corretamente
- Execute `pnpm install` novamente

**Deploy na Vercel falha?**
- Verifique se o `package.json` está na raiz do projeto
- Confirme que o comando build está correto em `vercel.json`

## 📄 Licença

MIT

## 🤝 Contribuições

Sinta-se livre para fazer fork, modificar e usar conforme necessário!

---

**Desenvolvido com ❤️ para ajudar você a alcançar seus objetivos de aprendizado em 30 meses.**
