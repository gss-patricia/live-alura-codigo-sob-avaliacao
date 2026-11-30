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

    const url = filter ? `/api/expenses?category=${filter}` : '/api/expenses';
    const updated = await fetch(url);
    setExpenses(await updated.json());
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header — px-4 garante padding em qualquer tela */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white text-base">
            💸
          </div>
          <div>
            <p className="font-semibold text-slate-800 leading-tight">Controle de Despesas</p>
            <p className="text-xs text-slate-400">Gerencie seus gastos</p>
          </div>
        </div>
      </header>

      {/* max-w + px-4 responsivo — sem gridTemplateColumns fixo */}
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-5">

        {/* grid-cols-1 no mobile → 2 colunas a partir de md. Vem do Tailwind, não de código a mais. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <section
            aria-labelledby="form-heading"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
          >
            <h2 id="form-heading" className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4">
              Adicionar Despesa
            </h2>
            <ExpenseForm categories={categories} onAdd={handleAddExpense} />
          </section>

          <section
            aria-labelledby="totals-heading"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
          >
            <h2 id="totals-heading" className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4">
              Totais por Categoria
            </h2>
            <CategoryTotals expenses={expenses} categories={categories} />
          </section>

        </div>

        <section
          aria-labelledby="list-heading"
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 id="list-heading" className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              Despesas
            </h2>
            <span className="text-xs text-slate-400">{expenses.length} registros</span>
          </div>

          <CategoryFilter categories={categories} selected={filter} onSelect={setFilter} />

          {error && (
            <p role="alert" className="text-red-600 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          {loading ? (
            <p aria-live="polite" className="text-slate-400 text-sm text-center py-10">
              Carregando...
            </p>
          ) : (
            <ExpenseList expenses={expenses} categories={categories} />
          )}
        </section>

      </main>
    </div>
  );
}
