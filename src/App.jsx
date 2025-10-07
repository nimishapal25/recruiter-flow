import { Route, Routes } from "react-router-dom";
import { ShippingForm } from "./Pages/ShippingForm";
import { ShippingList } from "./Pages/ShippingList";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <div className="flex bg-gray-900 min-h-screen">
      
      <Navbar />
        <Routes>
          <Route path="/add-box" element={<ShippingForm />} />
          <Route path="/list" element={<ShippingList />} />
        </Routes>
    </div>
  );
}

export default App;
