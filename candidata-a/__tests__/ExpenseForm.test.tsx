import React from 'react';
import { render } from '@testing-library/react';
import { ExpenseForm } from '../src/components/ExpenseForm';

const mockCategories = [
  { id: '1', name: 'Alimentação' },
  { id: '2', name: 'Transporte' },
];

// BUG nos testes: só snapshot, não verifica acessibilidade, não testa submit
describe('ExpenseForm', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <ExpenseForm categories={mockCategories} onAdd={jest.fn()} />
    );
    expect(container).toMatchSnapshot();
  });

  it('renders category options', () => {
    const { getAllByRole } = render(
      <ExpenseForm categories={mockCategories} onAdd={jest.fn()} />
    );
    const options = getAllByRole('option');
    // Conta a opção "Selecione uma categoria" + as categorias
    expect(options.length).toBe(3);
  });
});
