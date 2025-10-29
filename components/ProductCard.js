export default function ProductCard({ product }) {
  const { name, price, oldPrice, image } = product;
  return (
    <div className="product-card">
      <div className="product-thumb" style={{ backgroundImage: `url(${image})` }} />
      <div className="product-info">
        <div>
          <div style={{ fontWeight: 700 }}>{name}</div>
          <div className="price">${price} {oldPrice ? <small>${oldPrice}</small> : null}</div>
        </div>
        <div className="badge"><span className="dot" /> In stock</div>
      </div>
      <div className="product-actions">
        <button className="pill">Wishlist</button>
        <button className="pill primary">Add to cart</button>
      </div>
    </div>
  );
}


