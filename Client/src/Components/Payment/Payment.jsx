import CryptoJS from "crypto-js";
import { useLocation, NavLink } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const total_amount = location.state?.totalPrice;
  const transaction_uuid = location.state?.OrderId;

  if (!total_amount || !transaction_uuid) {
    return <div>Payment loading...</div>;
  }

  const message = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=EPAYTEST`;
  const hash = CryptoJS.HmacSHA256(message, "8gBm/:&EnhH.1/q");
  const signature = CryptoJS.enc.Base64.stringify(hash);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
        method="POST"
        className="bg-white p-8 shadow-xl rounded-xl space-y-5 w-full max-w-md"
      >
        <input type="hidden" name="amount" value={total_amount} />
        <input type="hidden" name="tax_amount" value="0" />
        <input type="hidden" name="total_amount" value={total_amount} />
        <input type="hidden" name="transaction_uuid" value={transaction_uuid} />
        <input type="hidden" name="product_code" value="EPAYTEST" />
        <input type="hidden" name="product_service_charge" value="0" />
        <input type="hidden" name="product_delivery_charge" value="0" />
        <input type="hidden" name="success_url" value="http://localhost:9000/api/order/paymentSuccess" />
        <input type="hidden" name="failure_url" value="http://localhost:5173/failure" />
        <input type="hidden" name="signed_field_names" value="total_amount,transaction_uuid,product_code" />
        <input type="hidden" name="signature" value={signature} />

        <div className="text-lg text-center">
          Total Amount: <strong>Rs {total_amount}</strong>
        </div>

        <div className="flex flex-col items-center gap-6">
          <img
            className="w-48 h-48 object-contain mx-auto rounded-lg  "
            src="https://th.bing.com/th/id/OIP.fN2-tKH3zajr_XyM520I7wHaE5?w=239&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            alt="Empty cart"
          />
          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Pay Now
            </button>
            <NavLink
              to="/menu"
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
            >
              Cancel
            </NavLink>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Payment;
