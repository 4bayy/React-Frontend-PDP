import { useState } from "react";
import styles from "../../styles/ProductDetails.module.scss";


const tabs = ["Description", "Specifications", "Reviews"] as const;



type ProductDetailsProps = {
  description: string;
  reviews: review[];
};

type review = {
  reviewerName: string;
  rating: number;
  comment: string;
}
const ProductDetails = ({ description, reviews }: ProductDetailsProps) => {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>("Description");

  const specs: Record<string, string> = {
    Brand: "Nike",
    Material: "Mesh",
    Weight: "280g",
    Closure: "Lace-Up",
    Sole: "Rubber",
  };

  // const reviews = [
  //   {
  //     name: "John",
  //     rating: 5,
  //     comment: "Very comfortable and lightweight.",
  //   },
  //   {
  //     name: "Sarah",
  //     rating: 4,
  //     comment: "Good quality. Fits perfectly.",
  //   },
  //   {
  //     name: "David",
  //     rating: 5,
  //     comment: "Excellent value for money.",
  //   },
  // ];

  return (
    <section className={styles.productDetails}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            aria-label={`Select ${tab} tab`}
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={activeTab === tab ? styles.active : styles.tab}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>
        {activeTab === "Description" && (
          <div>
            <p>
              {description}
            </p>
          </div>
        )}

        {activeTab === "Specifications" && (
          <table className={styles.specTable}>
            <tbody>
              {Object.entries(specs).map(([key, value]) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "Reviews" && (
          <div className={styles.reviews}>
            {reviews.map((review) => (
              <div
                key={`${review.reviewerName}-${review.rating}`}
                className={styles.reviewCard}
              >
                <h4>{review.reviewerName}</h4>
                <p className={styles.reviewRating}>{ "⭐".repeat(review.rating) }</p>
                <p className={styles.reviewComment}>{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;