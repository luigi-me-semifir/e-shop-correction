import CategoryCard from "../categoryCard";
import styles from "./sidebar.module.css";

function Sidebar({ activeCategory, onCategoryChange }) {
  const categories = [
    { id: 1, name: "Électronique", icon: "📱", count: 12, isActive: true },
    { id: 2, name: "Vêtements", icon: "👕", count: 8, isActive: false },
    { id: 3, name: "Maison", icon: "🏠", count: 15, isActive: false },
    { id: 4, name: "Sports", icon: "⚽", count: 6, isActive: false },
    { id: 5, name: "Livres", icon: "📚", count: 10, isActive: false },
    { id: 6, name: "Jouets", icon: "🧸", count: 5, isActive: false },
  ];
  return (
    <aside className={styles.sidebar}>
      <h3 className={styles.title}> Catégories </h3>
      <ul className={styles.categoryList}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            icon={category.icon}
            count={category.count}
            isActive={activeCategory === category.name}
            onClick={() => onCategoryChange(category.name)}
          />
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
