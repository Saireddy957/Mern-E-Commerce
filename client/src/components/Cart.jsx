import { useEffect, useState } from "react";
import API from "../api/axios";

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const items = cart?.items || cart?.item || [];

  // ✅ Total calculation
  const getTotal = () => {
    if (!items.length) return 0;

    return items.reduce((total, item) => {
      const product = item.product || item.productId;
      const price = product?.price || 0;
      return total + price * item.quantity;
    }, 0);
  };

  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {items.map((item) => {
            const product = item.product || item.productId;
            return (
            <div key={item._id} className="card p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center">
                
                <div>
                  <h5>{product?.name || "Product"}</h5>
                  <p>₹{product?.price || 0}</p>
                  <p>Qty: {item.quantity}</p>
                </div>

                <img
                  src={product?.image}
                  alt={product?.name || "Product"}
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
              </div>
            </div>
          )})}

          <div className="card p-3">
            <h4>Total: ₹{getTotal()}</h4>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;