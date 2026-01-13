import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Follow from "../Components/Follow";
import Footer from "../Components/Footer";

function Shop() {
  const products = [
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
    {
      id: 1,
      image:
        "https://mushstudios.co/cdn/shop/files/NEW.Walt.Fir.png?v=1754581213&width=920",
      name: "Dune Rug",
      price: "$299",
      category: "Rugs",
    },
  ];
  return (
    <>
      <div className="shop-main p-[1%]">
        <div className="shopContainer p-[1%]">
          <ul className="flex flex-col items-center">
            <li>
              <a href="#" className="text-[32px]  cursor-pointer">
                Shop All
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[32px]  text-[#9A8F80] cursor-pointer"
              >
                Rugs
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[32px]  text-[#9A8F80] cursor-pointer"
              >
                Pillows{" "}
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[32px]  text-[#9A8F80] cursor-pointer"
              >
                Bathmats
              </a>
            </li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-100 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <h3 className="text-xl font-bold">{product.name}</h3>
                  <p className="text-lg font-semibold mt-2">{product.price}</p>
                  <button className="mt-4 w-full bg-black text-white py-2 rounded-full hover:bg-gray-800">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default Shop;
