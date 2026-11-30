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

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => setCategories(data));
  }, []);

  // BUG: sem AbortController, sem estado de loading, sem tratamento de erro
  // race condition: trocar filtro rapidamente pode sobrescrever com resposta antiga
  useEffect(() => {
    fetch(`/api/expenses${filter ? `?category=${filter}` : ''}`)
      .then(r => r.json())
      .then(data => setExpenses(data));
  }, [filter]);

  const handleAddExpense = async (data: Omit<Expense, 'id'>) => {
    await fetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    // Recarrega sem AbortController
    fetch(`/api/expenses${filter ? `?category=${filter}` : ''}`)
      .then(r => r.json())
      .then(data => setExpenses(data));
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Expense Tracker</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Adicionar Despesa</h2>
          <ExpenseForm categories={categories} onAdd={handleAddExpense} />
        </div>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Totais por Categoria</h2>
          <CategoryTotals expenses={expenses} categories={categories} />
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Despesas</h2>
        <CategoryFilter
          categories={categories}
          selected={filter}
          onSelect={setFilter}
        />
        <ExpenseList expenses={expenses} categories={categories} />
      </div>
    </div>
  );
}
