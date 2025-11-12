import React from "react";
function Product(props) {
  return (
    <div className="border border-teal-700 m-4 hover:bg-teal-500 hover:text-white flex flex-col justify-center items-start space-y-4 p-4 rounded-2xl ">
      <div className="flex text-2xl text-teal-800  font-bold">
        {props.price} <h1 className="ml-1">Rs</h1>
      </div>
      <h1 className="text-xl font-semibold">{props.name}</h1>
      <h3>{props.description}</h3>
    </div>
  );
}

export default Product;
