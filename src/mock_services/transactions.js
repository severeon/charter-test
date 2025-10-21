const calculateTransactionPoints = (amount) => {
  let points = 0;
  
  if (amount > 50) {
    points += Math.min(amount, 100) - 50;
    
    if (amount > 100) points += (amount - 100) * 2;
  }
  
  return points;
};

const PRODUCT_CATEGORIES = [
  'Electronics', 'Clothing', 'Home & Garden', 'Books', 
  'Sports & Outdoors', 'Toys & Games', 'Beauty & Personal Care',
  'Automotive'
];

const RETAILERS = [
  'Online Store', 'Mobile App'
];

const getTransactions = async () => {
  const numTransactions = Math.floor(Math.random() * 20) + 15;
  const transactions = [];
  
  for (let i = 0; i < numTransactions; i++) {
    const amount = Math.floor(Math.random() * 200) + 1;
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));
    
    transactions.push({
      amount,
      id:       `ORD-${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`,
      date:     date.toISOString().split('T')[0],
      category: PRODUCT_CATEGORIES[Math.floor(Math.random() * PRODUCT_CATEGORIES.length)],
      channel:  RETAILERS[Math.floor(Math.random() * RETAILERS.length)],
      status:   'Completed'
    });
  }

  // Sort by date descending
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  await new Promise(resolve => setTimeout(resolve, 2500));
  
  return transactions;
};

module.exports = {
  calculateTransactionPoints,
  getTransactions
};
