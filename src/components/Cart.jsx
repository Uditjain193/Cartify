import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import emptycart from "../assests/images/emptycart.png";
import {
  decrementqty,
  incrementqty,
  removefromcart,
} from "../redux/Slices/cartSlice";
import { FaTrashAlt } from "react-icons/fa";
import ChangeAddress from "./ChangeAddress";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const [address, setaddress] = useState(
    "40, lakshmi venkateshwara nilaya, amruthnagar"
  );
  const [ismodalopen, setismodalopen] = useState(false);
  return (
    <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
      {cart.products.length > 0 ? (
        <div>
          <h3 className="text-2xl font-semibold mb-4">SHOPPING CART</h3>
          <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
            <div className="md:w-2/3">
              <div className="flex justify-between border-b items-center mb-4 text-xs font-bold">
                <p className=" ml-7">PRODUCTS</p>
                <div className="flex space-x-8">
                  <p>PRICE</p>
                  <p>QUANTITY</p>
                  <p>SUBTOTAL</p>
                  <p>REMOVE</p>
                </div>
              </div>
              {cart.products.map((product) => (
                <div className="flex items-center justify-between p-3 border-b">
                  <div className="md:flex items-center space-x-4">
                    <img
                      className="w-16 h-16 object-contain rounded"
                      src={product.image}
                      alt=""
                    />
                    <div className="flex-1 ml-4">
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                    </div>
                  </div>
                  <div className="flex space-x-12 items-center">
                    <p>$ {product.price}</p>
                    <div className="flex items-center justify-center border">
                      <button
                        className="text-xl font-bold px-1.5 border-r"
                        onClick={() => dispatch(decrementqty(product.id))}
                      >
                        -
                      </button>
                      <p>{product.quantity}</p>
                      <button
                        onClick={() => dispatch(incrementqty(product.id))}
                        className="text-xl font-bold px-1.5 border-l"
                      >
                        +
                      </button>
                    </div>
                    <p>$ {product.price * product.quantity.toFixed(2)}</p>
                    <button className="text-red-500 hover:text-red-700">
                      <FaTrashAlt
                        onClick={() => dispatch(removefromcart(product.id))}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
              <h3 className="text-sm font-semibold mb-5">CART TOTAL</h3>
              <div className="flex justify-between mb-5 border-b pb-1">
                <span className="text-sm">Total Items: </span>
                <span>{cart.totalquantity}</span>
              </div>
              <div className="mb-4 border-b pb-2">
                <p>Shipping:</p>
                <p>
                  Shipping to:{" "}
                  <span className="text-xs font-bold">{address}</span>
                </p>
                <button
                  className="text-blue-500 hover:underline mt-1 "
                  onClick={() => setismodalopen(true)}
                >
                  Change Address
                </button>
              </div>
              <div className="flex justify-between mb-4">
                <span>Total Price:</span>
                <span>{cart.totalprice.toFixed(2)}</span>
              </div>
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-red-600 text-white py-2 hover:bg-red-800"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
          {ismodalopen && (
            <ChangeAddress
              setaddress={setaddress}
              setismodalopen={setismodalopen}
            />
          )}
        </div>
      ) : (
        <div className="flex  justify-center">
          <img src={emptycart} className="h-96" alt="" />
        </div>
      )}
    </div>
  );
};

export default Cart;
