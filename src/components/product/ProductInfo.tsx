import { useEffect, useState } from "react";
import styles from "../../styles/ProductInfo.module.scss";
import Swatch from "../ui/Swatch";
import SizeSelector from "./SizeSelector";
import QuantityPicker from "../ui/QuantityPicker";
import ProductDetails from "./ProductDetails";
import { sizes, colors } from "../../data/demoData";
import type { Product } from "../../types/productType";
import Button from "../ui/Button";
import React from "react";

export default function ProductInfo({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const selectedVariant = selectedSize
    ? sizes.find((s) => s.size === selectedSize)
    : null;

  console.log("Selected Variant:", selectedVariant);
  console.log("Selected Color:", selectedColor);
  console.log("Selected Size:", selectedSize);
  console.log("Selected Quantity:", quantity);

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert("Please select color and size before adding to cart.");
      return;
    }
    const cartItem = {
      id: crypto.randomUUID(),
      productId: product.id,
      name: product.title,
      color: selectedColor,
      size: selectedSize,
      quantity,
      price: product.price,
    };

    console.log("Adding to cart:", cartItem);
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    existingCart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(existingCart));
  };

  // sale price calculated every render so used usememo
  const calculateSalePrice = React.useMemo(() => {
    return (price: number, discount: number) => {
      const salePrice = price - (price * discount) / 100;
      return salePrice;
    };
  }, []);

  
  useEffect(() => {
    setQuantity(1);
  }, [selectedSize]);

  return (
    <div className={styles.container}>
      <div>
        <span className={styles.offer}>25% OFF</span>
      </div>

      <h2 className={styles.brand}>{product.brand}</h2>

      <h1 className={styles.title}>{product.title}</h1>

      <div>
        <h3>Choose Color</h3>

        <Swatch colors={colors} onSelect={setSelectedColor} />
        {selectedColor && <p>Selected: {selectedColor}</p>}
      </div>
      <div>
        <SizeSelector
          sizes={sizes}
          selectedSize={selectedSize}
          onSelect={setSelectedSize}
        />
        <QuantityPicker
          stock={selectedVariant ? selectedVariant.stock : 0}
          value={quantity}
          setQuantity={setQuantity}
        />
      </div>

      <div>
        <span className={styles.salePrice}>
          {" "}
          ₹
          {calculateSalePrice(
            product.price,
            product.discountPercentage,
          ).toFixed(2)}
        </span>
        <span className={styles.originalPrice}>
          ₹{product.price.toLocaleString()}
        </span>
      </div>
      {selectedVariant?.stock === 0 && (
        <p className={styles.outOfStock}>Out of Stock</p>
      )}

      <Button onClick={handleAddToCart} disabled={selectedVariant?.stock === 0}>
        Add to Cart
      </Button>
      <ProductDetails
        description={product.description}
        reviews={product.reviews}
      />
    </div>
  );
}
