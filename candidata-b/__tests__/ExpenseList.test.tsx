import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExpenseList } from '../src/components/ExpenseList';

const mockCategories = [
  { id: '1', name: 'Alimentação' },
  { id: '2', name: 'Transporte' },
];

const mockExpenses = [
  { id: '1', description: 'Almoço', valueInCents: 2590, categoryId: '1', date: '2024-01-15' },
  { id: '2', description: 'Uber', valueInCents: 1850, categoryId: '2', date: '2024-01-15' },
];

describe('ExpenseList', () => {
  it('renders expense descriptions', () => {
    render(<ExpenseList expenses={mockExpenses} categories={mockCategories} />);
    expect(screen.getByText('Almoço')).toBeTruthy();
    expect(screen.getByText('Uber')).toBeTruthy();
  });

  it('shows formatted currency values (not raw floats)', () => {
    render(<ExpenseList expenses={mockExpenses} categories={mockCategories} />);
    // R$ 25,90 formatado — nunca "25.9" ou "25.90" raw
    expect(screen.getByText(/25,90/)).toBeTruthy();
    expect(screen.getByText(/18,50/)).toBeTruthy();
  });

  it('resolves category names from ids', () => {
    render(<ExpenseList expenses={mockExpenses} categories={mockCategories} />);
    expect(screen.getByText('Alimentação')).toBeTruthy();
    expect(screen.getByText('Transporte')).toBeTruthy();
  });

  it('shows empty state message when no expenses', () => {
    render(<ExpenseList expenses={[]} categories={mockCategories} />);
    expect(screen.getByText(/Nenhuma despesa encontrada/)).toBeTruthy();
  });

  it('renders accessible table with column headers', () => {
    render(<ExpenseList expenses={mockExpenses} categories={mockCategories} />);
    expect(screen.getByRole('columnheader', { name: /Descrição/i })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: /Valor/i })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: /Categoria/i })).toBeTruthy();
  });
});
