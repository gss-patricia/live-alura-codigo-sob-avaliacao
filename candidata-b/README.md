# Controle de Despesas

Aplicação de controle de despesas construída para o desafio técnico da Alura.
Tempo investido: aproximadamente 2 horas.

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Para gerar um volume grande de dados (demonstração de performance):

```bash
SEED_SIZE=100000 npm run dev
```

Para rodar os testes:

```bash
npm run check   # lint + typecheck + testes
npm run test    # só testes
```

---

## Decisões e trade-offs

### Por que Tailwind CSS?

Escolhi Tailwind para manter consistência visual sem criar um sistema de design do zero
dentro do timebox. Ele também facilita acessibilidade ao expor tokens semânticos (como
`focus:ring`) que incentivam práticas corretas.

Numa equipe maior, avaliaria se já existe um design system estabelecido e usaria isso.

### Por que dados em memória?

A API usa um array em memória porque o desafio pede explicitamente "sem banco externo".
Isso é suficiente para demonstrar a lógica e os contratos da API.

### Por que dinheiro em centavos?

Valores monetários são armazenados como inteiros (centavos) para evitar erros de
arredondamento de ponto flutuante. Por exemplo, `0.1 + 0.2` em float dá
`0.30000000000000004` — em produção isso se torna inconsistência nos totais.

```typescript
// ❌ problemático
const total = expenses.reduce((sum, e) => sum + e.value, 0); // float

// ✅ correto
const total = expenses.reduce((sum, e) => sum + e.valueInCents, 0); // inteiros
```

As funções `toCents` e `fromCents` em `src/lib/money.ts` centralizam essa lógica.

### Por que Zod na validação da API?

Sem validação, a API aceita qualquer corpo — valor negativo, string no lugar de número,
campos faltando. O Zod valida na entrada e devolve mensagens de erro claras.

---

## Limitações conhecidas e o que faria com mais tempo

| Limitação | Por quê está assim | O que faria |
|-----------|-------------------|-------------|
| Sem paginação | Fora do timebox | Cursor-based pagination na API + virtualização no frontend |
| Dados em memória | Requisito do desafio | Banco gerenciado (Postgres/Supabase) com migrations |
| Sem autenticação | Fora do timebox | NextAuth ou Clerk, com multi-tenant por usuário |
| Sem edição/exclusão de despesas | Priorizei o fluxo principal | Ações inline na lista |

---

## Como usei IA

**Workflow:** escrevi uma spec curta antes de começar (tipos, rotas, componentes, regras
de negócio) e usei um agente de código para a implementação inicial. Revisei cada arquivo
gerado antes de aceitar.

**O que a IA acertou:** estrutura de tipos, validação com Zod, componentes básicos.

**O que a IA errou e eu corrigi:**

A IA inicialmente armazenou os valores como `number` (float) e os somou diretamente.
Corrigi para centavos inteiros e adicionei os helpers em `money.ts`. Também corrigi
o componente de lista que usava `categories.find()` dentro do `.map()` — a IA não
percebeu o problema de complexidade O(n·m) com volumes grandes. Substituí por um
`Map` construído antes de renderizar.

---

## Onde faria o deploy

**Protótipo/MVP:** Vercel + dados em memória — zero infra, deploy em segundos.

**Produto real:**
- Banco gerenciado (Supabase, PlanetScale ou RDS) para persistência
- Autenticação via NextAuth ou Clerk
- Variáveis de ambiente no painel da Vercel, nunca no código
- Observabilidade: Sentry para erros, Vercel Analytics para Web Vitals
- Preview deployments por PR para review de UI antes do merge
