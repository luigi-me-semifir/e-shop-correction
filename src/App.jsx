import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import Newsletter from "./components/newsLetter";
import ProductCard from "./components/productCard";
import Sidebar from "./components/sidebar";
import styles from "./App.module.css";
function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Hero />
        <section className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>Nos Produits</h2>{" "}
          <div className={styles.ContentWrapper}>
            <Sidebar />
            <div className={styles.productsGrid}>
              <ProductCard />
              <ProductCard />
              <ProductCard />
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
