'use client';

import { useState, useEffect } from 'react';
import { Expense, Category } from '@/lib/types';
import { ExpenseList } from '@/components/ExpenseList';
import { ExpenseForm } from '@/components/ExpenseForm';
import { CategoryFilter } from '@/components/CategoryFilter';
import { CategoryTotals } from '@/components/CategoryTotals';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filter, setFilter] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/categories')
      .then(r => {
        if (!r.ok) throw new Error('Erro ao carregar categorias');
        return r.json();
      })
      .then(setCategories)
      .catch(err => setError(err.message));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const url = filter ? `/api/expenses?category=${filter}` : '/api/expenses';

    fetch(url, { signal: controller.signal })
      .then(r => {
        if (!r.ok) throw new Error('Erro ao carregar despesas');
        return r.json();
      })
      .then(data => {
        setExpenses(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filter]);

  const handleAddExpense = async (data: Omit<Expense, 'id'>) => {
    const response = await fetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error ?? 'Erro ao adicionar despesa');
    }

    // Recarrega a lista após adicionar
    const url = filter ? `/api/expenses?category=${filter}` : '/api/expenses';
    const updated = await fetch(url);
    setExpenses(await updated.json());
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Controle de Despesas</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="text-xl font-semibold text-gray-800 mb-4">
            Adicionar Despesa
          </h2>
          <ExpenseForm categories={categories} onAdd={handleAddExpense} />
        </section>

        <section aria-labelledby="totals-heading">
          <h2 id="totals-heading" className="text-xl font-semibold text-gray-800 mb-4">
            Totais por Categoria
          </h2>
          <CategoryTotals expenses={expenses} categories={categories} />
        </section>
      </div>

      <section aria-labelledby="list-heading">
        <h2 id="list-heading" className="text-xl font-semibold text-gray-800 mb-4">
          Despesas
        </h2>

        <CategoryFilter
          categories={categories}
          selected={filter}
          onSelect={setFilter}
        />

        {error && (
          <p role="alert" className="text-red-600 mb-4">
            {error}
          </p>
        )}

        {loading ? (
          <p aria-live="polite" className="text-gray-600">Carregando...</p>
        ) : (
          <ExpenseList expenses={expenses} categories={categories} />
        )}
      </section>
    </main>
  );
}
