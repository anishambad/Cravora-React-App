import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";
import { setCart } from "../redux/slices/CartSlice";
import { getCart } from "../helpers";

const API = "https://flavoro-backend-app.onrender.com/api";

const ItemCard = ({ image, name, price, quantity, _id }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cart = useSelector((state) => state.cart.cart);

  const updateCart = async (method, path, newCart) => {
    if (!_id) return; // a new item is still being saved

    dispatch(setCart(newCart)); // update the screen immediately

    try {
      await axios({ method, url: `${API}/${path}/${_id}` });
    } catch (error) {
      console.error("Cart error:", error);
      toast.error("Could not update cart");
      const data = await getCart(user); // restore the saved cart
      dispatch(setCart(data.cartItems || []));
    }
  };

  const changeQuantity = (amount) =>
    cart.map((c) =>
      c._id === _id ? { ...c, quantity: c.quantity + amount } : c
    );

  const removeItem = () => {
    toast.success("Item removed");
    updateCart(
      "delete",
      "remove-from-cart",
      cart.filter((c) => c._id !== _id)
    );
  };

  const buttonStyle =
    "bg-white border-2 border-gray-600 text-gray-600 hover:text-white hover:bg-green-500 hover:border-none cursor-pointer transition-all ease-linear font-bold p-1 text-xl rounded-md";

  return (
    <div className="flex gap-2 shadow-lg rounded-lg p-2 bg-white mb-3">
      <MdDelete
        className="absolute right-7 text-gray-600 cursor-pointer"
        onClick={removeItem}
      />
      <img src={image} alt={name} className="w-[50px] h-[50px] my-auto" />
      <div className="bg-white leading-5">
        <h2 className="bg-white font-bold text-gray-800">{name}</h2>
        <div className="flex justify-between items-center w-full bg-white">
          <span className="text-green-500 font-bold bg-white mt-1">₹{price}</span>
          <div className="flex justify-center items-center gap-2 bg-white absolute right-7">
            <AiOutlineMinus
              className={buttonStyle}
              onClick={() =>
                quantity > 1 &&
                updateCart("put", "decrement-quantity", changeQuantity(-1))
              }
            />
            <span className="text-green-500 font-semibold bg-white text-center select-none">
              {quantity}
            </span>
            <AiOutlinePlus
              className={buttonStyle}
              onClick={() =>
                updateCart("put", "increment-quantity", changeQuantity(1))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;