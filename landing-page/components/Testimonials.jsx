export default function Testimonials() {
  return (
    <div className="w-full bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Testimonials</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border rounded">
            <p>"Very nice website!"</p>
            <h4 className="mt-3 font-semibold">- Rahul</h4>
          </div>

          <div className="p-6 bg-white border rounded">
            <p>"Loved the design."</p>
            <h4 className="mt-3 font-semibold">- Sneha</h4>
          </div>

          <div className="p-6 bg-white border rounded">
            <p>"Clean and simple UI."</p>
            <h4 className="mt-3 font-semibold">- Akash</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
