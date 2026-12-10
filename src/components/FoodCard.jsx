import { AiFillStar } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { setCart } from "../redux/slices/CartSlice";
import { getCart } from "../helpers";

const FoodCard = ({ id, img, name, price, desc, rating }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cart = useSelector((state) => state.cart.cart);

  const addToCart = async () => {
    if (!user) {
      toast.error("Please login to add to cart");
      return;
    }

    const item = { id, image: img, name, rating, price, quantity: 1 };
    const exists = cart.some((c) => c.id === id);

    // 1. Update the screen immediately
    dispatch(
      setCart(
        exists
          ? cart.map((c) =>
              c.id === id ? { ...c, quantity: c.quantity + 1 } : c
            )
          : [...cart, item]
      )
    );
    const toastId = toast.success("Added to cart");

    // 2. Save to the server in the background
    try {
      await axios.post(
        `https://flavoro-backend-app.onrender.com/api/add-to-cart/${user._id}`,
        item
      );
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error(error.response?.data?.message || "Could not add item", {
        id: toastId,
      });
    }

    // 3. Match the screen with the database
    try {
      const data = await getCart(user);
      dispatch(setCart(data.cartItems || []));
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  return (
    <div className="font-bold w-[250px] p-5 bg-white flex flex-col gap-2 rounded-lg">
      <img
        src={img}
        alt={name}
        className="w-auto h-[130px] hover:scale-110 cursor-grab overflow-hidden transition-all duration-500 ease-in-out rounded-lg"
      />
      <div className="text-sm flex justify-between bg-white">
        <h2 className="bg-white">{name}</h2>
        <span className="text-green-500 bg-white"> ₹{price}</span>
      </div>
      <p className="text-sm font-normal bg-white">{desc.slice(0, 50)}...</p>
      <div className="flex justify-between bg-white">
        <span className="flex justify-center items-center bg-white">
          <AiFillStar className="mr-1 text-yellow-400 bg-white" /> {rating}
        </span>
        <button
          className="p-1 text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm"
          onClick={addToCart}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;