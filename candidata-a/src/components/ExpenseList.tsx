import { Expense, Category } from '@/lib/types';
import styles from './ExpenseList.module.css';

interface Props {
  expenses: Expense[];
  categories: Category[];
}

export function ExpenseList({ expenses, categories }: Props) {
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
            // BUG: O(n*m) — categories.find() executado para cada despesa
            const category = categories.find(c => c.id === expense.categoryId);
            return (
              <tr key={expense.id}>
                <td>{expense.description}</td>
                <td>{category?.name ?? 'Unknown'}</td>
                {/* BUG: valor em float, pode exibir 0.30000000000000004 */}
                <td>R$ {expense.value}</td>
                <td>{expense.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {expenses.length === 0 && (
        <p className={styles.empty}>Nenhuma despesa encontrada.</p>
      )}
    </div>
  );
}
