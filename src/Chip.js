import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Chip() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000")
      .then((res) => {
        setData(res.data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot connect to server");
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = search.trim();
    if (!query) return;

    const result = data.find((item) => item.orderID === query);
    setOrder(result || null);
    setSearched(true);
  };

  const status = order?.orderStatus?.toLowerCase();
  const isConfirmed = order && ["confirmed", "in transit", "out of delivery", "delivered"].includes(status);
  const isTransit = order && ["in transit", "out of delivery", "delivered"].includes(status);
  const isOut = order && ["out of delivery", "delivered"].includes(status);
  const isDelivered = order && status === "delivered";

  return (
    <div >
          <h2>Order Tracking</h2>

        <form onSubmit={handleSearch} style={{ display: "flex", marginBottom: "20px" }}>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}/>
          <button type="submit" style={{ backgroundColor: "blue", color: "white"}}>Track</button>
        </form>

        {error && (
          <div>{error}</div>
        )}

        {searched && !order && !error && (
          <div>Invalid ID</div>
        )}
{order && (
          <div>
           
              <div><b>Order ID:</b> {order.orderID}</div>
              <div><b>Name:</b> {order.orderName}</div>
              <div><b>Location:</b> {order.orderLoc}</div>
              <div><b>Contact:</b> {order.orderContact}</div>
              <div><b>Payment:</b> {order.orderPay}</div>
              {order.orderPrice && <div><b>Price:</b> ₹{order.orderPrice}</div>}
            
              <div style={{ marginBottom: "10px", padding: "8px", borderRadius: "6px",color: isConfirmed ? "green" : "red" }}>
                {isConfirmed ? "✔" : "○"} Confirmed</div>
              <div style={{ marginBottom: "10px", padding: "8px", borderRadius: "6px", color: isTransit ? "green" : "red"}}>
                {isTransit ? "✔" : "○"} In Transit </div>
              <div style={{ marginBottom: "10px", padding: "8px", borderRadius: "6px", color: isOut ? "green" : "red"}}>
                {isOut ? "✔" : "○"} Out of Delivery</div>
              <div style={{ padding: "8px 12px", borderRadius: "6px",color: isDelivered ? "green" : "red"}}>
                {isDelivered ? "✔" : "○"} delivered
                </div>
            </div>
        )}
      
      </div>
  );
}

