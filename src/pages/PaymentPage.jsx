import { useLocation } from "react-router-dom";

export default function PaymentPage() {
const location = useLocation();
const product = location.state?.product;

return (
<div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 p-10 flex flex-col items-center">
<div className="bg-white shadow-xl rounded-2xl p-10 max-w-lg w-full text-center">
<h2 className="text-3xl font-extrabold text-purple-700 mb-6">
Payment Options
</h2>



    {product && (
      <p className="mb-6 text-lg text-gray-700">
        Buying: <span className="font-semibold">{product.name}</span> (Rs.{" "}
        {product.price})
      </p>
    )}

    <div className="grid grid-cols-1 gap-4">
      {["Cash on Delivery", "Credit/Debit Card", "JazzCash", "Easypaisa"].map(
        (method) => (
          <button
            key={method}
            className="bg-purple-600 text-white py-3 rounded-xl shadow hover:bg-purple-700 transition"
          >
            {method}
          </button>
        )
      )}
    </div>
  </div>
</div>

);}