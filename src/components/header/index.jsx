import styles from "./Header.module.css";

function Header({
  cartCount = 0,
  onClearCart,
  searchTerm = "",
  onSearchChange,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.logo}>🛒 E-Shop</h1>
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={onSearchChange}
            className={styles.searchInput}
          />
          {searchTerm && (
            <button
              className={styles.btnClearSearch}
              onClick={() => onSearchChange({ target: { value: "" } })}
              title="Effacer la recherche"
            >
              ✕
            </button>
          )}
        </div>
        <nav className={styles.nav}>
          {" "}
          <a href="#accueil">Accueil</a> <a href="#produits">Produits</a>{" "}
          <a href="#contact">Contact</a>
        </nav>{" "}
        <div className={styles.headerActions}>
          {" "}
          <button className={styles.btnIcon}>🔍</button>
          <button className={styles.btnIcon}>👤</button>
          <button className={styles.btnCart}>
            🛒 Panier <span className={styles.cartCount}>{cartCount}</span>
          </button>
          {/* NOUVEAU : Bouton pour vider le panier */}
          {cartCount > 0 && (
            <button
              className={styles.btnClear}
              onClick={onClearCart}
              title="Vider le panier"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
export default Header;
