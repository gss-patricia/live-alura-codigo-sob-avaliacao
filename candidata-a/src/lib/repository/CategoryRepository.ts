import { Category } from '../types';
import { categories } from '../data';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  protected findAll(): Category[] {
    return categories;
  }

  protected findById(id: string): Category | undefined {
    return categories.find(c => c.id === id);
  }

  protected create(data: Omit<Category, 'id'>): Category {
    const newCategory: Category = {
      id: String(Date.now()),
      ...data,
    };
    categories.push(newCategory);
    return newCategory;
  }
}
