import styles from "./sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h3 className={styles.title}> Catégories </h3>
      <ul className={styles.categoryList}>
        <li className={styles.categoryItem}>
          <a href="#electronique">📱 Électronique</a>
        </li>
        <li className={styles.categoryItem}>
          <a href="#vetements">👕 Vêtements</a>
        </li>
        <li className={styles.categoryItem}>
          <a href="#maison">🏠 Maison</a>
        </li>
        <li className={styles.categoryItem}>
          <a href="#sports">⚽ Sports</a>
        </li>
        <li className={styles.categoryItem}>
          <a href="#livres">📚 Livres</a>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
