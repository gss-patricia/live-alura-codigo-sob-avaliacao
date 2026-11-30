import React from 'react';
import { render } from '@testing-library/react';
import { ExpenseList } from '../src/components/ExpenseList';

const mockCategories = [
  { id: '1', name: 'Alimentação' },
  { id: '2', name: 'Transporte' },
];

const mockExpenses = [
  { id: '1', description: 'Almoço', value: 25.90, categoryId: '1', date: '2024-01-15' },
  { id: '2', description: 'Uber', value: 18.50, categoryId: '2', date: '2024-01-15' },
];

// BUG nos testes: só snapshot, não testa comportamento real
// Não detecta o bug de float, não testa navegação por teclado
describe('ExpenseList', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <ExpenseList expenses={mockExpenses} categories={mockCategories} />
    );
    expect(container).toMatchSnapshot();
  });

  it('renders empty state', () => {
    const { container } = render(
      <ExpenseList expenses={[]} categories={mockCategories} />
    );
    expect(container).toMatchSnapshot();
  });

  it('renders all expenses', () => {
    const { getAllByRole } = render(
      <ExpenseList expenses={mockExpenses} categories={mockCategories} />
    );
    // Testa que tem 2 linhas (além do header) — replica a implementação
    const rows = getAllByRole('row');
    expect(rows.length).toBe(3); // header + 2 expenses
  });
});
