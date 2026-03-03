# Todo React Avançado

Aplicação de lista de tarefas (Todo List) desenvolvida com **React** e **Vite**, utilizando recursos avançados como Hooks, Hooks customizados, Context API e Memoization. O foco do projeto é demonstrar organização, reuso de lógica e performance.

## Funcionalidades

- Adicionar uma nova tarefa.
- Marcar tarefas como concluídas.
- Remover tarefas da lista.
- Filtrar tarefas (Todas, Concluídas, Pendentes).

## Tecnologias Utilizadas

- React 18
- Vite
- JavaScript (ES6+)
- CSS simples para estilo
- Hooks: `useState`, `useEffect`, `useContext`
- Context API para estado global
- Hooks customizados para lógica reutilizável
- Memoization com `useMemo` e `React.memo`

## Estrutura do Projeto

- `/src/components` → Componentes como `TodoList`, `TodoItem`, `TodoForm`, `TodoFilter`.
- `/src/context` → Contexto global para gerenciamento das tarefas.
- `/src/hooks` → Hooks customizados, como para manipulação de localStorage.
- `/src/App.jsx` → Componente principal.
- `/src/main.jsx` → Ponto de entrada da aplicação.

## Como Rodar o Projeto Localmente

1. Clone o repositório:
```bash
git clone https://github.com/SEU_USUARIO/todo-react-avancado.git