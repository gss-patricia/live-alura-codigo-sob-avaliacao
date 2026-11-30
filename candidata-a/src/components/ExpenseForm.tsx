import { useState } from 'react';
import { Category, Expense } from '@/lib/types';

interface Props {
  categories: Category[];
  onAdd: (expense: Omit<Expense, 'id'>) => void;
}

// BUG: inputs sem <label>, usa placeholder como substituto
// BUG: mistura inline styles com Tailwind (estilo inconsistente)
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
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* BUG: sem label associada */}
      <input
        type="text"
        placeholder="Descrição"
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      {/* BUG: sem label associada */}
      <input
        type="number"
        placeholder="Valor"
        step="0.01"
        value={value}
        onChange={e => setValue(e.target.value)}
        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      {/* BUG: sem label associada */}
      <select
        value={categoryId}
        onChange={e => setCategoryId(e.target.value)}
        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
      >
        <option value="">Selecione uma categoria</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
      {/* BUG: sem label associada */}
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      {/* BUG: sem outline-none explicitado mas sem focus ring customizado */}
      <button
        type="submit"
        style={{
          padding: '0.75rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          outline: 'none', // BUG: remove foco visível
        }}
      >
        Adicionar Despesa
      </button>
    </form>
  );
}
