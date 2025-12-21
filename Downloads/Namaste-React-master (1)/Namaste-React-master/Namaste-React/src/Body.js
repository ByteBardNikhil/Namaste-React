import resList from "./utils/mockdata";
import ContainerCard from "./ContainerCard";
import { useState, useEffect } from "react";
const Body = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState(resList);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("../db.json");
    console.log("this is data" + data);

    const json = await data.json();
    console.log("this is json" + json);
    setListOfRestaurant(json);
  };

  console.log("Body is Rendered");

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filterButton"
          onClick={() => {
            const filteredList = listOfRestaurant.filter(
              (res) => res.avgRating > 4.5
            );
            setListOfRestaurant(filteredList);
            console.log(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="resContainer">
        {listOfRestaurant.map((restaurant, index) => {
          return <ContainerCard key={restaurant.id} resData={restaurant} />;
        })}
      </div>
    </div>
  );
};
export default Body;
