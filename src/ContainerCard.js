import React from "react";
import PropTypes from "prop-types";

const ContainerCard = ({ resData }) => {
  const restaurantName =
    resData?.restaurantName || resData?.name || "Unknown Restaurant";
  const cuisineType =
    resData?.cuisineType || resData?.cuisines || "Unknown Cuisine";
  const imageUrl = resData?.image || resData?.cloudinaryImageId;

  return (
    <div className="container-card border p-4 rounded shadow-md">
      <img
        src={imageUrl}
        alt={restaurantName}
        className="w-full h-40 object-cover rounded "
      />
      <h2 className="text-xl font-bold mt-2">{restaurantName}</h2>
      <p className="text-gray-600">{cuisineType}</p>
    </div>
  );
};

ContainerCard.propTypes = {
  resData: PropTypes.shape({
    restaurantName: PropTypes.string,
    cuisineType: PropTypes.string,
    imageUrl: PropTypes.string,
  }).isRequired,
};

export default ContainerCard;
