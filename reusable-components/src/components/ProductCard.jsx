
/**
 * Displays a single product card.
 *
 * @param {Object} props
 * @param {string} props.name - Product name
 * @param {number} props.price - Product price
 * @param {string} props.category - Product category
 * @param {string} props.image - Product image URL
 */
function ProductCard({ name, price, category, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-info">
        <p className="category">{category}</p>
        <h3>{name}</h3>
        <h4>${price}</h4>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
