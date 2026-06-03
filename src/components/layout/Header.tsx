import { ShoppingCart } from "lucide-react";
import styles from "../../styles/Header.module.scss";

interface HeaderProps {
  cartCount?: number;
}

export default function Header({
  cartCount = 0,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        ShoeStore
      </div>

      <div className={styles.actions}>
         <button className={styles.loginBtn}>
          Login
        </button>

        <button className={styles.cartBtn}>
          <ShoppingCart size={22} />

          {cartCount > 0 && (
            <span className={styles.badge}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}