import { RepositoryFactory } from '@/lib/factories/RepositoryFactory';

const categoryService = RepositoryFactory.getCategoryService();

export async function GET() {
  const categories = categoryService.getAllCategories();
  return Response.json(categories);
}
