// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const User = () => {
//   const [products, setProducts] = useState([]);
//   const [orderId, setOrderId] = useState("");
//   const [trackId, setTrackId] = useState("");
//   const [trackData, setTrackData] = useState(null);

//   useEffect(() => {
//     axios.get("http://localhost:5000/addProduct")
//       .then((res) => setProducts(res.data));
//   }, []);

//   const orderNow = (item) => {
//     const data = {
//       orderId: orderId,
//       productName: item.name,
//       price: item.price,
//       status: "Order Placed",
//     };
//     axios.post("http://localhost:5000/order", data)
//       .then((res) => console.log(res.data));
//   };

//   const trackOrder = (e) => {
//     e.preventDefault();
//     axios.get(`http://localhost:5000/order/${trackId}`)
//       .then((res) => setTrackData(res.data));
//   };

//   return (
//     <>
//       <h3>Products</h3>
//       <label>Order ID</label>
//       <input value={orderId} onChange={(e) => setOrderId(e.target.value)} />

//       {products.map((item) => (
//         <div className="card" key={item.id}>
//           <p><b>{item.name}</b> - ₹{item.price}</p>
//           <p>{item.desc}</p>
//           <button onClick={() => orderNow(item)}>Order</button>
//         </div>
//       ))}

//       <hr />

//       <h3>Track Order</h3>
//       <form onSubmit={trackOrder}>
//         <input value={trackId} onChange={(e) => setTrackId(e.target.value)} />
//         <button type="submit">Track</button>
//       </form>

//       {trackData && (
//         <div className="track-box">
//           <p>Order ID: {trackData.orderId}</p>
//           <p>Product: {trackData.productName}</p>
//           <p>Price: ₹{trackData.price}</p>
//           <p>Status: {trackData.status}</p>
//         </div>
//       )}
//     </>
//   );
// };

// export default User;


import React, { useEffect, useState } from "react";
import axios from "axios";

const User = () => {
  const [products, setProducts] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [trackId, setTrackId] = useState("");
  const [trackData, setTrackData] = useState(null);

  const steps = ["Confirmed", "In Transit", "Out for Delivery", "Delivered"];

  useEffect(() => {
    axios.get("http://localhost:5000/addProduct")
      .then((res) => setProducts(res.data));
  }, []);

  const orderNow = (item) => {
    const data = {
      orderId: orderId,
      productName: item.name,
      price: item.price,
      status: "Confirmed",
    };
    axios.post("http://localhost:5000/order", data)
      .then((res) => console.log(res.data));
  };

  const trackOrder = (e) => {
    e.preventDefault();
    axios.get(`http://localhost:5000/order/${trackId}`)
      .then((res) => setTrackData(res.data));
  };

  const nextStatus = () => {
    const currentIndex = steps.indexOf(trackData.status);
    if (currentIndex < steps.length - 1) {
      const next = steps[currentIndex + 1];
      axios.put(`http://localhost:5000/order/${trackData.orderId}`, { status: next })
        .then((res) => setTrackData(res.data));
    }
  };

  const currentStep = trackData ? steps.indexOf(trackData.status) : -1;

  return (
    <div className="store-page">
      <div className="store-banner">
        <h2>Mini Shop</h2>
        <p>Browse products and track your delivery live</p>
      </div>

      <div className="order-bar">
        <label><b>Your Order ID:</b></label>
        <input
          type="number"
          placeholder="Enter ID (e.g. 501) before ordering"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
      </div>

      <h3 className="section-title">Featured Products</h3>
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="product-top">
              <span className="product-badge">In Stock</span>
              <span className="product-id">ID: #{item.id}</span>
            </div>
            <h4 className="product-title">{item.name}</h4>
            <p className="product-desc">{item.desc}</p>
            <div className="product-footer">
              <span className="product-price">₹{item.price}</span>
              <button className="buy-btn" onClick={() => orderNow(item)}>
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="track-section">
        <h3 className="section-title">Live Order Tracking</h3>
        <form className="track-form" onSubmit={trackOrder}>
          <input
            type="number"
            placeholder="Enter Order ID to track..."
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
          />
          <button type="submit">Track</button>
        </form>

        {trackData && (
          <div className="track-card">
            <div className="track-header">
              <span><b>Order #{trackData.orderId}</b> — {trackData.productName}</span>
              <span className="track-price">₹{trackData.price}</span>
            </div>

            <div className="timeline">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={index <= currentStep ? "timeline-step done" : "timeline-step"}
                >
                  <div className="circle">{index <= currentStep ? "✓" : index + 1}</div>
                  <span>{step}</span>
                </div>
              ))}
            </div>

            {trackData.status !== "Delivered" && (
              <button className="next-btn" onClick={nextStatus}>
                Update Next Stage →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default User;

