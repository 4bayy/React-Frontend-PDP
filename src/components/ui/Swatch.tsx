import styles from "../../styles/Swatch.module.scss";

type  SwatchProps = {
   colors: Color[],
   onSelect: (color: string) => void
}

type Color = {
    name: string;
    code: string;
    disabled?: boolean;
}


export default function Swatch({ colors, onSelect }: SwatchProps) {

  const handleClick = (color: string) => {
    console.log("Swatch clicked");
    onSelect(color);
  };
    return (
        <div className={styles.swatchContainer}>
      {colors.map((color) => (
        <button
          key={color.name}
          onClick={
            () => handleClick(color.name)
          }
          disabled={color.disabled}
          className={styles.swatch}
          style={{ backgroundColor: color.code }}
          title={color.name}
        />
      ))}
    </div>
    );

}
