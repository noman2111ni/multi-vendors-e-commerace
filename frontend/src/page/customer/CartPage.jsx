import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCartItems,
  removeFromCart,
  updateCartItem,
} from "@/store/Slices/cartSlice";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical, Minus, Plus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const { items = [] } = useSelector((state) => state.cart) || {};
  const user = JSON.parse(localStorage.getItem("Multiuser"));

  useEffect(() => {
    dispatch(fetchCartItems());
  }, [dispatch, user]);

  const increaseQuantity = (productId, currentQuantity) => {
    if (!user?._id) return;
    const newQuantity = +currentQuantity + 1;
    dispatch(updateCartItem({ userId: user._id, productId, quantity: newQuantity }));
    dispatch(fetchCartItems());
  };

  const decreaseQuantity = (productId, currentQuantity) => {
    if (!user?._id || currentQuantity <= 1) return;
    const newQuantity = +currentQuantity - 1;
    dispatch(updateCartItem({ userId: user._id, productId, quantity: newQuantity }));
    dispatch(fetchCartItems());
  };

  const totalAmount = items.reduce(
    (total, item) => total + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Empty State */}
        {items.length === 0 ? (
          <div className="text-center ">
            <img
              src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
              alt="Empty Cart"
              className="w-48 mx-auto mb-6 opacity-90"
            />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Your cart is empty
            </h3>
            <p className="text-gray-500 mb-6">
              Looks like you haven’t added anything yet. Start exploring our products!
            </p>
            <Link to={"/product"}>
              <Button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div>
              <div className="flex flex-col items-center mb-12">
                <ShoppingBag className="w-14 h-14 text-purple-700 mb-4" />
                <h2 className="text-4xl font-extrabold text-gray-900 text-center">
                  Your Shopping Cart
                </h2>
                <p className="text-gray-500 mt-2 text-center max-w-lg">
                  Review your selected items before checkout — adjust quantities or remove products easily.
                </p>
              </div>
              <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 border border-gray-100">

                <ul className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b last:border-none border-gray-100 pb-6"
                    >
                      {/* Product Details */}
                      <div className="flex items-start sm:items-center gap-5 w-full sm:w-auto">
                        <img
                          src={item.product?.mainImage || "https://via.placeholder.com/120"}
                          alt={item.product?.name}
                          className="w-28 h-28 rounded-xl object-cover border border-gray-200 shadow-sm"
                        />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800 capitalize">
                            {item.product?.name}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            ${item.product?.price?.toFixed(2)} each
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Subtotal:{" "}
                            <span className="text-purple-700 font-bold">
                              ${(item.product?.price * item.quantity).toFixed(2)}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Quantity and Actions */}
                      <div className="flex items-center gap-6 self-end sm:self-auto">
                        <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 shadow-inner">
                          <Button
                            size="icon"
                            variant="outline"
                            className="rounded-full h-8 w-8 bg-white border border-gray-300 hover:bg-purple-100"
                            onClick={() => decreaseQuantity(item.product?._id, item.quantity)}
                          >
                            <Minus className="w-4 h-4 text-purple-700" />
                          </Button>

                          <span className="mx-3 text-gray-900 font-medium text-base">
                            {item.quantity}
                          </span>

                          <Button
                            size="icon"
                            variant="outline"
                            className="rounded-full h-8 w-8 bg-white border border-gray-300 hover:bg-purple-100"
                            onClick={() => increaseQuantity(item.product?._id, item.quantity)}
                          >
                            <Plus className="w-4 h-4 text-purple-700" />
                          </Button>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-gray-100">
                            <EllipsisVertical className="text-gray-600" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() =>
                                dispatch(
                                  removeFromCart({
                                    userId: user._id,
                                    productId: item.product?._id,
                                  })
                                ).then(() => dispatch(fetchCartItems()))
                              }
                            >
                              Remove Item
                            </DropdownMenuItem>
                            <DropdownMenuItem>Move to Wishlist</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </ul>
              </div>

            </div>
            {/* Summary Section */}
            <div className="bg-gradient-to-r from-purple-700 to-pink-600 rounded-3xl shadow-lg p-8 text-white flex flex-col sm:flex-row justify-between items-center">
              <div className="text-center sm:text-left mb-4 sm:mb-0">
                <h3 className="text-xl font-semibold">Total Amount</h3>
                <p className="text-3xl font-bold mt-1">${totalAmount.toFixed(2)}</p>
              </div>
              <Link to={"/checkout"}>
                <Button className="bg-white text-purple-700 font-semibold px-8 py-8 text-lg rounded-xl hover:bg-gray-100 transition-all duration-300">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
