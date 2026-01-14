import styles from "./ProductCard.module.css";
function ProductCard({ product, badge, onAddToCart, viewMode = "grid" }) {
  const { title, description, price, image } = product;
  return (
    <article
      className={`${styles.productCard} ${
        viewMode === "list" ? styles.productCardList : ""
      }`}
    >
      <div className={styles.productImage}>
        <img src={image} alt={title} />
        {/* Badge positionné en haut à droite de l'image */}
        {badge && <div className={styles.badgeContainer}>{badge}</div>}
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{title}</h3>
        <p className={styles.productDescription}>{description}</p>
        <div className={styles.productFooter}>
          <span className={styles.productPrice}>{price.toFixed(2)} €</span>
          <button className={styles.btnAddToCart} onClick={onAddToCart}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}
export default ProductCard;
