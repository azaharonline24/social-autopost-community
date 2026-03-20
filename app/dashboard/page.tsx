export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-gray-600">Welcome to Social Autopost. Select a section from the sidebar.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="border rounded-lg p-6">
          <h3 className="font-semibold mb-2">📝 Posts</h3>
          <p className="text-2xl font-bold">0</p>
          <p className="text-sm text-gray-500">Scheduled this week</p>
        </div>
        <div className="border rounded-lg p-6">
          <h3 className="font-semibold mb-2">📱 Accounts</h3>
          <p className="text-2xl font-bold">0</p>
          <p className="text-sm text-gray-500">Connected platforms</p>
        </div>
        <div className="border rounded-lg p-6">
          <h3 className="font-semibold mb-2">🤖 AI Credits</h3>
          <p className="text-2xl font-bold">100</p>
          <p className="text-sm text-gray-500">Remaining this month</p>
        </div>
      </div>
    </div>
  );
}
