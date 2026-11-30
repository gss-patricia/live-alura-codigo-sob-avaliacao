import { NextRequest } from 'next/server';
import { RepositoryFactory } from '@/lib/factories/RepositoryFactory';

const expenseService = RepositoryFactory.getExpenseService();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const expenses = category
    ? expenseService.getExpensesByCategory(category)
    : expenseService.getAllExpenses();

  return Response.json(expenses);
}

export async function POST(request: Request) {
  const body = await request.json();
  // Sem validação — aceita qualquer corpo, incluindo valores negativos,
  // strings no lugar de números, campos faltando
  const expense = expenseService.createExpense(body);
  return Response.json(expense, { status: 201 });
}
