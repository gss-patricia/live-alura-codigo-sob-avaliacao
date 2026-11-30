export function toCents(reais: number): number {
  return Math.round(reais * 100);
}

export function fromCents(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);
}

export function sumCents(values: number[]): number {
  return values.reduce((sum, v) => sum + v, 0);
}
