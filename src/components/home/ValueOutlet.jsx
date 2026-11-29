import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import useProducts from "../../hooks/useProducts";
import formatPrice from "../../utils/formatPrice";

export default function ValueOutlet() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <section className="value-outlet" id="open-box">
        <p className="value-outlet_status">Loading featured deals…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="value-outlet" id="open-box" role="alert">
        <p className="value-outlet_status">
          We couldn’t load featured deals: {error}
        </p>
      </section>
    );
  }

  const deals = products
    .filter(
      (product) =>
        Number.isFinite(product.originalPrice) &&
        product.originalPrice > product.price,
    )
    .sort(
      (a, b) =>
        (b.originalPrice - b.price) / b.originalPrice -
        (a.originalPrice - a.price) / a.originalPrice,
    )
    .slice(0, 3);

  return (
    <section className="value-outlet" id="open-box">
      <div className="value-outlet_header">
        <div>
          <p className="value-outlet_eyebrow">Good tech, better value</p>
          <h2 className="value-outlet_title">Featured deals</h2>
        </div>
        <Link to="/shop?deals=true" className="value-outlet_link">
          Explore the deals <ArrowRight size={17} />
        </Link>
      </div>
      {deals.length > 0 ? (
        <div className="value-outlet_grid">
          {deals.map((product) => {
            const savings = Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) *
                100,
            );

            return (
              <article className="value-outlet_card" key={product.id}>
                <div className="value-outlet_body">
                  <span className="value-outlet_badge">SAVE {savings}%</span>
                  <h3>
                    <Link to={`/productdetail/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>
                  <p>{product.description}</p>
                </div>
                <div className="value-outlet_footer">
                  <div className="value-outlet_prices">
                    <del>{formatPrice(product.originalPrice)}</del>
                    <strong>{formatPrice(product.price)}</strong>
                  </div>
                  <Link
                    className="value-outlet_action"
                    to={`/productdetail/${product.id}`}
                  >
                    Explore
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="value-outlet_status">No featured deals right now.</p>
      )}
    </section>
  );
}
