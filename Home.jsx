import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-green-900">
              Connecting farms to families, <span className="text-green-700">fresh from the roots.</span>
            </h1>
            <p className="mt-4 text-gray-700">
              Roots2FarmFresh (R2FF) bridges farmers and families to ensure fair profits, sustainability, and fresh produce straight from the source.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop" className="px-4 py-2 bg-green-700 text-white rounded-md">Shop Fresh</Link>
              <Link to="/farmers/portal" className="px-4 py-2 border border-green-700 text-green-700 rounded-md">Join as Farmer</Link>
            </div>
          </div>
          <img
            src="https://cdn.pixabay.com/photo/2016/11/29/05/08/agriculture-1867203_1280.jpg"
            alt="farm"
            className="rounded-2xl shadow-md"
          />
        </div>
      </section>
    </main>
  );
}
