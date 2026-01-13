import Header from "./components/header";
import Hero from "./components/hero";
import ProductCard from "./components/productCard";
import Sidebar from "./components/sidebar";
import Newsletter from "./components/newsLetter";
import Footer from "./components/footer";
import Badge from "./components/badge";
import styles from "./App.module.css";
function App() {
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
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Hero
          title="🎉 Offres du moment !"
          subtitle="Profitez de -20% sur tous les produits Apple"
          buttonText="Découvrir les offres"
        />
        <section className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>Nos Produits</h2>{" "}
          <div className={styles.contentWrapper}>
            <Sidebar />
            <div className={styles.productsGrid}>
              <ProductCard
                product={products[0]}
                badge={<Badge text="Nouveau" type="new" />}
              />
              <ProductCard
                product={products[1]}
                badge={<Badge text="Best-seller" type="bestseller" />}
              />
              <ProductCard
                product={products[2]}
                badge={<Badge text="-20%" type="promo" />}
              />
              <ProductCard product={products[3]} />
              <ProductCard
                product={products[4]}
                badge={<Badge text="Nouveau" type="new" />}
              />
              <ProductCard
                product={products[5]}
                badge={<Badge text="-15%" type="promo" />}
              />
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
