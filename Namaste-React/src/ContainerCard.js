const ContainerCard = (props) => {
  const { resData } = props;
  const {
    name,
    cuisines,
    avgRating,
    costForTwo,
    deliveryTime,
    cloudinaryImageId,
    areaName,
  } = resData;

  return (
    <div className="containerCart">
      <img src={cloudinaryImageId} style={{ width: 200 }} />
      <h2>{name}</h2>
      <h3>{cuisines.join(",")}</h3>
      <h3>{avgRating}</h3>
      <h3>{costForTwo}</h3>
      <h3>{deliveryTime}</h3>
      <h3>{areaName}</h3>
    </div>
  );
};
export default ContainerCard;
