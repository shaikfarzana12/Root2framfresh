import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center text-green-800 font-bold text-xl">
          🌱 <span className="ml-1">R2FF</span>
        </Link>
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/" className="hover:text-green-800">Home</Link>
          <Link to="/about" className="hover:text-green-800">About</Link>
          <Link to="/farmers" className="hover:text-green-800">Farmers</Link>
          <Link to="/shop" className="hover:text-green-800">Shop Fresh</Link>
          <Link to="/impact" className="hover:text-green-800">Impact</Link>
          <Link to="/contact" className="hover:text-green-800">Contact</Link>
        </div>
        <div className="flex items-center space-x-2">
          <Link to="/farmers/portal" className="px-3 py-1 bg-green-700 text-white rounded-md text-sm">Farmer Portal</Link>
          <Link to="/shop" className="px-3 py-1 border border-green-700 text-green-700 rounded-md text-sm">Shop</Link>
        </div>
      </div>
    </nav>
  );
}
