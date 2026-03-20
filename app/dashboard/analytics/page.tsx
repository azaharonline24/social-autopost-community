export default function AnalyticsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">📈 Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="border rounded-lg p-6 bg-white">
          <p className="text-sm text-gray-500 mb-1">Total Posts</p>
          <p className="text-3xl font-bold">0</p>
          <p className="text-xs text-green-600 mt-1">+0 this week</p>
        </div>
        <div className="border rounded-lg p-6 bg-white">
          <p className="text-sm text-gray-500 mb-1">Total Engagement</p>
          <p className="text-3xl font-bold">0</p>
          <p className="text-xs text-gray-400 mt-1">likes + comments + shares</p>
        </div>
        <div className="border rounded-lg p-6 bg-white">
          <p className="text-sm text-gray-500 mb-1">Followers Gained</p>
          <p className="text-3xl font-bold">0</p>
          <p className="text-xs text-gray-400 mt-1">across all platforms</p>
        </div>
        <div className="border rounded-lg p-6 bg-white">
          <p className="text-sm text-gray-500 mb-1">AI Credits Used</p>
          <p className="text-3xl font-bold">0</p>
          <p className="text-xs text-gray-400 mt-1">this month</p>
        </div>
      </div>

      <div className="border rounded-lg p-6 bg-white">
        <h2 className="text-lg font-semibold mb-4">Platform Performance</h2>
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-4">📊</p>
          <p>Connect accounts and start posting to see analytics.</p>
        </div>
      </div>
    </div>
  );
}
