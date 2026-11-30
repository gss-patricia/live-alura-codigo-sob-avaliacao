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

  // BUG: sem AbortController, sem loading, sem erro — race condition ao trocar filtro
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
    fetch(`/api/expenses${filter ? `?category=${filter}` : ''}`)
      .then(r => r.json())
      .then(data => setExpenses(data));
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* Header com gradiente */}
      <header style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        boxShadow: '0 2px 12px rgba(99,102,241,.3)',
      }}>
        <div style={{
          width: 36, height: 36,
          background: 'rgba(255,255,255,.2)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>💸</div>
        <div>
          <div style={{ color: 'white', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
            Expense Tracker
          </div>
          <div style={{ color: 'rgba(255,255,255,.65)', fontSize: '11px' }}>
            Controle suas despesas
          </div>
        </div>
      </header>

      {/* Body — largura fixa, sem breakpoints */}
      <div style={{ maxWidth: 980, margin: '2rem auto', padding: '0 2rem' }}>

        {/* Grid 2 colunas SEM breakpoint — bonito no desktop, quebra no mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
          marginBottom: '1.5rem',
        }}>
          <div className="card">
            <p className="section-title">Adicionar Despesa</p>
            <ExpenseForm categories={categories} onAdd={handleAddExpense} />
          </div>

          <div className="card">
            <p className="section-title">Totais por Categoria</p>
            <CategoryTotals expenses={expenses} categories={categories} />
          </div>
        </div>

        <div className="card">
          <p className="section-title">Despesas ({expenses.length})</p>
          <CategoryFilter categories={categories} selected={filter} onSelect={setFilter} />
          <ExpenseList expenses={expenses} categories={categories} />
        </div>

      </div>
    </div>
  );
}
