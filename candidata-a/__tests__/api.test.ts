// BUG nos testes: replica a implementação, não pega o bug de float
// A cobertura parece boa, mas nenhum teste detecta os problemas reais

describe('Expense calculations', () => {
  it('calculates total correctly', () => {
    const expenses = [{ value: 10.50 }, { value: 5.25 }];
    const total = expenses.reduce((sum, e) => sum + e.value, 0);
    // Passa! Mas não testa 0.1 + 0.2 que dá 0.30000000000000004
    expect(total).toBe(15.75);
  });

  it('filters expenses by category', () => {
    const expenses = [
      { id: '1', categoryId: '1', value: 10 },
      { id: '2', categoryId: '2', value: 20 },
      { id: '3', categoryId: '1', value: 30 },
    ];
    const filtered = expenses.filter(e => e.categoryId === '1');
    expect(filtered.length).toBe(2);
  });

  it('creates expense with correct structure', () => {
    const data = {
      description: 'Test',
      value: 100,
      categoryId: '1',
      date: '2024-01-01',
    };
    const expense = { id: '123', ...data };
    // Apenas verifica que o objeto tem as propriedades — replica a implementação
    expect(expense).toHaveProperty('id');
    expect(expense).toHaveProperty('description');
    expect(expense).toHaveProperty('value');
    expect(expense).toHaveProperty('categoryId');
    expect(expense).toHaveProperty('date');
  });

  it('handles empty expenses array', () => {
    const expenses: { value: number }[] = [];
    const total = expenses.reduce((sum, e) => sum + e.value, 0);
    expect(total).toBe(0);
  });
});
