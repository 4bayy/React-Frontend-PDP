import styles from "../styles/ProductDetailPage.module.scss";
import Productgallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import { useEffect, useState } from "react";
import { getProduct } from "../services/product.services";
import type { Product } from "../types/productType";

export default function ProductDetailPage() {

   const [product, setProduct] = useState<Product | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

    useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProduct("189");
        setProduct(data as Product);
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, []);
  
   if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  if (!product) return <p>Product not found</p>;

  console.log("Product Data:", product);
  return (
    <section className={styles.productPage}>
      <div className={styles.gallery}>
        <Productgallery images={product.images} />
      </div>

      <div className={styles.productInfo}>
        <ProductInfo product={product} />
      </div>
    </section>
  );
}
