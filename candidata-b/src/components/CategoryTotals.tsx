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

  return (
    <dl className="divide-y divide-gray-200">
      {totals.map(({ category, totalInCents }) => (
        <div key={category.id} className="flex justify-between py-2">
          <dt className="text-gray-700">{category.name}</dt>
          <dd className="font-semibold text-gray-900 font-mono">
            {fromCents(totalInCents)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
