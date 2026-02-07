export default function SubscriptionsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Subscriptions</h2>

      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <p className="text-gray-600 mb-2">You don't have any active subscriptions.</p>
        <p className="text-gray-500 text-sm">
          Create a subscription during checkout to receive regular meal kit deliveries.
        </p>
      </div>
    </div>
  );
}
