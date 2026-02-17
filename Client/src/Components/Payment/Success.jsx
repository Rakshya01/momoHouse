import { useSearchParams, NavLink } from "react-router-dom";

function Success() {
  const [searchParams] = useSearchParams();
  const encoded = searchParams.get("data");

  if (!encoded) {
    return (
      <div className="pt-44 min-h-screen bg-gray-100 text-center">
        <p className="text-red-600 font-semibold">No payment data found.</p>
        <NavLink to="/menu" className="text-blue-600 underline mt-4 inline-block">
          Go to Menu
        </NavLink>
      </div>
    );
  }

  let info;
  try {
    info = JSON.parse(atob(encoded));
  } catch  {
    return (
      <div className="pt-44 min-h-screen bg-gray-100 text-center">
        <p className="text-red-600 font-semibold">Invalid payment data.</p>
        <NavLink to="/menu" className="text-blue-600 underline mt-4 inline-block">
          Go to Menu
        </NavLink>
      </div>
    );
  }

  return (
    <div className="pt-44 min-h-screen bg-gray-100">
      <div className="w-96 mx-auto bg-white p-6 rounded-xl shadow-md text-center">
        <img
          src="https://shopogolic.net/ckfinder/userfiles/images/payment%20done.png"
          alt="Success"
          className="w-24 mx-auto mb-4"
        />
        <h2 className="text-xl font-semibold text-green-600">Payment Successful</h2>
        <p className="text-gray-700 mt-4">
          Status: <strong>{info.status || "N/A"}</strong>
        </p>
        <p>
          Total Amount: <strong>Rs {info.total_amount || "N/A"}</strong>
        </p>
        <p>
          Transaction Code: <code>{info.transaction_code || "N/A"}</code>
        </p>
        <NavLink
          to="/menu"
          className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded"
        >
          Back to Menu
        </NavLink>
      </div>
    </div>
  );
}

export default Success;
