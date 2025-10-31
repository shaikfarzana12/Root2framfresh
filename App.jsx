import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Farmers from "./pages/Farmers";
import FarmerPortal from "./pages/FarmerPortal";
import Shop from "./pages/Shop";
import WarehouseDashboard from "./pages/WarehouseDashboard";
import Impact from "./pages/Impact";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-green-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/farmers/portal" element={<FarmerPortal />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/warehouse" element={<WarehouseDashboard />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
