import { useState } from 'react';
import { Category, Expense } from '@/lib/types';

interface Props {
  categories: Category[];
  onAdd: (expense: Omit<Expense, 'id'>) => void;
}

// BUG: inputs sem <label> — usa apenas placeholder
export function ExpenseForm({ categories, onAdd }: Props) {
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      description,
      value: parseFloat(value), // BUG: float direto
      categoryId,
      date,
    });
    setDescription('');
    setValue('');
    setCategoryId('');
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input type="text" placeholder="Descrição" value={description} onChange={e => setDescription(e.target.value)} />
      <input type="number" placeholder="Valor (R$)" step="0.01" value={value} onChange={e => setValue(e.target.value)} />
      <select value={categoryId} onChange={e => setCategoryId(e.target.value)}
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right .75rem center', paddingRight: '2rem' }}>
        <option value="">Selecione uma categoria</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button
        type="submit"
        style={{
          padding: '.7rem 1rem',
          background: 'linear-gradient(135deg, #6366f1, #818cf8)',
          color: 'white',
          border: 'none',
          borderRadius: 10,
          fontWeight: 600,
          fontSize: 14,
          cursor: 'pointer',
          marginTop: 4,
          outline: 'none', // BUG: foco invisível
          boxShadow: '0 2px 8px rgba(99,102,241,.35)',
        }}
      >
        Adicionar
      </button>
    </form>
  );
}
