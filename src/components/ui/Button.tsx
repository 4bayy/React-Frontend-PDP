import styles from "../../styles/Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
}

const Button = ({
  children,
  onClick,
  disabled = false,
  fullWidth = false,
  type = "button",
}: ButtonProps) => {
  return (
    <button
      aria-label="Button"
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${
        fullWidth ? styles.fullWidth : ""
      }`}
    >
      {children}
    </button>
  );
};

export default Button;