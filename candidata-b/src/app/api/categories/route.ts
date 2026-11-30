import { getAllCategories } from '@/lib/data';

export async function GET() {
  return Response.json(getAllCategories());
}
