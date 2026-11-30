import { Category, Expense, CreateExpenseInput } from './types';

let seedData: { expenses: Expense[]; categories: Category[] } | null = null;

try {
  /* eslint-disable */
  seedData = require('./seed-data.json');
  /* eslint-enable */
} catch {
  // seed not generated yet
}

export const categories: Category[] = seedData?.categories ?? [
  { id: '1', name: 'Alimentação' },
  { id: '2', name: 'Transporte' },
  { id: '3', name: 'Moradia' },
  { id: '4', name: 'Saúde' },
  { id: '5', name: 'Lazer' },
];

export const expenses: Expense[] = seedData?.expenses ?? [
  { id: '1', description: 'Almoço', valueInCents: 2590, categoryId: '1', date: '2024-01-15' },
  { id: '2', description: 'Uber', valueInCents: 1850, categoryId: '2', date: '2024-01-15' },
  { id: '3', description: 'Aluguel', valueInCents: 150000, categoryId: '3', date: '2024-01-01' },
];

export function getAllExpenses(categoryId?: string): Expense[] {
  if (categoryId) {
    return expenses.filter(e => e.categoryId === categoryId);
  }
  return expenses;
}

export function addExpense(data: CreateExpenseInput): Expense {
  const expense: Expense = { id: String(Date.now()), ...data };
  expenses.push(expense);
  return expense;
}

export function getAllCategories(): Category[] {
  return categories;
}
