import { useState } from "react";

import styles from "../../styles/ProductGallery.module.scss";
import DotNavigator from "../ui/DotNavigator";

export default function ProductGallery({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageContainer}>
        <img src={selectedImage} alt="Product"
            fetchPriority="high"
         className={styles.mainImage} />
      </div>

      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <button
            aria-label={`Select image ${index + 1}`}
            key={index}
            onClick={() => setSelectedImage(images[index])}
            className={styles.active}
          >
            <img
              loading="lazy"
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className={styles.thumbnailImage}
            />
          </button>
        ))}
      </div>

      {/* mobile dots */}
      {/* <div className={styles.mobileDots}>
        {images.map((_, index) => (
          <button
            aria-label={`Select image ${index + 1}`}
            key={index}
            onClick={() => setSelectedImage(images[index])}
            className={`${styles.dot} ${
              selectedImage === images[index] ? styles.activeDot : styles.dot
                
            }`}
          />
        ))}
      </div> */}

      <DotNavigator
        count={images.length}
        activeIndex={images.indexOf(selectedImage)}
        onSelect={(index) => setSelectedImage(images[index])}
      />
    </div>
  );
}
