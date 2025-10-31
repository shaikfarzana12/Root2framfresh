export default function FarmerPortal() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-green-800 text-center">Farmer Portal</h2>
      <p className="text-gray-700 text-center mt-4">
        Register and upload your harvest to connect directly with R2FF warehouses.
      </p>
      <form className="mt-8 bg-white shadow-md p-6 rounded-lg space-y-4">
        <input type="text" placeholder="Farmer Name" className="w-full border p-2 rounded" />
        <input type="text" placeholder="Crop Type" className="w-full border p-2 rounded" />
        <input type="number" placeholder="Quantity (kg)" className="w-full border p-2 rounded" />
        <button className="bg-green-700 text-white px-4 py-2 rounded-md">Submit</button>
      </form>
    </section>
  );
}
