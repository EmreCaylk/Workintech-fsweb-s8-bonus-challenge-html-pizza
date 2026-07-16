import Home from "../assets/Home.png";
import Success from "../assets/Success.png";

export default function BottomImages() {
  return (
    <section className="bottom-images-section">
      <figure className="design-image">
        <img
          src={Home}
          alt="Teknolojik Yemekler pizza anasayfa tasarımı"
        />
      </figure>

      <figure className="design-image">
        <img
          src={Success}
          alt="Tebrikler siparişiniz alındı ekranı"
        />
      </figure>
    </section>
  );
}