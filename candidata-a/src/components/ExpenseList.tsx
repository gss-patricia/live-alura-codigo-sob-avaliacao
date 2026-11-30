import { Expense, Category } from '@/lib/types';
import styles from './ExpenseList.module.css';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

export function ExpenseList({ expenses, categories }: Props) {
  if (expenses.length === 0) {
    return <p className={styles.empty}>Nenhuma despesa encontrada.</p>;
  }

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Categoria</th>
            <th>Valor</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => {
            // BUG: O(n*m) — categories.find() executado para cada item da lista
            const category = categories.find(c => c.id === expense.categoryId);
            return (
              <tr key={expense.id}>
                <td>{expense.description}</td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    padding: '.2rem .6rem',
                    borderRadius: 999,
                    background: '#ede9fe',
                    color: '#7c3aed',
                    fontSize: 12,
                    fontWeight: 500,
                  }}>
                    {category?.name ?? 'Unknown'}
                  </span>
                </td>
                {/* BUG: valor em float — pode exibir 0.30000000000000004 */}
                <td className={styles.amountCell}>R$ {expense.value}</td>
                <td>{expense.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
