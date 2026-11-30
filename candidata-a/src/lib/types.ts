export interface Category {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  value: number;
  categoryId: string;
  date: string;
}

export type CreateExpenseDTO = Omit<Expense, 'id'>;
