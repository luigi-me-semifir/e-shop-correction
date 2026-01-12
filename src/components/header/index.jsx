import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.logo}>🛒 E-Shop</h1>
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
            🛒 Panier <span className={styles.cartCount}>0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
export default Header;
