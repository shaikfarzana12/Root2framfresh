export default function Shop() {
  const products = [
    { name: "Tomatoes", price: "₹40/kg", img: "https://cdn.pixabay.com/photo/2018/07/09/21/33/tomatoes-3520002_1280.jpg" },
    { name: "Carrots", price: "₹50/kg", img: "https://cdn.pixabay.com/photo/2016/02/01/17/28/carrots-1177091_1280.jpg" },
    { name: "Potatoes", price: "₹30/kg", img: "https://cdn.pixabay.com/photo/2014/04/10/11/22/potatoes-321795_1280.jpg" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-green-800 text-center">Shop Fresh Produce 🥕</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {products.map((item, i) => (
          <div key={i} className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center">
            <img src={item.img} alt={item.name} className="h-40 w-full object-cover rounded-md" />
            <h3 className="mt-3 text-xl font-semibold text-green-700">{item.name}</h3>
            <p className="text-gray-700">{item.price}</p>
            <button className="mt-3 bg-green-700 text-white px-4 py-2 rounded-md">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}
