import { Category, Expense } from './types';

let seedData: { expenses: Expense[]; categories: Category[] } | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  seedData = require('./seed-data.json');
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
  { id: '1', description: 'Almoço', value: 25.90, categoryId: '1', date: '2024-01-15' },
  { id: '2', description: 'Uber', value: 18.50, categoryId: '2', date: '2024-01-15' },
  { id: '3', description: 'Aluguel', value: 1500.00, categoryId: '3', date: '2024-01-01' },
  { id: 'bug1', description: 'Café (bug float)', value: 0.1, categoryId: '1', date: '2024-01-01' },
  { id: 'bug2', description: 'Água (bug float)', value: 0.2, categoryId: '1', date: '2024-01-01' },
];
