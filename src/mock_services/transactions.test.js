import { calculateTransactionPoints, getTransactions } from './transactions';

describe('calculateTransactionPoints', () => {
  test('should return 0 points for purchases under $50', () => {
    expect(calculateTransactionPoints(49)).toBe(0);
    expect(calculateTransactionPoints(0)).toBe(0);
    expect(calculateTransactionPoints(25)).toBe(0);
  });

  test('should calculate correct points for purchases between $50 and $100', () => {
    // $50 = 0 points (exactly $50 doesn't earn points)
    expect(calculateTransactionPoints(50)).toBe(0);
    
    // $75 = 25 points (1 point for each dollar over $50)
    expect(calculateTransactionPoints(75)).toBe(25);
    
    // $100 = 50 points (1 point for each dollar between $50 and $100)
    expect(calculateTransactionPoints(100)).toBe(50);
  });

  test('should calculate correct points for purchases over $100', () => {
    // $120 purchase = 90 points (2x$20 + 1x$50)
    // Example from requirements
    expect(calculateTransactionPoints(120)).toBe(90);
    
    // $200 purchase = 250 points
    // First $50 = 0 points
    // Next $50 ($50-$100) = 50 points (1 point each)
    // Last $100 (amount over $100) = 200 points (2 points each)
    expect(calculateTransactionPoints(200)).toBe(250);
  });
});

describe('getTransactions', () => {
  test('should return an array of transactions', async () => {
    const transactions = await getTransactions();
    expect(Array.isArray(transactions)).toBe(true);
    expect(transactions.length).toBeGreaterThanOrEqual(10);
    expect(transactions.length).toBeLessThanOrEqual(30);
  });

  test('each transaction should have required properties', async () => {
    const transactions = await getTransactions();
    transactions.forEach(transaction => {
      expect(transaction).toHaveProperty('id');
      expect(transaction).toHaveProperty('amount');
      expect(transaction).toHaveProperty('date');
      
      // Validate ID format
      expect(transaction.id).toMatch(/^txn_\d+$/);
      
      // Validate amount is a number between 1 and 200
      expect(typeof transaction.amount).toBe('number');
      expect(transaction.amount).toBeGreaterThanOrEqual(1);
      expect(transaction.amount).toBeLessThanOrEqual(200);
      
      // Validate date format and range
      expect(transaction.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const txnDate = new Date(transaction.date);
      const now = new Date();
      const ninetyDaysAgo = new Date(now.setDate(now.getDate() - 90));
      expect(txnDate).toBeInstanceOf(Date);
      expect(txnDate.getTime()).toBeGreaterThanOrEqual(ninetyDaysAgo.getTime());
    });
  });

  test('should simulate network delay', async () => {
    const startTime = Date.now();
    await getTransactions();
    const endTime = Date.now();
    const elapsed = endTime - startTime;
    expect(elapsed).toBeGreaterThanOrEqual(500);
  });
});
