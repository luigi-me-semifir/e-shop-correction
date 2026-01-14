import styles from "./CategoryCard.module.css";

function CategoryCard({ name, icon, count, isActive = false, onClick }) {
  return (
    <li className={`${styles.categoryItem} ${isActive ? styles.active : ""}`}>
      <button className={styles.categoryLink} onClick={onClick}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.name}>{name}</span>
        <span className={styles.count}>({count})</span>
      </button>
    </li>
  );
}

export default CategoryCard;
