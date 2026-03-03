Todo List Avançado com React
Sobre o projeto

Esta aplicação foi desenvolvida com React com o objetivo de praticar gerenciamento de estado global, organização de componentes e otimização de performance.

A aplicação permite criar, remover, concluir e filtrar tarefas, mantendo os dados salvos no navegador por meio do LocalStorage.

Funcionalidades
- Adicionar novas tarefas
- Remover tarefas
- Marcar como concluída
- Filtrar por: todas, concluídas ou pendentes
- Persistência automática no navegador

Conceitos aplicados
- Context API para estado global
- Hook customizado (useLocalStorage)
- useMemo para otimização de cálculos
- useCallback para evitar recriação desnecessária de funções
- React.memo para evitar re-renderizações desnecessárias

Como executar
  npm install
  npm run dev

A aplicação será iniciada em:

  http://localhost:5173
