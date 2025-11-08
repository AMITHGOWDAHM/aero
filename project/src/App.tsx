import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import BusinessGrowth from "./components/BusinessGrowth";
import ProductTurbo from "./pages/ProductTurbo";  // ✅ Product Page
import FloatingButtons from "./components/FloatingButtons";
import BottomBar from "./components/BottomBar";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import ProductSection from "./components/ProductSection";
import AppsSection from "./components/AppsSection";
import TechnologySection from "./components/TechnologySection";

import Distributor from "./pages/Distributor";
import TcoCalculator from "./components/TcoCalculator";
import Product from "./pages/Product"; 


function App(): JSX.Element {
  return (
    <Router>
      <div className="min-h-screen bg-white relative pb-[70px] overflow-x-hidden">
        <Header />

        <main>
          <Routes>
            {/* 🏠 Home Page */}
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <BusinessGrowth />
                  <ProductSection />
                <TcoCalculator />
                  <AppsSection />
                  <TechnologySection />
                  <Footer />
                </>
              }
            />

            {/* 🚛 Product Page */}
            <Route path="/products" element={<Product />} />

            {/* 📞 Contact Page */}
            <Route path="/contact" element={<Contact />} />

            {/* 🧾 Book a Test Ride Page */}
            <Route path="/distributor" element={<Distributor />} />
            


          </Routes>
        </main>

        <FloatingButtons />
        <BottomBar />
      </div>
    </Router>
  );
}

export default App;
