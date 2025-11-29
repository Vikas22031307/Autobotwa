export default function Pricing() {
  return (
    <div className="w-full py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Pricing</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded">
            <h3 className="text-xl font-bold mb-3">Basic</h3>
            <p className="text-2xl font-bold mb-3">$9/mo</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded">
              Select
            </button>
          </div>

          <div className="p-6 border rounded">
            <h3 className="text-xl font-bold mb-3">Pro</h3>
            <p className="text-2xl font-bold mb-3">$19/mo</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded">
              Select
            </button>
          </div>

          <div className="p-6 border rounded">
            <h3 className="text-xl font-bold mb-3">Enterprise</h3>
            <p className="text-2xl font-bold mb-3">$49/mo</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded">
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
