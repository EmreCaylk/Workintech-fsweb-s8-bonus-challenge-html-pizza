import { useState } from "react";
import axios from "axios";
import { useHistory } from "react-router-dom";

const ingredients = [
  "Pepperoni",
  "Sosis",
  "Kanada Jambonu",
  "Tavuk Izgara",
  "Kabak",
  "Soğan",
  "Domates",
  "Mısır",
  "Sucuk",
  "Jalapeno",
  "Sarımsak",
  "Biber",
  "Ananas",
];

export default function OrderForm() {
  const history = useHistory();

  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [requestError, setRequestError] = useState("");

  const increaseQuantity = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prevQuantity) =>
      prevQuantity > 1 ? prevQuantity - 1 : 1
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setIsLoading(true);
    setRequestError("");

    const orderData = {
      pizza: "Position Absolute Acı Pizza",
      quantity: quantity,
      price: 85.5,
      selectionsPrice: 25,
      totalPrice: 110.5,
    };

    axios
      .post("https://reqres.in/api/pizza", orderData, {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "reqres-free-v1",
        },
      })
      .then((response) => {
        console.log(orderData);
        console.log(response.data);

        history.push("/success");
      })
      .catch((error) => {
        console.error(error);
        console.error(error.response?.data);
        console.error(error.response?.status);

        setRequestError("Sipariş isteği başarısız oldu.");

    
        history.push("/success");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section id="order-form" className="order-section">
      <div className="order-container">
        <article className="pizza-details">
          <h1>Position Absolute Acı Pizza</h1>

          <div className="price-row">
            <strong>85.50₺</strong>
          </div>

          <p>
            Frontend Dev olarak hâlâ position absolute kullanıyorsan bu çok acı
            pizza tam sana göre. Pizza, domates, peynir ve seçtiğin
            malzemelerle kaplanmış, daha sonra geleneksel olarak odun ateşinde
            bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak,
            düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli
            lezzetli bir yemektir. Küçük pizzaya bazen pizzetta denir.
          </p>
        </article>

        <form className="pizza-form" onSubmit={handleSubmit}>
          <div className="form-selection-row">
            <fieldset className="size-group">
              <legend>
                Boyut Seç <span>*</span>
              </legend>

              <label>
                <input type="radio" name="size" value="Küçük" />
                Küçük
              </label>

              <label>
                <input type="radio" name="size" value="Orta" />
                Orta
              </label>

              <label>
                <input type="radio" name="size" value="Büyük" />
                Büyük
              </label>
            </fieldset>

            <div className="dough-group">
              <label htmlFor="dough">
                Hamur Seç <span>*</span>
              </label>

              <select id="dough" name="dough">
                <option value="">Hamur Kalınlığı</option>
                <option value="İnce">İnce</option>
                <option value="Normal">Normal</option>
                <option value="Kalın">Kalın</option>
              </select>
            </div>
          </div>

          <fieldset className="ingredients-group">
            <legend>Ek Malzemeler</legend>

            <p>En fazla 10 malzeme seçebilirsiniz. 5₺</p>

            <div className="ingredients-list">
              {ingredients.map((ingredient) => (
                <label key={ingredient}>
                  <input
                    type="checkbox"
                    name="ingredients"
                    value={ingredient}
                  />

                  <span>{ingredient}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="form-group">
            <label htmlFor="note">Sipariş Notu</label>

            <textarea
              id="note"
              name="note"
              rows="4"
              placeholder="Siparişine eklemek istediğin bir not var mı?"
            />
          </div>

          <div className="order-bottom">
            <div className="quantity">
              <button type="button" onClick={decreaseQuantity}>
                -
              </button>

              <span>{quantity}</span>

              <button type="button" onClick={increaseQuantity}>
                +
              </button>
            </div>

            <section className="order-summary">
              <div className="summary-content">
                <h2>Sipariş Toplamı</h2>

                <p>
                  <span>Seçimler</span>
                  <span>25.00₺</span>
                </p>

                <p className="total">
                  <span>Toplam</span>
                  <span>110.50₺</span>
                </p>
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? "GÖNDERİLİYOR..." : "SİPARİŞ VER"}
              </button>

              {requestError && (
                <p className="request-error">{requestError}</p>
              )}
            </section>
          </div>
        </form>
      </div>
    </section>
  );
}