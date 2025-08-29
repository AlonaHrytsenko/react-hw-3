import React, { useState } from "react";

const Rating = () => {
  const [ratingValue, setRatingValue] = useState(0);

  const ratingList = [
    "https://www.clipartmax.com/middle/m2i8H7A0A0Z5A0K9_5-star-rating-png",
    "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png",
    "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png",
    "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png",
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <img
        src={ratingList[ratingValue]}
        alt="rating"
        style={{ width: "150px", height: "auto", marginBottom: "20px" }}
      />

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          style={{
            padding: "10px 15px",
            background: "#f87171",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => setRatingValue(3)}
        >
          Плохо
        </button>
        <button
          style={{
            padding: "10px 15px",
            background: "#facc15",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => setRatingValue(2)}
        >
          Приемлемо
        </button>
        <button
          style={{
            padding: "10px 15px",
            background: "#4ade80",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => setRatingValue(1)}
        >
          Хорошо
        </button>
        <button
          style={{
            padding: "10px 15px",
            background: "#60a5fa",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => setRatingValue(0)}
        >
          Отлично
        </button>
      </div>
    </div>
  );
};

export default Rating;
