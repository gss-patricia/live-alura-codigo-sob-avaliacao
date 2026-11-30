'use client';

import { useMemo } from 'react';
import { Expense, Category } from '@/lib/types';
import { fromCents } from '@/lib/money';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

export function CategoryTotals({ expenses, categories }: Props) {
  const totals = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of expenses) {
      map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.valueInCents);
    }
    return categories.map(cat => ({
      category: cat,
      totalInCents: map.get(cat.id) ?? 0,
    }));
  }, [expenses, categories]);

  if (totals.every(t => t.totalInCents === 0)) {
    return (
      <p className="text-slate-400 text-sm text-center py-6">
        Nenhuma despesa ainda.
      </p>
    );
  }

  return (
    <dl className="space-y-1">
      {totals.map(({ category, totalInCents }) => (
        <div
          key={category.id}
          className="flex justify-between items-center px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors"
        >
          <dt className="text-sm text-slate-600">{category.name}</dt>
          <dd className="text-sm font-semibold text-blue-700 font-mono tabular-nums">
            {fromCents(totalInCents)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
