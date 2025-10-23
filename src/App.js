import { useState, useEffect } from 'react';
import './App.css';
import { getTransactions, calculateTransactionPoints } from './mock_services/transactions';
import { Loading } from './components/loading'
import { TotalPoints } from './components/totalPoints'
import { TotalSpent } from './components/totalSpent'
import { TransactionCount } from './components/transactionCount'
import { Header } from './components/header'
import { MonthOverview } from './components/monthOverview'
import { TransactionTable } from './components/transactionTable';
import { RewardsInfo } from './components/rewardsInfo';

// Mock service functions

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState('all');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();
        
        const transactionsWithPoints = data.map(txn => ({
          ...txn,
          points: calculateTransactionPoints(txn.amount)
        }));
        
        setTransactions(transactionsWithPoints);
        setLoading(false);
        
      } catch (error) {
        console.error('Error fetching transactions:', error);
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const calculateMonthlyPoints = () => {
    const monthlyData = {};
    
    transactions.forEach(txn => {
      const date = new Date(txn.date);
      const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      const month = date.toLocaleString('default', { month: 'long' });
      
      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = { points: 0, spent: 0, count: 0, month };
      }
      monthlyData[monthYear].points += txn.points;
      monthlyData[monthYear].spent += txn.amount;
      monthlyData[monthYear].count += 1;
    });

    return monthlyData;
  };

  const totalPoints = transactions.reduce((sum, txn) => sum + txn.points, 0);
  const totalSpent = transactions.reduce((sum, txn) => sum + txn.amount, 0);
  const monthlyData = calculateMonthlyPoints();

  const filteredTransactions = filterMonth === 'all' 
    ? transactions 
    : transactions.filter(txn => {
        const date = new Date(txn.date);
        const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
        return monthYear === filterMonth;
      });

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <TotalPoints points={totalPoints} />
          <TotalSpent amount={totalSpent} />
          <TransactionCount count={transactions.length} />
        </div>

        {/* Monthly Breakdown */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(monthlyData).map(([monthYear, data]) => (
              <MonthOverview key={monthYear} monthYear={monthYear} data={data} />
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Transaction History</h2>
            <select 
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Months</option>
              {Object.keys(monthlyData).map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>

          <TransactionTable transactions={filteredTransactions} />
        </div>

        {/* Rewrds Info */}
        <RewardsInfo totalPoints={totalPoints} />
      </main>
    </div>
  );
}

export default App;
