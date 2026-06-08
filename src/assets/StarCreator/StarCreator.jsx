import React from "react";
import Star from "../../icons/Star";

const StarCreator = ({ num }) => {
  const stars = [];

  const fullStars = Math.floor(num);
  const decimal = num - fullStars;

  let partialStar = null;

  if (decimal == 0) {
    partialStar = null;
  } else if (decimal > 0 && decimal <= 0.25) {
    partialStar = 3;
  } else if (decimal > 0.25 && decimal <= 0.5) {
    partialStar = 4;
  } else if (decimal > 0.5 && decimal < 1) {
    partialStar = 5;
  }

  for (let i = 0; i < fullStars; i++) {
    stars.push(1);
  }

  if (partialStar) {
    stars.push(partialStar);
  }

  while (stars.length < 5) {
    stars.push(2);
  }

  return (
    <div className="flex items-center gap-1 flex-row-reverse">
      {stars.map((starType, index) => (
        <Star key={index} star={starType} />
      ))}
    </div>
  );
};

export default StarCreator;
