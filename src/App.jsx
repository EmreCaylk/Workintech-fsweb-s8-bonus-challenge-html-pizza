import Header from "./Components/Header";
import OrderForm from "./Components/OrderForm";
import BottomImages from "./Components/BottomImages";
import Footer from "./Components/Footer";

import "./App.css";

export default function App() {
  return (
    <div className="page">
      <Header />

      <main>
        <OrderForm />
        <BottomImages />
      </main>

      <Footer />
    </div>
  );
}