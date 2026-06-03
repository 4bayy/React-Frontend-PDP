
import styles from "../../styles/SizeSelector.module.scss";


type SizeOption = {
  size: string;
  stock: number;
};

interface SizeSelectorProps {
  sizes: SizeOption[];
  selectedSize: string | null;
  onSelect: (size: string) => void;
}

const SizeSelector = ({
  sizes,
  onSelect,
}: SizeSelectorProps) => {
  return (
    <div className={styles.sizeGrid}>
      <h4>Select Size</h4>

      <div className={styles.sizeGrid}>
        {sizes.map((item) => {
          const isSoldOut = item.stock === 0;
          const isLowStock = item.stock > 0 && item.stock <= 2;

          return (
            <button
              key={item.size}
              type="button"
              disabled={isSoldOut}
              onClick={() => onSelect(item.size)}
              className={styles.sizeBtn}
            >
              <span>{item.size}</span>

              {isLowStock && (
                <small>Only {item.stock} left</small>
              )}

              {isSoldOut && (
                <small className={styles.soldOut}>Sold Out</small>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SizeSelector;