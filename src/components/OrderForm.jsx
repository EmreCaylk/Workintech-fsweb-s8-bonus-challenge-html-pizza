const ingredients = [
  "Pepperoni",
  "Sosis",
  "Kanada Jambonu",
  "Tavuk Izgara",
  "Soğan",
  "Domates",
  "Mısır",
  "Sucuk",
  "Jalapeno",
  "Sarımsak",
  "Biber",
  "Ananas",
  "Kabak",
];

export default function OrderForm() {
  return (
    <section id="order-form" className="order-section">
      <div className="order-container">
        <nav className="breadcrumb">
          <a href="/">Anasayfa</a>
          <span>/</span>
          <strong>Sipariş Oluştur</strong>
        </nav>

        <article className="pizza-details">
          <h1>Position Absolute Acı Pizza</h1>

          <div className="price-row">
            <strong>85.50₺</strong>

            <div>
              <span>4.9</span>
              <span>(200)</span>
            </div>
          </div>

          <p>
            Frontend Dev olarak hâlâ position absolute kullanıyorsan bu çok acı
            pizza tam sana göre. Pizza, domates, peynir ve seçtiğin malzemelerle
            hazırlanır.
          </p>
        </article>

        <form className="pizza-form">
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
            <label htmlFor="name">
              İsminiz <span>*</span>
            </label>

            <input
              id="name"
              type="text"
              name="name"
              minLength="3"
              placeholder="İsminizi yazınız"
            />
          </div>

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
              <button type="button">-</button>
              <span>1</span>
              <button type="button">+</button>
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

              <button type="submit" className="submit-button">
                SİPARİŞ VER
              </button>
            </section>
          </div>
        </form>
      </div>
    </section>
  );
}