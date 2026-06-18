import { BrowserRouter, Routes, Route } from "react-router-dom";
import SideBar from "./components/SideBar";
import ProductPage from "./pages/ProductPage";
import Home from "./pages/Home";
import "./components/side-bar.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <SideBar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;