export const MonthOverview = ({ monthYear, data }) => {
  return (
    <div key={monthYear} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-100">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">{monthYear}</h3>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
          {data.count} orders
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Points Earned:</span>
          <span className="font-semibold text-indigo-600">{data.points}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Amount Spent:</span>
          <span className="font-semibold text-gray-900">${data.spent.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
