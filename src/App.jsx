import styles from "./App.module.css";
import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import ProductCard from "./components/productCard";
function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Hero />
        <section className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>Nos Produits</h2>{" "}
          <div className={styles.productsGrid}>
            <ProductCard />
            <ProductCard />
            <ProductCard />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
export default App;
