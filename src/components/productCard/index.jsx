import styles from "./ProductCard.module.css";
function ProductCard() {
  return (
    <article className={styles.productCard}>
      <div className={styles.productImage}>
        <img
          src="https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg"
          alt="Produit"
        />{" "}
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>Nom du produit</h3>{" "}
        <p className={styles.productDescription}>
          Description courte du produit qui donne envie d'acheter.{" "}
        </p>
        <div className={styles.productFooter}>
          <span className={styles.productPrice}>29.99 €</span>{" "}
          <button className={styles.btnAddToCart}>Ajouter au panier</button>{" "}
        </div>
      </div>
    </article>
  );
}
export default ProductCard;
