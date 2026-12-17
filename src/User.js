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
    <>
      <h3>Products</h3>
      <label>Order ID</label>
      <input value={orderId} onChange={(e) => setOrderId(e.target.value)} />

      {products.map((item) => (
        <div className="card" key={item.id}>
          <p><b>{item.name}</b> - ₹{item.price}</p>
          <p>{item.desc}</p>
          <button onClick={() => orderNow(item)}>Order</button>
        </div>
      ))}

      <hr />

      <h3>Track Order</h3>
      <form onSubmit={trackOrder}>
        <input value={trackId} onChange={(e) => setTrackId(e.target.value)} />
        <button type="submit">Track</button>
      </form>

      {trackData && (
        <div className="track-box">
          <p><b>Order ID:</b> {trackData.orderId}</p>
          <p><b>Product:</b> {trackData.productName} (₹{trackData.price})</p>

          <div className="steps">
            {steps.map((step, index) => (
              <p key={step} className={index <= currentStep ? "step-done" : "step-pending"}>
                {index <= currentStep ? "✔" : "○"} {step}
              </p>
            ))}
          </div>

          {trackData.status !== "Delivered" && (
            <button onClick={nextStatus}>Next Stage</button>
          )}
        </div>
      )}
    </>
  );
};

export default User;
