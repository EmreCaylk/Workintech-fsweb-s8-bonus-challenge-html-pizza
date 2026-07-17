import Header from "../components/Header";
import OrderForm from "../components/OrderForm";
import BottomImages from "../components/BottomImages";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <OrderForm />
        <BottomImages />
      </main>

      <Footer />
    </>
  );
}