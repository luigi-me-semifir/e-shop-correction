import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h2>Bienvenue sur E-Shop</h2>
        <p>Découvrez nos produits de qualité à prix imbattables</p>
        <button className={styles.btnPrimary}>Voir les produits</button>
      </div>
    </section>
  );
}

export default Hero;
