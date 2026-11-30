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

  const fieldClass = 'w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition';
  const labelClass = 'block text-xs font-medium text-slate-600 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div>
        <label htmlFor="description" className={labelClass}>Descrição</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          placeholder="Ex: Almoço no restaurante"
          className={fieldClass}
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="value" className={labelClass}>Valor (R$)</label>
        <input
          id="value"
          type="number"
          step="0.01"
          min="0.01"
          value={valueReais}
          onChange={e => setValueReais(e.target.value)}
          required
          placeholder="0,00"
          className={fieldClass}
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="category" className={labelClass}>Categoria</label>
        <select
          id="category"
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
          required
          className={fieldClass}
          aria-required="true"
        >
          <option value="">Selecione...</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className={labelClass}>Data</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
          className={fieldClass}
          aria-required="true"
        />
      </div>

      {error && (
        <p role="alert" aria-live="polite" className="text-red-600 text-xs bg-red-50 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {submitting ? 'Adicionando...' : 'Adicionar Despesa'}
      </button>
    </form>
  );
}
