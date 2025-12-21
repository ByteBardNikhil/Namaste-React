const ContainerCard = ({ resData }) => {
  const {
    restaurantName,
    image,
    cuisineType,
    avgRating,
    costForTwo,
    deliveryTime,
  } = resData;

  return (
    <div className="container-card">
      <img className="res-img" src={image} alt={name} />

      <h3>{restaurantName}</h3>
      <h4>{cuisineType}</h4>
      <h4>⭐ {avgRating}</h4>
      <h4>{costForTwo}</h4>
      <h4>{deliveryTime}</h4>
    </div>
  );
};

export default ContainerCard;
