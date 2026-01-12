import styles from "./Footer.module.css";
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h4>À propos</h4>
          <p>E-Shop, votre boutique en ligne de confiance depuis 2024.</p>{" "}
        </div>
        <div className={styles.footerSection}>
          <h4>Contact</h4> <p>Email: contact@e-shop.fr</p>{" "}
          <p>Tél: 01 23 45 67 89</p>
        </div>
        <div className={styles.footerSection}>
          <h4>Suivez-nous</h4>
          <div className={styles.socialLinks}>
            <a href="#facebook">Facebook</a> <a href="#instagram">Instagram</a>{" "}
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; 2024 E-Shop. Tous droits réservés.</p>{" "}
      </div>
    </footer>
  );
}
export default Footer;
