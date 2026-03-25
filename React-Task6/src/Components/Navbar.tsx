import { useContext } from "react";
import WishlistContext from "../Context/Wiselist-Context";

export default function Navbar() {
  const { state } = useContext(WishlistContext);

  return (
    <div>
      <h3>Wishlist Count: {state.wishlist.length}</h3>
    </div>
  );
}