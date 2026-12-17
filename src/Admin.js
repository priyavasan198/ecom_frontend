import React, { useState } from "react";
import axios from "axios";

const Admin = () => {
  const [storage, setStorage] = useState({
    id: sessionStorage.getItem("id") || "",
    name: sessionStorage.getItem("name") || "",
    price: sessionStorage.getItem("price") || "",
    desc: sessionStorage.getItem("desc") || "",
  });

  const handleChange = (e) => {
    setStorage({ ...storage, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };

  const addData = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/addProduct", storage)
      .then((res) => console.log(res.data));
  };

  const editData = () => {
    axios.put(`http://localhost:5000/addProduct/${storage.id}`, storage)
      .then((res) => console.log(res.data));
  };

  const deleteData = () => {
    axios.delete(`http://localhost:5000/addProduct/${storage.id}`)
      .then((res) => console.log(res.data));
  };

  return (
    <>
      <h3>Admin Control</h3>
      <form onSubmit={addData}>
        <label>ID</label>
        <input name="id" onChange={handleChange} value={storage.id} />

        <label>Name</label>
        <input name="name" onChange={handleChange} value={storage.name} />

        <label>Price</label>
        <input name="price" onChange={handleChange} value={storage.price} />

        <label>Desc</label>
        <input name="desc" onChange={handleChange} value={storage.desc} />

        <button type="submit">Add</button>
        <button type="button" onClick={editData}>Edit</button>
        <button type="button" onClick={deleteData}>Delete</button>
      </form>
    </>
  );
};

export default Admin;
