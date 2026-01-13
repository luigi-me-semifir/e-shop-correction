import styles from "./Hero.module.css";

function Hero({
  title = "Bienvenue sur E-Shop",
  subtitle = "Découvrez nos produits de qualité à prix imbattables",
  buttonText = "Voir les produits",
  onButtonClick,
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <button className={styles.btnPrimary} onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </section>
  );
}

export default Hero;
