# Desafio Técnico: Controle de Despesas

**Tempo sugerido:** até 2 horas  
**Stack:** Next.js (App Router) + TypeScript

---

## Contexto

Você foi convidada(o) para uma entrevista técnica. Envie uma aplicação web de controle de despesas
construída com Next.js e TypeScript. Avaliamos não só o que funciona, mas como você pensa e decide.

## O que construir

Uma aplicação web que permita:

1. **Listar despesas** com descrição, valor, categoria e data
2. **Adicionar uma despesa** via formulário
3. **Filtrar despesas por categoria**
4. **Exibir o total gasto por categoria**

## Requisitos técnicos

- Next.js com App Router
- TypeScript
- API própria com as seguintes rotas:
  - `GET /api/expenses` — lista despesas (aceita `?category=id` para filtrar)
  - `POST /api/expenses` — cria uma despesa
  - `GET /api/categories` — lista categorias disponíveis
- Os dados podem ficar em memória ou num arquivo JSON (sem banco externo)
- Inclua um script de seed para gerar dados de teste:
  - Padrão: `npm run dev` gera um volume pequeno
  - Volume grande: `SEED_SIZE=100000 npm run dev`

## O que avaliamos

- **Organização:** estrutura de pastas e separação de responsabilidades
- **Clareza:** nomes, tipos, lógica compreensível
- **Funcionamento:** a aplicação abre e as funcionalidades funcionam
- **Testes:** o que você escolheu testar e por quê
- **Documentação:** README com suas decisões e trade-offs

## README esperado

Inclua no README:

- Como rodar a aplicação
- Suas decisões e trade-offs
- Limitações conhecidas e o que faria com mais tempo
- Se usou IA: como usou, o que revisou, algum exemplo de ajuste que fez

## Entrega

Repositório no GitHub (pode ser privado, adicione o usuário fornecido como colaborador).

---

*Dúvidas? Responda este e-mail. Boa sorte!*
