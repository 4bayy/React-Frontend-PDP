import styles from "../../styles/QuantityPicker.module.scss";

interface QuantityPickerProps {
  stock: number;
  value: number;
  setQuantity: (quantity: number) => void;
}

const QuantityPicker = ({
  stock,
  value,
  setQuantity,
}: QuantityPickerProps) => {
  
  const decrease = () => {
    setQuantity(Math.max(1, value - 1));
  };

  const increase = () => {
    setQuantity(Math.min(stock, value + 1));
  };

  return (
    <div className={styles.quantityPicker}>
      <button
        aria-label="Decrease quantity"
        type="button"
        onClick={decrease}
        disabled={value <= 1}
      >
        -
      </button>

      <span>{value}</span>

      <button
        aria-label="Increase quantity"
        type="button"
        onClick={increase}
        disabled={value >= stock}
      >
        +
      </button>
    </div>
  );
};

export default QuantityPicker;