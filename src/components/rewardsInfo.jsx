export const RewardsInfo = ({ totalPoints }) => {
  return (
    <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-2">How You Earn Points</h3>
          <ul className="space-y-1 text-sm opacity-90">
            <li>• Earn 2 points for every dollar spent over $100</li>
            <li>• Earn 1 point for every dollar spent between $50-$100</li>
            <li>• Points are calculated per transaction</li>
          </ul>
        </div>
        <div className="bg-white bg-opacity-20 rounded-lg px-4 py-3 text-center">
          <p className="text-xs opacity-90 mb-1">Available Points</p>
          <p className="text-2xl font-bold">{totalPoints}</p>
        </div>
      </div>
    </div>
  )
}
