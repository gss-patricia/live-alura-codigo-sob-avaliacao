export interface Category {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  valueInCents: number;
  categoryId: string;
  date: string;
}

export type CreateExpenseInput = Omit<Expense, 'id'>;
