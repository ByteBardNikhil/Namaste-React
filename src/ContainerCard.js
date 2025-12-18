import PropTypes from "prop-types";

const ContainerCard = (props) => {
  const { resData } = props;
  const {
    restaurantName,
    cuisineType,
    avgRating,
    costForTwo,
    deliveryTime,
    image,
  } = resData;

  // Log to debug
  console.log(cuisineType);

  return (
    <div className="containerCart">
      <img src={image} style={{ width: 200 }} alt={restaurantName} />
      <h2>{restaurantName}</h2>
      <h3>{cuisineType}</h3> {/* Displaying cuisineType as a string */}
      <h3>{avgRating}</h3>
      <h3>{costForTwo}</h3>
      <h3>{deliveryTime}</h3>
    </div>
  );
};

ContainerCard.propTypes = {
  resData: PropTypes.shape({
    restaurantName: PropTypes.string.isRequired,
    cuisineType: PropTypes.string.isRequired, // Now it's a string, not an array
    avgRating: PropTypes.number.isRequired,
    costForTwo: PropTypes.string.isRequired,
    deliveryTime: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

export default ContainerCard;
