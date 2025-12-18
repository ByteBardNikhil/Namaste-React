import { useState, useEffect } from "react";
import ContainerCard from "./ContainerCard"; // Assuming you have this component
import resList from "./utils/mockdata"; // Initial mock data

const Body = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState(resList);

  // Fetch data from the API
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch data from the local API (JSON Server)
      const response = await fetch("http://localhost:5000/restaurants");
      const data = await response.json();
      console.log("Fetched data:", data);
      setListOfRestaurant(data); // Update state with the fetched data
    } catch (error) {
      console.error("Error fetching data:", error);
    }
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
        {listOfRestaurant.map((restaurant) => (
          <ContainerCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
