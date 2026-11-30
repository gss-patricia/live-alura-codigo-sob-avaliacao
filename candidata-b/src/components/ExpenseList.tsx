'use client';

import { useMemo } from 'react';
import { Expense, Category } from '@/lib/types';
import { fromCents } from '@/lib/money';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

export function ExpenseList({ expenses, categories }: Props) {
  // O(n) — Map construído uma vez, não para cada item
  const categoryMap = useMemo(
    () => new Map(categories.map(c => [c.id, c])),
    [categories]
  );

  if (expenses.length === 0) {
    return (
      <p className="text-slate-400 text-sm text-center py-10">
        Nenhuma despesa encontrada.
      </p>
    );
  }

  return (
    // overflow-x-auto — tabela rola no mobile sem quebrar o layout
    <div className="overflow-x-auto -mx-1">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-100">
            <th scope="col" className="text-left px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Descrição
            </th>
            <th scope="col" className="text-left px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Categoria
            </th>
            <th scope="col" className="text-right px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Valor
            </th>
            <th scope="col" className="text-left px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Data
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => {
            const category = categoryMap.get(expense.categoryId);
            return (
              <tr key={expense.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5 text-slate-800 font-medium">{expense.description}</td>
                <td className="px-3 py-2.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                    {category?.name ?? 'Sem categoria'}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-right font-mono font-semibold text-slate-800 tabular-nums">
                  {fromCents(expense.valueInCents)}
                </td>
                <td className="px-3 py-2.5 text-slate-500">{expense.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
