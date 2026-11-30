import { Category } from '@/lib/types';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (categoryId: string) => void;
}

// BUG: usa <div onClick> em vez de <button> — não acessível por teclado
// BUG: contraste baixo no texto inativo (text-gray-400 seria cor muito clara)
export function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
      {/* BUG: div com onClick, não é focalizável por teclado */}
      <div
        onClick={() => onSelect('')}
        style={{
          padding: '0.5rem 1rem',
          borderRadius: '999px',
          cursor: 'pointer',
          backgroundColor: selected === '' ? '#3b82f6' : '#f3f4f6',
          color: selected === '' ? 'white' : '#d1d5db', // BUG: contraste baixo no estado inativo
          userSelect: 'none',
        }}
      >
        Todas
      </div>
      {categories.map(cat => (
        // BUG: div com onClick, não é focalizável por teclado
        <div
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '999px',
            cursor: 'pointer',
            backgroundColor: selected === cat.id ? '#3b82f6' : '#f3f4f6',
            color: selected === cat.id ? 'white' : '#d1d5db', // BUG: contraste baixo
            userSelect: 'none',
          }}
        >
          {cat.name}
        </div>
      ))}
    </div>
  );
}
