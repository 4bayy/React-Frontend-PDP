import styles from "../../styles/DotNavigator.module.scss";

type DotNavigatorProps = {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function DotNavigator({
  count,
  activeIndex,
  onSelect,
}: DotNavigatorProps) {
  return (
    <div className={styles.mobileDots}>
      {Array.from({ length: count }).map((_, index) => (
        <button
          type="button"
          key={index}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === activeIndex}
          onClick={() => onSelect(index)}
          className={index === activeIndex ? styles.activeDot : styles.dot}
        />
      ))}
    </div>
  );
}
