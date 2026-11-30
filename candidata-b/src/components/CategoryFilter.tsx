'use client';

import { Category } from '@/lib/types';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  const base = 'px-3 py-1.5 rounded-full text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1';
  const active = 'bg-blue-600 text-white shadow-sm';
  const inactive = 'bg-slate-100 text-slate-600 hover:bg-slate-200';

  return (
    <nav aria-label="Filtro por categoria" className="flex flex-wrap gap-2 mb-4">
      <button
        type="button"
        onClick={() => onSelect('')}
        aria-pressed={selected === ''}
        className={`${base} ${selected === '' ? active : inactive}`}
      >
        Todas
      </button>

      {categories.map(cat => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          aria-pressed={selected === cat.id}
          className={`${base} ${selected === cat.id ? active : inactive}`}
        >
          {cat.name}
        </button>
      ))}
    </nav>
  );
}
