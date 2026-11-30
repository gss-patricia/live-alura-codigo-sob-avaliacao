import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAllExpenses, addExpense } from '@/lib/data';

const ExpenseSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória'),
  valueInCents: z.number().int('Valor deve ser inteiro (centavos)').positive('Valor deve ser positivo'),
  categoryId: z.string().min(1, 'Categoria é obrigatória'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida (use YYYY-MM-DD)'),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') ?? undefined;
  return Response.json(getAllExpenses(category));
}

export async function POST(request: Request) {
  const body = await request.json();
  const result = ExpenseSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: 'Dados inválidos', details: result.error.flatten() },
      { status: 400 }
    );
  }

  const expense = addExpense(result.data);
  return Response.json(expense, { status: 201 });
}
