# AGENTS.md — Instruções para agentes de código

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS para estilos
- Zod para validação de entrada na API
- Vitest + Testing Library para testes

## Convenções obrigatórias

- **Dinheiro SEMPRE em centavos (inteiros)**. Use as funções em `src/lib/money.ts`.
  - Nunca armazene nem some valores em float.
  - Exemplo: R$ 10,50 → armazene como `1050`, exiba com `fromCents(1050)`.

- **Acessibilidade é obrigatória**:
  - Todo `<input>` precisa de um `<label>` associado (atributo `htmlFor` / `id`).
  - Use elementos semânticos: `<button>` em vez de `<div onClick>`.
  - Garanta foco visível (não use `outline: none` sem substituto).
  - Mensagens de erro devem estar associadas ao campo com `aria-describedby`.

- Não adicione camadas de abstração sem necessidade.
  - Um CRUD simples não precisa de repository pattern nem factory.

## Estrutura

```
src/
  app/           # Next.js App Router (pages + API routes)
  components/    # Componentes React
  lib/
    types.ts     # Tipos compartilhados
    data.ts      # Store em memória
    money.ts     # Helpers de formatação e cálculo de dinheiro
```

## Antes de concluir qualquer tarefa

Execute:

```bash
npm run check
```

Este script roda lint (incluindo jsx-a11y), typecheck e testes.
**Todos precisam passar antes de considerar a tarefa concluída.**
