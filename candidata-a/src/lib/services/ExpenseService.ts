import { Expense, CreateExpenseDTO } from '../types';
import { ExpenseRepository } from '../repository/ExpenseRepository';

export class ExpenseService {
  constructor(private readonly repository: ExpenseRepository) {}

  getAllExpenses(): Expense[] {
    return this.repository.getAll();
  }

  getExpensesByCategory(categoryId: string): Expense[] {
    return this.repository.findByCategory(categoryId);
  }

  createExpense(data: CreateExpenseDTO): Expense {
    return this.repository.add(data);
  }
}
