import { useSelector } from "react-redux";
import FoodData from "../data/FoodData";
import FoodCard from "./FoodCard";

const FoodItems = () => {
  const category = useSelector((state) => state.category.category);
  const search = useSelector((state) => state.search.search);

  const filteredFood = FoodData.filter((food) => {
    const matchesCategory =
      category === "All" || food.category === category;

    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-wrap justify-center lg:justify-start gap-10 mx-6 my-10">
      {filteredFood.length === 0 ? (
        <p className="text-gray-600 font-semibold">No food items found</p>
      ) : (
        filteredFood.map((food) => <FoodCard key={food.id} {...food} />)
      )}
    </div>
  );
};

export default FoodItems;