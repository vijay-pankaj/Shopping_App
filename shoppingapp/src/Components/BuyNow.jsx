import React, { useEffect, useState } from "react";

const BuyNow = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serchItems, setSearching] = useState("");
  const [sorttype, setSortType] = useState("asc");
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error To fetch the Data,", err);
        setLoading(false);
      });
  }, []);

  const filteredAndSortedData = data
    .filter((item) => item.title.toLowerCase().includes(serchItems))
    .sort((a, b) => {
      return sorttype === "asc" ? a.price - b.price : b.price - a.price;
    });

  const togglecart = (itemId) => {
    setCartItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId): [...prev, itemId]
    );
  };
  console.log(cartItems);
  console.log(cartItems.length);
  return (
    <>
      {loading ? (
        <p className="text-center text-xl font-semibold mt-10">Loading...</p>
      ) : (
        <div className="w-full flex flex-wrap justify-center gap-6 p-4">
          <div className="w-full h-15 flex">
            <div className="w-8/10 h-full flex justify-center items-center">
              <input
                type="text"
                placeholder="serch here.."
                onChange={(e) => setSearching(e.target.value)}
                className="pl-3 border h-10 w-4/10 rounded-2xl shadow-xl hover:shadow-red-400"
              />
            </div>

            <select
              onChange={(e) => setSortType(e.target.value)}
              className="bg-transparent outline-none text-gray-700 border h-10 w-35 rounded-2xl shadow-lg shadow-black"
            >
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>

          {filteredAndSortedData.map((item) => (
            <div
              key={item.id}
              className="w-72 bg-white rounded-xl shadow-md p-4 transition-transform hover:scale-105"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-contain mb-4"
              />
              <h2 className="text-lg font-bold mb-1">{item.title}</h2>
              <p className="text-gray-700 text-sm mb-2">
                {item.description.length > 80
                  ? item.description.slice(0, 80) + "..."
                  : item.description}
              </p>
              <p className="text-green-600 font-semibold mb-1">
                Price: ${item.price}
              </p>
              <p className="text-yellow-500 mb-1">
                Rating: {item.rating.rate} ⭐
              </p>
              <p className="text-gray-500 text-sm">
                Count: {item.rating.count}
              </p>
              <div className="flex justify-center ">
                <button
                  onClick={() => togglecart(item.id)}
                  className="border w-50 mt-3 py-1  border-red-600 cursor-pointer rounded-xl"
                >
                  {cartItems.includes(item.id)
                    ? "remove From cart"
                    : "Add To Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default BuyNow;
