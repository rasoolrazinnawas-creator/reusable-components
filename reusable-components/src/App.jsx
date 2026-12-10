import Navbar from "./components/Navbar";
import SectionTitle from "./components/SectionTitle";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Classic Sneakers",
      price: 59,
      category: "Footwear",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
      id: 2,
      name: "Modern Watch",
      price: 89,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
      id: 3,
      name: "Travel Backpack",
      price: 45,
      category: "Bags",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
      id: 4,
      name: "Classic Sunglasses",
      price: 35,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    }
  ];

  return (
    <div>
      <Navbar />

      <main id="home">
        <SectionTitle
          title="Our Latest Collection"
          subtitle="Discover products that match your style."
        />

        <section className="products" id="products">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              image={product.image}
            />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
