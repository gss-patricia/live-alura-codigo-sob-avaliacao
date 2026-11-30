'use client';

import { useState } from 'react';
import { Category, Expense } from '@/lib/types';
import { toCents } from '@/lib/money';

interface Props {
  categories: Category[];
  onAdd: (expense: Omit<Expense, 'id'>) => Promise<void>;
}

export function ExpenseForm({ categories, onAdd }: Props) {
  const [description, setDescription] = useState('');
  const [valueReais, setValueReais] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await onAdd({
        description,
        valueInCents: toCents(parseFloat(valueReais)),
        categoryId,
        date,
      });
      setDescription('');
      setValueReais('');
      setCategoryId('');
      setDate('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao adicionar despesa');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Descrição
        </label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-1">
          Valor (R$)
        </label>
        <input
          id="value"
          type="number"
          step="0.01"
          min="0.01"
          value={valueReais}
          onChange={e => setValueReais(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Categoria
        </label>
        <select
          id="category"
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-required="true"
        >
          <option value="">Selecione uma categoria</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Data
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-required="true"
        />
      </div>

      {error && (
        <p role="alert" className="text-red-600 text-sm" aria-live="polite">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Adicionando...' : 'Adicionar Despesa'}
      </button>
    </form>
  );
}
