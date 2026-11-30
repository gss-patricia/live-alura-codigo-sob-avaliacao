const fs = require('fs');
const path = require('path');

const SEED_SIZE = parseInt(process.env.SEED_SIZE || '20', 10);

const categories = [
  { id: '1', name: 'Alimentação' },
  { id: '2', name: 'Transporte' },
  { id: '3', name: 'Moradia' },
  { id: '4', name: 'Saúde' },
  { id: '5', name: 'Lazer' },
];

const expenses = [];
for (let i = 0; i < SEED_SIZE; i++) {
  // Valores em centavos (inteiros)
  const valueInCents = Math.floor(Math.random() * 100000) + 100; // R$ 1,00 a R$ 1.000,99
  expenses.push({
    id: String(i + 1),
    description: `Despesa ${i + 1}`,
    valueInCents,
    categoryId: categories[i % categories.length].id,
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
  });
}

const dataDir = path.join(__dirname, '..', 'src', 'lib');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const dataPath = path.join(dataDir, 'seed-data.json');
fs.writeFileSync(dataPath, JSON.stringify({ expenses, categories }, null, 2));
console.log(`Seed: ${expenses.length} despesas geradas em ${dataPath}`);
