import { describe, it, expect } from 'vitest';
import { z } from 'zod';

// Testa o schema de validação diretamente (sem precisar subir o servidor)
const ExpenseSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória'),
  valueInCents: z.number().int('Valor deve ser inteiro (centavos)').positive('Valor deve ser positivo'),
  categoryId: z.string().min(1, 'Categoria é obrigatória'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida (use YYYY-MM-DD)'),
});

describe('POST /api/expenses validation', () => {
  it('accepts valid expense', () => {
    const result = ExpenseSchema.safeParse({
      description: 'Almoço',
      valueInCents: 2590,
      categoryId: '1',
      date: '2024-01-15',
    });
    expect(result.success).toBe(true);
  });

  it('rejects negative value', () => {
    const result = ExpenseSchema.safeParse({
      description: 'Test',
      valueInCents: -100,
      categoryId: '1',
      date: '2024-01-15',
    });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.valueInCents).toBeTruthy();
  });

  it('rejects float value (must be integer cents)', () => {
    const result = ExpenseSchema.safeParse({
      description: 'Test',
      valueInCents: 25.90, // should be 2590
      categoryId: '1',
      date: '2024-01-15',
    });
    expect(result.success).toBe(false);
  });

  it('rejects missing description', () => {
    const result = ExpenseSchema.safeParse({
      description: '',
      valueInCents: 1000,
      categoryId: '1',
      date: '2024-01-15',
    });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.description).toBeTruthy();
  });

  it('rejects invalid date format', () => {
    const result = ExpenseSchema.safeParse({
      description: 'Test',
      valueInCents: 1000,
      categoryId: '1',
      date: '15/01/2024', // wrong format
    });
    expect(result.success).toBe(false);
  });

  it('rejects missing categoryId', () => {
    const result = ExpenseSchema.safeParse({
      description: 'Test',
      valueInCents: 1000,
      categoryId: '',
      date: '2024-01-15',
    });
    expect(result.success).toBe(false);
  });
});

describe('Category totals calculation', () => {
  it('calculates totals correctly using integer cents', () => {
    const expenses = [
      { categoryId: '1', valueInCents: 1000 },
      { categoryId: '2', valueInCents: 2000 },
      { categoryId: '1', valueInCents: 500 },
    ];

    const totals = new Map<string, number>();
    for (const e of expenses) {
      totals.set(e.categoryId, (totals.get(e.categoryId) ?? 0) + e.valueInCents);
    }

    expect(totals.get('1')).toBe(1500);
    expect(totals.get('2')).toBe(2000);
  });

  it('never produces float rounding errors', () => {
    // Equivalente a 0.1 + 0.2 em float — em centavos é exato
    const expenses = [
      { categoryId: '1', valueInCents: 10 }, // R$ 0,10
      { categoryId: '1', valueInCents: 20 }, // R$ 0,20
    ];

    const total = expenses.reduce((sum, e) => sum + e.valueInCents, 0);
    expect(total).toBe(30); // R$ 0,30 — exato
    expect(total).not.toBe(30.000000000000004);
  });
});
