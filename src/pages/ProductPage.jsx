import { useParams, Link } from "react-router-dom";
import { products } from "../data";

export default function ProductPage() {
  const { subcategory, productId } = useParams();

  // find product inside the chosen subcategory
  const item = products[subcategory]?.find(
    (p) => p.id === Number(productId)
  );

  if (!item)
    return <h2 className="p-10 text-center">Product not found</h2>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 flex items-center justify-center p-10">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-lg w-full text-center">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover rounded-t-2xl mb-6"
        />
        <h2 className="text-3xl font-bold text-gray-800">{item.name}</h2>
        <p className="mt-4 text-gray-600">{item.description}</p>
        <p className="mt-4 text-xl font-semibold text-yellow-700">
          Price: Rs. {item.price}
        </p>
        <Link to="/payment" state={{ product: item }}>
          <button className="mt-6 bg-yellow-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow hover:bg-yellow-600 transition">
            Buy Now
          </button>
        </Link>
      </div>
    </div>
  );
}
