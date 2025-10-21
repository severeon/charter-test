export const calculateTransactionPoints = (amount) => {
  let points = 0;
  
  if (amount > 50) {
    points += Math.min(amount, 100) - 50; // plus 1 point for every dollar spent over $50
    
    if (amount > 100) {
      points += (amount - 100) * 2;
      points += 50; // plus 1 point for every dollar spent between $50 and $100
    }
  }
  
  return points;
}

// Mock function to simulate fetching transactions
// simulates network delay with a timeout
export const getTransactions = async (options = {}) => {
  const numTransactions = Math.floor(Math.random() * 20) + 10;
  const transactions = [];
  
  for (let i = 0; i < numTransactions; i++) {
    const amount = Math.floor(Math.random() * 200) + 1;
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90)); // within last 90 days
    
    transactions.push({
      id: `txn_${i + 1}`,
      amount,
      date: date.toISOString().split('T')[0]
    });
  }

  await new Promise(resolve => setTimeout(resolve, 500));
  
  return transactions;
}
