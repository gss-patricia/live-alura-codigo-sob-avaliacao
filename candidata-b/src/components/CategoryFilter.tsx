'use client';

import { Category } from '@/lib/types';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <nav aria-label="Filtro por categoria" className="flex flex-wrap gap-2 mb-4">
      <button
        type="button"
        onClick={() => onSelect('')}
        aria-pressed={selected === ''}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          selected === ''
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        Todas
      </button>

      {categories.map(cat => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          aria-pressed={selected === cat.id}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            selected === cat.id
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </nav>
  );
}
