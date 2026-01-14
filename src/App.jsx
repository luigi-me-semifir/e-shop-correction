import { useState } from "react";
import Header from "./components/header";
import Hero from "./components/hero";
import ProductCard from "./components/productCard";
import Sidebar from "./components/sidebar";
import Newsletter from "./components/newsLetter";
import Footer from "./components/footer";
import Badge from "./components/badge";
import styles from "./App.module.css";
function App() {
  // State pour le compteur du panier
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [notification, setNotification] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const products = [
    {
      id: 1,
      title: "iPhone 15 Pro",
      description: "Le smartphone le plus puissant d'Apple avec puce A17 Pro.",
      price: 1229,
      image:
        "https://img-api.mac4ever.com/1200/0/b8295e26fb_apple-iphone-15-pro.png",
      category: "Électronique",
    },
    {
      id: 2,
      title: "MacBook Air M3",
      description: "Ultra-léger et performant pour le travail et les loisirs.",
      price: 1299,
      image:
        "https://www.notebookcheck.biz/fileadmin/Notebooks/Apple/MacBook_Air_13_M3_10C_GPU/IMG_2758.JPG",
      category: "Électronique",
    },
    {
      id: 3,
      title: "AirPods Pro 2",
      description: "Écouteurs sans fil avec réduction de bruit active.",
      price: 279,
      image:
        "https://i0.wp.com/kingland.fr/wp-content/uploads/AirPods-Pro-2-Revolution-Audio-et-Sante-Auditive-Integree-1.png",
      category: "Électronique",
    },
    {
      id: 4,
      title: "T-shirt Premium",
      description: "T-shirt en coton bio, confortable et élégant.",
      price: 29.99,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAX1GynEBxoObre7jdF86hTE4WO6NHpDNLw&s",
      category: "Vêtements",
    },
    {
      id: 5,
      title: "Jean Slim Fit",
      description: "Jean moderne avec coupe ajustée et finition premium.",
      price: 79.99,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAZDwsvBN21U8me9g4-hkroLBbAo0aJBV-UA&s",
      category: "Vêtements",
    },
    {
      id: 6,
      title: "Casquette Sport",
      description: "Casquette respirante idéale pour vos activités sportives.",
      price: 24.99,
      image:
        "https://photo.i-run.com/nike-casquette-aw84-m-accessoires-90282-1-fz.jpg",
      category: "Vêtements",
    },
  ];

  // Fonction pour ajouter un produit au panier
  const handleAddToCart = (product) => {
    setCartCount(cartCount + 1);
    setNotification(`${product.title} ajouté au panier !`);

    // NOUVEAU : Masquer la notification après 3 secondes
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Fonction pour vider le panier avec confirmation
  const handleClearCart = () => {
    if (cartCount === 0) {
      setNotification("Le panier est déjà vide !");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Demander confirmation
    const confirmed = window.confirm(
      `Voulez-vous vraiment vider le panier ? (${cartCount} article${
        cartCount > 1 ? "s" : ""
      })`
    );

    if (confirmed) {
      setCartCount(0);
      setNotification("Panier vidé avec succès !");
      setTimeout(() => setNotification(null), 3000);
    }
  };

  // NOUVEAU : Fonction pour changer de catégorie
  const handleCategoryChange = (categoryName) => {
    setActiveCategory(categoryName);
    console.log(`Catégorie sélectionnée : ${categoryName}`);
  };

  // Gérer la recherche de produits
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // NOUVEAU : Filtrer les produits selon la catégorie
  const filteredProducts = products
    .filter(
      (product) =>
        activeCategory === "Tous" || product.category === activeCategory
    )
    .filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Gérer le mode d'affichage
  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  return (
    <div className={styles.app}>
      <Header
        cartCount={cartCount}
        onClearCart={handleClearCart}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />
      {notification && (
        <div className={styles.notification}>✅ {notification}</div>
      )}
      <main className={styles.main}>
        <Hero
          title="🎉 Offres du moment !"
          subtitle="Profitez de -20% sur tous les produits Apple"
          buttonText="Découvrir les offres"
        />
        <section className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>
            {searchTerm
              ? `Résultats pour "${searchTerm}" (${filteredProducts.length})`
              : activeCategory === "Tous"
              ? "Nos Produits"
              : `Catégorie : ${activeCategory}`}
          </h2>
          {/* NOUVEAU : Boutons de vue */}
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewBtn} ${
                viewMode === "grid" ? styles.viewBtnActive : ""
              }`}
              onClick={() => handleViewModeChange("grid")}
              title="Vue grille"
            >
              ▦
            </button>
            <button
              className={`${styles.viewBtn} ${
                viewMode === "list" ? styles.viewBtnActive : ""
              }`}
              onClick={() => handleViewModeChange("list")}
              title="Vue liste"
            >
              ☰
            </button>
          </div>
          <div className={styles.contentWrapper}>
            <Sidebar
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
            <div
              className={
                viewMode === "grid" ? styles.productsGrid : styles.productsList
              }
            >
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => handleAddToCart(product)}
                  />
                ))
              ) : (
                <div className={styles.noResults}>
                  <p>😕 Aucun produit trouvé</p>
                  <p>Essayez d'autres mots-clés ou parcourez nos catégories</p>
                </div>
              )}
            </div>
          </div>
        </section>
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
export default App;
