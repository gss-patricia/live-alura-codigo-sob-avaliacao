'use client';

import { useMemo } from 'react';
import { Expense, Category } from '@/lib/types';
import { fromCents } from '@/lib/money';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

export function ExpenseList({ expenses, categories }: Props) {
  // O(n) — constrói o Map uma vez, não para cada item da lista
  const categoryMap = useMemo(
    () => new Map(categories.map(c => [c.id, c])),
    [categories]
  );

  if (expenses.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Nenhuma despesa encontrada.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th scope="col" className="text-left px-4 py-3 font-semibold text-gray-700">Descrição</th>
            <th scope="col" className="text-left px-4 py-3 font-semibold text-gray-700">Categoria</th>
            <th scope="col" className="text-right px-4 py-3 font-semibold text-gray-700">Valor</th>
            <th scope="col" className="text-left px-4 py-3 font-semibold text-gray-700">Data</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => {
            const category = categoryMap.get(expense.categoryId);
            return (
              <tr key={expense.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900">{expense.description}</td>
                <td className="px-4 py-3 text-gray-600">{category?.name ?? 'Sem categoria'}</td>
                <td className="px-4 py-3 text-right font-mono text-gray-900">
                  {fromCents(expense.valueInCents)}
                </td>
                <td className="px-4 py-3 text-gray-600">{expense.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
