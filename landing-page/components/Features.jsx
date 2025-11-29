export default function Features() {
  return (
    <div className="w-full py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded">
            <h3 className="text-xl font-semibold mb-2">Fast</h3>
            <p className="text-gray-600">Our website loads very quickly.</p>
          </div>

          <div className="p-6 border rounded">
            <h3 className="text-xl font-semibold mb-2">Simple</h3>
            <p className="text-gray-600">Easy to understand and use.</p>
          </div>

          <div className="p-6 border rounded">
            <h3 className="text-xl font-semibold mb-2">Responsive</h3>
            <p className="text-gray-600">Works well on all devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
