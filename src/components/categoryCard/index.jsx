import styles from "./CategoryCard.module.css";

function CategoryCard({ id, name, icon, count, isActive = false }) {
  return (
    <li className={`${styles.categoryItem} ${isActive ? styles.active : ""}`}>
      <a href={`#${name.toLowerCase()}`} className={styles.categoryLink}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.name}>{name}</span>
        <span className={styles.count}>({count})</span>
        <span className={styles.count}>({id})</span>
      </a>
    </li>
  );
}

export default CategoryCard;
