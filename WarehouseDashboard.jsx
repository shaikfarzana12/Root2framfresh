export default function WarehouseDashboard() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-green-800 text-center">Warehouse Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-green-700">Storage Capacity</h3>
          <p>85% utilized</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-green-700">Inventory Items</h3>
          <p>240 kg Vegetables</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-green-700">Daily Sales</h3>
          <p>₹12,300</p>
        </div>
      </div>
    </section>
  );
}
