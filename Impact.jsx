export default function Impact() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12 text-center">
      <h2 className="text-3xl font-bold text-green-800">Our Sustainability Impact 🌿</h2>
      <p className="mt-4 text-gray-700">
        10% of all R2FF products are donated to feed the needy. We also reduce food waste through optimized inventory and cold storage management.
      </p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">🥬 <br /> 2 Tons Donated</div>
        <div className="bg-white p-6 rounded-lg shadow">🌾 <br /> 150+ Farmers Supported</div>
        <div className="bg-white p-6 rounded-lg shadow">🌍 <br /> 25% Food Waste Reduced</div>
      </div>
    </section>
  );
}
