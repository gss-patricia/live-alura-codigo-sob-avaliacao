import { ExpenseRepository } from '../repository/ExpenseRepository';
import { CategoryRepository } from '../repository/CategoryRepository';
import { ExpenseService } from '../services/ExpenseService';
import { CategoryService } from '../services/CategoryService';

export class RepositoryFactory {
  private static expenseRepository: ExpenseRepository | null = null;
  private static categoryRepository: CategoryRepository | null = null;

  static getExpenseRepository(): ExpenseRepository {
    if (!this.expenseRepository) {
      this.expenseRepository = new ExpenseRepository();
    }
    return this.expenseRepository;
  }

  static getCategoryRepository(): CategoryRepository {
    if (!this.categoryRepository) {
      this.categoryRepository = new CategoryRepository();
    }
    return this.categoryRepository;
  }

  static getExpenseService(): ExpenseService {
    return new ExpenseService(this.getExpenseRepository());
  }

  static getCategoryService(): CategoryService {
    return new CategoryService(this.getCategoryRepository());
  }
}
