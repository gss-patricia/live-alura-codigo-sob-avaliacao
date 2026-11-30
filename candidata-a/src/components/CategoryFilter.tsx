import { Category } from '@/lib/types';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (id: string) => void;
}

// BUG: <div onClick> em vez de <button> — não acessível por teclado
// BUG: cor do texto inativo (#94a3b8) não passa WCAG em fundo claro
export function CategoryFilter({ categories, selected, onSelect }: Props) {
  const chip = (id: string, label: string) => {
    const active = selected === id;
    return (
      <div
        key={id}
        onClick={() => onSelect(id)}
        style={{
          padding: '.375rem .875rem',
          borderRadius: 999,
          cursor: 'pointer',
          fontSize: 13,
          fontWeight: 500,
          userSelect: 'none',
          transition: 'all .15s',
          background: active ? 'linear-gradient(135deg,#6366f1,#818cf8)' : '#f1f5f9',
          color: active ? '#fff' : '#94a3b8', // BUG: contraste insuficiente no inativo
          boxShadow: active ? '0 2px 8px rgba(99,102,241,.3)' : 'none',
        }}
      >
        {label}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '1rem' }}>
      {chip('', 'Todas')}
      {categories.map(cat => chip(cat.id, cat.name))}
    </div>
  );
}
