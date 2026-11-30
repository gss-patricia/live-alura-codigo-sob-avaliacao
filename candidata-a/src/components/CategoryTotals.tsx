import { Expense, Category } from '@/lib/types';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

// BUG: cálculo pesado recalculado a cada render, sem useMemo
// BUG: float acumulado — a soma dos totais pode mostrar 0.30000000000000004
export function CategoryTotals({ expenses, categories }: Props) {
  // Este cálculo é feito a cada render, mesmo sem mudança nos dados
  const totals = categories.map(cat => ({
    category: cat,
    // BUG: float — reduz com + diretamente
    total: expenses
      .filter(e => e.categoryId === cat.id)
      .reduce((sum, e) => sum + e.value, 0),
  }));

  return (
    <div>
      {totals.map(({ category, total }) => (
        <div
          key={category.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '0.5rem 0',
            borderBottom: '1px solid #e5e7eb',
          }}
        >
          <span>{category.name}</span>
          {/* BUG: exibe float diretamente — pode aparecer "R$ 0.30000000000000004" */}
          <span style={{ fontWeight: 'bold' }}>R$ {total}</span>
        </div>
      ))}
    </div>
  );
}
