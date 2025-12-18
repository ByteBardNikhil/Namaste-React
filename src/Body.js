import { useState, useEffect } from "react";
import ContainerCard from "./ContainerCard";
import resList from "./utils/mockdata";

const Body = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState(resList);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      await new Promise((res) => setTimeout(res, 10000));
      const response = await fetch("http://localhost:5000/restaurants");
      const data = await response.json();

      setListOfRestaurant(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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
        {listOfRestaurant.map((restaurant) => (
          <ContainerCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
