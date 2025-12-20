import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import FoodItemCard from "./FoodItemCard";
import FoodDisplaySkeleton from "./FoodDisplaySkeleton";

const FoodDisplay = () => {
  const { foodItems,url } = useContext(StoreContext);
  if(foodItems.length===0){
    return <FoodDisplaySkeleton/> 
  }

  return (
    <section>
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-red-600 mb-5 px-4 sm:px-10 md:mx-40">
        Best dishes near you :)
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 sm:px-10 md:mx-40 my-10 md:my-20">
        {foodItems.map((item, index) => (
          <FoodItemCard
            key={index}
            name={item.name}
            price={item.price}
            description={item.description}
            image={`${url}/images/${item.image}`}
            id={item._id}
          />
        ))}
      </div>
    </section>
  );
};

export default FoodDisplay;
