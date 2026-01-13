import styles from "./Newsletter.module.css";

function Newsletter() {
  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h3 className={styles.title}>📬 Inscrivez-vous à notre newsletter</h3>
          <p className={styles.description}>
            Recevez nos offres exclusives, nouveautés et promotions directement
            dans votre boîte mail !
          </p>
        </div>
        <div className={styles.form}>
          <input
            type="email"
            placeholder="Entrez votre email"
            className={styles.input}
          />
          <button className={styles.button}>S'abonner</button>
        </div>
        <p className={styles.disclaimer}>
          🔒 Vos données sont protégées. Pas de spam, désinscription facile.
        </p>
      </div>
    </section>
  );
}

export default Newsletter;
