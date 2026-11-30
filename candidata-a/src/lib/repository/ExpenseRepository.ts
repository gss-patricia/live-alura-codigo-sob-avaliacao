import { Expense, CreateExpenseDTO } from '../types';
import { expenses } from '../data';
import { BaseRepository } from './BaseRepository';

export class ExpenseRepository extends BaseRepository<Expense> {
  protected findAll(): Expense[] {
    return expenses;
  }

  protected findById(id: string): Expense | undefined {
    return expenses.find(e => e.id === id);
  }

  protected create(data: CreateExpenseDTO): Expense {
    const newExpense: Expense = {
      id: String(Date.now()),
      ...data,
    };
    expenses.push(newExpense);
    return newExpense;
  }

  findByCategory(categoryId: string): Expense[] {
    return expenses.filter(e => e.categoryId === categoryId);
  }
}
