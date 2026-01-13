import CategoryCard from "../categoryCard";
import styles from "./sidebar.module.css";

function Sidebar() {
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
          <CategoryCard key={category.id} {...category} />
        ))}
        {/* <CategoryCard
          name="Électronique"
          icon="📱"
          count={12}
          isActive={true}
        />
        <CategoryCard name="Vêtements" icon="👕" count={8} isActive={false} />
        <CategoryCard name="Maison" icon="🏠" count={15} isActive={false} />
        <CategoryCard name="Sports" icon="⚽" count={6} isActive={false} />
        <CategoryCard name="Livres" icon="📚" count={10} isActive={false} /> */}
      </ul>
    </aside>
  );
}

export default Sidebar;
