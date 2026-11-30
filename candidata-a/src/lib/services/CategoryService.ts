import { Category } from '../types';
import { CategoryRepository } from '../repository/CategoryRepository';

export class CategoryService {
  constructor(private readonly repository: CategoryRepository) {}

  getAllCategories(): Category[] {
    return this.repository.getAll();
  }

  getCategoryById(id: string): Category | undefined {
    return this.repository.getById(id);
  }
}
