import { useParams, Link } from "react-router-dom";
import { subcategories } from "../data";

export default function CategoryPage() {
const { category } = useParams();
const subs = subcategories[category] || [];

return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-10">
<h2 className="text-4xl font-extrabold text-center text-blue-700 mb-10">
{category.toUpperCase()}
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
{subs.map((sub) => (
<Link
         key={sub.name}
         to={sub.path}
         className="group bg-white shadow-md rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300"
       >
<img
           src={sub.image}
           alt={sub.name}
           className="w-full h-32 object-cover rounded-t-2xl mb-4 group-hover:opacity-80 transition"
         />
<h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600">
{sub.name}
</h3>
</Link>
))}
</div>
</div>
);
}