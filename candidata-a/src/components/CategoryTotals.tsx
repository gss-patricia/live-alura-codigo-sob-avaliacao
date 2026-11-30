import { Expense, Category } from '@/lib/types';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

// BUG: recalculado a cada render, sem useMemo
// BUG: float — reduce com + acumula erro de ponto flutuante
export function CategoryTotals({ expenses, categories }: Props) {
  const totals = categories.map(cat => ({
    category: cat,
    total: expenses
      .filter(e => e.categoryId === cat.id)
      .reduce((sum, e) => sum + e.value, 0), // BUG: float
  }));

  if (totals.every(t => t.total === 0)) {
    return (
      <p style={{ color: '#94a3b8', fontSize: 13, padding: '1rem 0' }}>
        Nenhuma despesa ainda.
      </p>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {totals.map(({ category, total }) => (
        <div key={category.id} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '.5rem .75rem',
          borderRadius: 8,
          background: total > 0 ? '#f5f3ff' : '#fafafa',
        }}>
          <span style={{ color: '#475569', fontSize: 13 }}>{category.name}</span>
          {/* BUG: total é float, pode aparecer "R$ 0.30000000000000004" */}
          <span style={{ fontWeight: 700, color: '#6366f1', fontFamily: 'monospace', fontSize: 13 }}>
            R$ {total}
          </span>
        </div>
      ))}
    </div>
  );
}
