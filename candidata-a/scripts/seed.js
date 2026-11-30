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
  expenses.push({
    id: String(i + 1),
    description: `Despesa ${i + 1}`,
    value: parseFloat((Math.random() * 1000).toFixed(2)),
    categoryId: categories[i % categories.length].id,
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
  });
}

// Valores que garantem o bug de float visível
expenses.push({ id: 'bug1', description: 'Café (bug float)', value: 0.1, categoryId: '1', date: '2024-01-01' });
expenses.push({ id: 'bug2', description: 'Água (bug float)', value: 0.2, categoryId: '1', date: '2024-01-01' });

const dataDir = path.join(__dirname, '..', 'src', 'lib');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const dataPath = path.join(dataDir, 'seed-data.json');
fs.writeFileSync(dataPath, JSON.stringify({ expenses, categories }, null, 2));
console.log(`Seed: ${expenses.length} despesas geradas em ${dataPath}`);
