
import { Link } from "react-router-dom";
import { categories } from "../data";
import { ShoppingCart } from "lucide-react";

export default function LandingPage() {
return (
<div className="min-h-screen bg-gradient-to-br from-green-100 to-green-200 flex flex-col items-center justify-center p-8">
<div className="text-center max-w-2xl">
<div className="flex justify-center mb-4">
<ShoppingCart className="w-16 h-16 text-green-600 animate-bounce" />
</div>
<h1 className="text-5xl font-extrabold text-gray-800 mb-4">
Welcome to <span className="text-green-600">Grocery Store</span>
</h1>
<p className="text-lg text-gray-600 mb-8">
Fresh products at your fingertips. Shop by category and get everything you need in one place.
</p>
</div>



  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6">
    {categories.map((cat) => (
      <Link
        key={cat.name}
        to={cat.path}
        className="group bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex flex-col items-center">
          <img
            src={cat.image}
            alt={cat.name}
            className="w-16 h-16 object-cover rounded-full mb-4 group-hover:opacity-80 transition"
          />
          <h2 className="text-xl font-semibold text-gray-800 group-hover:text-green-600">
            {cat.name}
          </h2>
        </div>
      </Link>
    ))}
  </div>

  <div className="mt-12 text-center">
    <p className="text-gray-700 mb-4">Ready to shop?</p>
    <Link to="/shop">
      <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-green-700 transition">
        Start Shopping
      </button>
    </Link>
  </div>
</div>
);
}