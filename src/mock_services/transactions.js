const calculateTransactionPoints = (amount) => {
  let points = 0

  if (amount > 50) {
    points += Math.min(amount, 100) - 50

    if (amount > 100) points += (amount - 100) * 2
  }

  return points
}

const PRODUCT_CATEGORIES = [
  'Electronics', 'Clothing', 'Home & Garden', 'Books',
  'Sports & Outdoors', 'Toys & Games', 'Beauty & Personal Care',
  'Automotive'
]

const RETAILERS = [
  'Online Store', 'Mobile App'
]

const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// return exactly 3 months, not 90 days
// toISOString was causing timezone issues, switched to manual date formatting
const getTransactions = async () => {
  const numTransactions = randomBetween(10, 30)
  const transactions = []

  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth()
  const currentDay = today.getDate()

  const startMonth = currentMonth - 2
  const startYear = currentYear + Math.floor(startMonth / 12)

  // floor( -1/12 ) = -1 and floor( -1 % 12 ) = -1
  // add 12 to ensure positive month
  const normalizedStartMonth = Math.floor(((startMonth % 12) + 12) % 12)

  for (let i = 0; i < numTransactions; i++) {
    const amount = randomBetween(1, 200)

    // Generate a random month within te last 3 months
    const monthOffset = randomBetween(0, 2)
    const txnMonth = normalizedStartMonth + monthOffset
    const txnYear = startYear + Math.floor(txnMonth / 12)
    const normalizedTxnMonth = txnMonth % 12

    // Get random day within that month
    const daysInMonth = new Date(txnYear, normalizedTxnMonth + 1, 0).getDate()
    const maxDay = (normalizedTxnMonth === currentMonth && txnYear === currentYear) ? currentDay : daysInMonth
    const day = randomBetween(1, maxDay)

    // Format date as YYYY-MM-DD without timezone conversion, set to noon to avoid DST issues
    const dateStr = `${txnYear}-${String(normalizedTxnMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')} 12:00:00`

    transactions.push({
      amount,
      id:       `ORD-${String(randomBetween(0, 99999)).padStart(5, '0')}`,
      date:     dateStr,
      category: PRODUCT_CATEGORIES[randomBetween(0, PRODUCT_CATEGORIES.length - 1)],
      channel:  RETAILERS[randomBetween(0, RETAILERS.length - 1)],
      status:   'Completed'
    })
  }

  // Sort by date descending
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date))

  await new Promise(resolve => setTimeout(resolve, 2500))

  return transactions
}

module.exports = {
  calculateTransactionPoints,
  getTransactions
}
