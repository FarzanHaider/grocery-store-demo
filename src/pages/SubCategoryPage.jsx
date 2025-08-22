import { useParams, Link } from "react-router-dom";
import { products } from "../data";

export default function SubCategoryPage() {
  const { category, subcategory } = useParams();
  const items = products[subcategory] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-10">
      <h2 className="text-4xl font-extrabold text-center text-green-700 mb-10">
        {subcategory.toUpperCase()}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/${category}/${subcategory}/${item.id}`}
            className="bg-white shadow-md rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300 block"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded-t-2xl mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {item.name}
            </h3>
            <p className="text-gray-600">Rs. {item.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
