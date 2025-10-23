# Rewards Points Calculator

A React-based application that calculates and displays customer rewards points earned from purchases over a three-month period.

## Features

- **Rewards Calculation**: Automatically calculates points based on purchase amounts
  - 2 points for every dollar spent over $100
  - 1 point for every dollar spent between $50-$100
- **Monthly Breakdown**: View rewards and spending statistics organized by month
- **Transaction History**: Browse all transactions with filtering by month
- **Responsive Design**: Works seamlessly on desktop and mobile devices using Tailwind CSS

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`.

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
  App.js                # Main application component
  App.css               # Global styles
  index.js              # Application entry point
  components/           # Reusable React components
    header.jsx
    monthOverview.jsx
    totalPoints.jsx
    totalSpent.jsx
    transactionCount.jsx
    transactionTable.jsx
    rewardsInfo.jsx
    loading.jsx
  mock_services/        # Mock API services
    transactions.js     # Transaction data generation and calculation logic
    transactions.test.js
```

## How It Works

1. **Data Fetching**: On load, the app simulates an API call to fetch transaction data (2.5s delay)
2. **Points Calculation**: Each transaction's points are calculated based on the rewards rules
3. **Data Organization**: Transactions are grouped by month for easy analysis
4. **Rendering**: Results are displayed in an interactive dashboard with filtering capabilities

## Technologies

- **React 19**: UI framework
- **Tailwind CSS**: Styling and responsive design
- **JavaScript (ES6+)**: No TypeScript, as per requirements

## Notes

- Transaction data is randomly generated on each load to demonstrate the solution
- The mock API call includes a 2.5-second delay to simulate real network behavior
- All state management is done with React hooks (useState, useEffect)
- No external state management libraries (Redux, Zustand, etc.) are used
