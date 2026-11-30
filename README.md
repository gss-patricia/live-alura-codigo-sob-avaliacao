# Seu código sob avaliação: o que um tech lead observa ao contratar

Repositório para a live da Alura sobre avaliação de código em processos seletivos.

## Sobre a live

Nesta sessão, analisamos ao vivo duas entregas para o mesmo desafio take-home de 2 horas.
O objetivo é mostrar o que um tech lead observa além do "funciona": organização, clareza,
funcionamento, testes, documentação, acessibilidade, decisões técnicas, fundamentos de
complexidade e performance, uso de IA e setup do harness.

## O desafio

Veja o enunciado completo em [ENUNCIADO.md](./ENUNCIADO.md).

## As candidatas

| Pasta | Descrição |
|-------|-----------|
| `candidata-a/` | Primeira entrega |
| `candidata-b/` | Segunda entrega |

> **Enquete:** Antes da análise, o público vota em qual candidata contrataria.
> Os nomes das pastas são neutros de propósito para não influenciar o voto.

## Como rodar

Cada aplicação é independente. Entre na pasta e rode:

```bash
npm install
npm run dev
```

Para gerar um volume grande de despesas (demonstração de performance):

```bash
SEED_SIZE=100000 npm run dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).
